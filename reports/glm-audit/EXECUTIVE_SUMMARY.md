# SYNTHÈSE EXÉCUTIVE — AUDIT GÉNÉRAL BTTSPredict AVANT REFONTE
## Phase 1 — Audit uniquement · Aucune modification de code, contenu, CSS, SEO ou données

| Item | Valeur |
|---|---|
| Dépôt / branche | `prophete221/bttspredict` / `glm/seo-safe-technical-repair-2026-12-14` |
| SHA de base de la mission | `a93fff7d5d4cb7c25bdc3f201c592f9b68a003c2` (main) |
| SHA audité (HEAD branche) | `facbc424ebb1aa4660782aac417f25cc9bcff8f0` |
| SHA du commit d'audit | tête de la branche après le commit de cette session (communiqué au propriétaire) |
| Date | 14–15 décembre 2026 |
| Périmètre | 179 pages exportées (97 FR / 77 EN / 5 AR), 442 URLs classées GSC, 17 routes × 3 viewports auditées en navigateur, 1 099 tests |
| Modification de production | **AUCUNE** — aucun merge, aucun déploiement, aucun transfert FTP |

---

## 1. Ce que l'audit a confirmé (état de santé)

1. **Le socle technique est sain** : 1 099 tests verts, lint 0 erreur, TypeScript 0 erreur, build statique exit 0, 8 vérifications post-build vertes (titles 179/179, JSON-LD 447 blocs valides, 1 882 images avec alt, liens match/promo AR résolus).
2. **Aucune erreur console, aucune exception JS, aucune requête réseau échouée, aucun débordement horizontal** mesurés sur 51 combinaisons route × viewport de l'export local (manifeste horodaté).
3. **Le référencement est en croissance** : 2 510 clics / 21 631 impressions sur la fenêtre 10/11→07/12 (export GSC du 09/12), contre 1 080 clics / 9 462 impressions sur la fenêtre 04/10→31/10 — **plus que doublé**.
4. La sécurité visible est correcte (CSP stricte, HSTS, en-têtes, aucun secret commité, API VIP isolée).

## 2. Les trois problèmes majeurs découverts (non signalés en ces termes auparavant)

### P1 — Des pages arabes bien positionnées servent un 404 (découverte principale)
40 URLs `/ar/*` encore présentes dans l'index Google ont généré **3 532 impressions et 7 clics en 28 jours** avec des positions remarquables (`/ar/vip` **pos 1,12**, `/ar/methodologie` 2,11, `/ar/btts/predictions/today` 3,11, `/ar/competitions` 5,49, 9 sous-pages compétitions pos 4–8, 20 pages match AR). Toutes renvoient aujourd'hui **404 serveur** (`.htaccess` lignes 38–44 + prune du build ; vérifié en production le 14/12). Ce trafic d'impressions est perdu quotidiennement (~126 impr./jour) et Google désindexera progressivement ces URL. **Décision produit requise** : réactiver ces routes AR ou (avec autorisation écrite, les redirections étant interdites par défaut) les rediriger vers leurs équivalents FR/EN.

### P2 — Les pages match expirées répondent 403 (au lieu de 404)
242 URLs match connues de Google sur 28 j (1 002 impressions, 9 clics) ; l'export n'en contient que ~51. Les URL expirées répondent **HTTP 403 avec la page d'erreur générique de l'hébergeur** (vérifié en production), un statut que Googlebot réessaie et interprète mal, sur des URL qui ont encore reçu des clics récents. Correction serveur à autoriser séparément (`.htaccess` = configuration de production, gelée pendant l'audit).

### P3 — Le flux de données pénalise l'affichage des pronostics (cause racine confirmée)
`predictions.json` pèse **1,1 Mo** (il faisait 405 Ko lors de la mesure du 12/12) et est téléchargé **côté client** par **7 composants** ; le navigateur l'a demandé **2 fois** sur les pages les plus importantes (`/`, `/en`, BTTS du jour, combiné EN…). Les pages dotées d'une graine statique affichent leurs cartes en ~370–850 ms localement ; l'accueil, sans graine, attend le fetch complet (écran « 0 matchs affichés » constaté le soir). Le remède existe déjà dans le dépôt (`/correct-score-feed.json` pour le Score Exact) : le généraliser **sans toucher au schéma public** — correction technique à autoriser.

## 3. Pages promotionnelles : la cause dominante est la position, pas l'indexation

Données primaires (export xlsx du 09/12, fenêtre 28 j) : `/ar/code-promo-melbet` 4 clics / 3 024 impressions / **pos 25,25** ; `/code-promo-linebet-senegal` 0 clic / 388 impr. / pos 25,73 ; `/bonus-888starz` 0 clic / 299 impr. / pos 22,73 ; `/en/code-promo-1xbet` 0 clic / 202 impr. / pos 26,49. Export 3 mois Linebet (05/12) : **0 clic sur toutes les requêtes Linebet** malgré 705 impressions. Les positions 19–29 (pages 2–3) rendent le CTR quasi nul ; les concurrents en tête affichent code + bonus + année + CTA (captures du 10/12). Les titles transactionnels actuels (avec code + année + « 300 % ») ont été déployés **après** la fenêtre de données : leur effet n'est pas encore mesurable.

**Classification réglementaire** : 442 URLs classées → **426 PROTECTED_NO_CONTENT_CHANGE** (clics, positions ≤10, liste explicite, non-promo, prudence 11–20) · **10 BLOCKED_GSC_DATA_MISSING** (promos sans confirmation 90 j — protégées par défaut) · 6 OUT_OF_SCOPE. **Le périmètre réel du gel éditorial est donc 436 pages** (426 strictes + 10 protégées par défaut) ; les 6 OUT_OF_SCOPE sont des routes système non indexables (recompte du 15/12 : 442 lignes, 0 doublon, 426+10+6 = 442 — voir AUDIT_COMPLEMENT_PHASE2_2026-12-15.md §2). **`SEO_EDITABLE_PROMO_URLS.csv` = 0 URL éligible** : aucune page ne remplit les conditions cumulatives §3.3 (même `/code-promo-linebet-senegal`, à 0 clic sur 28 j et 90 j, tombe dans la bande de position 11–20 → protégée par prudence). **Aucune modification éditoriale n'est donc autorisée dans la suite de la mission sans instruction écrite contraire.**

## 4. Défauts UX visuels confirmés (captures datées)

1. **U1 (P1)** — Sur `/vip` mobile, le trophée décoratif doré **chevauche les titres** et « 30 jours par paiement » est tronqué (capture `2026-12-14_vip_mobile_top.jpg`) — page de conversion, correction visuelle prioritaire.
2. **U2 (P2)** — Le bandeau de consentement recouvre le premier contenu sur mobile **et** desktop (accueil, BTTS, page n°1 EN).
3. **U3/U4/U6/U7 (P3)** — Grille de filtres irrégulière, ordre bidi du H1 arabe mixte, incohérences de CTA entre familles, états vides sans orientation.
4. Dette structurelle : **7 couches de CSS** (24 853 lignes) se superposent — la refonte doit consommer cette dette, pas l'ajouter.

## 5. Proposition de refonte (résumé — détail dans REDESIGN_PROPOSAL.md)

Direction validée par le propriétaire appliquée à tout le site : **noir/graphite + bleu glacier**, cartes de match premium (référence Lovable validée + adaptateur Concept C), navigation app-sportive (barre mobile + sidebar desktop), RTL arabe de première classe, tokens uniques remplaçant les 7 couches. Exécution en **10 lots** (L0 tokens → L10 consolidation), chaque lot sur branche dédiée avec captures avant/après, tests complets, diff SEO à zéro variation sur les pages protégées, **aucun merge ni déploiement sans autorisation**.

## 6. Garanties de préservation

1. **Parcours** : 30 parcours documentés dans `USER_JOURNEY_PRESERVATION.csv` (départ, étapes, boutons, routes, validations, résultat attendu, composants de preuve) — référence opposable pour chaque lot.
2. **SEO** : 426 pages protégées listées avec métriques GSC et critères ; les 8 tests de gel SEO doivent passer **sans mise à jour de hash** ; diff automatisé titles/descriptions/canonical/hreflang/JSON-LD après chaque lot.
3. **Données/VIP/affiliation** : aucun changement — codes VISION221, vipbtts, Bttswin, btts221 et liens affiliés intacts, vérifiés par les tests existants.
4. **Règle d'arrêt respectée** : cette phase ne contient **que** des rapports, preuves et captures — aucun fichier applicatif modifié (vérifiable au diff du commit).

## 7. Limites honnêtes de l'audit

- Pas d'accès GSC en direct : données utilisées = export xlsx du 09/12 (28 j), doc 90 j Linebet du 05/12, fenêtre octobre du 02/11, extractions Windsor consignées dans le journal — toutes datées et citées.
- Mesures navigateur = export local (latence ≠ production) ; Lighthouse production non relancé (aucun trafic artificiel généré).
- 17 routes représentatives auditées en profondeur en navigateur (toutes les familles) ; la couverture exhaustive 179 routes × 3 viewports est prévue à l'implémentation avec l'outil existant du dépôt.
- Parcours VIP payants non exercés (aucun paiement/notification).

## 8. Décisions attendues du propriétaire avant l'implémentation

1. **Valider le plan de refonte** (REDESIGN_PROPOSAL.md, lots L0–L10) — sans validation, rien ne commence.
2. **Trancher le sort des pages AR indexées** (P1) : réactivation vs redirection autorisée vs abandon assumé du signal.
3. **Autoriser (ou non) les corrections techniques** : D2 (403→404 serveur), D3 (flux compact), D4 (hreflang on-page), D5 (lang à la source) — chacune séparément, avec son périmètre exact.
4. **Confirmer le gel éditorial des promos** (liste blanche vide) ou instruire explicitement une exception.

---

## 9. ADDENDUM PHASE 2 (15/12/2026) — vérifications complémentaires demandées par le propriétaire

Complément détaillé avec preuves : **`AUDIT_COMPLEMENT_PHASE2_2026-12-15.md`** (+ CSV `AR_40_URLS_STATUT_GSC_MAPPING.csv` et `MATCH_242_URLS_STATUT_GSC.csv`). Aucune modification de code, donnée, SEO ou fonctionnalité — le diff du commit ne contient que des rapports.

1. **40 URL AR (P1)** : liste exacte livrée (famille d'ancienne route + équivalents FR/EN attendus). Mesure du 15/12 : **39 × 404, 1 × 200** (promo Melbet). Non-promo : 3 clics / 508 impressions / 28 j. Aucune restauration ni redirection effectuée — décision A/B/C attendue.
2. **442 vs 426** : recompte exact = 442 lignes (426 PROTECTED + 10 BLOCKED + 6 OUT_OF_SCOPE) ; **gel éditorial réel = 436 pages**. Formulation du résumé corrigée en conséquence.
3. **403 match (P2)** : sur les 242 URL match GSC, **208 × 403, 34 × 404, 0 × 200** ; les 9 pages avec clics sont toutes cassées. Cause racine démontrée : répertoires résiduels sans `index.html` sur le serveur + `Options -Indexes`. Options S1/S2/S3 proposées, préservant URL, résultats et données.
4. **predictions.json (P3)** : double chargement confirmé par le manifeste (7 routes × 3 viewports ; `/competitions` re-télécharge en réseau via `cache:'no-store'`) ; composants responsables identifiés (Navbar sur toutes les pages pour un seul champ, MatchCenter sans graine sur l'accueil, etc.). **Correction de Phase 1 : le fichier servi = 709 313 octets** (route compacte), non 1,1 Mo ; **servi sans compression** (gzip possible : −89 %) ; le JSON brut 1,1 Mo est de plus embarqué dans le bundle JS.
5. **hreflang/lang (D4/D5)** : `lang` déjà corrigé en production (postbuild OK). **D4 était un faux positif** : hreflang présent (`hrefLang`, valide) sur 77/179 pages ; vraies lacunes = 102 pages (match + 9 non-match) et **page n°1 sans paire `fr`**.
6. **Parcours** : 39 routes testées en production — 26 × 200, 4 × 301 legacy conformes, `/ar` 404 attendu ; marqueurs HTML présents ; **aucune divergence** avec les 30 parcours documentés (paiements VIP non exercés, par nature).
