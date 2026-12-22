#!/usr/bin/env python3
"""
BTTSPredict — Analyse Gemini des marchés principaux et complémentaires
==========================================================================

Flux versionné : gemini-market-expansion-v3 (méthode calibrée : taux de base, cotes sans marge, cohérence inter-marchés, abstention disciplinée).

1. Lit les calendriers, scores récents et statistiques observées par quick-update-predictions.mjs.
2. Retire les anciens picks avant l'appel et part d'un état sûr « ABSTAIN ».
3. Envoie à Gemini les faits observés, sans modèle Poisson local ni chiffres de remplacement.
4. Demande BTTS et Over 2,5, plus les buts par équipe, corners, cartons, buteurs possibles et score indicatif lorsque les sources le permettent.
5. Valide chaque marché contre son échantillon et ses données sources; toute donnée manquante entraîne une abstention.
6. Les deux marchés principaux restent les seuls marchés actuellement réglés dans win-history.json.

Variable : GEMINI_API_KEY
Sans clé, erreur fournisseur, JSON invalide ou abstention : aucun pick local.
"""

from __future__ import annotations

import copy
import json
import os
import random
import re
import sys
import time
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

# Identifiant stable du catalogue Gemini. Aucun alias « latest » et aucun modèle
# de secours : un 404 est un nom de modèle invalide, un 503 une surcharge, un 429 un quota.
MODEL_NAME = "gemini-3.5-flash-lite"
PROMPT_VERSION = "gemini-market-expansion-v3"
MODELS_TO_TRY = [MODEL_NAME]
PREDICTIONS_FILE = Path(__file__).parent.parent / "public" / "predictions.json"
MAX_RETRIES = 3  # 4 essais au total (1 + 3 retries) pour 503 persistants
RETRY_BASE_DELAY_S = 1.0
RATE_LIMIT_BASE_DELAY_S = 5.0
OVERLOAD_BASE_DELAY_S = 4.0  # 503/504: attendre plus longtemps qu'un simple 500
RETRY_MAX_DELAY_S = 45.0
RETRY_JITTER_MAX_S = 2.0
RETRY_JITTER_FRACTION = 0.25
RETRYABLE_HTTP_CODES = frozenset({408, 429, 500, 502, 503, 504})
CHUNK_SIZE = 4  # lots modestes : moins d'appels séquentiels, sans requêtes parallèles
MAX_OUTPUT_TOKENS = 8192
REQUEST_TIMEOUT_MS = 45_000
ENRICH_TIME_BUDGET_S = 300  # borne totale, en laissant marge au timeout final du job
PROBA_MIN = 0.48
PROBA_MAX = 0.78
MIN_SAMPLE = 4

try:
    from google import genai
    from google.genai import types as genai_types
    from google.genai.errors import APIError as GeminiAPIError
    import httpx
except ImportError:
    print("[analyze] google-genai not installed — no Gemini picks will be published")
    genai = None
    genai_types = None
    GeminiAPIError = None
    httpx = None


def get_client():
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key or genai is None:
        print("[analyze] GEMINI_API_KEY missing or SDK absent — no Gemini picks will be published")
        return None
    # Une seule couche de retries, contrôlée ci-dessous; le SDK ne réessaie pas.
    http_options = genai_types.HttpOptions(
        timeout=REQUEST_TIMEOUT_MS,
        retry_options=genai_types.HttpRetryOptions(attempts=1),
    )
    return genai.Client(api_key=api_key, http_options=http_options)


def fmt_form(form):
    if not form:
        return None
    return {
        "last5": form.get("last5String"),
        "record": f"{form.get('wins', 0)}W-{form.get('draws', 0)}D-{form.get('losses', 0)}L",
        "goals_for": form.get("goalsFor"),
        "goals_against": form.get("goalsAgainst"),
        "btts_rate": form.get("bttsRate"),
        "over25_rate": form.get("over25Rate"),
        "sample_size": form.get("count"),
        "corners_avg": form.get("cornersForAvg"),
        "corners_sample": form.get("cornersSample", 0),
        "cards_avg": form.get("cardsForAvg"),
        "cards_sample": form.get("cardsSample", 0),
        "yellow_cards_avg": form.get("yellowCardsForAvg"),
        "red_cards_avg": form.get("redCardsForAvg"),
        "player_scorers": form.get("playerScorers") or [],
    }


def build_match_payload(m: dict, idx: int) -> dict:
    """Paquet de faits observés. Aucun taux ou marché ne doit être inventé."""
    form_home = fmt_form(m.get("formHome") or (m.get("analysis") or {}).get("homeForm"))
    form_away = fmt_form(m.get("formAway") or (m.get("analysis") or {}).get("awayForm"))
    odds = m.get("odds") or {}
    return {
        "id": idx,
        "match": m.get("match") or f"{m.get('home')} vs {m.get('away')}",
        "league": m.get("league"),
        "date": m.get("date"),
        "home": m.get("home"),
        "away": m.get("away"),
        "sample_home": m.get("matchCountHome") or m.get("sampleHome"),
        "sample_away": m.get("matchCountAway") or m.get("sampleAway"),
        "data_quality": m.get("dataQuality"),
        "form_home": form_home,
        "form_away": form_away,
        "recent_scores_home": m.get("last5Home") or [],
        "recent_scores_away": m.get("last5Away") or [],
        "goals_avg_home": m.get("xgHome") if m.get("xgHome") is not None else m.get("homeLambda"),
        "goals_avg_away": m.get("xgAway") if m.get("xgAway") is not None else m.get("awayLambda"),
        "empirical_btts": m.get("empiricalBttsRate", m.get("bttsProb")),
        "empirical_over25": m.get("empiricalOver25Rate", m.get("over25Prob")),
        "formBTTS": m.get("formBTTS"),
        "standings_home": m.get("standingsHome"),
        "standings_away": m.get("standingsAway"),
        "odds": {
            "provider": odds.get("provider"),
            "home": odds.get("home"),
            "draw": odds.get("draw"),
            "away": odds.get("away"),
            "over25": odds.get("over25"),
            "under25": odds.get("under25"),
        } if odds else None,
    }


def build_batch_prompt(matches: list, id_offset: int = 0) -> str:
    payload = [build_match_payload(m, id_offset + i) for i, m in enumerate(matches)]
    return f"""Tu es analyste football de BTTSPredict. Tu dois produire une analyse de marché fondée sur les faits fournis.
Les données proviennent des calendriers et résumés ESPN. Les champs absents sont INCONNUS : ne les remplace jamais par une moyenne inventée.
Il n'y a pas de modèle Poisson ni de xG fournisseur dans ce paquet. Les moyennes de buts sont des buts observés, pas des expected goals.

# MATCHS ET DONNÉES
{json.dumps(payload, ensure_ascii=False, indent=2)}

# MÉTHODE OBLIGATOIRE — DANS CET ORDRE, POUR CHAQUE MATCH
Tu es un analyste quantitatif, pas un commentateur. Aucun récit, aucune réputation d'équipe, aucun souvenir de ta mémoire d'entraînement ne doit influencer une probabilité. Seuls les chiffres du paquet comptent.
1. TAUX DE BASE D'ABORD : pars de empirical_btts / empirical_over25. Ce sont des fréquences observées sur petit échantillon : rétrécis-les vers 0.50 d'autant plus que l'échantillon est petit (sample_home/sample_away et sample_size des formes). Un taux de 0.80 sur 5 matchs ne vaut jamais 0.80 de probabilité réelle ; un taux identique sur un échantillon plus grand pèse davantage. Ne dépasse jamais le taux empirique du choix retenu sans raison chiffrée explicite dans primary_reasons.
2. COTES = SIGNAL DE MARCHÉ, PAS VÉRITÉ : si odds.over25 ET odds.under25 sont présents, calcule la probabilité implicite sans marge : (1/over25) / ((1/over25) + (1/under25)). Compare-la à ton estimation. Si l'écart dépasse 0.12, tu dois soit rapprocher ton estimation du marché, soit ABSTAIN : le marché intègre des informations (compositions, absences) absentes de ce paquet. Si seule odds.over25 est présente, 1/over25 est une borne haute (marge incluse) : ne la traite jamais comme une probabilité exacte. Les cotes 1X2 servent uniquement à juger l'équilibre du match (favori écrasant = risque de match fermé ou à sens unique pour BTTS), jamais à déduire directement BTTS/Over.
3. ATTAQUE CONTRE DÉFENSE, JAMAIS UNE SEULE ÉQUIPE : pour BTTS, croise goals_for de chaque équipe avec goals_against de l'adversaire et les recent_scores des deux côtés. Une équipe qui marque souvent contre des défenses faibles ne prouve rien si l'adversaire encaisse peu. Pour Over 2,5, additionne les moyennes de buts observées des deux équipes (goals_avg_home + goals_avg_away) et confronte le total au seuil de 3 buts : un total attendu proche de 2.5 impose une probabilité proche de 0.50, donc prudence ou ABSTAIN.
4. COHÉRENCE INTER-MARCHÉS OBLIGATOIRE : BTTS Yes + Over 2,5 No implique un score 1-1 ou 2-1/1-2 serré ; BTTS No + Over 2,5 Yes implique un 3-0/0-3 ou plus. Vérifie que tes deux décisions, team_goals et exact_score racontent le même match. En cas d'incohérence, corrige le marché le moins étayé ou passe-le en ABSTAIN. Ne publie jamais deux décisions qui se contredisent.
5. DISCIPLINE D'ABSTENTION : ABSTAIN est une bonne réponse, pas un échec. Abstention obligatoire si : échantillon insuffisant, taux empirique absent, signaux contradictoires de force comparable (attaque forte contre défense forte sans autre élément), ou probabilité estimée entre 0.48 et 0.53 sans signal de marché concordant. Ne force jamais un pick pour remplir la grille : un match sans pick vaut mieux qu'un pick coin-flip.
6. CALIBRATION : tes probabilités seront mesurées contre les résultats réels. 0.70 doit gagner environ 7 fois sur 10, ni 5 ni 9. Évite les valeurs rondes systématiques (0.60/0.70 partout) : utilise la granularité réelle de ton estimation (0.57, 0.63, 0.68...). "confidence" suit l'écart à 0.50 ET la taille d'échantillon : high exige probabilité >= 0.65, échantillons >= {MIN_SAMPLE} des deux côtés et aucun signal contraire fort ; sinon medium ou low.
7. PREUVES CHIFFRÉES : dans tous les textes publics (primary_reasons, risks, key_fact, analysis_fr/en, form_summary_fr/en et raisons des marchés complémentaires), ne cite jamais un nom de champ technique du paquet (par exemple btts_rate, empirical_btts, empirical_over25, over25_rate, goals_for) : écris le libellé humain (« taux BTTS observé », « observed BTTS rate »). chaque primary_reason cite au moins un chiffre exact du paquet (taux, moyenne, score récent, cote). Interdits : "en grande forme", "match ouvert", "défense fragile" sans le chiffre qui le prouve. Chaque risk nomme le scénario concret qui ferait perdre le pick (ex. "l'équipe extérieure n'a pas marqué lors de 3 de ses 5 derniers matchs listés"). key_fact = le fait chiffré le plus décisif, en une phrase.
8. AUTO-CONTRÔLE AVANT RÉPONSE : relis chaque match : probabilité dans [{PROBA_MIN}, {PROBA_MAX}], écart au taux empirique du choix <= 0.15, cohérence BTTS/Over/team_goals/exact_score, aucun chiffre absent du paquet, aucun joueur hors player_scorers, JSON strict. Toute violation = corrige ou ABSTAIN avant d'émettre.

# MARCHÉS PRINCIPAUX — DEUX DÉCISIONS INDÉPENDANTES
Pour les deux marchés principaux, la probabilité doit être comprise entre {PROBA_MIN} et {PROBA_MAX}.
Pour chaque match, évalue :
A) BTTS : les deux équipes marquent
B) OVER_25 : au moins 3 buts au total
Chaque marché peut être pick ou ABSTAIN indépendamment.
"probability" est toujours la probabilité du choix retenu : pour "No", compare à 1 - taux empirique ; pour "Yes", compare au taux empirique. La validation serveur rejette tout écart supérieur à 0.15 ou toute donnée empirique absente.

# ANALYSE COMPLÉMENTAIRE — À PRODUIRE SEULEMENT SI LES DONNÉES LE PERMETTENT
Dans chaque objet match, ajoute un objet "extended_markets" commun aux deux décisions :
1. "team_goals": pour chaque équipe, évalue Over/Under 0.5, 1.5 et 2.5 buts. Utilise la forme offensive de cette équipe ET les buts encaissés par l'adversaire. Les lignes doivent être des nombres (0.5, 1.5, 2.5). Si l'échantillon d'une équipe est inférieur à {MIN_SAMPLE}, renvoie null pour ses marchés.
2. "corners": un choix pour l'équipe domicile, l'équipe extérieure et le total du match. N'utilise ces marchés que si corners_avg et corners_sample sont présents pour les deux équipes et que chaque échantillon est >= 3. Les lignes possibles sont 2.5, 3.5, 4.5 par équipe et 8.5, 9.5, 10.5 au total. Ne transforme jamais les buts ou la possession en corners.
3. "cards": un choix pour l'équipe domicile, l'équipe extérieure et le total. N'utilise ces marchés que si cards_avg et cards_sample sont présents pour les deux équipes et que chaque échantillon est >= 3. Les lignes possibles sont 0.5, 1.5, 2.5 par équipe et 2.5, 3.5, 4.5 au total. Les valeurs fournies sont cartons jaunes + rouges, pas des points de pénalité.
4. "possible_scorers": au maximum un buteur par équipe, choisi EXCLUSIVEMENT parmi form_home.player_scorers et form_away.player_scorers. Le candidat doit avoir marqué au moins 2 buts observés dans les matchs récents listés. Si aucun joueur ne remplit cette condition, renvoie une liste vide. Ne propose jamais un joueur connu de mémoire, un titulaire supposé ou un joueur absent des données.
5. "exact_score": un score indicatif (ex. "2-1") uniquement si les deux équipes ont au moins {MIN_SAMPLE} matchs récents. Ce n'est pas un marché garanti : indique une probabilité prudente et une raison liée aux moyennes de buts observées. Sinon null.

Chaque prédiction complémentaire non nulle contient :
- "selection": "Over" ou "Under" (pour un buteur, "Anytime scorer")
- "line": nombre ou null
- "probability": nombre entre 0.40 et 0.90
- "confidence": "low", "medium" ou "high"
- "reason": une phrase courte reposant sur les données fournies
- "sample_size": taille de l'échantillon réellement disponible

Pour les buteurs :
- "name", "team", "goals_recent", "matches_with_goal", "probability", "confidence", "reason".
Pour le score exact :
- "score", "probability", "confidence", "reason".

# FORMAT JSON STRICT
Retourne un tableau JSON. Un objet par match avec "id", "decisions" (exactement deux décisions) et "extended_markets".
Chaque décision contient market, selection, probability, confidence, primary_reasons (2 à 4), risks (1 à 2), key_fact, analysis_fr (3 à 5 phrases), analysis_en, form_summary_fr et form_summary_en.
Si un marché principal est ABSTAIN, selection et probability sont null.
Dans extended_markets, utilise null ou [] quand les données ne suffisent pas. N'invente jamais de lignes ou de chiffres.

Exemple de structure :
[
  {{
    "id": 0,
    "decisions": [
      {{"market":"BTTS","selection":"Yes","probability":0.62,"confidence":"medium","primary_reasons":["..."],"risks":["..."],"key_fact":"...","analysis_fr":"...","analysis_en":"...","form_summary_fr":"...","form_summary_en":"..."}},
      {{"market":"OVER_25","selection":"No","probability":0.54,"confidence":"medium","primary_reasons":["..."],"risks":["..."],"key_fact":"...","analysis_fr":"...","analysis_en":"...","form_summary_fr":"...","form_summary_en":"..."}}
    ],
    "extended_markets": {{
      "team_goals": {{"home":{{"over_1_5":{{"selection":"Over","line":1.5,"probability":0.61,"confidence":"medium","reason":"...","sample_size":5}}}},"away":null}},
      "corners": {{"home":null,"away":null,"total":null}},
      "cards": {{"home":null,"away":null,"total":null}},
      "possible_scorers": [],
      "exact_score": null
    }}
  }}
]

# GARDE-FOUS
- N'invente AUCUNE statistique : si un champ manque, ABSTAIN pour le marché concerné.
- N'invente aucune blessure, composition, statistique, cote, H2H ou source absente.
- Les taux empiriques sont des fréquences observées, pas des probabilités garanties.
- N'assimile pas moyenne de buts à xG.
- Les marchés complémentaires ne doivent jamais modifier ou justifier artificiellement BTTS/OVER_25.
- N'invente pas de buteur, corners ou cartons si les données sont nulles, incomplètes ou issues d'un autre marché.
- N'écris pas de pourcentage de confiance dans l'analyse si aucune probabilité calibrée n'est disponible.
- Réponds UNIQUEMENT un tableau JSON valide, sans Markdown ni texte autour.
"""



def clamp_proba(p) -> float | None:
    """Reject out-of-policy probabilities; never silently clip model confidence."""
    try:
        value = float(p)
    except (TypeError, ValueError):
        return None
    if not PROBA_MIN <= value <= PROBA_MAX:
        return None
    return round(value, 4)


def selection_to_fr(sel) -> str | None:
    if sel is None:
        return None
    s = str(sel).strip().lower()
    if s in ("yes", "oui", "true", "1"):
        return "Oui"
    if s in ("no", "non", "false", "0"):
        return "Non"
    return None


def sample_ok(m: dict) -> bool:
    sh = m.get("matchCountHome")
    sa = m.get("matchCountAway")
    if sh is None:
        sh = m.get("sampleHome")
    if sa is None:
        sa = m.get("sampleAway")
    if sh is None or sa is None:
        return False
    try:
        sh, sa = int(sh), int(sa)
    except (TypeError, ValueError):
        return False
    return sh >= MIN_SAMPLE and sa >= MIN_SAMPLE


def _valid_extended_probability(value) -> float | None:
    try:
        probability = float(value)
    except (TypeError, ValueError):
        return None
    if not 0.40 <= probability <= 0.90:
        return None
    return round(probability, 4)


def _clean_extended_pick(raw, allowed_selections, allowed_lines, sample_size):
    if not isinstance(raw, dict):
        return None
    selection = str(raw.get("selection") or "").strip().title()
    if selection not in allowed_selections:
        return None
    probability = _valid_extended_probability(raw.get("probability"))
    if probability is None:
        return None
    line = raw.get("line")
    if line is not None:
        try:
            line = float(line)
        except (TypeError, ValueError):
            return None
        if allowed_lines is not None and line not in allowed_lines:
            return None
    elif allowed_lines is not None:
        return None
    reason = raw.get("reason")
    if not isinstance(reason, str) or not reason.strip():
        return None
    confidence = str(raw.get("confidence") or "medium").lower()
    if confidence not in ("low", "medium", "high"):
        confidence = "medium"
    return {
        "selection": selection, "line": line, "probability": probability,
        "confidence": confidence, "reason": reason.strip()[:220], "sample_size": int(sample_size),
    }


def sanitize_extended_markets(match: dict, raw) -> dict | None:
    """Accept extra-market picks only when matching ESPN evidence exists."""
    if not isinstance(raw, dict):
        return None
    home_form = match.get("formHome") if isinstance(match.get("formHome"), dict) else {}
    away_form = match.get("formAway") if isinstance(match.get("formAway"), dict) else {}
    result = {}

    team_goals = raw.get("team_goals") if isinstance(raw.get("team_goals"), dict) else {}
    clean_team_goals = {}
    for side, form in (("home", home_form), ("away", away_form)):
        try:
            sample = int(form.get("count") or 0)
        except (TypeError, ValueError):
            sample = 0
        opponent_form = away_form if side == "home" else home_form
        if sample < MIN_SAMPLE or not isinstance(form.get("goalsFor"), (int, float)) or not isinstance(opponent_form.get("goalsAgainst"), (int, float)):
            continue
        side_raw = team_goals.get(side) if isinstance(team_goals.get(side), dict) else {}
        clean_side = {}
        for key, line in (("over_0_5", 0.5), ("over_1_5", 1.5), ("over_2_5", 2.5)):
            pick = _clean_extended_pick(side_raw.get(key), {"Over", "Under"}, {line}, sample)
            if pick:
                clean_side[key] = pick
        if clean_side:
            clean_team_goals[side] = clean_side
    if clean_team_goals:
        result["team_goals"] = clean_team_goals

    corners_raw = raw.get("corners") if isinstance(raw.get("corners"), dict) else {}
    clean_corners = {}
    for side, form in (("home", home_form), ("away", away_form)):
        try:
            sample = int(form.get("cornersSample") or 0)
        except (TypeError, ValueError):
            sample = 0
        if sample < 3 or not isinstance(form.get("cornersForAvg"), (int, float)):
            continue
        pick = _clean_extended_pick(corners_raw.get(side), {"Over", "Under"}, {2.5, 3.5, 4.5}, sample)
        if pick:
            clean_corners[side] = pick
    try:
        total_corner_sample = min(int(home_form.get("cornersSample") or 0), int(away_form.get("cornersSample") or 0))
    except (TypeError, ValueError):
        total_corner_sample = 0
    if total_corner_sample >= 3 and isinstance(home_form.get("cornersForAvg"), (int, float)) and isinstance(away_form.get("cornersForAvg"), (int, float)):
        pick = _clean_extended_pick(corners_raw.get("total"), {"Over", "Under"}, {8.5, 9.5, 10.5}, total_corner_sample)
        if pick:
            clean_corners["total"] = pick
    if clean_corners:
        result["corners"] = clean_corners

    cards_raw = raw.get("cards") if isinstance(raw.get("cards"), dict) else {}
    clean_cards = {}
    for side, form in (("home", home_form), ("away", away_form)):
        try:
            sample = int(form.get("cardsSample") or 0)
        except (TypeError, ValueError):
            sample = 0
        if sample < 3 or not isinstance(form.get("cardsForAvg"), (int, float)):
            continue
        pick = _clean_extended_pick(cards_raw.get(side), {"Over", "Under"}, {0.5, 1.5, 2.5}, sample)
        if pick:
            clean_cards[side] = pick
    try:
        total_card_sample = min(int(home_form.get("cardsSample") or 0), int(away_form.get("cardsSample") or 0))
    except (TypeError, ValueError):
        total_card_sample = 0
    if total_card_sample >= 3 and isinstance(home_form.get("cardsForAvg"), (int, float)) and isinstance(away_form.get("cardsForAvg"), (int, float)):
        pick = _clean_extended_pick(cards_raw.get("total"), {"Over", "Under"}, {2.5, 3.5, 4.5}, total_card_sample)
        if pick:
            clean_cards["total"] = pick
    if clean_cards:
        result["cards"] = clean_cards

    candidates = []
    for form, team_name in ((home_form, match.get("home")), (away_form, match.get("away"))):
        for player in form.get("playerScorers") or []:
            if not isinstance(player, dict) or not isinstance(player.get("name"), str):
                continue
            try:
                goals = int(player.get("goals") or 0)
                appearances = int(player.get("matchesWithGoal") or 0)
            except (TypeError, ValueError):
                continue
            if goals >= 2:
                candidates.append((player["name"].strip(), str(team_name or ""), goals, appearances))
    scorer_picks = raw.get("possible_scorers") if isinstance(raw.get("possible_scorers"), list) else []
    clean_scorers = []
    used_players = set()
    for item in scorer_picks:
        if not isinstance(item, dict):
            continue
        name = str(item.get("name") or "").strip()
        team = str(item.get("team") or "").strip()
        candidate = next((row for row in candidates if row[0].casefold() == name.casefold() and row[1].casefold() == team.casefold()), None)
        if not candidate or name.casefold() in used_players:
            continue
        probability = _valid_extended_probability(item.get("probability"))
        reason = item.get("reason")
        if probability is None or not isinstance(reason, str) or not reason.strip():
            continue
        confidence = str(item.get("confidence") or "medium").lower()
        if confidence not in ("low", "medium", "high"):
            confidence = "medium"
        clean_scorers.append({
            "name": candidate[0], "team": candidate[1], "goals_recent": candidate[2],
            "matches_with_goal": candidate[3], "lineup_confirmed": False, "selection": "Anytime scorer",
            "probability": probability, "confidence": confidence, "reason": reason.strip()[:220],
        })
        used_players.add(name.casefold())
        if len(clean_scorers) == 2:
            break
    if clean_scorers:
        result["possible_scorers"] = clean_scorers

    exact_raw = raw.get("exact_score")
    try:
        home_sample = int(home_form.get("count") or 0)
        away_sample = int(away_form.get("count") or 0)
    except (TypeError, ValueError):
        home_sample = away_sample = 0
    if (
        isinstance(exact_raw, dict) and home_sample >= MIN_SAMPLE and away_sample >= MIN_SAMPLE
        and isinstance(home_form.get("goalsFor"), (int, float))
        and isinstance(away_form.get("goalsFor"), (int, float))
        and isinstance(home_form.get("goalsAgainst"), (int, float))
        and isinstance(away_form.get("goalsAgainst"), (int, float))
    ):
        score = str(exact_raw.get("score") or "").strip()
        probability = _valid_extended_probability(exact_raw.get("probability"))
        reason = exact_raw.get("reason")
        if re.fullmatch(r"\d{1,2}-\d{1,2}", score) and probability is not None and isinstance(reason, str) and reason.strip():
            confidence = str(exact_raw.get("confidence") or "medium").lower()
            if confidence not in ("low", "medium", "high"):
                confidence = "medium"
            result["exact_score"] = {
                "score": score, "probability": probability, "confidence": confidence,
                "reason": reason.strip()[:220], "sample_size": min(home_sample, away_sample),
            }
    return result or None


def mark_no_gemini_pick(match: dict) -> None:
    """Clear every current pick and mark an honest abstention before API calls."""
    if match.get("empiricalBttsRate") is None and match.get("bttsProb") is not None:
        match["empiricalBttsRate"] = match["bttsProb"]
    if match.get("empiricalOver25Rate") is None and match.get("over25Prob") is not None:
        match["empiricalOver25Rate"] = match["over25Prob"]

    pick_fields = (
        "prediction", "proba", "confidence", "predictions", "bttsProb", "over25Prob",
        "bttsProbDisplay", "over25ProbDisplay", "estimatedCote", "estimatedCoteOver",
        "estimatedCoteBTTS", "ai_source", "ai_model", "ai_response_status",
        "ai_market", "ai_abstain", "modelEngine",
        "ai_confidence", "ai_key_fact", "ai_key_fact_en", "ai_analysis", "ai_analysis_en",
        "ai_form_summary", "ai_form_summary_en", "ai_reasons", "ai_risks", "ai_exact_score",
        "exact_score_prob", "ai_btts_view", "ai_over25_view", "ai_btts_prob",
        "ai_over25_prob", "ai_winner", "ai_winner_prob", "winner", "winner_prob",
        "team_over15", "ai_team_over15", "double_chance", "ai_double_chance",
        "ai_main_prediction", "ai_risk", "ai_odds_insight", "ai_absences", "ai_absences_en", "ai_extended_markets", "ai_extended_markets_version", "ai_prompt_version",
    )
    for field in pick_fields:
        match.pop(field, None)
    match["ai_abstain"] = True
    match["ai_market"] = "ABSTAIN"


def coherence_weak_market(rows: list) -> str | None:
    """Matrice de cohérence BTTS x Over 2,5 (garde-fou serveur).

    BTTS Oui fort + Over Non fort implique un 1-1 quasi certain ; BTTS Non
    fort + Over Oui fort implique un 3-0/0-3 quasi certain. Si les deux
    décisions publiables dépassent 0,68 dans ces sens opposés, le marché le
    moins probable est retiré (abstention), l'autre reste publiable.
    Retourne le marché à retirer, ou None si l'ensemble est cohérent.
    """
    picks = {}
    for row in rows:
        if row.get("ai_response_status") == "pick":
            picks[row.get("ai_market")] = row
    btts = picks.get("BTTS")
    over = picks.get("OVER_25")
    if not btts or not over:
        return None
    try:
        btts_p = float(btts.get("proba"))
        over_p = float(over.get("proba"))
    except (TypeError, ValueError):
        return None
    opposed = (
        (btts.get("prediction") == "Oui" and over.get("prediction") == "Non")
        or (btts.get("prediction") == "Non" and over.get("prediction") == "Oui")
    )
    if opposed and btts_p >= 0.68 and over_p >= 0.68:
        return "BTTS" if btts_p <= over_p else "OVER_25"
    return None


def apply_analysis(match: dict, item: dict) -> bool:
    """Applique une réponse Gemini structurée; seul un pick valide est publiable."""
    if not isinstance(item, dict) or item.get("id") is None:
        return False

    mark_no_gemini_pick(match)
    extended_markets = sanitize_extended_markets(match, item.get("extended_markets"))
    match["ai_extended_markets_version"] = PROMPT_VERSION
    if extended_markets:
        match["ai_extended_markets"] = extended_markets

    market = str(item.get("market") or "").strip().upper().replace("OVER25", "OVER_25")
    selection = selection_to_fr(item.get("selection"))
    proba = clamp_proba(item.get("probability"))
    explicit_abstention = market == "ABSTAIN" and "selection" in item and item["selection"] is None
    valid_market = market in ("BTTS", "OVER_25")
    valid_selection = selection in ("Oui", "Non")
    if not explicit_abstention and not (valid_market and valid_selection):
        return False
    response_status = "abstain" if explicit_abstention else "pick"
    empirical_key = "empiricalBttsRate" if market == "BTTS" else "empiricalOver25Rate"
    legacy_empirical_key = "bttsProb" if market == "BTTS" else "over25Prob"
    empirical_rate = match.get(empirical_key)
    if empirical_rate is None:
        empirical_rate = match.get(legacy_empirical_key)
    try:
        empirical_rate = float(empirical_rate)
    except (TypeError, ValueError):
        empirical_rate = None
    expected_selection_rate = None
    if empirical_rate is not None and 0 <= empirical_rate <= 1:
        expected_selection_rate = empirical_rate if selection == "Oui" else 1 - empirical_rate
    if not explicit_abstention and (
        proba is None or not sample_ok(match) or expected_selection_rate is None
        or abs(proba - expected_selection_rate) > 0.15
    ):
        response_status = "rejected"
    # Données faibles : une probabilité proche du pile ou face (< 0,54) n'est
    # publiable que si le marché Over/Under sans marge la confirme (écart
    # <= 0,06). Sinon abstention forcée côté serveur, jamais de pick coin-flip.
    if response_status == "pick" and proba is not None and proba < 0.54:
        odds = match.get("odds") or {}
        market_p = None
        try:
            over_odds = float(odds.get("over25"))
            under_odds = float(odds.get("under25"))
            if over_odds > 1 and under_odds > 1:
                implied_over = (1 / over_odds) / ((1 / over_odds) + (1 / under_odds))
                if market == "OVER_25":
                    market_p = implied_over if selection == "Oui" else 1 - implied_over
        except (TypeError, ValueError):
            market_p = None
        if market_p is None or abs(proba - market_p) > 0.06:
            response_status = "rejected"

    confidence = str(item.get("confidence") or "medium").lower()
    if confidence not in ("low", "medium", "high"):
        confidence = "medium"

    # Textes
    for src, dst in (
        ("key_fact", "ai_key_fact"),
        ("analysis_fr", "ai_analysis"),
        ("analysis_en", "ai_analysis_en"),
        ("form_summary_fr", "ai_form_summary"),
        ("form_summary_en", "ai_form_summary_en"),
    ):
        val = item.get(src)
        if isinstance(val, str) and val.strip():
            match[dst] = val.strip()
    if item.get("key_fact") and not match.get("ai_key_fact_en"):
        # optional en key fact
        pass
    if isinstance(item.get("analysis_en"), str):
        match["ai_analysis_en"] = item["analysis_en"].strip()

    reasons = item.get("primary_reasons") if isinstance(item.get("primary_reasons"), list) else []
    risks = item.get("risks") if isinstance(item.get("risks"), list) else []
    match["ai_reasons"] = [str(r) for r in reasons[:4] if r]
    match["ai_risks"] = [str(r) for r in risks[:3] if r]
    match["ai_confidence"] = confidence
    match["modelEngine"] = "gemini-stats-v1"
    match["ai_source"] = "gemini-stats-v1"
    match["ai_model"] = MODEL_NAME
    match["ai_prompt_version"] = PROMPT_VERSION
    match["ai_response_status"] = response_status
    if response_status != "pick":
        match["ai_abstain"] = True
        match["ai_market"] = "ABSTAIN"
        return True

    match["ai_abstain"] = False
    match["ai_market"] = market

    conf_pct = int(round(proba * 100))

    def upsert_pred(typ: str, sel: str, p: float):
        preds = match.get("predictions")
        if not isinstance(preds, list):
            preds = []
            match["predictions"] = preds
        row = next((x for x in preds if str(x.get("type", "")).upper().startswith(typ[:4])), None)
        payload = {
            "type": "BTTS" if typ == "BTTS" else "Over 2.5",
            "prediction": sel,
            "confidence": conf_pct,
            "proba": p,
            "modelEngine": MODEL_NAME,
        }
        if typ == "BTTS":
            payload["bttsProb"] = p
        else:
            payload["over25Prob"] = p
        if row:
            row.update(payload)
        else:
            preds.append(payload)

    if market == "BTTS":
        upsert_pred("BTTS", selection, proba)
        match["bttsProb"] = proba
        match["type"] = "BTTS"
        match["prediction"] = selection
        match["proba"] = proba
        match["confidence"] = conf_pct

    if market == "OVER_25":
        upsert_pred("OVER", selection, proba)
        match["over25Prob"] = proba
        match["type"] = "Over 2.5"
        match["prediction"] = selection
        match["proba"] = proba
        match["confidence"] = int(round(proba * 100))

    return True


def _http_status_code(error: Exception) -> int | None:
    """Read the SDK's structured APIError.code; never infer status from text."""
    if GeminiAPIError is not None and isinstance(error, GeminiAPIError):
        code = error.code
    else:
        code = getattr(error, "code", None)
    if code is None:
        response = getattr(error, "response", None)
        code = getattr(response, "status_code", None)
    try:
        code = int(code)
    except (TypeError, ValueError):
        return None
    return code if 100 <= code <= 599 else None


def _is_retryable_error(error: Exception) -> bool:
    code = _http_status_code(error)
    if code in RETRYABLE_HTTP_CODES:
        return True
    if httpx is not None and isinstance(error, (httpx.TimeoutException, httpx.ConnectError)):
        return True
    return False


def _parse_retry_after(value, allow_http_date: bool = False) -> float | None:
    if isinstance(value, bool) or value is None:
        return None
    if isinstance(value, (int, float)):
        return max(0.0, float(value))
    text = str(value).strip()
    if not text:
        return None
    try:
        return max(0.0, float(text))
    except ValueError:
        duration = re.fullmatch(r"(\d+(?:\.\d+)?)s", text, re.IGNORECASE)
        if duration:
            return max(0.0, float(duration.group(1)))
    if allow_http_date:
        try:
            retry_at = parsedate_to_datetime(text)
            if retry_at.tzinfo is None:
                retry_at = retry_at.replace(tzinfo=timezone.utc)
            return max(0.0, retry_at.timestamp() - time.time())
        except (TypeError, ValueError, OverflowError):
            pass
    return None


def _provider_retry_after_seconds(error: Exception) -> float | None:
    response = getattr(error, "response", None)
    headers = getattr(response, "headers", None)
    if headers is not None:
        try:
            delay = _parse_retry_after(headers.get("Retry-After"), allow_http_date=True)
        except (AttributeError, TypeError):
            delay = None
        if delay is not None:
            return delay

    details = getattr(error, "details", None)
    if not isinstance(details, dict):
        return None
    error_details = details.get("error", details)
    if not isinstance(error_details, dict):
        return None
    candidates = [error_details.get("retryDelay")]
    entries = error_details.get("details", [])
    if isinstance(entries, list):
        for entry in entries:
            if isinstance(entry, dict):
                candidates.append(entry.get("retryDelay"))
    for candidate in candidates:
        delay = _parse_retry_after(candidate)
        if delay is not None:
            return delay
    return None


def _retry_delay_seconds(retry_index: int, error: Exception) -> float:
    code = _http_status_code(error)
    base = RETRY_BASE_DELAY_S * (2 ** max(0, retry_index))
    if code == 429:
        base = max(base, RATE_LIMIT_BASE_DELAY_S * (2 ** max(0, retry_index)))
    elif code in (503, 504):
        # Surcharge fournisseur: backoff plus long que les 500 génériques, toujours plafonné.
        base = max(base, OVERLOAD_BASE_DELAY_S * (2 ** max(0, retry_index)))
    provider_delay = _provider_retry_after_seconds(error)
    if provider_delay is not None:
        base = max(base, provider_delay)
    base = min(RETRY_MAX_DELAY_S, max(0.0, base))
    jitter_limit = min(RETRY_JITTER_MAX_S, base * RETRY_JITTER_FRACTION)
    jitter = random.uniform(0.0, jitter_limit) if jitter_limit > 0 else 0.0
    return min(RETRY_MAX_DELAY_S, base + jitter)


def _call_gemini_chunk(
    client, matches: list, id_offset: int, provider_errors: list[tuple[str, int | None]] | None = None
) -> list:
    prompt = build_batch_prompt(matches, id_offset=id_offset)
    if client is None:
        return []

    for model_name in MODELS_TO_TRY:
        print(f"[analyze] model={model_name} chunk {id_offset+1}-{id_offset+len(matches)}")
        for attempt in range(MAX_RETRIES + 1):
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                    config={
                        "response_mime_type": "application/json",
                        "temperature": 0.1,  # calibration : réponses stables, pas de créativité
                        "max_output_tokens": MAX_OUTPUT_TOKENS,
                    },
                )
            except Exception as e:
                code = _http_status_code(e)
                label = f"HTTP {code}" if code is not None else type(e).__name__
                print(f"[analyze] error attempt {attempt+1}: {label}")
                if provider_errors is not None:
                    provider_errors.append((model_name, code))
                if code == 404:
                    print(f"[analyze] model/endpoint not found (404); verify exact model ID {model_name}; no retry")
                    break
                if code == 429:
                    print("[analyze] rate limit/quota response (429); check project quota and Retry-After")
                elif code == 503:
                    print("[analyze] service overloaded (503); bounded retry only")
                if not _is_retryable_error(e):
                    if code is None:
                        print("[analyze] non-retryable error; fixture remains a no-pick abstention")
                    else:
                        print(f"[analyze] non-retryable HTTP {code}; fixture remains a no-pick abstention")
                    break
                if attempt >= MAX_RETRIES:
                    print(
                        f"[analyze] transient HTTP {code}; retries exhausted "
                        f"after {attempt + 1} attempts"
                    )
                    break
                delay = _retry_delay_seconds(attempt, e)
                print(
                    f"[analyze] retrying transient HTTP {code} in {delay:.2f}s "
                    f"(attempt {attempt + 2}/{MAX_RETRIES + 1})"
                )
                time.sleep(delay)
                continue

            response_id = getattr(response, "response_id", None) or getattr(response, "responseId", None)
            usage = getattr(response, "usage_metadata", None) or getattr(response, "usageMetadata", None)
            sdk_http = getattr(response, "sdk_http_response", None) or getattr(response, "sdkHttpResponse", None)
            headers = getattr(sdk_http, "headers", None)
            server_timing = None
            if headers is not None:
                try:
                    server_timing = headers.get("server-timing") or headers.get("Server-Timing")
                except (AttributeError, TypeError):
                    server_timing = None
            if response_id or usage or server_timing:
                def usage_value(name):
                    if isinstance(usage, dict):
                        return usage.get(name)
                    return getattr(usage, name, None) if usage is not None else None
                print(
                    f"[analyze] telemetry response_id={response_id or 'n/a'} "
                    f"prompt_tokens={usage_value('prompt_token_count') or 'n/a'} "
                    f"candidate_tokens={usage_value('candidates_token_count') or 'n/a'} "
                    f"total_tokens={usage_value('total_token_count') or 'n/a'} "
                    f"server_timing={server_timing or 'n/a'}"
                )

            try:
                result = json.loads(response.text or "")
            except json.JSONDecodeError:
                print(f"[analyze] invalid JSON response from {model_name}; no retry")
                return []
            if isinstance(result, list) and result:
                print(f"[analyze] ✅ {len(result)} decisions from {model_name}")
                return result
            print(f"[analyze] unusable response from {model_name}; no retry")
            return []
    return []


def call_gemini_batch(
    client, matches: list, provider_errors: list[tuple[str, int | None]] | None = None
) -> list:
    if provider_errors is None:
        provider_errors = []
    started = time.monotonic()
    out = []
    chunk_starts = list(range(0, len(matches), CHUNK_SIZE))
    for chunk_number, i in enumerate(chunk_starts):
        if time.monotonic() - started >= ENRICH_TIME_BUDGET_S:
            print("[analyze] time budget reached — remaining matches stay no-pick abstentions")
            break
        chunk = matches[i : i + CHUNK_SIZE]
        errors_before_chunk = len(provider_errors)
        try:
            part = _call_gemini_chunk(client, chunk, id_offset=i, provider_errors=provider_errors)
        except Exception as exc:
            # Une erreur locale de lecture/parsing d'un lot ne doit pas effacer les
            # décisions déjà reçues des lots précédents. Le lot courant reste no-pick.
            print(
                f"[analyze] chunk {i+1}-{i+len(chunk)} failed locally "
                f"({type(exc).__name__}); keep earlier responses"
            )
            provider_errors.append((MODELS_TO_TRY[0], _http_status_code(exc)))
            part = []
        expected_ids = set(range(i, i + len(chunk)))
        for item in part:
            if not isinstance(item, dict):
                print(f"[analyze] invalid response item in chunk {i+1}; skip")
                continue
            try:
                response_id = int(item.get("id"))
            except (TypeError, ValueError):
                print(f"[analyze] response item without integer id in chunk {i+1}; skip")
                continue
            if response_id not in expected_ids:
                print(f"[analyze] out-of-chunk Gemini id={response_id}; expected {sorted(expected_ids)}; skip")
                continue
            # Nouveau format: une réponse par fixture, avec deux décisions
            # indépendantes. Compatibilité conservée avec les anciennes réponses
            # à une seule décision (market/selection/probability à la racine).
            decisions = item.get("decisions", item.get("markets"))
            if isinstance(decisions, list):
                for decision in decisions:
                    if isinstance(decision, dict):
                        out.append({**decision, "id": response_id, "extended_markets": item.get("extended_markets")})
            else:
                item["id"] = response_id
                out.append(item)
        chunk_errors = provider_errors[errors_before_chunk:]
        if any(code in {400, 401, 403, 404} for _, code in chunk_errors):
            print("[analyze] permanent API/model error; stop remaining chunks without retrying them")
            break
        if chunk_number < len(chunk_starts) - 1:
            # Cooldown uniquement entre les lots, jamais après le dernier.
            if part:
                time.sleep(1.5)
            else:
                cooldown = 12.0
                print(f"[analyze] chunk empty — cooldown {cooldown:.0f}s before next lot")
                time.sleep(cooldown)
    return out


def save_payload(data: dict, matches: list[dict]) -> None:
    data["free"] = matches
    data["predictions"] = matches
    tmp = PREDICTIONS_FILE.with_suffix(PREDICTIONS_FILE.suffix + ".tmp")
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, PREDICTIONS_FILE)


def main():
    print(f"[analyze] BTTSPredict {PROMPT_VERSION} (no local Poisson or fallback picks)")

    if not PREDICTIONS_FILE.exists():
        print(f"[analyze] {PREDICTIONS_FILE} not found — skip")
        sys.exit(0)

    with open(PREDICTIONS_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)

    free_matches = data.get("free") or data.get("predictions") or []
    if not isinstance(free_matches, list) or not free_matches:
        print("[analyze] no matches")
        return

    # Fail closed before network access. If Gemini times out or the process is
    # interrupted, the workflow still sees a valid no-pick payload, never local picks.
    for match in free_matches:
        if isinstance(match, dict):
            mark_no_gemini_pick(match)
    data["analysisEngine"] = "unavailable"
    save_payload(data, free_matches)

    client = get_client()
    provider_errors: list[tuple[str, int | None]] = []
    response_count = 0
    if client is not None:
        try:
            enrichments = call_gemini_batch(client, free_matches, provider_errors)
        except Exception as exc:  # a provider/SDK failure must not restore local picks
            print(f"[analyze] Gemini batch failed ({type(exc).__name__}); all unmatched fixtures remain abstentions")
            enrichments = []
            provider_errors.append((MODELS_TO_TRY[0], None))

        response_by_index = {}
        duplicate_market_keys = set()
        for item in enrichments:
            if not isinstance(item, dict):
                continue
            try:
                idx = int(item.get("id"))
            except (TypeError, ValueError):
                continue
            if not 0 <= idx < len(free_matches):
                continue
            market = str(item.get("market") or "ABSTAIN").strip().upper().replace("OVER25", "OVER_25")
            key = (idx, market)
            if key in duplicate_market_keys:
                continue
            if idx not in response_by_index:
                response_by_index[idx] = {}
            if market in response_by_index[idx]:
                duplicate_market_keys.add(key)
                response_by_index[idx].pop(market, None)
                print(f"[analyze] duplicate Gemini response id={idx} market={market}; market stays no-pick")
                continue
            response_by_index[idx][market] = item

        published_rows = []
        for idx, decisions in response_by_index.items():
            valid_rows = []
            abstention_rows = []
            for market, item in decisions.items():
                candidate = copy.deepcopy(free_matches[idx])
                if apply_analysis(candidate, item):
                    status = candidate.get("ai_response_status")
                    if status == "pick":
                        valid_rows.append(candidate)
                    elif status == "abstain":
                        abstention_rows.append(candidate)
            weak_market = coherence_weak_market(valid_rows)
            if weak_market:
                valid_rows = [r for r in valid_rows if r.get("ai_market") != weak_market]
                print(f"[analyze] coherence matrix: {weak_market} withdrawn for id={idx} (opposed strong picks)")
            # Publish each verified market as its own row. This preserves the
            # existing strict one-row/one-market schema and archive identity.
            if valid_rows:
                published_rows.extend(valid_rows)
            elif abstention_rows:
                published_rows.append(abstention_rows[0])
            elif not decisions:
                published_rows.append(free_matches[idx])
            if decisions:
                response_count += 1
                print(
                    f"  [{idx+1}] {free_matches[idx].get('match')} → "
                    f"{len(valid_rows)} verified market pick(s)"
                )

        # Fixtures with no provider response remain explicit no-pick rows; the
        # current-feed filter will keep only verified abstentions or picks.
        responded = set(response_by_index)
        published_rows.extend(row for idx, row in enumerate(free_matches) if idx not in responded)
        free_matches = published_rows
        picks = sum(1 for match in free_matches if match.get("ai_response_status") == "pick")
        abstentions = sum(1 for match in free_matches if match.get("ai_response_status") == "abstain")
        rejected = sum(1 for match in free_matches if match.get("ai_response_status") == "rejected")
        no_response = max(0, len(data.get("free") or data.get("predictions") or []) - response_count)
        print(f"[analyze] Gemini responses={response_count}/{len(free_matches)}")
        print(
            f"[analyze] Gemini picks={picks}; explicit abstentions={abstentions}; "
            f"guardrail rejections={rejected}; no valid response={no_response}"
        )
    else:
        print("[analyze] no Gemini client — all fixtures remain no-pick abstentions")
    picks = sum(1 for match in free_matches if match.get("ai_response_status") == "pick")
    abstentions = sum(1 for match in free_matches if match.get("ai_response_status") == "abstain")
    rejected = sum(1 for match in free_matches if match.get("ai_response_status") == "rejected")
    no_response = len(free_matches) - response_count
    if client is None:
        print(f"[analyze] Gemini responses={response_count}/{len(free_matches)}")
        print(
            f"[analyze] Gemini picks={picks}; explicit abstentions={abstentions}; "
            f"guardrail rejections={rejected}; no valid response={no_response}"
        )
    data["analysisEngine"] = "gemini-stats-v1" if response_count > 0 else "unavailable"
    save_payload(data, free_matches)
    print(f"[analyze] saved {PREDICTIONS_FILE}")
    if no_response:
        failed_models = ", ".join(dict.fromkeys(model for model, _ in provider_errors)) or MODEL_NAME
        error_codes = sorted({str(code) for _, code in provider_errors if code is not None})
        code_summary = f"; HTTP codes: {', '.join(error_codes)}" if error_codes else ""
        print(
            f"::warning::Gemini coverage incomplete: {response_count}/{len(free_matches)} candidates "
            f"have a structured Gemini response{code_summary}; fixtures without a verified pick or explicit abstention "
            f"will be excluded from the current public feed. Continuing with verified responses only."
        )
    print("[analyze] done.")


if __name__ == "__main__":
    main()
