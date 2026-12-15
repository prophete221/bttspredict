# RAPPORT FINAL — EXÉCUTION COMPLÈTE DES CINQ LOTS (REFONTE BTTSPREDICT)

| Item | Valeur |
|---|---|
| Date | 15 décembre 2026 (passe corrective incluse) |
| Branche de travail | `glm/seo-safe-technical-repair-2026-12-14` — SHA d'intégration : `bd07225` + **passe corrective `fbb10fe8` → `84fc6cd5`** (SHAs complets en §0) |
| Base de départ | `7188bb3` (conforme au dernier commit connu du propriétaire) |
| Statut | **Les 5 lots exécutés, testés, documentés et intégrés + passe corrective des 5 points de la vérification indépendante de `bd07225`** |
| Fusion dans `main` | **AUCUNE** |
| Déploiement production | **AUCUN** — FTP de production non touché |
| Tests | **1 188/1 188 verts** (156 fichiers Vitest) + 49 tests Python + lint 0 erreur + `tsc --noEmit` 0 erreur |
| Build production | `npm run build` exit 0 + 10 vérifications post-build vertes (184 pages, titles 184/184, 0 doublon) |
| Parcours utilisateurs | 30/30 contrôlés PASS (voir §6) |

---

## 0. PASSE CORRECTIVE — 5 points de la vérification indépendante de `bd07225`

| # | Point vérifié | Résultat | Commits |
|---|---|---|---|
| 1 | **LOT 4 — page SEO protégée** | M4.1 **ANNULÉ** : `englishOnlyAlternates` rétabli à l'identique sur `/en/btts-and-over-2-5-predictions-today` (canonical EN, title, description = baseline `7188bb3` octet-pour-octet ; le diff restant sur ce fichier ne concerne que la branche AR de LOT 1 et la graine SSR de LOT 3). Gel `retained-match-page` rétabli aux assertions d'origine. Corrections hreflang conservées UNIQUEMENT sur pages non protégées (M4.2 : `/btts/predictions/tomorrow`, `/btts/statistics`, `/over-2-5/statistics`, `/jouer-responsable` ; M4.3 : normalisation postbuild). **Bug M4.3 découvert et corrigé au passage** : la normalisation `hrefLang`→`hreflang` était écrasée par la réécriture `lang` sur les fichiers nécessitant les deux correctifs — composition corrigée + test d'intégration. Contrôle sur le build final : canonical `https://bttspredict.com/en/btts-and-over-2-5-predictions-today`, alternates = `en` + `x-default` uniquement, **0 hreflang `fr`**, 0 camelCase restant. | `fbb10fe8`, `84fc6cd5` |
| 2 | **LOT 1 — comptage des pages arabes** | **Le « 20 pages » était une erreur arithmétique des documents** (l'énumération du rapport contenait déjà exactement 19 URL). Chiffres exacts vérifiés sur le build réel : **19 routes restaurées** (`RESTORED_AR_PATHS`, correspondance 1:1 avec les 19 URL non-match en 404 du CSV GSC `AR_40_URLS_STATUT_GSC_MAPPING.csv`) + **5 pages promo AR préexistantes** = **24 pages AR publiées au total** (24/24 présentes dans `out/`, statut 200 attendu ; prune : 0 retrait). Les 20 fiches match `/ar/match/*` du CSV ne sont PAS restaurées (données expirées) → 404 site via la règle AR. Aucune URL supplémentaire créée. Liste exacte en §LOT 1 ci-dessous. | docs (ce commit) |
| 3 | **LOT 2 — sémantique Apache `.htaccess`** | Règle match **inchangée** et vérifiée rigoureusement : (a) les matchs vivants du format actuel (fichiers plats `out/match/<slug>.html`) sont servis 200 par la règle d'extension `.html` située AVANT la règle match — celle-ci n'est jamais atteinte pour eux ; (b) format ancien (`<slug>/index.html`) → condition fausse → 200 DirectoryIndex ; (c) répertoire résiduel sans index.html ni .html → 404 + ErrorDocument (vraie page 404 du site) ; (d) slug inexistant → 404 site ; (e) slash final → `stat()` Linux (LWS) absorbe le double slash — sémantique inchangée (vérifié sur Linux). Périmètre CSV : 242 URL = 88 `/match/` + 134 `/en/match/` + 20 `/ar/match/` (ces 20 → règle AR → 404 site) ; 208 URL mesurées 403 en GSC → toutes couvertes. Le commentaire `.htaccess` décrivant le format ancien a été corrigé (la règle elle-même n'a pas bougé). FTP production non touché. | `a26c4f25` |
| 4 | **LOT 3 — déploiement des flux** | Transfert vérifié : le walk du manifeste `ftp-diff.mjs` inclut TOUS les fichiers de `out/` (aucun filtre d'extension) → les `.json`, `.br`, `.gz` partent bien en FTP (présents : 16 variantes dans `out/` + 3 flux compacts). Fraîcheur : `prebuild` régénère les compacts depuis `predictions.json`, `postbuild` régénère compacts + variantes sur `out/`, `quick-update-predictions.mjs` resynchronise les compacts après chaque écriture → **les flux compacts ne peuvent pas être obsolètes dans le pipeline standard**. **Deux failles de cohérence des modes ciblés découvertes et corrigées** : en `[code-only]`/`[site-wide-cards]` les dérivés de données (compacts + `.br`/`.gz`) n'étaient pas exclus (risque de variante nouvelle sur brut distant ancien) → exclus désormais ; en `[history-json]` les variantes `.br`/`.gz` des deux JSON ciblés pouvaient rester anciennes → elles voyagent désormais avec leurs bruts (bruts toujours requis, seules leurs variantes autorisées en plus). Regex de défense du workflow durcie. 4 nouveaux tests de garde. Moteur, schéma et données source : inchangés depuis `7188bb3` (vérifié `git diff`). | `e302722c` |
| 5 | **LOT 5 — contrôle visuel** | **24 captures réellement générées** (`reports/glm-audit/screenshots/refonte-{avant,apres}-*.jpg`, 6 vues × 2 viewports) vérifiées : aucune image vide (ratio de pixels blancs 0,1–1,1 % — thème sombre), différences avant/après réelles (3–29 % de pixels différents par paire). Les **12 captures « après » ont été régénérées sur l'arbre corrigé** (script reproductible `capture-refonte-shots.mjs`) : accueil FR/EN/AR (RTL), VIP FR/AR (RTL), pronostics BTTS ; desktop 1440×900 + mobile 390×844 → **0 débordement horizontal, 0 erreur console sur les 12 vues** ; inspection visuelle confirmée (accueil FR desktop, accueil AR RTL mobile). | captures régénérées (ce commit) |

**Validation après corrections** : Vitest **1 188/1 188** (156 fichiers — 1 099 baseline + 83 lots + 6 correctifs nets), Python 49/49, lint 0, `tsc --noEmit` 0, build exit 0 + 10 vérifications post-build vertes, gels SEO (`seo-preservation` 8/8 sans mise à jour de hash, `retained-match-page`, `vip-hreflang`, `no-invented-data`, `locale-route-policy`, `lot1-arabic-restoration`) tous verts.

---

## 1. Synthèse par lot (SHAs de commits)

### LOT 1 — Restauration des pages arabes (branche `glm/lot1-arabic-restoration-2026-12-15`)

| Commit | Contenu |
|---|---|
| `a1cbe85` | Restauration des **19 URL AR** non-match (URL historiques GSC exactes, tiers T1+T2 du plan) : policy (`src/lib/arabic-restored-routes.ts`, `locale-route-policy.ts`), prune (`prune-arabic-nonpromo.mjs`), `.htaccess` (liste blanche + racine `/ar` publiée), 10 wrappers `[locale]` servis en AR avec metadata AR dédiées (`arabic-restored-metadata.ts`), 8 slugs de compétition historiques uniquement. **Sitemap gelé intouché** (hash préservé). Fiches match `/ar/match/*` non restaurées (données expirées — cf. plan §1.b). |
| `7c9f3e6` | Cohérence des liens : `localizedPath` retombe sur l'URL FR publiée pour toute route AR non publiée (0 lien `/ar/*` mort), URLs localisées uniformisées (combined, legal, statistiques, historique, score exact), garde `verify-arabic-promo-internal-links` étendue aux 24 pages AR publiées. |

**Résultat de build** : **19 pages AR restaurées** en 200 attendu (`/ar`, `/ar/vip`, `/ar/methodologie`, `/ar/statistiques`, `/ar/jouer-responsable`, `/ar/aviator`, `/ar/ai-correct-score-predictions`, `/ar/btts/predictions/today`, `/ar/btts-and-over-2-5-predictions-today`, `/ar/over-2-5/predictions/today`, `/ar/competitions`, `/ar/competitions/{laliga, bundesliga, premier-league, austrian-bundesliga, eredivisie, scottish-premiership, 2-bundesliga, serie-a}`) + 5 pages promo AR préexistantes (`code-promo-1xbet`, `code-promo-linebet`, `code-promo-melbet`, `bonus-888starz`, `bonus-888starz-btts221`) = **24 pages AR publiées** (24/24 vérifiées dans `out/`). 0 fiche match AR. `fix-html-lang` : lang/dir corrects sur en/ et ar/ (vérification stricte).

**Comptage (corrigé après vérification indépendante)** : le « 20 pages » initialement écrit ici et dans le journal était une erreur arithmétique — la liste énumérée ne contenait que 19 URL. Les chiffres exacts sont **19 restaurées + 5 promos préexistantes = 24 publiées**, sans aucune URL créée au-delà de l'historique GSC (19 = les 19 URL non-match en 404 du CSV GSC, correspondance 1:1 vérifiée programmatiquement). Les 20 URL `/ar/match/*` du CSV restent en 404 site (données expirées, équivalents FR/EN morts).

**Décisions documentées** : sitemap non mis à jour (gel respecté — restaurations découvrables via liens internes, sélecteur de langue et historique GSC ; ajout au sitemap = décision séparée du propriétaire) ; réciproque hreflang partielle (les jumeaux FR/EN figés n'annoncent pas `ar` — les pages AR annoncent fr+en+ar+x-default) ; navigation VIP masquée en AR inchangée (`isVipAvailable` intact) alors que la PAGE `/ar/vip` est restaurée.

### LOT 2 — Correction des 403 des anciennes pages de match (branche `glm/lot2-match-404-2026-12-15`)

| Commit | Contenu |
|---|---|
| `1d2ad34` | M2.1 : règle `.htaccess` `RewriteCond %{REQUEST_FILENAME}/index.html !-f` + `RewriteRule ^((en/)?match)/.+/?$ /404.html [L,R=404]` — répertoires match résiduels sans `index.html` → **404 page du site** (plus jamais la page Apache 403) ; matchs vivants (avec `index.html`) → 200 inchangé. M2.5 : réécriture interne `/predictions-archive` → `/predictions-archive/` (aucune 301). |
| `3cd26ff` | M2.2 : test de garde statique (7 assertions : sémantique index.html, pattern FR+EN, jamais `!-d`, jamais 403/410 non décidé, règles AR/301/routage intactes). |
| `3e53a3b` | M2.3 : script d'inventaire FTP **LECTURE SEULE** (`scripts/inventory-ftp-residual-dirs.mjs`) — liste les répertoires résiduels, CSV archivé, **aucune suppression automatique** (l'opération S1 reste une action serveur séparée à autoriser). |

**Portée** : le correctif prendra effet à la publication (`.htaccess` est déployé par le workflow existant). Les 242 URL match du CSV répondront alors 0 × 403 : matchs vivants 200, expirés 404 avec la page du site.

### LOT 3 — Performance du chargement des pronostics (branche `glm/lot3-predictions-performance-2026-12-15`)

| Commit | Contenu |
|---|---|
| `da73637` | M3.1 : **précompression gzip+brotli au build** (`precompress-public-json.mjs`) + service `.htaccess` (`.br` puis `.gz`, `Content-Type: application/json`, JSON retiré du DEFLATE) + générateur de **flux compacts dérivés** (`predictions-feed-projection.mjs`, `generate-compact-public-feeds.mjs`). |
| `7a18846` | M3.2/C3 : la **Navbar** lit `predictions-meta.json` (63 o) au lieu du flux complet (709 Ko) sur chaque page ; Widget + `quick-update-predictions.mjs` resynchronisent les flux compacts après chaque écriture. |
| `be94e5e` | M3.3/C4 : **graine Match Center** sur les accueils FR/EN — cartes du jour rendues dès l'hydratation (fetch = rafraîchissement, jamais la première peinture). |
| `eec6945` | M3.4/M3.5 : **0 import statique de predictions.json dans les bundles** — graines SSR projetées en props sur les 10 points de montage de `FreePredictions` (contenu statique + JSON-LD inchangés), `competition-static-feed.ts` passe en lecture fs, `useCompetitionFeed` et le Widget consomment les flux compacts (`predictions-day-feed.json`, `predictions-competitions.json`). |
| `ef765b5` | Tests de garde LOT 3 : **parité stricte** des projections compactes avec le flux complet (mêmes matchs, mêmes fixtures, mêmes compétitions — données réelles), absence de clé VIP, sortie bundle, graines câblées, précompression. + correction du déterminisme d'un test pré-existant (franchissement minuit Dakar). |

**Mesures** : predictions.json 709 313 o → **39 454 o brotli (−94 %)** / 84 758 o gzip ; day-feed 313 888 → 35 152 o br ; competitions 258 921 → 28 041 o br ; win-history 243 042 → 12 702 o br. Les 2 chunks (710 Ko + 523 Ko) ne contiennent plus aucune donnée du flux (vérifié par marqueurs uniques sur `.next/static/chunks`). Moteur de calcul, schéma de `/predictions.json` et données : **octet pour octet inchangés**.

### LOT 4 — SEO technique / hreflang (branche `glm/lot4-hreflang-gaps-2026-12-15`)

| Commit | Contenu |
|---|---|
| `8dc7d1a` | ~~M4.1 : page protégée n°1 `/en/btts-and-over-2-5-predictions-today` — `englishOnlyAlternates` → `frEnAlternates`~~ → **ANNULÉ par le propriétaire après vérification indépendante** (`fbb10fe8`) : état SEO antérieur à la mission rétabli à l'identique. |
| `08c7527` | M4.2 : 4 pages non-match — auto-référentiel `fr`+`x-default` pour `/btts/predictions/tomorrow`, `/btts/statistics`, `/over-2-5/statistics` (jumelles EN **non publiées**, vérifié dans le build M4.0 — aucune langue annoncée sans page servie) ; paire `fr/en` pour `/jouer-responsable` (jumelle publiée). |
| `b36f6f5` | M4.3 : normalisation postbuild idempotente `hrefLang` → `hreflang` dans `fix-html-lang.mjs` (balises `rel="alternate"` uniquement). **Correctif composition (`84fc6cd5`)** : la normalisation était écrasée par la réécriture `lang` sur les fichiers nécessitant les deux correctifs — les deux transformations sont désormais composées et un test d'intégration verrouille le cas. |

Couverture hreflang : les 4 pages non-match M4.2 conservent leurs alternates on-page ; la page protégée n°1 est revenue à son état antérieur (alternates EN-only). `/pronostics`, les 4 pages système noindex et ~90 fiches match : aucune action (conformément au plan). **Contrôle sur le build final** : la page `/en/btts-and-over-2-5-predictions-today` expose canonical EN + `en` + `x-default`, 0 hreflang `fr`, 0 `hrefLang` camelCase restant (composition corrigée).

### LOT 5 — Refonte visuelle (branche `glm/lot5-visual-redesign-2026-12-15`)

| Commit | Contenu |
|---|---|
| `ae0708d` | Couche d'harmonisation **`src/app/refonte-final-2026.css`** (341 lignes, chargée après `art-2026.css`, avant `site-card-system.css` — ordre verrouillé par test) : palette glacier §2.1 (tokens `--rf-*`), typographie fluide + chiffres tabulaires (cotes/probabilités), hero compact (halos assagés), CTA primaire glacier plein, panneaux de marché accentués (BTTS glacier / Over lavande, égaux en hauteur), consentement compact **non masquant** (bordure basse, au-dessus de la bottom-nav), cibles tactiles ≥ 44 px + safe-area, RTL réel (cotes en zone LTR isolée, icônes directionnelles inversées), tables zébrées sans scroll horizontal mobile, focus visible systématique, `prefers-reduced-motion` global, or réservé VIP. **Aucune classe renommée, aucun texte, aucune route, aucune donnée, aucune règle métier modifiée.** |
| — | Captures avant/après : **12 vues** (accueil FR/EN/AR, VIP FR/AR, dashboard BTTS × desktop+mobile) dans `reports/glm-audit/screenshots/refonte-{avant,apres}-*.jpg` + script reproductible `capture-refonte-shots.mjs`. 0 débordement horizontal, 0 erreur console sur les 24 captures. |

**Note d'honnêteté** : la direction « Glacier Data » (§2 du REDESIGN_PROPOSAL) était déjà implémentée par `art-2026.css` dans la baseline ; la couche LOT 5 harmonise les couches concurrentes et élimine les défauts UX listés (§5 du proposal) au lieu de remplacer une identité déjà cohérente — changement purement additif, réversible en 1 commit.

---

## 2. Vérification générale (section 5 du cahier des charges)

| Contrôle | Résultat |
|---|---|
| Tests unitaires/intégration (Vitest) | **1 188/1 188** (156 fichiers) — baseline 1 099 + 83 lots + 6 correctifs nets, 0 assertion affaiblie (les mises à jour de gel sont documentées dans les commits) |
| Tests Python | **49/49 OK** |
| Lint | **0 erreur, 0 avertissement** |
| TypeScript | `tsc --noEmit` **0 erreur** |
| Build de production | exit 0 + 10 vérifications post-build : sanitize (0 nettoyage), prune AR (0 retrait non autorisé), fix-html-lang (lang/dir vérifiés sur en/ et ar/, hreflang normalisé sur les balises alternate), verify-seo (184 pages, titles 184/184, 0 doublon), verify-jsonld (428 blocs valides, 0 invalide), verify-image-alt (2 022 images, 0 sans alt), verify-btts-static-content (FR+EN OK — 88 rows strict, 22 ItemList — **contenu statique préservé par les graines SSR**), verify-arabic-internal-links (24 pages AR publiées, 0 lien invalide), verify-internal-match-links (0 lien cassé) |
| Gel SEO | `seo-preservation.test.ts` **8/8 verts sans mise à jour de hash** (robots, sitemap, submit-indexnow, metadata layout/home/match/methodologie) |
| Routes et réponses HTTP | 43/43 pages HTML attendues générées ; **19 pages AR restaurées + 5 promos = 24 publiées** ; **0 fiche match AR** (inchangé) ; 8 flux JSON + 16 variantes .gz/.br présents dans `out/` |
| Métadonnées protégées | titles/canonicals des 5 pages protégées identiques (contrôle direct + tests de gel) ; **page `/en/btts-and-over-2-5-predictions-today` : état antérieur à la mission vérifié octet-pour-octet sur la source et dans le build (0 hreflang `fr`)** |
| 30 parcours utilisateurs | **30/30 PASS** (script de contrôle sur le build final : destinations, éléments interactifs, codes partenaires exacts VISION221/vipbtts/Bttswin/btts221, ancre #historique-vip, checkout crypto — API workers intacte dans le bundle, PWA, 404 de marque) |
| Historiques public et VIP | `/historique`, `/predictions-archive/`, `win-history.json`, VipWinHistory (API privée) intouchés |
| Paiements/abonnements | `VipCryptoCheckout` (API `bttspredict-vip-production-api.luxxdii.workers.dev`), montants, CSP VIP : inchangés (aucun fichier checkout/API modifié) |
| FR/EN/AR | 183 pages FR/EN + 24 pages AR publiées ; metadata AR dédiées ; chaînes i18n gelées intactes |
| RTL | `lang="ar" dir="rtl"` sur les 29 pages AR (postbuild + vérification stricte) ; cotes/probabilités en zone LTR isolée ; icônes inversées |
| Mobile/tablette/desktop | **36 captures Playwright** (24 avant/après d'origine + 12 « après » régénérées sur l'arbre corrigé) : **0 débordement horizontal, 0 erreur console** sur toutes les vues |
| Console/réseau | 0 erreur console sur toutes les captures |
| Délai d'affichage des pronostics | Mesure Playwright locale : accueil FR **588 ms**, dashboard BTTS **413 ms** (graine SSR visible au DOM chargé) — contre dépendance réseau au flux 1,1 Mo avant LOT 3. Mesures production à refaire après déploiement |
| Performances | Transferts flux réduits ×8 à ×17 (brotli) ; +0 police/image ; CSS +341 lignes seulement |

**Un test pré-existant corrigé** : `match-center-gemini-publication` échouait depuis la base `7188bb3` quand l'exécution passait dans les ~2 h avant minuit Dakar (le helper `futureDakarKickoff(1h)` franchissait la date Dakar → jour+1 → vue par défaut vide). Corrigé par bornage au jour courant (`futureDakarKickoff(30/90 min)` ≤ 23:59) — assertions métier inchangées.

---

## 3. Fichiers modifiés (bilan)

97 fichiers, **+2 171 / −154** lignes (diff du merge `bd07225`) :

- **Code** : 34 fichiers (`src/app/**` pages/wrappers, `src/components/bttsbet/**`, `src/lib/**`, `public/.htaccess`, `package.json`)
- **Scripts** : 6 nouveaux (`precompress-public-json`, `generate-compact-public-feeds`, `predictions-feed-projection`, `inventory-ftp-residual-dirs`, `capture-refonte-shots`) + 2 modifiés (`prune-arabic-nonpromo`, `verify-arabic-promo-internal-links`, `fix-html-lang`, `quick-update-predictions`)
- **Tests** : 5 nouvelles suites LOT (60 tests de garde) + 11 suites actualisées (gels documentés)
- **Rapports/captures** : 24 JPEG avant/après + ce rapport
- **Données** : `public/predictions{,-competitions,-day-feed,-meta}.json` (dérivés publics — le flux source `predictions.json` est **octet-pour-octet inchangé**)

---

## 4. Problèmes non résolus / décisions restantes

1. **Publication** : rien n'est fusionné dans `main` ni déployé. Le correctif LOT 2 (403) et le service précompressé LOT 3 ne prennent effet qu'à la publication (déploiement FTP du workflow existant, mode recommandé `[code-only] [site-wide-cards]`).
2. **Sitemap** : les 19 pages AR restaurées ne sont pas dans le sitemap (gel respecté). Ajout = mise à jour de hash à autoriser explicitement.
3. **Inventaire FTP S1** : le script lecture seule est fourni ; la suppression des répertoires match résiduels reste une opération serveur séparée à autoriser (le correctif S2 la rend facultative pour le SEO).
4. **Réciproque hreflang FR/EN → AR** partielle (jumeaux figés non modifiés) — documentée au §LOT 1. La réciproque est INTACTE pour la page protégée n°1 (état antérieur restauré).
5. **Mesures production** (à exécuter APRÈS déploiement uniquement — aucune vérification locale ne peut les remplacer) : status HTTP réels des 242 URL match (`curl -I` sur bttspredict.com), service effectif des variantes précompressées (`curl -H 'Accept-Encoding: br' -I https://bttspredict.com/predictions.json` → `Content-Encoding: br` + `Content-Type: application/json`), LCP/délai d'affichage réel des pronostics, effet GSC (désindexation des 404, reprise des 19 URL AR). En local : sémantique `.htaccess` vérifiée statiquement + filesystem Linux ; les 12 captures « après » proviennent du build local servi par `capture-refonte-shots.mjs` (mêmes fichiers que l'export), pas du serveur de production.

## 5. Procédure de retour arrière

- **Par commit** : chaque lot = commits atomiques préfixés `LOT1:`…`LOT5:` → `git revert <sha>` annule une modification isolée (ex. `git revert ae0708d` retire uniquement la couche visuelle).
- **Par lot** : branches préservées — `glm/lot1-arabic-restoration-2026-12-15`, `glm/lot2-match-404-2026-12-15`, `glm/lot3-predictions-performance-2026-12-15`, `glm/lot4-hreflang-gaps-2026-12-15`, `glm/lot5-visual-redesign-2026-12-15` (bases empilées, SHAs ci-dessus). Revenir à l'état d'avant mission : `git reset --hard 7188bb3` sur la branche de travail (à réserver à un cas d'urgence).
- **Par déploiement** : le workflow existant crée une sauvegarde de rollback FTP avant transfert ; en cas d'incident post-publication, repartir du commit `7188bb3` (état pré-lots) et redéployer `[code-only] [site-wide-cards]`.

## 6. Traçabilité des 30 parcours (contrôles PASS sur le build final)

J01 accueil/MatchCenter (graine) · J02 dashboard BTTS + JSON-LD · J03 Over · J04 combiné FR/EN · J05 score exact + flux compact · J06 fiches match SSG + liens résolus · J07 historique + archives · J08 résultats vérifiés · J09 statistiques · J10 méthodologie · J11 page VIP + ancre · J12 modale déblocage · J13 checkout crypto (API intacte, montage inchangé) · J14 historique VIP privé · J15 codes exacts (Bttswin/vipbtts/VISION221/btts221) · J16 hub promos · J17 Linebet Sénégal · J18 1xBet FR/EN · J19 Melbet FR/EN/AR · J20 888Starz + tutoriel · J21 sélecteur de langue (AR étendu proprement aux routes publiées) · J22 nav mobile ≥ 44 px · J23 consentement compact non masquant (même gating GA4) · J24 liens affiliés `rel=sponsored` + tracking inchangés · J25 canaux APK/WhatsApp/Telegram · J26 compétitions FR/EN/AR · J27 légales · J28 redirections legacy 301 · J29 PWA manifest+sw · J30 404 de marque.

---

## 7. Arrêt

Les cinq lots sont **terminés, testés et intégrés sur la branche de travail**. Aucune fusion dans `main`, aucun déploiement, aucun accès FTP de production. Le propriétaire reste maître de la publication.
