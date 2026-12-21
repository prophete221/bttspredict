# Sources gratuites pour améliorer les pronostics Gemini — état 2026-12-20

Objectif : donner à Gemini de meilleurs faits (le prompt v3 de
`enrich_predictions.py` sait déjà exploiter les cotes Over/Under sans marge).
Rien n'est branché sans clé ni décision propriétaire ; ce fichier est la
carte des bonnes adresses, avec limites et licences vérifiées par recherche
le 2026-12-20 (à re-vérifier avant inscription, les quotas changent).

## Déjà en place dans le dépôt
- **ESPN** (calendriers, scores, cotes 1X2 + Over/Under 2,5 quand présentes) :
  source actuelle de `quick-update-predictions.mjs`. Le champ `under25`
  collecté est désormais transmis à Gemini (prompt v3).
- **TheSportsDB** (résultats, secours) : déjà utilisé, clé publique gratuite.
- **Odds-API.io** : déjà utilisé pour les combinés (`update-vip-combos.mjs`).

## À ajouter en priorité (gratuit, utile aux pronostics)
1. **The Odds API** — https://the-odds-api.com
   Plan gratuit Starter : 500 crédits/mois, marchés h2h/totals/BTTS selon
   ligues, 1 crédit par marché et par région. Usage économe : 1 appel par
   ligue et par jour (totals + btts, région eu = 2 crédits) couvre les
   grandes ligues dans le quota. Apporte les cotes BTTS absentes d'ESPN et
   une médiane multi-bookmakers, bien plus fiable qu'un seul book.
2. **API-Football (API-Sports)** — https://www.api-football.com
   Gratuit : 100 requêtes/jour, tous endpoints (compositions, blessures,
   statistiques d'équipe, prédictions). Usage économe : blessures/compos des
   seuls matchs publiés. C'est le chaînon manquant n°1 : Gemini ne connaît
   aujourd'hui ni absents ni compositions.
3. **football-data.org** — https://www.football-data.org
   Gratuit à vie : 12 compétitions, 10 appels/minute, calendriers/classements
   (scores différés, pas de cotes ni stats fines). Bon recoupement
   fixtures/classements des grandes ligues, pas une source de pronostic seule.
4. **OpenLigaDB** — https://api.openligadb.de
   Gratuit sans clé (ODbL, attribution requise) : Bundesliga et coupes
   européennes, résultats/classements/buteurs. Recoupement Allemagne/Europe.

## Backtest et calibration (hors production)
- **football-data.co.uk** — https://football-data.co.uk/data.php
  CSV gratuits résultats + cotes historiques (clôture incluse) depuis les
  années 1990 : idéal pour mesurer la calibration réelle des probabilités.
  ⚠️ Licence du site : usage privé uniquement, interdit en commercial et
  pour produits IA/bots automatisés. Donc : analyse manuelle de calibration
  seulement, jamais branché en production sans autorisation écrite.

## Règles d'intégration quand une source sera branchée
- Jamais de scraping contraire aux conditions d'utilisation (FBref/Understat
  en lecture manuelle seulement, pas d'aspiration automatisée).
- Toute nouvelle donnée entre dans le paquet Gemini avec sa source et sa
  date ; champ absent = inconnu, jamais estimé.
- Priorité d'achat si un jour payant : cotes BTTS multi-books d'abord,
  blessures/compositions ensuite, xG en dernier.

## Comptes créés par le propriétaire (2026-12-20, nuit)
- **Cloudflare** : connecté via Google. Alternative IA retenue si Gemini/Groq
  indisponibles : **Cloudflare Workers AI** (Groq bloqué). Code prêt et testé
  dans `scripts/free-sources.mjs` (`callCloudflareAi`), inactif sans secrets
  `CF_ACCOUNT_ID` + `CF_API_TOKEN`. Même prompt calibré, activation seulement
  après comparaison de calibration et décision propriétaire.
- **football-data.org** : compte créé, clé reçue sur le mail de contact.
  À placer en secret `FOOTBALL_DATA_API_KEY` (jamais dans le dépôt/chat).
  Code prêt : `fetchFootballData`, inactif sans clé.
- **The Odds API** : compte gratuit créé, clé reçue sur le mail de contact.
  À placer en secret `THE_ODDS_API_KEY` (distincte d'`ODDS_API_KEY`).
  Code prêt : `fetchOddsApi` + `summarizeOddsEvent` (médianes multi-books,
  probabilités sans marge Over/Under et BTTS), inactif sans clé.
- Aucun mail lu ni répondu par l'agent : les clés restent dans la boîte du
  propriétaire, qui les placera lui-même en secrets quand il validera.
