# AUDIT TECHNIQUE COMPLET — BTTSPredict
## Phase 1 — Audit général avant refonte (aucune modification de code)

| Item | Valeur |
|---|---|
| Dépôt | `prophete221/bttspredict` |
| Branche auditée | `glm/seo-safe-technical-repair-2026-12-14` |
| SHA de base de la mission | `a93fff7d5d4cb7c25bdc3f201c592f9b68a003c2` (main au 14/12/2026) |
| SHA audité (HEAD de la branche) | `facbc424ebb1aa4660782aac417f25cc9bcff8f0` — « docs: record audit-first phase and design-only scope » |
| Date d'audit | 14–15 décembre 2026 |
| Méthode | Lecture intégrale du code + build de production local (`npm run build`, exit 0) + audit navigateur Playwright de l'export statique + tests HTTP sur la production (GET uniquement) |
| Modification de code | **AUCUNE** (conforme à la consigne : phase audit uniquement) |

Preuves brutes : `reports/glm-audit/audit_browser_manifest.json` (console, réseau, débordements, délais), `reports/glm-audit/screenshots/` (captures datées), `reports/glm-audit/TEST_BASELINE.md` (tests), `reports/glm-audit/SEO_GSC_AUDIT.md` (Search Console).

---

## 1. Architecture et volumétrie mesurée

| Élément | Valeur mesurée | Source |
|---|---|---|
| Framework | Next.js (App Router) + Tailwind + Radix UI, **export statique** (`output: "export"`), images non optimisées (`images.unoptimized: true`) | `next.config.ts` |
| Publication | FTP LWS via GitHub Actions (`deploy.yml`), allowlist différentielle `scripts/ftp-diff.mjs` ; jamais Vercel | workflows |
| Pages HTML exportées (build local) | **179** : 97 FR (dont ~51 pages match), 77 EN, 5 AR | `out/` du 14/12/2026 |
| Pages match exportées | ~51 (fenêtre du jour + jours à venir + quelques retentions) | `out/match/` |
| Sitemap | 79 URLs, 248 liens hreflang (fr 79, en 75, x-default 79, ar 15). **Aucune page match dans le sitemap** | `out/sitemap.xml` |
| Flux de données public | `/predictions.json` **1 103 291 octets (1,1 Mo)** ; `/win-history.json` 378 926 octets ; `/correct-score-feed.json` (flux compact dédié Score Exact) | `out/` |
| CSS | 9 feuilles, **24 853 lignes** au total : globals 12 392 + identity-2026 3 388 + art-2026 2 815 + refonte-2026 2 237 + football-intelligence 2 059 + matchday-ui 1 137 + design-system 709 + hologram 107 + site-card-system 9 | `src/app/*.css` |
| Composants | 89 fichiers dans `src/components/bttsbet/` + `design/` (Concept C) + `ui/` (shadcn) | arborescence |
| Workers | `workers/vip-api` (Cloudflare Worker, API VIP privée : `/crypto/orders`, confirm, status) | `workers/vip-api/` |
| Tests | 159 fichiers de tests (Vitest + Python) ; **1 099 tests Vitest verts** au HEAD audité | `tests/` |

Chaîne de chargement CSS dans `layout.tsx` (ordre de cascade) : `globals.css` → `football-intelligence.css` → `bttspredict-design-system.css` → `matchday-ui.css` → `bttspredict-rebuild.css` → `refonte-2026.css` → `identity-2026.css` → `hologram-2026.css` → `art-2026.css` → `site-card-system.css`. **Sept couches de design system se superposent** — c'est la principale dette technique de la refonte visuelle demandée (voir REDESIGN_PROPOSAL.md).

Polices : locales (`inter-var`, `anton`, `jetbrains-mono`, `NotoSansArabic`) — aucun fetch réseau de police, bon point performance.

---

## 2. Inventaire des routes publiées (mesuré sur l'export)

### 2.1 Routes éditoriales FR (racine, sans préfixe)
`/`, `/btts/predictions/today`, `/btts/predictions/tomorrow`, `/over-2-5/predictions/today`, `/btts-and-over-2-5-predictions-today`, `/ai-correct-score-predictions`, `/resultats-verifies`, `/historique`, `/statistiques`, `/btts/statistics`, `/over-2-5/statistics`, `/methodologie`, `/btts-c-est-quoi`, `/guide-que-signifie-btts`, `/pronostics` (canonical vers le jour), `/vip`, `/aviator`, `/codes-promo`, `/competitions` + 12 slugs (`premier-league`, `laliga`, `serie-a`, `bundesliga`, `2-bundesliga`, `liga-portugal`, `eredivisie`, `jupiler-pro-league`, `scottish-premiership`, `austrian-bundesliga`…), `/match/[slug]` (SSG fenêtre courante), pages promo : `/code-promo-1xbet`, `/code-promo-linebet`, `/code-promo-linebet-senegal`, `/code-promo-melbet`, `/bonus-888starz`, `/bonus-888starz-btts221`, pages légales : `/cgu`, `/mentions-legales`, `/politique-confidentialite`, `/jouer-responsable`.

### 2.2 Routes EN (`/en/...`)
25 routes localisées via `src/app/[locale]/` : accueil, BTTS du jour, Over 2.5 du jour, combiné, Score Exact, VIP, statistiques, résultats, historique, méthodologie, aviator, compétitions + slugs, match `[slug]`, 6 pages promo, 4 pages légales, btts-c-est-quoi.

### 2.3 Routes AR (`/ar/...`)
**5 uniquement** : `/ar/code-promo-1xbet`, `/ar/code-promo-linebet`, `/ar/code-promo-melbet`, `/ar/bonus-888starz`, `/ar/bonus-888starz-btts221` (politique `src/lib/locale-route-policy.ts` + `src/lib/arabic-promo-routes.ts`). Toute autre URL `/ar/*` reçoit un **404 imposé par le serveur** (`.htaccess` lignes 38–44) — conséquences au §4.1.

### 2.4 Routes techniques (OUT_OF_SCOPE, non indexables)
`/predictions.json`, `/correct-score-feed.json`, `/win-history.json`, `/predictions-archive/*`, `/maintenance`, `/vip-admin/admin.html`, `404.html`, `_not-found`, `sitemap.xml`, `robots.txt`, `sw.js`, `manifest.json`.

---

## 3. Résultats des vérifications automatisées (HEAD audité)

| Contrôle | Résultat | Preuve |
|---|---|---|
| `npm test` (Vitest) | **1 099/1 099 verts, 151 fichiers, exit 0** | TEST_BASELINE.md §2 |
| `npm run lint` (ESLint) | **0 erreur, 0 avertissement, exit 0** | TEST_BASELINE.md §3 |
| `npx tsc --noEmit` | **exit 0** | TEST_BASELINE.md §4 |
| `npm run build` + postbuild | **exit 0** — 179 pages HTML | TEST_BASELINE.md §5 |
| Audit metadata postbuild | 179/179 titles ; 176/179 descriptions (absentes uniquement sur `maintenance`, `predictions-archive/index`, `vip-admin/admin` — toutes noindex) ; 0 vrai doublon de title ; alias volontaires documentés (`pronostics`→jour, `404`/`_not-found`) | log postbuild |
| Audit JSON-LD postbuild | 178 pages analysées, 176 avec JSON-LD, **447 blocs valides, 0 invalide** | log postbuild |
| Audit images postbuild | **1 882 images, 0 sans `alt`** | log postbuild |
| Contenu statique BTTS FR/EN | OK — 88 lignes `strict upcoming`, 22 ItemList | log postbuild |
| Liens internes match | OK — tous les liens vers fiches match résolvent vers des pages exportées | log postbuild |
| Liens internes promo AR | OK — les 5 pages AR existent et ne pointent que vers des routes AR publiées | log postbuild |
| `fix-html-lang` (postbuild) | 78 fichiers EN + 5 fichiers AR corrigés (`lang`/`dir` seulement) | log postbuild |
| Scan secrets | Aucun `.env` commité ; aucun secret détecté dans `src/`, `workers/`, `scripts/` | grep |

---

## 4. Défauts découverts (avec preuves)

Gravité : **P1 = bloquant/majeur**, P2 = important, P3 = mineur. Statut de confiance : **confirmé** (mesuré), **probable** (cause racine établie, effet indirect), **à vérifier** (nécessite mesure supplémentaire).

### D1 (P1, confirmé) — 40 URLs arabes indexées par Google servent désormais un 404 serveur
- **Preuve GSC** (export primaire 09/12/2026, fenêtre 10/11→07/12) : 40 URLs `/ar/*` ont généré **3 532 impressions et 7 clics en 28 jours**, dont des positions excellentes : `/ar/vip` position **1,12** (48 impr.), `/ar/methodologie` **2,11** (44 impr.), `/ar/btts/predictions/today` **3,11** (44 impr.), `/ar/competitions` **5,49** (37 impr.), 9 sous-pages `/ar/competitions/*` pos 4,0–8,0, `/ar/ai-correct-score-predictions` **2 clics** pos 7,62, 20 pages `/ar/match/*` (257 impr., 1 clic).
- **Preuve serveur** (test GET du 14/12/2026) : `GET /ar/vip` → **404** ; `/ar/methodologie` → 404 ; `/ar/btts/predictions/today` → 404 ; `/ar/competitions` → 404 ; `/ar` → 404. Seules les 5 promos AR répondent 200.
- **Cause racine** : `public/.htaccess` lignes 38–44 force `R=404` sur toute URL `/ar/*` sauf les cinq promos ; `scripts/prune-arabic-nonpromo.mjs` retire au build les pages AR non promo. Politique documentée dans le code (« seules les cinq promos arabes »), mais **l'index Google contient encore ces pages** et leur envoie du trafic quotidien perdu sur une page 404.
- **Risque** : déclassement progressif de signaux de position positifs (Google désindexe les 404), expérience utilisateur dégradée, impressions gaspillées (~126/jour).
- **Recommandation (hors périmètre de la présente mission — décision produit requise)** : soit réactiver ces routes AR (décision produit + traductions), soit, avec autorisation écrite explicite du propriétaire (les redirections sont interdites sans autorisation §1.2), les rediriger 301 vers leurs équivalents FR/EN. En attendant, aucune action.

### D2 (P1, confirmé) — Pages match expirées : 403 serveur au lieu de 404
- **Preuve GSC** : 242 URLs `/match/*` et `/en/match/*` dans les données 28 jours (**1 002 impressions, 9 clics**), dont 9 avec ≥1 clic (ex. `/en/match/club-brugge-vs-liverpool-2026-11-25` : 1 clic, pos 7,36).
- **Preuve serveur** (test GET du 14/12/2026) : `/en/match/club-brugge-vs-liverpool-2026-11-25` → **HTTP 403** avec page d'erreur générique de l'hébergeur (`403 Forbidden`, `robots: none,noindex,nofollow`) ; `/match/bayern-munich-vs-fc-cologne-2026-11-20` → 403 ; `/ar/match/lens-vs-marseille-2026-11-08` → 404 (règle AR). Exemples de matchs encore retenus répondent 200 (ex. `/match/barcelona-vs-aston-villa-2026-11-03`).
- **Cause racine** : la règle `.htaccess` ligne 59–61 vise un `R=404` mais l'hébergeur répond 403 dans ce cas ; la page site `404.html` n'est pas servie. L'export courant ne contient que ~51 pages match (fenêtre courante) sur 242 connues de Google.
- **Correction Phase 2 (15/12/2026 — cause racine précisée)** : le 403 ne vient pas d'une mauvaise réponse de la règle `R=404` mais de **répertoires résiduels sur le serveur** : le déploiement FTP différentiel retire les `index.html` expirés sans retirer les répertoires `/match/<slug>/` ; un répertoire existant sans `index.html` + `Options -Indexes` (ligne 49) → 403 Apache avant même la règle 59–61 (dont la condition `!-d` échoue). Preuves : URL jamais déployées → 404 propre ; URL déployées puis expirées → 403 avec page Apache LWS (`x-cache-status: HIT`) ; URL retenues → 200. Détail et options de correction : `AUDIT_COMPLEMENT_PHASE2_2026-12-15.md` §3. Mesure complète : 208 × 403, 34 × 404, **0 × 200** sur les 242 URL GSC (9 pages avec clics toutes cassées).
- **Risque** : le 403 est traité par Googlebot comme « accès refusé » (pas un 404 net), il est réessayé plusieurs fois ; les clics historiques pointent vers une page d'erreur sans navigation de secours.
- **Recommandation** : corriger la règle serveur pour renvoyer le 404 du site (ou une page « match terminé » 200) — correction technique à autoriser séparément car elle touche `.htaccess` (configuration de production, interdite pendant la phase audit).

### D3 (P1, confirmé) — Poids du flux de données et délai d'affichage des pronostics
- **Preuve** : `out/predictions.json` = **1,1 Mo**. Sept composants le téléchargent côté client (`BttsTodayDashboard`, `FreePredictions`, `FreePredictionsWidget`, `HomeEditorial`, `LiveTicker`, `MatchCenter`, `Navbar`) — grep effectué le 14/12/2026. Les cartes de pronostics ne s'affichent qu'après ce téléchargement + parsing.
- **Mesure navigateur** (export local, mobile 390 px) : voir `audit_browser_manifest.json` champ `first_prediction_visible_ms` par route ; la latence locale ne reproduit pas le réseau réel, mais la dépend structurelle au fichier complet est confirmée par le code. Une session antérieure (12/12) avait mesuré **~6,1 s** sur la production pour ce fichier (405 Ko à l'époque, il a triplé depuis).
- **Contexte** : un flux compact `/correct-score-feed.json` a été créé pour la page Score Exact (session du 12/12) ; **aucun équivalent n'existe pour l'accueil, BTTS du jour, Over 2.5 et le Match Center**.
- **Recommandation** (correction technique, §4.2 de la roadmap) : produire un flux compact par usage (comme déjà fait pour Score Exact) sans toucher au schéma public existant ni à `/predictions.json` (conservé pour compatibilité). À exécuter seulement après validation.
- **À vérifier** : mesure production à refaire après toute correction (la présente session ne dégrade pas la production).
- **Correction Phase 2 (15/12/2026 — poids réel corrigé)** : le fichier **servi** est `out/predictions.json` = **709 313 octets** (version compactée par la route `src/app/predictions.json/route.ts`) et **non 1,1 Mo** — les 1 103 291 octets mesurés en Phase 1 sont ceux de la **source `public/predictions.json`**. Nouveaux faits mesurés : (1) le fichier est **servi sans compression** en production (`content-length: 709313`, aucun `content-encoding` malgré le `DEFLATE` déclaré) ; gzip possible = 85 114 octets (−89 %) ; (2) 8 appelants identifiés (les 7 cités + `useCompetitionFeed.ts` avec `cache:'no-store'` qui provoque un 2ᵉ téléchargement réseau complet sur les pages compétitions) ; (3) le JSON brut 1,1 Mo est **embarqué dans le bundle JS** via 4 imports statiques (chunks de 710 Ko et 523 Ko) ; (4) accueil FR/EN sans graine statique → cartes bloquées derrière le fetch, contrairement aux pages à graine. Chronologie complète et corrections C1–C6 : `AUDIT_COMPLEMENT_PHASE2_2026-12-15.md` §4.

### D4 (P2) — `hreflang` on-page : la Phase 1 annonçait « absent » ; Phase 2 = faux positif corrigé, réel mais incomplet
- **⚠️ CORRIGÉ EN PHASE 2 (15/12/2026) : c'était un FAUX POSITIF.** La Phase 1 a cherché `hreflang` en minuscules alors que Next.js émet l'orthographe `hrefLang` (noms d'attributs HTML insensibles à la casse — valides et lus par les parseurs). Mesures corrigées : **77/179 pages (43 %)** ont de l'hreflang on-page dans le build ; **20/21 pages testées en production portent des alternates corrects** (promos : fr/en/ar/x-default). Les vraies lacunes restantes : 102 pages du build sans hreflang on-page (~90 pages match + 9 non-match : btts/predictions/tomorrow, btts/statistics, over-2-5/statistics, jouer-responsable, pronostics + 4 système) et **la page n°1 du site `/en/btts-and-over-2-5-predictions-today` n'a que `en` + `x-default` auto-référents, sans paire `fr`** (cause : `englishOnlyAlternates()` — asymétrie confirmée en production et dans le build). Détail : `AUDIT_COMPLEMENT_PHASE2_2026-12-15.md` §5.
- **Preuve initiale (fausse)** (build local 14/12/2026) : `out/index.html`, `out/btts/predictions/today.html`, `out/en/btts-and-over-2-5-predictions-today.html`, et **les 11 pages promo FR/EN/AR** contiennent **0** balise `<link rel="alternate" hreflang>` ; `out/sitemap.xml` contient 248 liens hreflang corrects (79 URLs, 15 AR).
- **Risque** : le signal de langue ne repose que sur le sitemap ; Google documente les balises hreflang on-page comme signal primaire en complément du sitemap. Sur la page n°1 du site (`/en/btts-and-over-2-5-predictions-today`, 1 061 clics/28 j), l'absence d'hreflang on-page entre FR/EN est un signal manquant.
- **Recommandation** : ajouter `alternates.languages` dans les blocs metadata des pages à trafic — **modification SEO protégée, interdite pendant la phase audit** (§1.2), à présenter séparément au propriétaire.

### D5 (P2, confirmé) — `lang="fr"` en brut sur tous les HTML avant correction post-build
- **Preuve** : le build Next.js émet `<html lang="fr">` pour toutes les pages ; le script postbuild `fix-html-lang.mjs` réécrit ensuite 78 fichiers EN et 5 fichiers AR (lang/dir uniquement). Le fichier servi est correct ; mais le HTML intermédiaire et toute chaîne de déploiement qui échapperait au postbuild publierait du `lang="fr"` sur les pages EN/AR (risque déjà documenté R1 dans DESIGN_REFACTOR_PROGRESS.md).
- **Recommandation** : corriger à la source dans `src/app/[locale]/layout.tsx` — nécessite de vérifier l'impact sur les 8 tests de gel SEO (le hash porte sur les blocs `metadata`, pas le JSX `<html>`, à confirmer avant toute modification). Hors périmètre de l'audit.
- **Confirmation Phase 2 (15/12/2026)** : mesure de 21 pages en production — `lang` correct partout (fr / en / ar + `dir="rtl"`). Le postbuild fonctionne ; le défaut est **résiduel** (fragilité de chaîne uniquement, aucun effet visible).

### D6 (P2, confirmé) — Dette CSS : sept couches de design system en cascade
- **Preuve** : 24 853 lignes sur 9 fichiers ; les feuilles `refonte-2026`, `identity-2026`, `art-2026`, `site-card-system` redéfinissent les mêmes tokens dans un ordre de priorité fragile (documenté dans les sessions 24, 73, 80 du journal). Toute refonte qui « recolore » sans consommer les couches recrée le problème.
- **Recommandation** : la refonte visuelle demandée doit être l'occasion de **consolider en un seul système de tokens** (voir REDESIGN_PROPOSAL.md §6), sans renommer les classes consommées par les 89 composants.

### D7 (P2, probable) — CTR quasi nul des pages promotionnelles à cause de la position SERP (positions 20–26)
- **Preuves** : voir SEO_GSC_AUDIT.md §3 (données primaires xlsx 09/12/2026 : `/ar/code-promo-melbet` 4 clics/3 024 impr. pos 25,25 ; `/code-promo-linebet-senegal` 0 clic/388 impr. pos 25,73 ; `/bonus-888starz` 0 clic/299 impr. pos 22,73 ; `/en/code-promo-1xbet` 0 clic/202 impr. pos 26,49 ; export 3 mois Linebet du 05/12 : 0 clic sur toutes les requêtes Linebet, pos moyennes 7–54).
- **Lecture** : à ces positions (pages 2–3 de la SERP), un CTR de quelques dixièmes de % est attendu. Les captures SERP du 10/12/2026 (`AUDIT_CONCURRENTIEL_PROMO_2026-12-10.md`) montrent des concurrents avec code + année + bonus + CTA en tête. Les titles actuels (transactionnels avec année + code + « 300 % ») ont été déployés **après** la fenêtre de données (sessions 29–30 du journal) : leur effet n'est **pas encore mesurable** dans cet export.
- **Statut** : cause principale **probable** (corrélée), pas prouvée causalement. Les hypothèses complémentaires (intention, snippet, maillage) sont détaillées dans SEO_GSC_AUDIT.md §4–6.

### D8 (P3, confirmé) — Meta descriptions légèrement longues sur les promos FR
- **Preuve** (build local) : `/code-promo-linebet-senegal` 167 caractères, `/code-promo-1xbet` 161, `/code-promo-melbet` 162, `/bonus-888starz` 164 (seuil usuel 160). Titles : 71 car (`/code-promo-linebet-senegal`), 69 (`/bonus-888starz-btts221`), 66 (`/code-promo-linebet`), 65 (`/bonus-888starz`).
- **Impact** : troncature en SERP possible. **Aucune correction** (textes protégés — la prudence §3.3 classe ces pages protégées).

### D9 (P3, confirmé) — Pages match absentes du sitemap (choix documenté, à réévaluer après D2)
- **Preuve** : 79 URLs dans le sitemap, 0 `/match/`. 242 URLs match connues de Google sur 28 j. Voir R4 dans DESIGN_REFACTOR_PROGRESS.md. Aucun changement proposé sans mesure.

### D10 (P3, confirmé) — Canonical `http://` isolé dans GSC
- **Preuve** : une entrée GSC `http://bttspredict.com/` (1 impr., pos 1,0) — la 301 HTTP→HTTPS existe dans `.htaccess` (ligne 3–4) et le canonical HTML pointe vers HTTPS ; entrée résiduelle bénigne de GSC. Aucune action.

### D11 (P3, confirmé) — `images.unoptimized: true`
- **Preuve** : `next.config.ts`. Les images ESPN (`a.espncdn.com`, ~500 px) sont servies telles quelles ; aucune génération de variantes responsive. Impact Core Web Vitals possible sur mobile (LCP des logos). À mesurer en production avant correction (correction autorisée §4.2 si faite sans toucher aux données).

### D12 (P3, confirmé) — Points d'attention console/réseau navigateur
- **Preuve** : manifeste `audit_browser_manifest.json` (audit local de l'export, 3 viewports × 17 routes). Détail au §5 ci-dessous. Les annulations Chromium `ERR_ABORTED` sont classées bénignes comme dans les audits précédents ; toute erreur DNS/4xx/5xx réelle est consignée.

---

## 5. Résultats de l'audit navigateur de l'export statique

Méthode : Playwright/Chromium headless, viewports 390×844, 768×1024, 1440×900, 17 routes (FR, EN, AR, contrôle 404 AR), serveur statique local avec mapping d'URLs propres (équivalent `.htaccess`), captures pleine page + écran (JPEG datées), console + network capturés. Preuve : `audit_browser_manifest.json` + `screenshots/` (102 fichiers datés 2026-12-14).

| Indicateur | Résultat mesuré (51 combinaisons route × viewport) |
|---|---|
| Réponses HTTP | 200 sur toutes les routes exportées ; `/ar/vip` → **404** (contrôle volontaire du comportement documenté D1) |
| Erreurs console (`error`) | **0** sur toutes les routes réelles ; les 3 seules entrées d'erreur du manifeste sont les 404 attendus du contrôle `/ar/vip` |
| Exceptions JS (`pageerror`) | **0** |
| Requêtes réseau échouées hors `ERR_ABORTED` | **0** |
| Débordements horizontaux | **0** (aucune combinaison ne dépasse la largeur du viewport) |
| `lang`/`dir` | **0 mismatch** : FR = `fr`, EN = `en/ltr`, AR = `ar/rtl` |
| Délai premier pronostic visible (local) | 368–850 ms sur les pages à graine statique (`/btts/predictions/today`, combiné EN, Over 2.5 EN, Score Exact, résultats) — l'accueil n'affiche ses cartes **qu'après** le fetch client (voir D3) |
| Requêtes `predictions.json` par page | **2 requêtes observées sur `/`, `/en`, `/btts/predictions/today`, `/en/btts-and-over-2-5-predictions-today`, `/en/over-2-5/predictions/today`, `/ai-correct-score-predictions`, `/competitions`, `/resultats-verifies`** — duplication d'appel du flux 1,1 Mo sur les pages les plus importantes (7 composants appellent le même fichier) ; le cache 1 h du `.htaccess` peut atténuer le second appel en production, la duplication d'appel reste un fait de code |
| État vide exercé | à 22–23 h Dakar, l'accueil affiche « 0 matchs affichés » (cartes 100 % client) tandis que BTTS du jour conserve sa graine statique (22 matchs) — **incohérence de graine statique entre accueil et dashboards** constatée |

**Limite déclarée** : cet audit navigateur porte sur l'export statique local, pas sur la production en direct (aucun trafic de test n'a été envoyé au-delà de GET de vérification). Les valeurs de délai locales ne remplacent pas une mesure production ; elles confirment la dépend structurelle (D3), pas la latence réelle.

### 5.1 Constats visuels directs (captures inspectées individuellement)

| Capture inspectée | Constat |
|---|---|
| `2026-12-14_home_mobile_top.jpg` | Hero propre et hiérarchisé ; compteur « 0 matchs affichés » honnête ; consentement recouvrant le début des cartes (U2) |
| `2026-12-14_btts__predictions__today_mobile_top.jpg` | Hero + graine statique 22 matchs ; grille de filtres irrégulière (U3) ; état vide propre |
| `2026-12-14_vip_mobile_top.jpg` | **Trophée doré chevauchant les titres VIP** + texte « 30 jours par paiement » tronqué (U1, P1) |
| `2026-12-14_code-promo-linebet-senegal_mobile_top.jpg` | Composition transactionnelle correcte : badge, fraîcheur, H1 avec code, bloc code visible |
| `2026-12-14_ar__code-promo-melbet_mobile_top.jpg` | RTL réel fonctionnel ; défaut bidi mineur du H1 mixte (U4) |
| `2026-12-14_en__btts-and-over-2-5-predictions-today_desktop_top.jpg` | Page n°1 : nav propre, hero intact (textes protégés), cartes avec données réelles (BTTS 70 %, Over 2.5 60 %, Team Over) ; consentement recouvrant la 2ᵉ carte (U2 aussi sur desktop) |

---

## 6. Sécurité et conformité (visible dans le périmètre)

| Contrôle | Résultat |
|---|---|
| En-têtes | HSTS preload, X-Content-Type-Options, X-Frame-Options SAMEORIGIN, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy (caméra/micro/géoloc interdites) — `.htaccess` 75–89 |
| CSP | stricte : `script-src 'self' 'unsafe-inline' + googletagmanager` ; `img-src` limité (self, espncdn, data:, GA) ; `connect-src` self + GA + workers VIP sur les seules pages VIP (SetEnvIf) ; `frame-ancestors 'none'` ; `base-uri`/`form-action` 'self' |
| Secrets | aucun `.env` commité, aucun secret détecté dans le code source audités (grep patterns AWS/privkey/sk_live) |
| robots.txt | autorise crawlers + bots IA ; bloque `/api/` et `/admin` ; sitemap déclaré |
| Accès VIP | API privée sur domaine workers.dev distinct, CSP dédiée sur les documents VIP ; les données publiques excluent les picks VIP (contrôlé par les tests existants `results-integrity`, `no-invented-data`) |
| Affiliation | liens `rel="sponsored nofollow noopener"` vérifiés par les tests du dépôt ; codes à casse exacte verrouillés par tests (`affiliate-consistency`, `canonical-linebet-links`) |

Aucune faille exploitable nouvelle n'a été observée dans le périmètre de l'audit statique ; cela ne constitue pas un test d'intrusion.

---

## 7. Ce qui n'a PAS pu être audité (limites)

1. **Google Search Console en direct** : aucun accès API/console dans cette session. Données utilisées : export xlsx primaire du 09/12/2026 (28 jours), doc d'extraction 3 mois Linebet du 05/12/2026, et extractions Windsor.ai consignées dans `DESIGN_REFACTOR_PROGRESS.md` (07–12/12/2026). Toutes datées et citées.
2. **Mesure production réelle** (TTFB, LCP, INP, délai réseau réel du flux) : non déclenchée pour ne pas générer de trafic artificiel sur la production au-delà des GET de vérification ; les mesures locales de l'export sont fournies avec leur limite.
3. **Lighthouse / PageSpeed en direct** : rapporté par des sessions antérieures comme défavorable sur mobile ; non reproduit ici (à re-mesurer en production avant corrections perf).
4. **Parcours VIP payants** : aucun paiement, aucune commande, aucune notification réelle déclenchés (interdits). Audit = lecture du code + tests existants.
5. **Sécurité offensive** : hors périmètre ; lecture defensive uniquement.
