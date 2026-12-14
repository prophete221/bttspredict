# AUDIT SEO & GOOGLE SEARCH CONSOLE — BTTSPredict
## Phase 1 — Audit général avant refonte (aucune modification SEO effectuée)

| Item | Valeur |
|---|---|
| Propriété analysée | `sc-domain:bttspredict.com` |
| Accès GSC direct | **NON** — aucune connexion console/API disponible dans cette session |
| Sources réellement utilisées | (1) **Export xlsx primaire** `bttspredict.com-Performance-on-Search-2026-12-09.xlsx` présent à la racine du dépôt — filtre « Type de recherche : Web (textuel) », période « Les 28 derniers jours » = **2026-11-10 → 2026-12-07** ; (2) **Extraction 3 mois Linebet** documentée dans `docs/seo/linebet-gsc-analysis-2026-12-05.md` (export reçu le 05/12/2026) ; (3) fenêtre « 28 derniers jours au 31/10 » publiée dans `DESIGN_REFACTOR_PROGRESS.md` §1.2/§3 (export du 02/11/2026) ; (4) extractions Windsor.ai consignées dans le même journal (07–12/12/2026) |
| Règle appliquée | `GLM_ROADMAP_SEO_SAFE_2026-12-14.md` §3 : toute donnée absente ou insuffisante = page protégée |

Ce document ne modifie **aucun titre, texte, Hn, meta, canonical, hreflang, donnée structurée ou URL**.

---

## 1. Performance globale du site (fenêtre 10/11 → 07/12/2026, 28 jours)

| Métrique | Valeur (somme de la série quotidienne `Graphique`) |
|---|---|
| Clics | **2 510** |
| Impressions | **21 631** |
| CTR moyen | **11,60 %** |
| Position moyenne pondérée | **≈ 15,96** |
| Somme de la table Pages (316 URL) | 2 572 clics / 23 703 impressions (écart normal vs série quotidienne, non forcé) |
| Somme des requêtes (519 requêtes) | 1 681 clics / 16 001 impressions |

Comparaison avec la fenêtre précédente connue (04/10 → 31/10, export du 02/11 : 1 080 clics / 9 462 impressions) : **les clics 28 j ont plus que doublé** (+132 %) et les impressions ont plus que doublé (+129 %). Le site est en croissance organique nette sur la période couverte par les deux exports. (Attention : les deux fenêtres ne sont pas contiguës — 01/11 au 09/11 non couvertes.)

### 1.1 Appareils (28 j)

| Appareil | Clics | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| Mobile | **2 304 (91,7 % des clics)** | 16 438 | 14,02 % | **11,95** |
| Ordinateur | 178 | 4 930 | 3,61 % | 26,87 |
| Tablette | 28 | 263 | 10,65 % | 18,90 |

**Le mobile concentre 91,7 % des clics avec la meilleure position moyenne (11,95)** : la refonte visuelle doit être mobile-first et ne peut pas dégrader le rendu 390 px. C'est le critère de priorisation n°1.

### 1.2 Pays (28 j, top — clics / impressions / position)

Kenya 529/3 440/12,49 · Nigéria 295/1 870/15,61 · Ouganda 219/1 578/16,90 · Afrique du Sud 116/1 008/12,90 · Côte d'Ivoire 92/542/11,04 · Tanzanie 74/334/9,40 · Royaume-Uni 67/1 753/**24,30** (CTR 3,8 % seulement) · Cameroun 64/587/7,17 · Maroc 57/**1 226**/22,56 (audience AR Melbet) · Zimbabwe 52/364/5,66 · France 48/381/16,02 · Ghana 47/395/8,17.

Lecture : le trafic est massivement est-africain/anglophone ; le Royaume-Uni et le Maroc génèrent de grosses impressions à position faible ou moyenne avec très peu de clics — cohérent avec les pages EN positionnées 18–27 et la page AR Melbet en page 2–3.

### 1.3 Requêtes qui font vivre le site (28 j, top 10)

| Requête | Clics | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| sure btts and over 2.5 today | **632** | 1 781 | 35,49 % | **2,60** |
| gg over 2.5 prediction | 144 | 1 049 | 13,73 % | 6,95 |
| btts predictions today | 91 | 1 180 | 7,71 % | 14,23 |
| btts predictions | 86 | 1 130 | 7,61 % | 14,98 |
| btts and over 2.5 predictions today | 80 | 388 | 20,62 % | 3,23 |
| btts prediction | 55 | 602 | 9,14 % | 9,40 |
| btts pronostic | 47 | 353 | 13,31 % | 3,54 |
| prediction btts yes today | 47 | 243 | 19,34 % | 8,25 |
| prediction btts over 2.5 goals | 35 | 102 | 34,31 % | 3,46 |
| gg and over 2.5 prediction | 33 | 421 | 7,84 % | 7,71 |

Lecture : la requête n°1 (« sure btts and over 2.5 today », 632 clics à la position 2,6) correspond à la page `/en/btts-and-over-2-5-predictions-today` — **la page la plus rentable du site et la plus fragile**. Les mots-clés stratégiques (« sure », « fiable », « pronostic ») sont le cœur du trafic : ils sont gelés par la roadmap (§1.2 : mots-clés protégés).

---

## 2. Pages avec clics (28 j) — cœur de la liste protégée

**30 pages** ont reçu au moins 1 clic (21 hors match, 9 pages match). Toutes sont classées `PROTECTED_NO_CONTENT_CHANGE` dans `SEO_PROTECTED_URLS.csv`.

| Page | Clics | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| /en/btts-and-over-2-5-predictions-today | **1 061** | 4 751 | 22,33 % | **5,19** |
| /en | 608 | 6 218 | 9,78 % | 18,34 |
| /en/over-2-5/predictions/today | 465 | 3 855 | 12,06 % | 9,72 |
| / | 166 | 1 186 | 14,00 % | **5,00** |
| /over-2-5/statistics | 43 | 301 | 14,29 % | 50,52 |
| /btts/predictions/today | 43 | 270 | 15,93 % | 21,92 |
| /en/ai-correct-score-predictions | 41 | 199 | 20,60 % | 12,31 |
| /en/btts/predictions/today | 34 | 178 | 19,10 % | 46,83 |
| /btts-and-over-2-5-predictions-today | 27 | 631 | 4,28 % | 42,25 |
| /btts/predictions/tomorrow | 21 | 485 | 4,33 % | 43,42 |
| /over-2-5/predictions/today | 21 | 171 | 12,28 % | 35,98 |
| /ai-correct-score-predictions | 13 | 31 | 41,94 % | 67,39 |
| **/ar/code-promo-melbet** | **4** | **3 024** | **0,13 %** | **25,25** |
| /en/statistiques | 4 | 24 | 16,67 % | 14,42 |
| /vip | 3 | 9 | 33,33 % | 6,00 |
| /en/resultats-verifies | 2 | 17 | 11,76 % | 15,82 |
| /resultats-verifies | 2 | 16 | 12,50 % | 19,94 |
| /ar/ai-correct-score-predictions | 2 | 8 | 25,00 % | 7,62 |
| /methodologie | 1 | 6 | 16,67 % | 56,50 |
| /historique | 1 | 6 | 16,67 % | 84,67 |
| /pronostics | 1 | 5 | 20,00 % | 12,00 |
| 9 pages /match/ et /en/match/ | 9 au total | 95 | — | 5,5–26,3 |

Constat notable hors top 5 : `/over-2-5/statistics` (43 clics à pos 50,5), `/en/btts/predictions/today` (34 clics à pos 46,8) — pages à fort CTR malgré une position faible : leurs visiteurs cliquent dès qu'ils les trouvent. `/ai-correct-score-predictions` FR : CTR 41,9 % à pos 67 — signal fort d'intention mais exposition quasi nulle.

---

## 3. Pages promotionnelles : pourquoi des impressions sans clics

### 3.1 Les chiffres exacts (28 j, export primaire)

| Page | Clics | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| /ar/code-promo-melbet | 4 | **3 024** | 0,13 % | 25,25 |
| /code-promo-linebet-senegal | 0 | 388 | 0 % | 25,73 |
| /bonus-888starz | 0 | 299 | 0 % | 22,73 |
| /en/code-promo-1xbet | 0 | 202 | 0 % | 26,49 |
| /en/code-promo-linebet-senegal | 0 | 4 | 0 % | **2,00** (4 impr. seulement) |
| /code-promo-1xbet | 0 | 3 | 0 % | 1,67 |
| /code-promo-melbet | 0 | 3 | 0 % | 1,67 |
| /en/code-promo-melbet | 0 | 2 | 0 % | 4,00 |
| /en/code-promo-linebet | 0 | 2 | 0 % | 28,00 |
| /en/bonus-888starz | 0 | 1 | 0 % | 1,00 |
| /en/bonus-888starz-btts221 | 0 | 1 | 0 % | 2,00 |

Croisement avec l'export 3 mois Linebet (05/12/2026) : **toutes les requêtes Linebet sont à 0 clic sur 90 jours** ; la page FR : 705 impressions, 0 clic, position 20,53 ; la page EN : 27 impressions, **1 clic**, position 24,15. Croisement avec la fenêtre 04–31/10 : `/code-promo-linebet-senegal` 205 impr., 0 clic, pos 16,46 ; `/bonus-888starz` 23 impr., 0 clic, pos 10,17.

### 3.2 Les requêtes réellement affichées (28 j) et leur position

| Requête | Clics | Impressions | Position |
|---|---:|---:|---:|
| برومو كود melbet (AR) | 0 | 613 | 27,38 |
| برومو كود melbet رهان مجاني (AR) | 1 | 386 | 25,45 |
| code promo linebet | 0 | 278 | 24,96 |
| الرمز الترويجي melbet (AR) | 0 | 266 | 19,61 |
| رمز ترويجي melbet (AR) | 0 | 266 | 20,25 |
| البرومو كود melbet (AR) | 0 | 224 | 22,84 |
| كود برومو melbet (AR) | 0 | 206 | 25,28 |
| code promo 888starz | 0 | 168 | 20,65 |
| أفضل برومو كود melbet (AR) | 0 | 157 | 28,57 |
| رمز ترويجي مجاني melbet (AR) | 0 | 119 | 23,09 |
| بروموكود melbet (AR) | 0 | 88 | 24,44 |
| 1xbet promo code (EN) | 0 | 46 | 15,80 |
| linebet code promo | 0 | 46 | 28,87 |
| 888starz promo code (EN) | 0 | 17 | 30,53 |
| code promo 888starz cote d'ivoire | 0 | 7 | 18,43 |
| 888starz vérifier coupon | 0 | 16 | 35,94 |

Lecture structurée :
1. **La demande existe et est mesurable** : ~2 300 impressions/28 j sur les seules variantes AR de « برومو كود melbet », ~380 sur « code promo linebet » (FR+EN combinées), ~200 sur « code promo 888starz ».
2. **La position moyenne se situe entre 19 et 29** sur ces requêtes — pages 2 et 3 de Google. À ces positions, un CTR de l'ordre de 0,1–0,5 % est le comportement attendu des SERP (hypothèse de référence sectorielle, pas une donnée mesurée ici). Le déficit de clic est **d'abord un déficit de classement**, pas d'indexation.
3. **Intention** : les requêtes AR incluent « رهان مجاني » (pari gratuit) — l'utilisateur cherche une offre gratuite concrète. Les requêtes 888starz incluent « vérifier coupon » — intention de validation. Le contenu actuel affiche code + « bonus 300 % » dès le title : l'alignement d'intention est correct **sur le papier**, mais Google montre la page en page 2–3, donc le test réel du snippet n'a presque jamais été exposé aux utilisateurs.
4. **Concurrence SERP** (captures du 10/12/2026 documentées dans `AUDIT_CONCURRENTIEL_PROMO_2026-12-10.md`) : sur `code promo linebet`, les premiers résultats sont des concurrents établis (SportyTrader, TopMercato) et des pages officielles de l'opérateur ; BTTSPredict n'apparaît pas dans les premiers résultats visibles. Même schéma sur `1xbet promo code` (page officielle 1xBet en tête).

### 3.3 Ce que montre le snippet actuel vs ce que Google a montré pendant la fenêtre

Les titles/descriptions actuels (mesurés sur le build du 14/12/2026) sont **transactionnels et récents** :
- `/code-promo-linebet-senegal` : « Code promo Linebet Sénégal 2026 : VISION221 — bonus 300 % » (title 71 car., desc 167 car.)
- `/code-promo-1xbet` : « Code promo 1xBet 2026 : vipbtts — bonus de 300 % » (62/161)
- `/code-promo-melbet` : « Code promo Melbet 2026 : Bttswin — bonus de 300 % » (63/162)
- `/bonus-888starz` : « Code promo 888Starz 2026 : btts221 — bonus de 300 % » (65/164)
- AR Melbet : « برومو كود Melbet 2026: Bttswin — بونص 300% » (RTL correct)

**Ces formulations ont été déployées après la fenêtre de données** (sessions 29–30 du journal, 10–11/12/2026). L'export 28 j décrit donc majoritairement les **anciens** snippets (quasi identiques entre bookmakers d'après l'audit du 05/12). Conclusion mesurable : le changement de snippet de décembre n'a **pas encore de données** pour être jugé ; toute nouvelle retouche éditoriale maintenant se ferait sans référence fiable. C'est un argument supplémentaire pour ne pas rouvrir les textes avant le prochain export GSC.

### 3.4 Cannibalisation et duplication (vérifiées)

- Aucune vraie paire de titles dupliqués au HEAD audité (contrôle postbuild : 0 doublon ; 2 alias volontaires documentés par canonical).
- La variante Sénégal (`/code-promo-linebet-senegal`, pos 25,73 à 388 impr.) et la page internationale (`/code-promo-linebet`, 2 impr. seulement) ne se disputent pas la même requête à volume — la distinction d'intention (Sénégal vs international) est en place.
- Les pages EN/AR miroir ont des impressions trop faibles pour cannibaliser (sauf AR Melbet, seule page promo AR à volume — unique dans sa langue).
- Maillage interne : la page d'accueil et le hub `/codes-promo` relient les 4 bookmakers (amélioré le 05/12) ; les pages promo se relient entre elles. Le hub `/codes-promo` et `/en/promo-codes` n'apparaissent **pas** dans les 316 pages GSC de la fenêtre : ils ne génèrent presque aucune impression — leur maillage vers les pages qui performent est donc limité en pratique.

### 3.5 Problèmes techniques de rendu qui affectent ces pages

Rien d'indexation-bloquant mesuré : 200 OK en production sur les promos FR/EN/AR (testé le 14/12), canonical corrects, `rel="sponsored nofollow noopener"` sur les liens affiliés (vérifié par les tests du dépôt), JSON-LD valides. Les fragilités générales (D1 AR 404, D2 match 403, D3 poids du flux, D4 hreflang on-page) sont détaillées dans FULL_TECHNICAL_AUDIT.md.

---

## 4. Diagnostic : faits confirmés / hypothèses / non vérifiables

### 4.1 Faits confirmés par les données primaires
1. Les 4 pages promo principales sont exposées en **positions moyennes 19–29** (pages 2–3).
2. La demande existe (~4 000 impressions/28 j cumulées sur les promos) et est concentrée sur Melbet AR (75 % des impressions promo).
3. Toutes les requêtes Linebet sont à **0 clic sur 90 jours** (export du 05/12) malgré 705 impressions sur la page FR.
4. Les concurrents en tête de SERP affichent code + bonus + année + CTA (captures du 10/12).
5. Les snippets actuels ont changé **après** la fenêtre de données — aucun effet mesurable disponible.
6. Le CTR site global est de 11,6 % avec la position moyenne 15,96 — le site « convertit » bien là où il est bien classé ; les promos sont le seul segment à position dégradée.

### 4.2 Hypothèses à vérifier (non prouvées)
1. Le CTR très faible des positions 20–29 est conforme au comportement attendu de la SERP à ces rangs — hypothèse sectorielle, à valider par la progression après gain de position.
2. Le snippet actuel (code + 300 % + année) peut améliorer le CTR une fois mieux classé — non mesurable aujourd'hui.
3. La concurrence (pages éditoriales établies + pages officielles opérateurs) est plus forte sur l'autorité ; un gain de position passerait probablement par des signaux externes et un maillage interne renforcé vers ces pages — hors périmètre de cette mission.
4. La page AR Melbet cible un marché MENA (Maroc/Égypte/Algérie — extractions Windsor du 10/12 consignées dans le journal) ; son title actuel ne mentionne pas « رهان مجاني » (pari gratuit) pourtant présent dans la requête la plus cliquée (1 clic/386 impr.) — toute reformulation est **bloquée** (page protégée : 4 clics).

### 4.3 Non vérifiables dans cette session
- Données GSC en direct (post-07/12), ventilation 90 jours par URL hors Linebet, CTR par position réel du site, effet des titles de décembre.

---

## 5. Classification réglementaire des URLs

Résultat complet : **442 URLs classées** dans `SEO_PROTECTED_URLS.csv` —
- `PROTECTED_NO_CONTENT_CHANGE` : **426** (pages avec clics, positions ≤10, liste explicite §3.4, pages non promo, prudence 11–20) ;
- `BLOCKED_GSC_DATA_MISSING` : **10** (pages promo sans confirmation 90 j : bonus-888starz, bonus-888starz-btts221, code-promo-linebet, codes-promo, en/code-promo-1xbet, en/code-promo-linebet, en/promo-codes et 3 variantes AR) — **protégées par défaut** ;
- `OUT_OF_SCOPE` : **6** (routes système : 404, _not-found, maintenance, predictions-archive, vip-admin, linebet-promo-code en 301 legacy).

`SEO_EDITABLE_PROMO_URLS.csv` : **0 URL éligible**. Les conditions cumulatives §3.3 (zéro clic 90 j ET 28 j + position hors top 10 + données complètes + inscription préalable) ne sont réunies pour aucune page :
- `/ar/code-promo-melbet` : 4 clics → protégée.
- `/en/code-promo-linebet-senegal` : 1 clic sur 90 j (doc du 05/12) et position ≤10 sur ses 4 impressions → protégée.
- `/code-promo-linebet-senegal` : 0 clic sur les deux fenêtres, mais positions historiques **16,46** (04–31/10) et **20,53** (90 j) → **bande 11–20 = protégée par prudence** (§3.3).
- `/bonus-888starz` : position 10,17 sur 04–31/10 → protégée par prudence ; données 90 j absentes → protégée par défaut.
- Les autres : données 90 j absentes → protégées par défaut.

**Conséquence pour la mission** : aucun texte, title, H1 ni meta de page promo ne peut être modifié dans la suite de la mission sans instruction écrite contraire du propriétaire, et la phase actuelle (audit) n'en modifie de toute façon aucun.

---

## 6. Ce que la refonte visuelle NE DOIT PAS faire (rappels opposables)

1. Aucun changement d'URL, de canonical, d'hreflang, de sitemap, de robots, de redirection.
2. Aucune modification de title, meta description, H1, contenu éditorial indexable des 426 pages protégées.
3. Aucune suppression ni déplacement hors contexte de texte indexable ; le contenu peut être **présenté** autrement (design), pas réécrit.
4. Aucun changement des liens affiliés, des codes (VISION221, vipbtts, Bttswin, btts221), ni des événements de suivi.
5. Aucun changement des données structurées (447 blocs valides au HEAD audité).

---

## 7. Opportunités constatées (aucune action sans validation)

1. **`/en`** : 608 clics mais position 18,34 pour 6 218 impressions — la plus grosse réserve d'impressions du site. L'amélioration doit venir du design (délai d'affichage des pronostics, D3) et de la vitesse, pas du texte (page protégée).
2. **`/over-2-5/statistics`** (43 clics à pos 50,5) et **`/en/btts/predictions/today`** (34 clics à pos 46,8) : CTR élevé à position faible → pages à fort potentiel si elles gagnent des positions ; design + performance uniquement.
3. **Requête n°1 du site** (« sure btts and over 2.5 today », 632 clics, pos 2,6, CTR 35 %) : la page `/en/btts-and-over-2-5-predictions-today` porte ce trafic — sa stabilité visuelle et fonctionnelle est l'enjeu n°1 de la refonte.
4. **Pages match** : 1 002 impressions/28 j avec seulement 9 clics et 242 URLs dont ~79 % n'existent plus (D2) — la rétention/réponse serveur est le vrai sujet, pas leur design.
5. **AR** : 3 532 impressions/28 j partiellement perdues sur des 404 (D1) — décision produit requise.
