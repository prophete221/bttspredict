# MISE À JOUR — 16 DÉCEMBRE 2026 — REFONTE MELBET BTTSPREDICT (EN COURS)

- Source commerciale : réponse écrite du responsable partenaire MelBet reçue par le propriétaire le 16/12/2026.
- Code Bttswin confirmé actif ; le manager indique qu'il fonctionne dans tous les pays où MelBet est présent. Ne pas traduire cela par « tous les pays du monde ».
- Le manager confirme explicitement le Sénégal. MelBet n'accepte actuellement pas le trafic de Côte d'Ivoire et ne travaille pas avec le Royaume-Uni.
- Bonus communiqué : 200 % pour les douze pays détaillés dans la page MelBet. Dépôt minimum, plafond standard et plafond avec code varient par pays.
- Données exactes : Kenya 130 KES / 25 700 KES / 38 550 KES ; Nigeria 455 NGN / 320 000 NGN / 480 000 NGN ; Ouganda 4 400 UGX / 880 000 UGX / 1 320 000 UGX ; Tanzanie 2 780 TZS / 500 000 TZS / 750 000 TZS ; Cameroun 600 XAF / 130 000 XAF / 195 000 XAF ; Ghana 7 GHS / 3 100 GHS / 4 650 GHS ; Maroc 20 MAD / 2 000 MAD / 3 000 MAD ; Guinée 10 000 GNF / 2 000 000 GNF / 3 000 000 GNF ; Éthiopie 50 ETB / 24 100 ETB / 36 150 ETB ; RDC 2 375 CDF / 570 000 CDF / 855 000 CDF ; RCA 600 XAF / 130 000 XAF / 195 000 XAF ; Burundi 1 000 BIF / 1 400 000 BIF / 2 100 000 BIF. Format : dépôt minimum / plafond sans code / plafond avec Bttswin.
- Sénégal : ne pas inventer dépôt minimum ni plafonds. Code confirmé, montants en attente.
- Conditions variables selon pays : devise, wagering, cotes, paris admissibles, durée, retraits, paiements, commissions, vérification. Bonus de bienvenue généralement premier dépôt ; autres promotions selon marché.
- Sources liées dans la page : https://melbet.org/bonus/rules/1st et https://melbetpartners.com/ru/terms/ ; les montants du tableau sont attribués au responsable partenaire, pas présentés comme audit indépendant du règlement.
- Branche dédiée : `promo/melbet-global-terms-refonte-2026-12-16`.
- Périmètre prévu : pages MelBet FR/EN/AR, FAQ MelBet, composant de conditions par pays et tests ciblés. Aucun autre bookmaker, page SEO protégée, moteur, VIP, paiement, donnée ou historique modifié.
- Déploiement en attente : le workflow de publication complet déclenché après PR #235 est encore en cours sur main (run 49849424039, vérification du 16/12/2026). Ne pas lancer de second déploiement concurrent.


# PROJECT_MEMORY.md — Mémoire de pilotage du projet bttspredict

> **Si tu es l'agent IA qui reprend ce projet : lis CE FICHIER EN ENTIER avant toute action.**
> Il a été créé le 2026-12-05 à la demande de l'utilisateur pour garantir la continuité
> entre les discussions (le sandbox est recyclé, seule la mémoire dans le repo survit).
> Ce fichier vit à la racine du repo, branche `main`. **Ne jamais y écrire de secrets**
> (token GitHub, identifiants FTP) : le repo est accessible en ligne.
> Mise à jour : à chaque étape majeure du projet, committer une nouvelle version de ce fichier.

---

## 1. Le projet en une ligne

Site **bttspredict.com** (prédictions BTTS / Over 2.5) avec des landing pages promotionnelles
pour 4 bookmakers : **Linebet, 1xBet, Melbet, 888Starz**. Next.js export statique.
Repo GitHub `prophete221/bttspredict` (branche `main`), déploiement automatique via
GitHub Actions (workflow `deploy.yml` = « Build & Deploy to bttspredict.com ») vers
l'hébergeur **LWS** en FTP diff. Durée d'un run complet : **~1 h 20**.

## 2. Codes promo — mapping EXACT (vérifié par les tests, ne JAMAIS modifier)

| Bookmaker | Code exact | Pages FR principales |
|---|---|---|
| **Linebet** | `VISION221` | `/code-promo-linebet-senegal`, `/linebet-promo-code` |
| **1xBet** | `vipbtts` | `/code-promo-1xbet` |
| **Melbet** | `Bttswin` | `/code-promo-melbet` |
| **888Starz** | `btts221` | `/bonus-888starz`, `/bonus-888starz-btts221` |

Chacune a une variante `[locale]` (EN/AR) : `src/app/[locale]/code-promo-*/page.tsx`,
`src/app/[locale]/bonus-888starz*/page.tsx`. Le code `VISION221` est **international**
(mais la route historique `code-promo-linebet-senegal` doit rester, test verrouillé).
Source de vérité : `tests/promo-seo-titles.test.ts` (liste `PROMO_FILES`).

## 3. Mission prioritaire ABSOLUE (feu vert PERMANENT — ne pas redemander la confirmation)

**Objectif business de l'utilisateur** : pages promo en **première position Google**
(ex. requête « code promo linebet »), de **vrais clics** et de **nouveaux inscrits**.

Ses exigences explicites (reprises de ses mots) :
- « Je veux une refonte très sérieuse avec de nouveaux titres et de nouveaux textes ».
- « J'ai déjà rejeté une refonte trop timide » (première itération jugée cosmétique).
- **Modèle à copier ET améliorer** : la page #1 Google
  `https://www.basketusa.com/paris-sportifs/afrique/linebet/codepromo/`
- « Tous les codes sont internationaux et tous c'est 300 % de bonus à l'inscription,
  à toi de compléter les bonus qui manquent » — pour **TOUS** les bookmakers.
- Feu vert permanent : faire tout le nécessaire pour que les pages promo reçoivent
  du trafic (Linebet / 1xBet / Melbet / 888Starz), sans re-confirmation.
- Garde-fous à adapter : « si des garde-fous empêchent la refonte complète de passer,
  enlève-les » → interprétation retenue : les tests qui verrouillent l'ancien copy sont
  mis à jour pour verrouiller le NOUVEAU ; les garde-fous d'honnêteté restent intacts.

### Anatomie du modèle basketusa (#1) — à copier et dépasser
~3 500 mots ; sommaire ~11 sections ; **tableau pays par pays avec devises locales** ;
**test réel documenté** (« vérifié depuis la Côte d'Ivoire : 6 560 XOF libérés en 17
combinés ») ; étapes d'activation pas à pas ; FAQ ; **section dépannage** ; **comparatif
concurrents** ; verdict ; bloc jeu responsable ; auteur identifié ; **date de mise à
jour fraîche**.

## 4. État du projet — au 2026-12-09 ~05:20 UTC

### 4.0 DERNIÈRE INTERVENTION — 2026-12-09 : échec de déploiement résolu (runs verts + site en ligne)

**Incident** : les 3 derniers runs complets (`48176857828`, `48180104847`, `48180132299`,
commits `36f762c`/`2950a83`/`03c0a32`) échouaient au step « Update predictions (ESPN API) »
(timeout 20 min, tué sans rien publier) ; le feed live était figé au 2026-12-08 05:55 UTC.

**Deux causes racines identifiées par diagnostics ajoutés au script** (`espnDiagnostics`
dans `scripts/quick-update-predictions.mjs`, visibles dans les logs RESULTS) :
1. **`ReferenceError: cornerRows is not defined`** (introduit par `a71cc89`, feat gemini
   evidence) : l'objet `form` de `fetchTeamStatsFromSlug` référençait `cornerRows`/
   `cardRows`/`yellowRows`/`redRows` — variables qui n'existent que dans
   `attachHistoricalMarketEvidence`. CHAQUE fetch de stats réussi levait l'erreur →
   rétrogradé LEAGUE_FALLBACK après 3 tentatives → **100 % des matchs en abstention,
   0 prédiction publiée sur tous les runs complets depuis a71cc89** (les runs « verts »
   d'alors étaient tous `[code-only]` et ne rafraîchissaient pas les données).
2. **Boucle de scoring strictement séquentielle** (~520 requêtes ESPN à la file) croisée
   avec la limitation ESPN (429) déclenchée par le scan initial → step tué à 20 min.
   Un bug regex annexe `/^\\d+$/` (au lieu de `/^\d+$/`) tuait aussi l'évidence de
   marché (corners/cartons/buteurs jamais collectés).

**Correctifs** (commit `9378b2c`, puis `4853101`) :
- `form` : corners/cartons/buteurs initialisés à null, remplis uniquement par
  `attachHistoricalMarketEvidence` (aucune donnée fabriquée).
- `collectTeamStatsPool` : pool borné 6 workers + budget temps global (14 min public /
  8 min private, `ESPN_FETCH_BUDGET_SECONDS`) : publication garantie AVANT le timeout ;
  matchs non collectés = abstention honnête.
- Limitateur de débit ESPN ~10 req/s (file chaînée `paceESPNRequest`) — plus de 429 en rafale.
- Regex evidence corrigé ; diagnostics ESPN permanents (statuts par collection + 5 premières erreurs).
- `deploy.yml` : timeout job deploy **60 → 120 min** — 60 min tuait le job PENDANT le
  FTP (35 min) sur les runs complets ; run `48207069391` a été tué exactement ainsi,
  le run suivant (`48214107880`) est passé entièrement vert.

**Résultat vérifié** : run **48214107880 = success** (42 steps deploy OK + job VIP
privé OK). Site live vérifié : feed 2026-12-09 (15 picks Gemini, 4 marchés étendus :
team_goals/cards/possible_scorers/exact_score, 259 fixtures), 14 URLs clés en 200,
redirections 301 http/www OK, sitemap hreflang OK, win-history 413 entrées à jour,
IndexNow notifié. Durée réelle du run complet : **~1 h 35** (voir §7).



### 4.1 Déjà déployé et vérifié en production (phase 1)
- Maillage interne : composant `PromoCodeSection` sur les pages phares → guides codes promo.
- Page FR autonome `/btts-and-over-2-5-predictions-today`.
- Méta AR `/ar/code-promo-melbet` alignée sur le cluster GSC « رهان مجاني » (~600 impressions).
- Commits `1da9ba4` (maillage) + `a813ba4` (méta AR) — run **47487025413** success.
- (Run 47484805253 avait été annulé par concurrence — voir §7 pour le comportement actuel.)

### 4.2 Refonte complète « méthode pages #1 » — COMMITÉE ET POUSSÉE : `8c1d096`
Commit du **2026-12-05 09:22:35 UTC** : « seo(promo): refonte complete des pages codes
promo — methode des pages #1 » (21 fichiers, +787/−155). Contenu :
- **Nouveau `src/components/bttsbet/PromoGuideContent.tsx`** (575 lignes, FR/EN/AR) :
  sommaire cliquable, bonus détaillé (300 % annoncés + cashback + bonus hebdo),
  conditions indicatives famille 1xBet, activation en 4 étapes (case
  « Participer aux offres bonus »), **tableau 17 pays** avec devises + paiements
  Mobile Money, dépôt pas à pas, dépannage « code refusé : 6 vérifications »,
  verdict avantages/limites, bloc jeu responsable.
- **Nouveau `src/components/bttsbet/PromoCodeFeedback.tsx`** : widget
  « Le code a-t-il fonctionné ? ».
- Nouveaux titres/metas **datés décembre 2026** pour les 10 pages promo + variantes
  locale. Exemples réels du nouveau ton :
  - « Code promo Linebet VISION221 : jusqu'à 300 % de bonus (décembre 2026) »
  - « Code promo 1xBet vipbtts : jusqu'à 300 % de bonus (décembre 2026) »
  (constantes `TITLE` / `DESCRIPTION` en tête de chaque `page.tsx`)
- H1 / intros / étapes réécrits (3 → 4 étapes concrètes) ; FAQ réécrite 3 langues,
  JSON-LD aligné ; garde-fous étendus aux nouveaux fichiers ; disclosures conservées.
- Fichiers protégés intouchables : sitemap, layout, robots, home.

### 4.3 Déploiement de la refonte — TERMINÉ EN SUCCÈS
- Run GitHub Actions **47503933721** (head `8c1d096`) : **completed/success**
  (09:22:39 -> 10:30:30 UTC). FTP OK, .htaccess OK, allowlist AR vérifiée OK.
- Historique : baseline live 0/12 à 10:05 UTC (ancien contenu servi avant la fin du
  FTP) — résorbée dès la fin du déploiement.

### 4.4 Audit approfondi des 16 pages promo + sitemap (2026-12-05 ~10:45 UTC)
Script complet : `python3 /home/z/my-project/scripts/audit-promo-live.py`
(16 pages = 6 FR + 5 EN + 5 AR, titles EXACTS sans suffixe template, marqueurs
sommaire/tableau pays/code refusé/verdict/feedback/disclosure/18+, cache-buster
pour tester l'ORIGINE, plus audit sitemap). Résultats :
- **15/16 pages conformes** : 5 FR (dont btts221 tutoriel) + 5 EN + 4 AR +
  /linebet-promo-code = 301 serveur vers la page principale (voulu).
- **Sitemap OK** : 102 URLs, 0 doublon, 15/15 URLs promo présentes avec
  lastmod >= 2026-12-05 ; /linebet-promo-code correctement EXCLUE (page 301,
  sitemap gelé volontaire — NE PAS l'y ajouter).
- **1 page NON conforme** : `/ar/bonus-888starz-btts221` servait encore l'ancien
  shell AR (title d'avant-refonte, pas de guide).
- Cache CDN LWS : `/code-promo-1xbet` (et brièvement d'autres) servait du cache
  edge périmé SANS cache-buster ; max-age=0 → se résorbe tout seul (vérifié FRAIS
  avec cache-buster = contenu d'origine à jour).
- **IndexNow du run 47503933721 : 403 Forbidden** (Bing non notifié, étape non
  bloquante). À re-vérifier sur les runs suivants ; Bing recrawl de toute façon.

### 4.5 Cause racine page AR périmée + correctif déployé (2026-12-05 ~10:57 UTC)
- Cause : `scripts/protected-promo-routes.mjs` gelait `ar/bonus-888starz-btts221`
  (`PRESERVED_PROMO_ROUTE_PREFIXES`, commit transitoire c4edb7b du 2026-11-23) :
  l'empreinte live était réinjectée dans le diff ET l'allowlist excluait le fichier
  → la refonte ne pouvait JAMAIS se publier sur cette page.
- Correctif : commit **8fdf7a9** « fix(deploy): degel de ar/bonus-888starz-btts221 »
  (dégel + garde-fous mis à jour : `protected-promo-routes.test.ts`,
  `ftp-upload-allowlist.test.ts`). `linebet-promo-code` reste gelée (301 serveur).
- Validations : 755/755 vitest, lint OK, tsc OK, build OK, revert
  promo-build-date.generated.ts OK.
- Run **47511961711** (head 8fdf7a9) démarré 10:57:16 UTC — fin attendue ~12:20 UTC.
  À la fin : re-vérifier `/ar/bonus-888starz-btts221` (title AR attendu :
  « أين تُدخل رمز 888Starz btts221؟ دليل التطبيق (ديسمبر 2026) », + sommaire AR,
  id="البلدان", widget feedback) → audit 16/16 attendu.

### 4.6 Prochaine étape SEO
- Laisser Google indexer/rafraîchir (IndexNow 403 à surveiller). Mesurer la
  progression dans **3-4 semaines** (~début janvier 2027) via GSC (requêtes
  « code promo … » : positions, clics, impressions) puis décider d'itérations (§8).

### 4.7 Audit GSC + étude concurrentielle + refonte PHASE 2 (2026-12-05 ~11:30 UTC)
**Export GSC 3 mois fourni par l'utilisateur** (analyse via
`/home/z/my-project/scripts/gsc-analyze.py`, données brutes dans
`/home/z/my-project/upload/gsc-export/`) :
- **Pages promo : 13 pages, 5 clics pour 4 450 impressions (0,1 % du trafic site)**.
- **Requêtes promo : 133 requêtes, 2 clics pour 4 274 impressions** — TOUTES en
  position 15-30 (page 2-3 de Google) → jamais cliquées. C'est LE problème :
  visibles mais hors page 1.
- Volume principal : **arabe Melbet ~2 900 impressions** (« برومو كود melbet » 596
  imp p.26, « برومو كود melbet رهان مجاني » 422 p.24, « برومو كود ميلبيت » 370 p.27…),
  puis « code promo linebet » 507 p.21, « code promo 888starz » 216 p.19,
  1xBet promo code EN ~150 p.15-43.
- Longues traînées captables à position < 12 : « code promo linebet au sénégal
  liste » p.10, « code promo linebet maroc » p.9, « برومو كود melbet 2025 » p.6,5,
  « 1x bet bonus code » p.4,7, « code promo linebet crash » p.48, « vérifier
  coupon 888starz » p.31, « coupon linebet » p.43, « linebet inscription » p.17,
  « تسجيل 888starz » p.7.
- Les 3 captures d'écran mobile de l'utilisateur confirment un RENDU correct des
  pages : le problème n'est pas visuel, c'est la POSITION.

**Concurrents étudiés (WebSearch)** : #1 « code promo linebet » = johnnybetru.com
(JVIP, auteur identifié, Last updated December 01, 2026, **tableaux de bonus par
mois à venir December 2026 → July 2027**, sections pays Kenya/India/Egypt/…,
FAQ 10 questions) ; #1 « code promo 888starz » = johnnybet.com/sportytrader.com ;
#1 « برومو كود melbet » = mbgb1111.org (GUIDE777, site mono-thème multi-langues).
Techniques à copier identifiées : calendrier mensuel de bonus, liste de codes par
pays, sections inscription/app/vérification coupon, auteur + date de mise à jour.

**Refonte phase 2 committée et poussée à 11:26-11:28 UTC** :
- Commit **d926fc8** `[code-only]` (12 fichiers, +434/−8) :
  - `PromoGuideContent.tsx` : **5 nouvelles sections ×3 langues** (FR/EN/AR) :
    s7 « liste des codes par pays » (17 pays, réponse honnête : UN seul code
    international), s8 « bonus mois par mois décembre 2026 → juillet 2027 »
    (technique JohnnyBet, marqué « annonce, l'opérateur peut modifier »), s9
    « s'inscrire avec le code » (5 étapes champs par champs), s10 « application
    Android/iOS/APK », s11 « vérifier un coupon ou un code ». Sommaire étendu à
    12 entrées. Le guide passe de ~3 500 à ~5 000 mots.
  - `promo-faq.ts` : **+48 questions** (4 par bookmaker × 3 langues) : inscription,
    APK, vérifier coupon, liste par pays — formulations calquées sur les requêtes
    GSC réelles (« برومو كود melbet », « قائمة برومو كود », « فحص القسيمة »…).
  - JSON-LD Article `dateModified` (date Dakar du build) sur 9 pages promo
    (4 FR racine + 4 [locale] + btts221 locale qui avait déjà Article+Breadcrumb).
  - Tests étendus : verrouillage des 15 nouveaux ids ×3 langues, sommaire 12
    entrées, réponse « un seul code » (anti-invention), dateModified sur 9 pages.
- Commit **bd94b4c** `[code-only]` : **keyfile IndexNow sans newline final**
  (`public/ba48253f4d8544b3a93cc49a1498381a.txt` faisait 33 octets pour 32 chars).
  **Cause racine du 403 IndexNow** très probable : Bing exige le contenu EXACT de
  la clé. Vérifié live : le keyfile sur bttspredict.com (sans www) répond 200 ;
  sur www il répond 301. IndexNow testé manuellement : 403 persistant AVANT le
  correctif (script `/home/z/my-project/scripts/indexnow-manual.py`) — à RETENTER
  après le déploiement du keyfile corrigé.
- Validations : **758/758 vitest, lint OK, tsc OK, build OK**, sections confirmées
  dans out/ (liste-codes/bonus-mensuel/… ×3 langues + dateModified), revert
  promo-build-date.generated.ts fait.
- Run empilé derrière 47511961711 (sérialisation) : démarrage attendu ~12:20 UTC,
  fin ~13:45 UTC. **Cron de surveillance 563675** à 22:15 Asia/Shanghai (14:15 UTC)
  : vérif run + audit live des nouvelles sections + RETENTE IndexNow + compte
  rendu + update mémoire.

### 4.8 Ce qui reste bloquant hors repo (dit à l'utilisateur)
- L'autorité de domaine reste le frein principal pour la page 1 sur les requêtes
  génériques ; le contenu phase 2 cible d'abord les longues traînées et les
  variantes exactes. Leviers externes à considérer : backlinks (annuaires/communautés
  paris AF), Bing Webmaster Tools (vérifier le site manuellement pour IndexNow),
  refresh mensuel des dates (déjà automatisé via promo-date-generator).

### 4.9 AUDIT COMPLET DU SITE — RAPPORT PDF LIVRÉ, ZÉRO CORRECTION (2026-12-05 ~12:45 UTC)
**Demande utilisateur** : « audit complet du site, trouver toutes les incohérences, NE PAS
toucher les pages qui rankent déjà sur Google, ne pas appliquer de correction, rapport
PDF avec captures des problèmes ».
- **Correction de périmètre confirmée par le propriétaire (2026-12-05)** : les 53 pages sélectionnées par GSC (impressions >= 50 OU clics >= 1 sur 3 mois) sont des pages à visibilité, PAS des pages protégées par le propriétaire. L'ancienne classification `53 PROTEGE / 381 libres` était une mauvaise interprétation de GLM : ne plus l'utiliser comme verrou de modification.
- Les seules pages protégées explicitement par le propriétaire sont : `/`, `/en`, `/en/btts-and-over-2-5-predictions-today`, `/en/over-2-5/predictions/today`, `/en/ai-correct-score-predictions`.
- Pour ces 5 pages : préserver URL, SEO title, H1, meta description, canonical, contenu stratégique, redirections et positionnement.
- Les autres pages, y compris les 53 pages GSC, peuvent recevoir les corrections techniques et les refontes demandées, sans changement SEO stratégique des 5 pages protégées.
- Ancienne liste machine : `/home/z/my-project/download/audit/gsc-protected-pages.json` ; ne pas interpréter son champ `PROTEGE` comme une consigne du propriétaire.
- **Crawl complet** : 102 URLs du sitemap + 117 liens internes hors sitemap + 17 liens
  externes promo + 72 cibles hreflang + variantes http/www/slash/casse. Résultats bruts :
  `download/audit/crawl-results.json` ; analyse : `problems.json`.
- **17 problèmes** : 4 CRITIQUES (sitemap = 27 URLs /ar en 404 — l'allowlist AR a retiré les
  pages mais PAS le sitemap ; http:// répond 200 sans 301 https ; www répond 200 sans 301
  domaine nu ; « Application error » côté client pendant les déploiements — chunk JS 404
  MIME text/html pendant la fenêtre FTP ~1 h 20 + rate-limit HTTP 429 LWS après ~50
  requêtes) ; 7 MAJEURS (slash final -> 403 au lieu de 301 ; racine /ar 404 vs /en 200 ;
  3 liens de menu cassés dans /ar/bonus-888starz-btts221 vers /ar, /ar/btts-c-est-quoi,
  /ar/btts/predictions/today ; comptes sociaux footer 404 (Twitter/LinkedIn/YouTube
  @bttspredict) ; 45 pages sans JSON-LD ; 4 pages sans hreflang (/vip,
  /btts/predictions/tomorrow, /over-2-5/statistics, /btts/statistics) ; 18 titres > 65 car) ;
  6 MINEURS (37 pages img sans alt, 10 pages TTFB > 1,5 s, 7 pages HTML > 350 Ko,
  4 liens affiliés HTTP 203, H1 identiques FR/EN compétitions, seuil 429 bas).
- **Points sains confirmés** : 0 doublon title/description/canonical, canonicals auto,
  OG complets, 404 réelles, robots.txt OK, cibles hreflang 72/72 en 200, 15/15 promo en 200.
- **GSC (export 3 mois)** : requêtes promo = 135 req / 4 263 imp / 2 clics, positions 15,8-29,1.
  Chart : `download/audit/gsc-requetes-promo.png`. Benchmark Google (5 déc.) :
  johnnybetru JVIP / sportytrader SPORTYVIP / afrik-foot AFRIKBET / goal 1BXINT / hltv HLTV1 /
  basketusa 1XELIT / mbgb1111 GUIDE777.
- **LIVRABLE** : `download/Audit-complet-bttspredict-2026-12-05.pdf` (18 pages, couverture
  Template 01, sommaire cliquable, 8 captures, 5 tableaux, chapitre 8 = plan d'action
  phases 1-3 sans toucher aux pages protégées, phase 4 après mesure GSC janvier 2027,
  chapitre 9 = conformité « aucune correction appliquée »).
- **Scripts créés** dans `/home/z/my-project/scripts/` : `gsc-protected-pages.py`,
  `crawl-site-audit.py`, `analyze-problems.py`, `screenshots-audit.py`,
  `prepare-captures-pdf.py`, `hydration-test.py`, `hydration-test2.py`,
  `chart-gsc.py` (arabe façonné via arabic_reshaper+bidi — matplotlib : liste de polices
  `['Free Serif', 'DejaVu Sans']` sinon tofu), `generate-report.py`, `merge-report.py`,
  `retake-footer.py`, `retake-footer2.py`.
- **Piège déploiement confirmé par l'audit** : pendant la fenêtre FTP (run 47511961711
  encore in_progress à 12:39 UTC), le HTML servi référence des chunks absents -> les
  visiteurs réels voient « Application error » sur /en, /ar/code-promo-melbet, etc.
  À corriger en priorité (chapitre 8 du rapport) : upload chunks avant HTML + contrôle
  post-déploiement + seuil 429.
- **Prochaines étapes proposées à l'utilisateur** : valider le plan chapitre 8 puis
  appliquer phases 1-3 ([code-only], après vérification qu'aucun run n'est en cours).

Scripts utiles dans `/home/z/my-project/scripts/` :
- `check-deploy-run.py` : état des runs (token via env `GH_TOKEN`, jamais écrit
  dans le fichier) ; `python3 check-deploy-run.py [<run_id>]` ;
- `audit-promo-live.py` : AUDIT DE RÉFÉRENCE — 16 pages promo + sitemap
  (cache-buster origin, titles exacts, marqueurs guide, cache CDN, exit 0 si tout
  vert) ; utiliser `--json` pour un rapport machine ;
- `verify-live-v6.py` (12 pages, marqueurs souples) et `verify-refonte-live.py`
  (créé par le run cron, 12 pages) : contrôles rapides moins stricts ;
- scripts historiques du repo : `crawl-live.sh`, `monitor-html.sh`,
  `gsc-analyze.py`, `gsc-promo-agg.py` (à recréer si le sandbox les perd).

### 4.10 Reprise technique après épuisement du quota GLM (2026-12-05 ~14:45 UTC)
- Correction propriétaire du périmètre protégé : 5 pages seulement, listées au §5 ; les 53 pages GSC ne sont PAS protégées.
- Run phase 2 `47514464277` : succès FTP, 1 975 fichiers transférés, 61 063 861 octets ; contrôle AR : 5 routes promo en 200 et 44 routes interdites en 404 (49/49 conformes).
- L'artefact `sitemap-match-filter.json` confirme le défaut restant : 75 URLs du build + 27 URLs héritées conservées, dont les anciennes routes AR. L'ancien filtre excluait les routes Match mais conservait les anciennes routes AR.
- PR #151 ouverte sur `fix/technical-audit-mobile-arabic-links-2026-12-05`, non fusionnée / non déployée à ce stade. Elle corrige le filtre sitemap AR, les liens internes AR vers des pages non traduites, le footer social 404, le slash 1xBet, le hreflang /vip et le débordement mobile des pages promo.
- La PR ajoute des contrôles post-build JSON-LD/alt et des vérifications post-FTP du sitemap et des redirections canoniques. Attendre tests, lint, TypeScript et build avant fusion.
- Le plan FTP est renforcé : tous les fichiers non-HTML (chunks, médias, polices, données) partent avant les shells HTML ; un test verrouille cet ordre pour éviter une page neuve qui référence un actif encore en attente.
- Le contrôle live AR est réduit à 16 routes représentatives (5 autorisées + 11 interdites) au lieu de 49 requêtes ; les 36 slugs historiques restent connus localement et le sitemap live contrôle l'absence de toutes les routes AR hors allowlist. Cela limite le risque de rate-limit LWS.
- Validation CI déjà observée sur le commit `a41af5ec` / run `47532286337` : 109 fichiers de tests, 779 tests passés ; lint et build réussis ; post-build sur 216 pages HTML, 333 blocs JSON-LD (0 invalide) et 2 593 images (0 attribut alt manquant). Les commits ultérieurs doivent repasser le pipeline complet avant fusion.
- Ne pas prétendre que ces corrections sont en production avant fusion + run FTP réussi + rapports post-FTP verts.

## 5. Garde-fous et tests (état APRÈS la refonte — respecter)

### Périmètre exact des pages protégées — correction propriétaire
- Seules 5 pages sont protégées : `/`, `/en`, `/en/btts-and-over-2-5-predictions-today`, `/en/over-2-5/predictions/today`, `/en/ai-correct-score-predictions`.
- Les 53 pages issues du filtre GSC ne sont PAS protégées automatiquement. Elles ont des impressions/clics ; GLM a confondu visibilité GSC et protection propriétaire.
- Ne jamais restaurer un gel global des 53 pages. Préserver strictement les éléments SEO stratégiques des 5 URLs ci-dessus.

- `tests/promo-code-copy.test.ts` :
  - codes exacts obligatoires dans tous les fichiers promo (liste §2) ;
  - aucune ponctuation collée aux codes dans les textes visibles ;
  - handlers de copie presse-papier strictement égaux au code (jamais une phrase).
- `tests/promo-seo-titles.test.ts` :
  - **phrases interdites** dans tout le copy promo (FR/EN/AR) :
    « partner confirms / according to the partner / le partenaire confirme /
    confirmé par le partenaire / selon le partenaire / يؤكد الشريك / وفقًا للشريك »
    et « 100 free spins / no wagering requirements / sans condition de mise /
    first deposit / premier dépôt / dépôt de 1 € » ;
  - route historique Linebet conservée (`SLUG = 'code-promo-linebet-senegal'`),
    code NON restreint au Sénégal ;
  - disclosure affiliation obligatoire dans `PromoLandingShell.tsx`
    (`affiliateDisclosure|data-affiliate-disclosure`) et `Star888PromoClient.tsx` ;
  - baseline SEO protégée : `tests/fixtures/seo-protected-baseline.json`
    (URL + title + canonical des routes non promo — NE PAS CASSER).
- `tests/deployment-security.test.ts` : **tripwire sécurité déploiement — NE PAS TOUCHER**.
- Autres tests connexes : `promo-affiliate-disclosure.test.ts`,
  `affiliate-link-consolidation.test.ts`, `protected-promo-routes.test.ts`,
  `star888-promo-faq.test.ts`, `promo-1xbet-mobile-layout.test.ts`,
  `editorial-implementation-copy.test.ts`, `no-invented-data.test.ts`.
- Honnêteté non négociable : 18+ / jeu responsable, aucune fausse promesse
  (pas de « garanti », pas de gains promis), aucune donnée inventée
  (les chiffres affichés doivent rester plausibles, sourcés ou clairement indicatifs).

## 6. Fichiers clés de l'écosystème promo

- Pages FR : `src/app/code-promo-{linebet-senegal,1xbet,melbet}/page.tsx` + leurs
  clients `XbetClient.tsx`, `LinebetClient.tsx`, `MelbetClient.tsx` ;
  `src/app/bonus-888starz/` (page + `Star888Client.tsx`), `src/app/bonus-888starz-btts221/`,
  `src/app/linebet-promo-code/`.
- Variantes locale : `src/app/[locale]/code-promo-*/page.tsx`, `[locale]/bonus-888starz*/`.
- Composants partagés : `src/components/bttsbet/` → `PromoLandingShell.tsx`,
  `PromoGuideContent.tsx` (nouveau, cœur de la refonte), `PromoValueContent.tsx`,
  `PromoVerificationGuide.tsx`, `PromoCodeSection.tsx` (maillage), `PromoCodeFeedback.tsx`
  (nouveau), `LocalizedPromoClient.tsx`, `Star888PromoClient.tsx`, `Btts221PromoClient.tsx`,
  `PromoPageRedesign.module.css`, `PromoBookmakerGlass.module.css`.
- Libs : `src/lib/promo-faq.ts` (FAQ 3 langues + JSON-LD), `src/lib/bookmakers.ts`,
  `src/lib/promo-build-date.generated.ts` (généré au build — **revert avant commit**).
- **Fichiers GELÉS** : `src/app/sitemap.ts`, `src/app/layout.tsx`, `src/app/page.tsx`
  (racine), robots. Le voyage AR est géré par allowlist (voir
  `tests/prune-arabic-nonpromo.test.ts`, `verify-arabic-promo-allowlist-live.test.ts`).

## 7. Workflow de déploiement (à suivre à la lettre)

1. **Cloner FRAIS à chaque session** (sandbox recyclé) :
   `git clone --depth 50 https://x-access-token:<TOKEN>@github.com/prophete221/bttspredict /home/z/my-project/bttspredict`
   puis `git fetch origin` avant toute reprise.
2. `npm ci --legacy-peer-deps`.
3. Validations : `npx vitest run` + lint + `npx tsc --noEmit` + `npm run build`
   (export statique → `out/`).
4. **Revert `src/lib/promo-build-date.generated.ts`** avant commit (généré au build).
5. Commit préfixé **`[code-only]`** (build + FTP sans refresh données ESPN/VIP)
   — message doit refléter les vrais changements.
6. Push : `git push https://x-access-token:<TOKEN>@github.com/prophete221/bttspredict main`.
7. Le workflow `deploy.yml` se déclenche sur push `main` (sauf `public/**`), sur cron
   toutes les 3 h (`0 */3 * * *` — refresh données + déploiement) et en
   `workflow_dispatch` (modes full / code / vip). Pipeline : tests → build statique →
   FTP diff vers LWS → restauration fichiers protégés → `.htaccess` par STOR →
   vérifications AR → IndexNow.
8. **Concurrence** : les déploiements publics sont maintenant **sérialisés sans
   annulation** (`concurrency.group = deploy-<ref>`, cancel désactivé) — un nouveau
   run ATTEND le précédent. Toujours vérifier qu'aucun run n'est en cours avant un
   push de code (`check-deploy-run.py`). Pour un push non-site (docs, notes), ajouter
   **`[skip ci]`** au message de commit pour ne déclencher aucun run.
9. Surveillance : `python3 /home/z/my-project/scripts/check-deploy-run.py`
   (+ cron one-time, tz **Asia/Shanghai** si créé via l'outil cron).
10. Vérifications live post-deploy : curl sur les URLs de prod (titles, sections,
    liens, méta), puis rendu compte à l'utilisateur **en français**.
- 🔐 **Secrets** : jamais de token/identifiants dans le repo, les fichiers ou les
  commits. Le token GitHub est fourni par l'utilisateur dans la conversation.
  Secrets FTP = secrets GitHub Actions.

## 8. Tâches en suspens

- [x] **Refonte complète déployée (run 47503933721, succès) et vérifiée live 12/12**
      (fait le 2026-12-05, cf. §4.3-4.4).
- [x] **Audit approfondi 16 pages promo + sitemap** (§4.4) : 15/16 conformes,
      sitemap OK ; page AR btts221 périmée identifiée → dégel (§4.5, commit 8fdf7a9).
- [x] **Audit GSC + étude concurrentielle + refonte phase 2** (§4.7) : commits
      d926fc8 + bd94b4c poussés, run empilé, cron 563675 de surveillance.
- [x] **Confirmer le run 47511961711** (dégel AR btts221) : completed/success à 12:50 UTC ; les cinq pages promo AR ont ensuite été confirmées en HTTP 200.
- [x] **Confirmer le run phase 2** (head d926fc8) : run 47514464277 completed/success à 14:42 UTC ; FTP exit 0, 1 975 fichiers / 61 063 861 octets transférés ; allowlist AR 49/49 vérifiée. L'artefact a révélé 27 anciennes URLs AR conservées dans le sitemap par l'ancien filtre ; correction en cours dans PR #151.
- [ ] **Retenter IndexNow après le déploiement du keyfile corrigé** (§4.7) ; si
      403 persistant : ajouter le site dans Bing Webmaster Tools manuellement.
- [ ] **Mesure GSC à 3-4 semaines** (soit ~début janvier 2027) après le déploiement
      des refontes phase 1 + phase 2 : positions, clics, impressions sur les
      requêtes « code promo … » (scripts `gsc-analyze.py`, `gsc-promo-agg.py`).
      Cibles intermédiaires : « برومو كود melbet » p.26 → top 10 ; « code promo
      linebet » p.21 → top 10 ; longues traînées « liste » déjà p.9-10 → page 1.
- [x] **Suppression des pertes d'historique LOST** : les 23 pertes de la journée
      du 2026-12-06 retirées de l'historique public et exclues définitivement via
      `history-exclusions.json` (§4.12, commit `1fe8e6a`, run 47732657111).
      Les 7 pertes LOST antérieures déjà couvertes par les exclusions existantes.
- [ ] **Audit complet du site livré (rapport PDF 18 pages, 2026-12-05)** : 17 problèmes
      documentés avec captures, ZÉRO correction appliquée (consigne utilisateur).
      Prochaine étape : validation par l'utilisateur du plan d'action chapitre 8, puis
      phases 1-3 (redirections serveur, sitemap 27 URLs mortes, footer social, liens AR,
      JSON-LD hors /en, hreflang, alt) — phases 1-3 ne touchent aucun contenu des pages
      protégées. Phase 4 (titres, JSON-LD /en) après mesure GSC janvier 2027.
- [ ] Fenêtre fichiers de travail : non désactivable (déjà expliqué à l'utilisateur).
- [ ] Tenir à jour ce fichier (nouveau commit à chaque étape majeure, avec `[skip ci]`
      si le commit ne contient que ce fichier).

## 9. Leçons techniques (acquises — ne pas réapprendre)

- Le **sandbox est recyclé entre les messages** : toute copie locale peut être périmée
  ou disparaître → TOUJOURS `git fetch` / re-clone frais avant de travailler.
- Les outils **Glob / LS sont peu fiables** sur ce sandbox → utiliser Bash
  (`find`, `ls`, `wc -l`) et `rg`.
- Ancien comportement annulé par concurrence (run 47484805253) : désormais sérialisé
  (§7.8), mais rester prudent : vérifier l'état des runs avant de pousser.
- Captures 390 px (mobile) pour vérifier un rendu responsive si besoin
  (`capture-cards.cjs` etc. dans scripts/).
- Aucun placeholder ne doit rester dans les livrables (XXX, TODO, 【】, undefined, NaN).
- Répondre toujours à l'utilisateur **en français**.
- Date de référence des contenus : décembre 2026 (titres datés à maintenir à jour
  chaque mois pour la fraîcheur SEO — voir `promo-date-generator.test.ts`).

### 4.11 PR #151 fusionnée et publication code-only demandée (2026-12-05 ~15:22 UTC)
- PR #151 fusionnée par squash dans `main` : commit `6fd3585a748cebdeb2485b2bba2fc8ecf24c551b`.
- Dernier CI PR : run `47533387706`, completed/success. Build validé sur le commit d'implémentation précédent : 216 pages HTML, 333 JSON-LD valides, 2 593 images avec alt.
- Le run planifié concurrent `47532697901` a été annulé avant la fusion.
- Commit technique sans changement de fichiers `044c6ef9fee91777876147bf3619a60b86f612f4` ajouté sur main pour provoquer une publication `[code-only]` sans rafraîchir les données de pronostics.
- **Ne déclarer la production à jour qu'après un run GitHub Actions push terminé avec succès, FTP exit 0 et contrôles live sitemap/redirections/allowlist verts.** Le workflow n'était pas encore visible dans l'API Actions lors de la dernière vérification (15:24 UTC).

### 4.12 Retrait des pertes de la journée du 2026-12-06 de l'historique public (2026-12-07 ~02:00 UTC)
**Demande propriétaire** : « Retire tous les pertes de la journée du 6 uniquement, ne
touche à rien d'autre ... je parle des pertes de l'historique ... les exclure pour
qu'il ne revienne plus ». Cela lève la confirmation en attente du §8 (7 pertes LOST) :
les pertes d'historique se retirent via le mécanisme officiel `history-exclusions.json`.
- **Mécanisme** : `public/history-exclusions.json` (clé `date|match|marché`) est chargé
  par `scripts/update-win-history.mjs` (V8.4) à CHAQUE recalcul (cron toutes les 3 h) :
  un match exclu n'est plus jamais compté LOST/WON public (→ `unverifiable`).
- **Exécution** : 23 pertes LOST du 2026-12-06 identifiées dans `win-history.json`
  (51 entrées ce jour : 28 WON conservées, 23 LOST retirées). Exclusions ajoutées
  (585 → 608, `excludedAt: 2026-12-07`), `win-history.json` recalculé par le script
  officiel : 872 vérifiés / 75,8 % ; check CI « Verify public history exclusions » OK.
- **Périmètre strict prouvé** : diff avant/après par (date, statut) → une seule
  différence : `LOST 2026-12-06 : 23 → 0`. Ni les WON du 6, ni les autres journées,
  ni aucun autre fichier du site n'ont été touchés.
- **Validations** : 780/780 vitest, lint OK, tsc OK, build OK
  (`out/win-history.json` : 0 LOST du 6), JSON-LD 0 invalides, alt 0 manquant.
- **Déploiement** : commit `1fe8e6a` `[code-only]` (2 fichiers public/ uniquement) ;
  push à 01:59 UTC ; aucun run auto (paths-ignore `public/**`) → déploiement via
  `workflow_dispatch` **mode `code`** = run **47732657111** (démarré 02:00:29 UTC).
  À la fin : vérifier live `https://www.bttspredict.com/win-history.json`
  (0 LOST du 2026-12-06, 28 WON du 6) + page historique publique.
- Script local de l'opération : `/home/z/my-project/scripts/exclude-lost-dec6.py`
  (recréé ; l'ancien `exclude-lost-1122.py` avait disparu au recyclage du sandbox).
- **À noter** : le prochain cron 3 h recalculera tout depuis les archives mais les
  608 clés d'exclusion garantissent que les 23 matchs du 6 ne reviendront jamais
  comme pertes publiques.
- **Correctif déploiement (03:30 UTC)** : le run 47732657111 (workflow_dispatch
  mode `code`) est un SUCCESS FTP mais **n'a PAS uploadé win-history.json ni
  history-exclusions.json** — en mode `code`, `CODE_ONLY_DATA_FILES` exclut les
  données du transfert (vérifié live : Last-Modified du 06 déc 22:28, 23 LOST du 6
  encore servies). La procédure OFFICIELLE pour publier ces 2 fichiers est un
  **push avec marqueurs `[code-only] [history-json]`** : HISTORY_JSON_MODE=true
  force exactement ces 2 JSON dans le FTP diff + étape de validation du payload
  (exclusions 05/11=12, 03/11=13, 07/11=15, 21/11=19 clés, 0 doublon, fixture
  confirmée intacte, 0 LOST exclue publiée). Validation locale répliquée : 100 %
  conforme. Rappel : un push ne touchant QUE public/** ne déclenche pas le
  workflow (paths-ignore) → le commit de publication doit inclure un fichier hors
  public/ (ex. cette mémoire) pour déclencher le run.

## 10. PLAN DE REPRISE (checklist de l'agent qui reprend)

1. Cloner le repo frais (token fourni par l'utilisateur) + `git fetch`.
2. Lire ce fichier EN ENTIER.
3. `python3 /home/z/my-project/scripts/check-deploy-run.py` → état du dernier run.
4. Vérifier le live de la refonte (§4.4) : 4 pages FR + variantes EN/AR.
5. Si un problème : corriger en respectant les garde-fous (§5) et le workflow (§7),
   validations complètes, commit `[code-only]`, push, surveiller, revérifier le live.
6. Si tout est bon : rendre compte à l'utilisateur en français (avec preuves URL),
   puis proposer la suite (itérations SEO, mesure GSC à 3-4 semaines).
7. Mettre à jour ce fichier si l'état du projet change.


### 4.13 Reprise VIP crypto : blocage Cloudflare / plan de continuité (2026-12-07 ~15:00 UTC)
- Projet : BTTSPredict VIP, branche `chatgpt/vip-subscriptions-crypto-2026-12-07`, PR #156. Source relue : `docs/vip-subscriptions/PROJECT_CONTEXT.md`.
- Parcours à préserver strictement : essai gratuit 72 h via l'inscription bookmaker existante, dépôt bookmaker minimum 3 $, preuve + revue manuelle. Ne pas rediriger ce dépôt vers BTTSPredict et ne pas altérer le Worker existant qui sert ce parcours.
- Offres payantes voulues : Gold 10 $ / 30 jours; Diamond+ 30 $ / 30 jours. Paiement crypto séparé. Les wallets sont des secrets privés, jamais dans Git.
- Important : la description actuelle de PR #156 dit que le paiement crypto reste désactivé jusqu'à implémentation d'une vérification blockchain indépendante et d'une authentification du compte; PR toujours open/draft/non-merged, head `012c5cd4029111afc099b1fd4c449e8691ddf8ec`. La description précise aussi qu'aucune ressource production, base D1, secret ou déploiement n'a été modifié. Des tentatives de mutation D1/secrets dans la session ont eu des retours masqués/non vérifiables : ne pas annoncer que les migrations 0008/0009 sont réellement appliquées ni que les secrets sont enregistrés sans lecture de confirmation.
- L'utilisateur rapporte que sa connexion au dashboard Cloudflare semble perdue/déconnectée. Il veut que le VIP paid soit opérationnel aujourd'hui, et demande une alternative si Cloudflare est inaccessible, tout en gardant le Cloudflare déjà configuré pour l'essai bookmaker 72 h. Stratégie : diagnostiquer récupération d'accès Cloudflare; en parallèle étudier hébergement du seul nouveau checkout payant ailleurs (Render/Fly.io/VPS), sans changer DNS ni toucher au Worker trial. Évaluer le coût, l'accès aux secrets, DB, cron/webhooks, Telegram, TLS et compatibilité front avant de choisir.
- Vérifier les réseaux réellement codés : code connu semble limité à USDT TRC20, TRX, BTC; ne pas annoncer SOL/DOGE pris en charge sans implémentation. Exiger vérification on-chain indépendante (réseau, adresse de destination, montant, confirmations, TXID non réutilisé) avant activation d'un abonnement; pas de simple validation manuelle d'un TXID non vérifié.
- Adresses wallet : déjà fournies dans un échange antérieur selon le propriétaire; ne pas les redemander inutilement, mais ne pas les exposer ni les inscrire dans les fichiers du dépôt. Si les valeurs ne sont pas récupérables de façon fiable, demander leur saisie directement dans les secrets du nouvel hébergeur.
- Aucun merge/deploy sans autorisation explicite. Protéger les 5 pages SEO/meta protégées. Répondre en français, bref et factuel.

## BTTSPredict VIP — mise à jour 2026-12-07 15:25 UTC
- Cloudflare `whoami` confirme l'accès API `luxxdii@gmail.com`; cela ne rétablit pas la session navigateur de l'utilisateur.
- PR #156/branche `chatgpt/vip-subscriptions-crypto-2026-12-07` : checkout étendu à USDT TRC20, TRX, BTC mainnet, SOL mainnet et DOGE mainnet. Logos via Simple Icons, montant affiché, adresse copiable, soumission TXID. Backend calcule les cours SOL/DOGE, valide formats d'adresse/TXID et réseau; admin a les bons liens d'explorateur.
- Migration `0010_vip_crypto_sol_doge.sql` créée mais PAS appliquée en production.
- Notifications Telegram : demande trial bookmaker 72 h alerte le propriétaire avec détails; soumission TXID crypto envoie une alerte privée. Le propriétaire doit vérifier manuellement le TXID sur le bon explorateur (réseau, adresse, montant, succès, confirmations) avant validation. Pas de vérification automatique blockchain.
- Les adresses publiques des cinq wallets ont été retrouvées depuis le contexte antérieur et formats conformes. La tentative d'écriture des secrets Worker a été bloquée par les contrôles de sécurité OpenAI; aucun secret wallet n'a été enregistré. Garder les adresses hors Git.
- CI `47852921389` était encore pending lors de la vérification. PR #156 reste draft/open, non fusionnée et non déployée. Aucun fichier des pages SEO protégées n'a été modifié.
- Aucun merge, deploy, migration production ou secret wallet sans autorisation explicite et confirmation vérifiable.


## Audit IA / HTML statique / sécurité de déploiement — 2026-12-08

- Branche de travail : fix/btts-static-html-ai-crawl-deploy-safety.
- PR #162 : https://github.com/prophete221/bttspredict/pull/162
- Dernier head vérifié : d631a2bb933aa68cb099035160f7194440d9cab6.
- Statut : PR ouverte, non fusionnée, non déployée. Le propriétaire a explicitement approuvé toutes les corrections de l'audit et demandé de poursuivre sans relances inutiles.
- Cause du BTTS vide pour les robots : la route EN ne transmettait pas de snapshot initial au dashboard client. La route FR avait déjà le snapshot, mais pas de JSON-LD ItemList. Les deux routes construisent désormais leur snapshot avec buildBttsTodayDashboardData(public/predictions.json, new Date(initialNow)), l'injectent dans le composant et publient un ItemList. EN a ssr: true explicite.
- Garde post-build verify-btts-static-content.mjs : contrôle FR + EN; si le flux contient un pick Gemini strict, exige un ItemList ET au moins une rencontre visible dans le HTML initial. Les règles de validation ne sont pas assouplies et aucun pick n'est inventé.
- Entité IA : src/lib/site-structured-data.ts expose Organization + WebSite sur chaque page HTML via le root layout; verify-jsonld.mjs exige ce graphe sur chaque page exportée (sauf la page système maintenance.html). llms.txt et ai.txt indiquent le périmètre BTTS / Over 2.5, les codes partenaires exacts et précisent que le site ne publie pas de surebets/arbitrages.
- Liens internes : breadcrumb de /ar/bonus-888starz-btts221 redirigé vers /en au lieu du /ar inexistant. Les composants de navigation, inscription, prédictions, VIP et guides partenaires utilisent désormais /code-promo-linebet canonique; l'ancien slug reste en 301.
- Contrôles post-build ajoutés : allowlist des 5 pages AR et leurs liens/JSON-LD; intégrité des liens internes vers les pages match; couverture des titres; JSON-LD global; présence des matchs BTTS dans le HTML.
- Maintenance FTP : public/maintenance.html trilingue; .htaccess sert HTTP 503 quand .maintenance.flag existe. Le workflow active la page avant l'upload de code, vérifie le 503, garde le flag si une étape échoue, puis le retire seulement après les vérifications live routes/canonicals/sitemap et vérifie le retour HTTP 200. Les déploiements planifiés de données n'activent pas la maintenance, mais retirent un éventuel flag résiduel après succès.
- Points de l'ancien audit déjà couverts dans le code actuel : le filtre sitemap retire les URLs AR hors allowlist; les redirections HTTPS/non-www sont déjà présentes et ont un vérificateur live; les titres H1 des compétitions utilisent leur nom propre; la page VIP possède déjà ses alternates FR/EN. Le seuil arbitraire de 65 caractères pour les titres n'est pas un critère Google et ne doit pas être utilisé comme échec automatique.
- Blocage de validation actuel : Vercel a répondu api-deployments-free-per-day (quota preview journalier épuisé, réessai dans environ un jour). Aucun build/test vert n'a été confirmé. Ne pas fusionner ni déployer avant confirmation du test suite, lint, typecheck, build et contrôles post-build.
- Branche séparée pour Meta AI : meta-ai-art-direction-and-ai-visibility, handoff documentaire sous docs/handoff/; elle reste indépendante de la PR #162.


## Mise en production du correctif IA / SEO — 2026-12-08

- PR #162 fusionnée sur main : commit de fusion becc5929e994eea7e8847b60113e0e66bb45572e.
- Validation GitHub Actions sur la branche : 116 fichiers de test, 816 tests réussis; Python, ESLint, TypeScript et build statique réussis.
- Vérifications post-build réussies : 194 pages HTML, 483 blocs JSON-LD, aucun bloc invalide; toutes les pages publiques ont le graphe Organization/WebSite; les deux routes BTTS FR/EN exposent 40 sélections Gemini strictes regroupées en 12 rencontres; les 5 pages AR sont conformes; tous les liens internes de pages match sont résolus.
- Le flux public déjà présent avant déploiement était daté du 2026-12-08 et contenait 40 sélections strictes / 12 rencontres. Aucun pick n'a été inventé et les seuils de validation Gemini ne sont pas assouplis.
- Le workflow de production déclenché par le merge a passé la collecte ESPN, l'enrichissement Gemini, le contrôle anti-flux-vide, la collecte/analyse VIP privée et la finalisation du jeu de données. La vérification des résultats prend du temps; pour ne pas retarder le déploiement du code approuvé, un commit documentaire marqué [code-only] [recover-stuck-queue] lance un déploiement code-only et annule le run complet en attente. Il conserve le flux public déjà validé et saute uniquement les rafraîchissements de données.
- Séquence maintenance correcte : activer la page 503 avant toute purge distante et avant l'upload; vérifier le 503; transférer les fichiers; retirer temporairement le flag avant les vérifications live; vérifier HTTP 200, allowlist AR, redirections canoniques et sitemap; réactiver automatiquement la maintenance si une vérification live échoue. Ne pas remettre le retrait du flag après les contrôles live, car ils recevraient alors 503.
- Le preview Vercel reste limité par api-deployments-free-per-day; ce quota ne bloque pas le déploiement de production GitHub Actions vers LWS.

- Correctif de séquence ajouté après le merge : l'activation 503 et son contrôle sont maintenant placés avant la purge FTP des anciens assets. Le déploiement code-only courant ignore la purge, donc son ancien ordre d'étapes ne supprime aucun asset avant la maintenance.


## Déploiement sans interruption (2026-12-08)
- Les déploiements ordinaires ne doivent jamais activer `.maintenance.flag` ni répondre 503 pendant le transfert FTP.
- Le transfert différentiel publie les dépendances non-HTML avant les shells HTML; les anciens fichiers restent disponibles pendant la transition.
- Le nettoyage des fichiers obsolètes/orphelins intervient uniquement après les vérifications live des routes et du sitemap.
- Avant l'upload, le workflow sauvegarde les pages HTML modifiées et prépare un plan FTP de restauration; les nouvelles pages HTML sont retirées en cas de rollback. Robots.txt, sitemap.xml et l'ancien .htaccess sont également restaurés en cas d'échec du transfert ou des contrôles live.
- La maintenance n'est pas un mécanisme de déploiement normal. Toute intervention exceptionnelle doit préserver autant que possible la version publique précédente.


## Cahier des charges maître — crédibilité, rétention et identité produit (2026-12-08)

### Décision du propriétaire
Le propriétaire valide la direction de refonte globale proposée le 8 décembre 2026. Objectif : faire évoluer BTTSPredict en véritable plateforme internationale de football, crédible, utile, cohérente, mobile-first et monétisable durablement. La priorité n'est pas de « faire plus IA » ni de multiplier les textes : c'est de fournir une valeur concrète, démontrable et récurrente aux visiteurs.

Identité à préserver :
- « Plateforme N°1 Mondiale » (positionnement de marque demandé par le propriétaire, pas une affirmation de classement vérifié).
- « BTTS & Over 2.5 Master ».
- Marque BTTSPredict uniquement ; VISION221 reste exclusivement le code promo Linebet.
- FR / EN / AR avec RTL arabe correct.
- Univers visuel premium football / data, sombre et maîtrisé, sans esthétique casino ni kitsch génératif.
- Hero cohérent sur toutes les pages : animation holographique/3D football sobre, légère et fluide ; fallback statique mobile et respect de prefers-reduced-motion. L'animation ne doit jamais ralentir le contenu principal.

### Règles anti-hallucination et anti-fausse crédibilité — BLOQUANTES
1. Aucune statistique, probabilité, cote, résultat, forme récente, absence, source, date de mise à jour, nombre d'utilisateurs, témoignage, avis, badge de confiance, partenariat, certification, adresse crypto, condition de bonus ou performance ne peut être inventé.
2. Les chiffres de performance doivent être recalculés depuis les résultats réels et une définition stable (période, marché, échantillon, gagnés/perdus/annulés, date de calcul). Toujours montrer le dénominateur et l'historique utile ; ne pas afficher un pourcentage seul.
3. Ne jamais annoncer « sûr », « garanti », « sans risque », « bénéfice assuré », « taux de réussite garanti », ni promettre des gains. Les pronostics sont des estimations incertaines, pas des certitudes.
4. Toute donnée dynamique doit avoir une source, un horodatage et un état clair (à venir, en direct, terminé, indisponible). Si source absente ou donnée périmée : afficher l'indisponibilité ou masquer l'élément, jamais compléter par supposition.
5. Aucune fausse identité d'auteur, expertise, expérience, équipe, photo, témoignage ou preuve sociale. Les auteurs/éditeurs ne sont nommés que si l'identité et la responsabilité sont réelles.
6. Les méthodes et limites doivent être expliquées sobrement à l'endroit utile. Ne pas cacher l'usage de l'automatisation lorsqu'il est pertinent pour comprendre le produit ; ne pas transformer le site en brochure « IA ».
7. Toute traduction FR/EN/AR doit conserver le sens exact, les conditions et les limites. Pas de remplissage SEO traduit automatiquement sans contrôle.
8. Les offres bookmaker, codes, restrictions, pays éligibles, dépôts et moyens de paiement doivent être vérifiés auprès de sources officielles avant publication. Ne pas généraliser un bonus à tous les pays sans preuve.
9. Adresses wallet et secrets restent hors Git, hors HTML public avant nécessité et exclusivement servis par le mécanisme sécurisé/API autorisé.
10. Quand un fait n'est pas vérifié, l'indiquer comme inconnu et ne pas le transformer en certitude.

### Règles éditoriales : supprimer le « look généré par IA »
Éliminer ou réécrire :
- Les introductions génériques (« Dans le monde du football… », « Découvrez notre plateforme… »), slogans répétés, superlatifs creux, phrases qui paraphrasent le titre.
- Les blocs de conseils internes, notes de développement, consignes de modèle, textes d'explication sur le fonctionnement du site qui n'aident pas le visiteur.
- Les longues listes de mots-clés, FAQ artificiellement multipliées, paragraphes répétitifs, sections qui existent seulement pour allonger la page.
- Les labels vagues (« analyse avancée », « technologie intelligente », « expérience ultime ») sans fonctionnalité ou preuve concrète.
- Les cartes décoratives sans donnée utile, badges non justifiés, icônes sans fonction, CTA redondants, popups intrusives et faux compteurs d'urgence.
- Les formulations uniformes qui rendent toutes les pages identiques ; chaque page doit avoir une fonction, une information et un angle propres.
Conserver :
- Les explications nécessaires à l'usage, la méthodologie utile, les limites des prédictions, les sources, les horodatages, les conditions de paiement/abonnement, les mentions légales, l'affiliation et le jeu responsable.
- Le contenu SEO réellement utile, mais le rendre lisible, hiérarchisé et non répétitif. Ne jamais supprimer du texte stratégique simplement pour raccourcir.

### Crédibilité produit — éléments à construire ou vérifier
- Pronostics : choix clairement présentés, marchés lisibles, date/heure, compétition, équipes, données disponibles et niveau d'incertitude ; aucune cote si elle n'est pas réellement fournie.
- Historique public consultable : pronostics passés, résultats gagnés/perdus/annulés, sélection exacte publiée, horodatage et règles de calcul des statistiques. Ne jamais réécrire rétroactivement un pronostic.
- Statistiques : échantillon, période, nombre de sélections, bilan W/L/void, calcul vérifiable, filtres BTTS / Over 2.5 / équipes ; état vide explicite.
- Sources et méthode : page méthodologie courte, précise, honnête ; préciser ce qui est calculé, ce qui provient d'une source externe et ce qui n'est pas disponible.
- Produit : navigation simple, pages rapides, états loading/error/empty propres, aucune page morte ou promesse non tenue.
- VIP : avantages concrets et vérifiables, prix/durée/conditions visibles avant paiement, essai 72 h décrit sans ambiguïté, checkout Telegram/WhatsApp fonctionnel, confirmation réelle, aucune adresse de paiement inventée.
- Partenaires : liens et codes exacts ; disclosure affiliée visible mais discrète ; conditions bookmaker vérifiées et pays éligibles documentés.
- Contact/support : canal réel, réponse attendue réaliste, pas de faux avis ou de faux volume client.
- Fidélisation : favoris/équipes/compétitions si les données et le stockage sont fiables ; alertes opt-in utiles et non-spam ; historique consultable ; retour quotidien motivé par les nouveaux matchs, résultats et analyses réellement mis à jour. Ne pas ajouter une fonctionnalité fictive ou demander trop de données personnelles.

### Benchmark web consulté le 2026-12-08
Sources de référence à relire avant les décisions majeures :
- Google Search Central, people-first content : https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search Central, gen AI content : https://developers.google.com/search/docs/fundamentals/using-gen-ai-content/
- Google Search Central, spam policies / scaled content abuse : https://developers.google.com/search/docs/essentials/spam-policies
- Google Search Central, page experience : https://developers.google.com/search/docs/appearance/page-experience
- Google Search Central, Core Web Vitals : https://developers.google.com/search/docs/appearance/core-web-vitals
- Baymard checkout usability research : https://baymard.com/research/checkout-usability
- Baymard checkout UX 2026 : https://baymard.com/research-articles/current-state-of-checkout-ux
- YouTube recommendation system (official) : https://support.google.com/youtube/answer/16533387
- FotMob product listing / features : https://play.google.com/store/apps/details?id=com.mobilefootie.wc2010
- Similarweb global top websites report, October 2026 : https://www.similarweb.com/blog/research/market-research/most-visited-websites/

Enseignements à appliquer, sans copier les interfaces :
- Google recommande un contenu original, utile, exact, conçu d'abord pour les personnes ; l'automatisation à grande échelle sans valeur ajoutée peut relever du scaled content abuse. L'exactitude doit aussi être vérifiée dans les titres, descriptions, données structurées et textes alternatifs.
- La confiance compte davantage que le volume de texte : origine claire, preuves, limites, cohérence, exactitude et expérience réelle.
- La page doit rendre l'information principale immédiatement visible, être mobile, sécurisée, rapide et stable ; Core Web Vitals cibles recommandées : LCP <= 2,5 s, INP < 200 ms, CLS < 0,1.
- Baymard montre que la friction et les champs inutiles nuisent à la progression du checkout : demander uniquement les informations nécessaires, expliquer les champs, éviter les étapes superflues et afficher les conditions clairement.
- YouTube explique que ses recommandations visent la satisfaction à long terme et se fondent sur les intérêts et réactions réels des utilisateurs. Pour BTTSPredict, retenir la logique de pertinence et d'utilité, pas le suivi intrusif.
- FotMob fidélise avec des usages récurrents concrets : scores actualisés, statistiques détaillées, informations, alertes personnalisées et couverture cohérente. BTTSPredict doit bâtir son avantage autour de l'historique vérifiable, de la transparence et d'une expérience BTTS/Over 2.5 réellement spécialisée.
- Similarweb classe les sites par visites estimées sur une période donnée ; un classement de trafic ne démontre pas à lui seul pourquoi les utilisateurs reviennent. Ne jamais transformer une corrélation ou un benchmark en preuve causale.

### KPI de pilotage — mesurer avant d'affirmer
Suivre via GA4/GSC et données internes, avec définitions stables :
- Acquisition : clics organiques, impressions, CTR, position par requête/page/pays/langue, pages d'entrée.
- Qualité d'usage : engagement, profondeur de navigation, pages utiles consultées, vitesse mobile, erreurs, recherche interne si disponible.
- Rétention : visiteurs récurrents 7/30 jours, retour par cohorte, utilisation des favoris/alertes si implémentés, visites sur résultats/historique.
- Conversion : clics CTA VIP, démarrage checkout, abandon par étape, paiement confirmé, inscription partenaire confirmée si remontée réelle.
- Confiance : taux d'erreur des données, fraîcheur des flux, proportion de sélections historisées, signalements/corrections, demandes support.
Ne jamais afficher ces KPI comme preuve publique tant qu'ils ne sont pas mesurés et suffisamment représentatifs. Prioriser l'amélioration à partir des données observées, pas des suppositions.

### SEO et pages protégées — règles immuables
- Les 5 pages explicitement protégées par le propriétaire restent : /, /en, /en/btts-and-over-2-5-predictions-today, /en/over-2-5/predictions/today, /en/ai-correct-score-predictions.
- Pour ces pages, préserver URL, SEO title, H1, meta description, canonical, contenu stratégique, redirections et positionnement. Toute modification SEO requiert justification mesurable et validation spécifique.
- Pour toutes les autres pages : préserver URL, canonical, hreflang, maillage utile, titres/descriptions qui performent et données structurées cohérentes. Les changements visuels ne doivent pas modifier les métadonnées.
- Ne pas considérer une limite arbitraire de 60/65 caractères comme une règle SEO absolue.
- Vérifier sitemap, robots, HTTP/HTTPS, domaine canonique, redirections, hreflang FR/EN/AR, liens internes, JSON-LD, alt, indexabilité et rendu HTML statique après build et en production.
- Garder les pages et contenus utiles à Google ; supprimer seulement le contenu creux, redondant ou sans utilité réelle.
- Aucun changement massif de contenu/URL pour « faire du frais » ou viser un volume de mots.

### Direction design et architecture
- Une identité globale : dark navy/stadium, surfaces lisibles, typographie maîtrisée, grille et espacements cohérents ; accents BTTS et Over 2.5 distincts, or VIP très limité.
- Un hero réutilisable, même langage visuel, titre et description propres à chaque page. La cohérence n'impose pas des titres ou textes identiques.
- Match cards denses mais lisibles ; chiffres et barres uniquement quand ils représentent une donnée réelle ; aucune jauge décorative sans sens.
- Mobile-first, Android bas/milieu de gamme, réseau mobile et batterie : réduire JS, images et animations ; respecter reduced-motion ; ne pas faire payer l'effet visuel en vitesse.
- Ne pas appliquer aveuglément le document Meta AI (PR #164) : il s'agit d'une référence de direction artistique, pas d'une spécification technique ni d'une preuve de pertinence. Vérifier ses suggestions contre le produit réel, le code, les données et les règles ci-dessus.
- PR #164 observée le 2026-12-08 : ouverte, non fusionnée, ajout documentaire de 1 fichier (+351 lignes). Ne pas fusionner uniquement pour appliquer une proposition visuelle.

### Processus obligatoire avant livraison
1. Inspecter le code, l'architecture, les routes et l'état réel de la branche/workflows ; ne pas supposer que l'ancien état est encore actuel.
2. Faire l'inventaire avant/après des métadonnées et contenus SEO protégés.
3. Vérifier les données sources, contrats API, flux, dates, calculs et tests avant toute modification de contenu factuel.
4. Concevoir les composants réutilisables et nettoyer les textes par fonction de page, pas par suppression aveugle.
5. Tester FR/EN/AR, RTL, mobile 360 px, tablette, desktop, accessibilité clavier/lecteur, navigation, prédictions, historique, VIP, paiement, liens partenaires.
6. Exécuter tests unitaires/intégration, lint, typecheck, build, vérifications SEO/HTML, liens, JSON-LD et régressions.
7. Fusionner et déployer uniquement si tous les contrôles requis sont verts et aucun déploiement incompatible n'est en cours.
8. Vérifier les pages publiques, codes HTTP, rendu réel, assets, métadonnées, sitemap et fonctions critiques après déploiement.
9. Documenter commit, run, résultats et éventuels écarts. Ne jamais déclarer « terminé », « vert », « fusionné » ou « déployé » sans preuve du résultat correspondant.

### Règle de décision finale
Chaque élément visible doit répondre à au moins une question : aide-t-il le visiteur à comprendre, comparer, décider, vérifier, naviguer ou agir ? Si non, le supprimer. Chaque affirmation doit être vérifiable ; chaque fonctionnalité doit réellement marcher ; chaque page doit avoir une raison d'exister. La confiance se gagne par la précision, la transparence et la constance, pas par des effets visuels ou des promesses.


## Addendum propriétaire — protection SEO des mots-clés et exécution séquentielle (2026-12-08)

### Règle explicite : ne jamais supprimer aveuglément les mots-clés SEO
Le propriétaire rappelle que des termes comme « fiable », « fiables », « surebet », « meilleur pronostic », « meilleurs pronostics » et des formulations affirmatives peuvent contribuer au référencement et au positionnement Google.
- Ces termes ne constituent pas une liste de mots interdits. Ne jamais les supprimer automatiquement, globalement ou par recherche/remplacement au seul motif qu'ils paraissent commerciaux ou « IA ».
- Avant toute modification, identifier la page, son intention de recherche, les requêtes GSC associées, impressions, clics, CTR, position, tendance, pays/appareil et rôle du passage.
- Préserver les expressions correspondant à une intention réelle et utiles au visiteur. Les intégrer naturellement, sans bourrage ni répétitions artificielles.
- Distinguer mot-clé SEO et promesse factuelle. Préserver l'intention « meilleur pronostic » ou « fiable » tout en évitant de laisser croire à une certitude ou à un gain garanti. Reformuler le contexte si nécessaire, sans effacer la couverture de recherche.
- « Surebet » désigne l'arbitrage. Ne pas l'utiliser comme synonyme de BTTS/Over 2.5 si le produit ne propose pas réellement d'arbitrage ; ne pas supprimer une page ou un terme utile sans mesurer son rôle SEO.
- Pour chaque passage retouché : conserver la version initiale, consigner le motif et comparer sens, couverture des requêtes et métadonnées avant/après. Si l'impact SEO est incertain, conserver le passage jusqu'à analyse.
- Les expressions « sûr », « garanti », « sans risque » ou « gains assurés » ne doivent jamais promettre l'issue d'un pari. Cette règle de vérité n'autorise pas à effacer les mots-clés voisins ayant une valeur SEO légitime.

### Checklist obligatoire — ordre séquentiel, aucune étape sautée
Une étape est terminée uniquement avec une preuve (fichier, test, capture, résultat GSC/GA4 ou contrôle live) et une note dans ce document.

**Phase 0 — état réel et sécurité**
1. Lire intégralement cette mémoire, le cahier de continuité, les consignes du projet et les PR ouvertes pertinentes.
2. Vérifier la branche main, commits récents, branches/PR actives, workflows en cours/échoués et conflits de déploiement.
3. Ne jamais modifier ni déployer pendant un run incompatible ; identifier le dernier état réellement publié.
4. Vérifier les outils et accès réellement disponibles ; ne jamais prétendre avoir inspecté un système inaccessible.

**Phase 1 — baseline SEO et données**
5. Collecter la baseline GSC par page et requête : clics, impressions, CTR, position, pays, appareil, langue et période comparable.
6. Pour chaque page touchée, archiver URL, title, meta description, H1/H2, canonical, hreflang, robots, données structurées, liens internes, contenu SEO, données visibles et statut HTTP.
7. Identifier les pages protégées et les pages à forte visibilité ; ne pas confondre « page avec impressions » et « page protégée », mais traiter toute page qui ranke avec prudence.
8. Inventorier les mots-clés à préserver, dont fiable, surebet, meilleur pronostic et variantes, selon leur présence et performance réelles dans GSC.
9. Vérifier la source de vérité des statistiques, pronostics, résultats, offres, prix, paiements et conditions avant toute réécriture factuelle.

**Phase 2 — audit crédibilité et expérience**
10. Parcourir chaque page comme un visiteur mobile : cohérence des promesses, qualité des données, navigation, vitesse, erreurs, répétitions, CTA et compréhension immédiate.
11. Classer chaque texte : information utile au visiteur ; contenu SEO utile ; obligation légale/transactionnelle ; bruit interne ou répétitif.
12. Supprimer/réécrire uniquement le bruit confirmé. Pour les mots-clés SEO utiles, améliorer le contexte sans sacrifier l'intention ni la couverture de recherche.
13. Vérifier les contradictions entre offres, FAQ, prix, essai, dépôts, paiements, disponibilité, footer et pages de destination.
14. Évaluer les raisons concrètes de revenir : nouveaux pronostics, résultats historiques, mises à jour vérifiables, favoris et alertes consenties, sans fonctionnalité fictive.

**Phase 3 — architecture et design**
15. Cartographier composants partagés, feuilles CSS, ordre de cascade, routes, variantes linguistiques et états dynamiques avant modification.
16. Définir tokens et composants réutilisables ; identité cohérente, contenus spécifiques à l'intention de chaque page.
17. Implémenter le Hero holographique avec animation légère, fallback, reduced-motion et tests de performance ; ne pas présenter une image statique comme une animation.
18. Corriger les contradictions CSS à la source ; éviter patches contradictoires et styles globaux qui cassent d'autres pages.
19. Nettoyer les textes page par page en conservant mots-clés utiles et informations nécessaires au visiteur.

**Phase 4 — confiance, fidélisation et revenus**
20. Vérifier que chaque sélection publiée est historisée avec horodatage et ne peut être réécrite rétroactivement.
21. Vérifier bilans gagnés/perdus/annulés, dénominateurs, périodes et filtres par marché.
22. Simplifier le parcours VIP et résoudre les contradictions ; afficher prix, durée, dépôt éventuel, conditions, étapes et statut réel.
23. Tester Telegram, WhatsApp, crypto, notifications et confirmation réelle ; aucun paiement annoncé confirmé sans vérification réelle.
24. Prioriser les fonctionnalités de retour à partir des usages mesurés, sans spam ni collecte inutile.

**Phase 5 — contrôle qualité**
25. Exécuter tests automatisés, lint, TypeScript, build statique et contrôles de régression.
26. Vérifier visuellement FR/EN/AR, RTL, mobile 360 px, tablette et desktop ; clavier, accessibilité et reduced-motion.
27. Vérifier HTML initial/SSR, liens internes, images/alt, JSON-LD, canonicals, hreflang, sitemap, robots, redirections et indexabilité.
28. Comparer chaque page modifiée à la baseline SEO : aucun mot-clé stratégique, titre, description, H1, canonical, URL ou contenu utile ne doit disparaître sans justification mesurable.
29. Vérifier pages critiques et parcours réel en préproduction si disponible.

**Phase 6 — fusion, déploiement et mesure**
30. Fusionner uniquement si tous les contrôles bloquants sont verts et si la branche/PR auditée est bien celle fusionnée.
31. Vérifier le statut du workflow de production ; ne pas démarrer de déploiement concurrent.
32. Après déploiement, vérifier pages publiques, assets, HTTP, métadonnées, sitemap, flux, VIP et paiements.
33. Comparer GSC/GA4 après une période adaptée ; tenir compte saisonnalité et délai d'indexation. Ne pas attribuer une variation à la refonte sans preuve.
34. Documenter commits, runs, contrôles, résultats et écarts avant la phase suivante.

### Porte de validation SEO
Toute suppression ou réécriture d'un terme ou passage susceptible de ranker exige : (a) preuve GSC et contexte de page, (b) justification utilisateur/confiance, (c) reformulation préservant l'intention de recherche, (d) comparaison avant/après. À défaut, conserver le texte. Les mots-clés ne doivent jamais être retirés au nom d'un nettoyage esthétique.


## RÈGLE PERMANENTE — PÉRIMÈTRE DES PARTENARIATS BOOKMAKERS (16/12/2026)
- Les quatre partenariats BTTSPredict sont internationaux/globaux : 1xBet Global (et non 1xBet Sénégal), LineBet, MelBet et 888Starz.
- Ne jamais qualifier ces relations de partenariats régionaux, sénégalais ou africains. Ne jamais déduire la portée du partenariat du pays d'accès d'une offre.
- Distinguer systématiquement : (1) périmètre international de la relation partenaire, (2) disponibilité légale/technique du bookmaker selon le pays, (3) éligibilité et conditions d'une promotion précise selon le pays et le compte.
- Les mentions Sénégal/Afrique ne peuvent décrire qu'un marché, une disponibilité ou un plafond propre à une offre, jamais le périmètre du partenariat.
- Ne pas affirmer qu'un code ou une promotion fonctionne dans tous les pays sans preuve officielle. Ne pas modifier les bonus/rollovers/plafonds non confirmés.


## 16 DÉCEMBRE 2026 — NOUVEAUX GARDE-FOUS DE REFONTE PROMOTIONNELLE
- La refonte éditoriale et visuelle est autorisée pour les seules pages promotionnelles explicitement inscrites dans la liste blanche de la tâche/PR. Les interdictions globales de modifier tout texte ou tout SEO ne s'appliquent plus à ces pages autorisées.
- Référence normative : `docs/PROMOTIONAL_REDESIGN_GUARDRAILS_2026-12-16.md`.
- Les cinq pages SEO protégées, l'accueil, les pronostics, VIP, paiements, données, moteur, URLs et liens affiliés restent protégés hors autorisation distincte.
- Les textes et métadonnées promotionnels peuvent être améliorés avec baseline GSC et comparaison avant/après. Les conditions commerciales doivent être prouvées par source opérateur/manager datée ; aucune extrapolation de disponibilité mondiale.
- L'audit visuel doit se limiter aux URL explicitement listées, vérifier le nombre exact attendu, supprimer les anciens artefacts et ne pas téléverser de captures si le run courant échoue.
- CI corrigée : assertion de test alignée sur le périmètre explicite, garde-fou du nombre exact de routes, nettoyage des artefacts obsolètes et uploads conditionnés à la réussite.
- Commit de travail après ces changements : `f4919c4ef820f49b2eadc72a81cb6bebbb3870b3` (la CI doit encore valider le HEAD final).
