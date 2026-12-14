# AUDIT COMPLÉMENTAIRE PHASE 2 — VÉRIFICATIONS DEMANDÉES
## Audit uniquement · Aucune modification de code, de données, de contenu SEO ou de fonctionnalité

| Item | Valeur |
|---|---|
| Branche | `glm/seo-safe-technical-repair-2026-12-14` |
| SHA de base de cette vérification | `5555a5b00811b9d6b8fe5430b236b8b3db54bc19` (commit audit Phase 1) |
| Date des mesures | 14–15 décembre 2026 (toutes horodatées ci-dessous) |
| Méthode | Relecture intégrale du code + build de production local reproductible (`npm run build`, exit 0) + tests GET sur `https://bttspredict.com` + parsing de l'export GSC réel `bttspredict.com-Performance-on-Search-2026-12-09.xlsx` (feuille « Pages », 316 lignes) |
| Modification de production | **AUCUNE** — le diff du commit de ce document ne contient que `reports/glm-audit/*` |
| Connaissance GSC en direct | Toujours **NON** — même base que Phase 1 (export du 09/12, fenêtre 28 j = 10/11 → 07/12/2026) |

---

## Point 1 — Les 40 URL arabes : liste exacte, statuts HTTP, données GSC, anciennes routes et destinations attendues

### 1.1 Faits vérifiés

**a) Le chiffre « 40 » est exact et reproductible.** La feuille « Pages » de l'export GSC du 09/12/2026 (316 pages) contient **exactement 40 URL `/ar/*`** (7 clics, 3 532 impressions sur 28 j). La liste intégrale avec métriques est livrée dans `AR_40_URLS_STATUT_GSC_MAPPING.csv` (ajouté à ce dossier) et reproduite ci-dessous (ordre décroissant d'impressions) :

| URL AR | Statut HTTP (mesuré 15/12) | Clics 28 j | Impressions 28 j | Position 28 j | Ancienne route (famille) | Destination attendue (équivalent) |
|---|---|---:|---:|---:|---|---|
| /ar/code-promo-melbet | **200** | 4 | 3 024 | 25,25 | promo (conservée) | — (page toujours publiée) |
| /ar/vip | 404 | 0 | 48 | **1,12** | éditorial | /vip (FR) ou /en/vip |
| /ar/methodologie | 404 | 0 | 44 | **2,11** | éditorial | /methodologie ou /en/methodologie |
| /ar/btts/predictions/today | 404 | 0 | 44 | **3,11** | pronostics | /btts/predictions/today ou /en/… |
| /ar/match/vfb-stuttgart-vs-borussia-mönchengladbach-2026-10-23 | 404 | 0 | 42 | 8,33 | fiche match | /match/… ou /en/match/… |
| /ar/match/lens-vs-marseille-2026-11-08 | 404 | 0 | 41 | 7,05 | fiche match | idem |
| /ar/match/celtic-vs-dundee-united-2026-10-28 | 404 | 0 | 39 | 5,36 | fiche match | idem |
| /ar/competitions | 404 | 0 | 37 | **5,49** | compétition | /competitions ou /en/competitions |
| /ar/match/san-diego-fc-vs-seattle-sounders-fc-2026-10-25 | 404 | 0 | 33 | 7,70 | fiche match | idem |
| /ar/match/sc-cambuur-vs-psv-eindhoven-2026-11-08 | 404 | 0 | 25 | 7,60 | fiche match | idem |
| /ar/match/derby-county-vs-norwich-city-2026-11-03 | 404 | 0 | 19 | 5,53 | fiche match | idem |
| /ar/match/fc-groningen-vs-sparta-rotterdam-2026-11-01 | 404 | 0 | 18 | 7,28 | fiche match | idem |
| /ar/competitions/laliga | 404 | 0 | 14 | 6,79 | compétition | /competitions/laliga ou /en/… |
| /ar/match/racing-santander-vs-real-madrid-2026-11-01 | 404 | 0 | 14 | 9,14 | fiche match | idem |
| /ar/competitions/austrian-bundesliga | 404 | 0 | 13 | 4,54 | compétition | /competitions/austrian-bundesliga ou /en/… |
| *(24 URL restantes : 7 matchs AR 11–16 impr., 6 sous-pages compétitions 4–13 impr., /ar/ai-correct-score-predictions 2 clics / 8 impr. pos 7,62, /ar/statistiques, /ar/historique, /ar/resultats-verifies, /ar/btts/predictions/tomorrow, /ar — détail complet dans le CSV joint)* | 404 | | | | | |

Répartition par famille des 40 URL : **20 fiches match, 9 sous-pages compétitions (+ /ar/competitions), 3 pronostics, 5 éditoriales (dont /ar et /ar/vip), 1 score exact, 1 promo conservée (200)**.

**b) Statut HTTP mesuré en production le 15/12/2026** (GET, `curl`, preuve : `AR_40_URLS_STATUT_GSC_MAPPING.csv`) : **39 × 404**, **1 × 200** (`/ar/code-promo-melbet`, seule promo AR présente dans la fenêtre GSC). Les 4 autres promos AR (`/ar/code-promo-1xbet`, `/ar/code-promo-linebet`, `/ar/bonus-888starz`, `/ar/bonus-888starz-btts221`) répondent également 200 mais n'apparaissent pas dans cet export (aucune impression 28 j).

**c) La cause mécanique est confirmée dans deux endroits du dépôt** (aucune hypothèse nécessaire) :
- `scripts/prune-arabic-nonpromo.mjs` : supprime du build **toutes** les pages `/ar/*` non-promo (liste blanche codée en dur des 5 promos) et retire les balises `hreflang="ar"` des autres pages (log du build du 15/12 : « 0 route retirée » car le build ne génère déjà plus ces pages ; le script reste le filet de sécurité).
- `public/.htaccess` lignes 38–44 : `RewriteRule ^ar/?$ /404.html [L,R=404]` puis `RewriteCond … !^/ar/(code-promo-1xbet|…|bonus-888starz-btts221)` + `RewriteRule ^ar/.+ - [L,R=404]` → tout `/ar/*` non-promo reçoit un 404 serveur avant même le routage statique.

**d) Le sitemap actuel ne référence que les 5 promos AR** (mesuré sur https://bttspredict.com/sitemap.xml le 15/12 : 79 `<loc>`, 248 hreflang, 15 alternates `ar` → 5 URL AR). Les 39 URL 404 ne sont plus dans le sitemap : Google les maintient dans l'index par historique, pas par signal actif.

**e) La restauration est techniquement simple** : le code du site supporte déjà l'AR (`src/app/[locale]/layout.tsx`, `LOCALE_META`, polices NotoSansArabic, `fix-html-lang.mjs` pose `lang="ar" dir="rtl"`) ; seuls `generateStaticParams` (via `getStaticLocalesForPath`, `src/lib/locale-route-policy.ts`) et le `.htaccess` excluent l'AR hors promos.

**f) Volumes en jeu** : hors promo Melbet, les 39 URL 404 cumulent **508 impressions et 3 clics sur 28 j (~18 impressions/jour)** ; avec la promo Melbet le total AR est de 3 532 impressions (~126/jour), dont 3 024 portées par la page promo qui reste publiée. Les positions 1,12 / 2,11 / 3,11 / 5,49 et les 9 sous-pages compétitions pos 4,0–8,0 sont mesurées dans l'export.

### 1.2 Hypothèses (non prouvées)

- Google finira par désindexer les 39 URL 404 (comportement standard après plusieurs réessais) ; le signal de position accumulé (pos 1–8) sera perdu progressivement — plausible et cohérent avec la documentation publique de Google sur les 404, non mesurable dans cet export.
- Une redirection 301 vers l'équivalent FR/EN conserverait une fraction du signal (aucune garantie chiffrable disponible).

### 1.3 Corrections possibles (aucune exécutée, décision produit requise)

- **Option A — Réactivation des routes AR** : régénérer les pages AR non-promo + ajuster `generateStaticParams` + assouplir le `.htaccess`. Coût : traductions et maintenance AR à assumer. Bénéfice maximal (positions conservées).
- **Option B — Redirections 301 vers les équivalents FR/EN** (mapping exact dans le CSV joint). **Interdite sans autorisation écrite** (règle §1.2 de la roadmap) — c'est bien pour cela qu'aucune redirection n'a été mise en place automatiquement.
- **Option C — Statu quo assumé** : laisser Google désindexer ; aucune action.
- Dans tous les cas : **aucune restauration ni redirection n'a été faite** conformément à la consigne.

---

## Point 2 — Différence exacte entre les « 442 URL protégées » du CSV et les « 426 » du résumé exécutif

### 2.1 Faits vérifiés (recompte du 15/12 sur le fichier réel)

`SEO_PROTECTED_URLS.csv` contient **442 lignes, 0 doublon d'URL**, réparties ainsi (colonne `Statut`) :

| Statut | Lignes | Signification |
|---|---:|---|
| `PROTECTED_NO_CONTENT_CHANGE` | **426** | Gel éditorial strict : pages avec clics, positions ≤ 10, liste explicite §3.4, pages non-promo, ou prudence 11–20 |
| `BLOCKED_GSC_DATA_MISSING` | **10** | Pages promo sans confirmation 90 jours → protégées **par défaut** (règle « données manquantes = protégée ») |
| `OUT_OF_SCOPE` | **6** | Routes système non indexables : `/404`, `/_not-found`, `/linebet-promo-code` (301 legacy), `/maintenance`, `/predictions-archive/`, `/vip-admin/admin` |
| **Total** | **442** | 426 + 10 + 6 = 442 ✓ |

### 2.2 Lecture correcte

- **442** = nombre total d'URL **classées** dans le CSV (le résumé exécutif dit d'ailleurs « 442 URLs classées »).
- **426** = la catégorie `PROTECTED_NO_CONTENT_CHANGE` seule.
- Le **périmètre réel du gel éditorial est 436 pages** : les 426 + les 10 `BLOCKED_GSC_DATA_MISSING` (protégées par défaut, aucune modification autorisée sans instruction écrite). Les 6 `OUT_OF_SCOPE` ne sont pas des pages de contenu (4 sont noindex/système, 1 est une 301 legacy, 1 une archive technique).
- Il n'y a **pas de contradiction interne** dans Phase 1, mais la formulation « 442 URLs protégées » peut être lue à tort comme « 442 pages gelées ». La phrase rigoureuse est : **« 442 URL classées dont 436 à gel éditorial (426 strictes + 10 protégées par défaut) et 6 hors périmètre »**.

### 2.3 Correction apportée

Le résumé exécutif est mis à jour (§3) avec cette formulation exacte. Rien d'autre n'est changé : la classification elle-même est correcte et aucune URL n'a changé de catégorie.

---

## Point 3 — Erreurs 403 sur les anciennes pages match : preuves et solution préservant URL, résultats et données

### 3.1 Faits vérifiés

**a) Ampleur mesurée le 15/12/2026** (GET sur production des 242 URL match présentes dans l'export GSC 28 j — preuve : `MATCH_242_URLS_STATUT_GSC.csv`) :

| Statut | URLs | Clics 28 j | Impressions 28 j |
|---|---:|---:|---:|
| **403** | **208** | 8 | 724 |
| **404** (page 404 du site) | 34 | 1 | 278 |
| 200 | **0** | 0 | 0 |
| Total | 242 | 9 | 1 002 |

**Aucune des 242 URL match connues de Google n'est aujourd'hui servie en 200.** Répartition par famille : `/en/match/*` = 134 × 403 ; `/match/*` = 74 × 403 + 14 × 404 ; `/ar/match/*` = 20 × 404 (règle AR).

**b) Les 9 pages match qui ont reçu des clics en 28 j sont toutes cassées aujourd'hui** (aucun exercice effectué, GET uniquement) :

| URL | Clics | Impressions | Position | Statut mesuré |
|---|---:|---:|---:|---|
| /en/match/club-brugge-vs-liverpool-2026-11-25 | 1 | 28 | 7,36 | **403** |
| /en/match/barcelona-vs-atlético-madrid-2026-12-02 | 1 | 22 | 9,14 | **403** |
| /en/match/al-ittihad-vs-neom-sc-2026-11-27 | 1 | 12 | 13,92 | **403** |
| /match/sheffield-united-vs-west-ham-united-2026-12-04 | 1 | 10 | 11,10 | **403** |
| /en/match/blackpool-vs-luton-town-2026-12-01 | 1 | 8 | 7,12 | **403** |
| /ar/match/frosinone-vs-torino-2026-11-01 | 1 | 7 | 8,00 | 404 |
| /en/match/pisa-vs-modena-2026-11-25 | 1 | 4 | 5,50 | **403** |
| /match/sk-brann-vs-agf-2026-11-26 | 1 | 3 | 26,33 | **403** |
| /match/lens-vs-le-havre-ac-2026-12-05 | 1 | 1 | 3,00 | **403** |

**c) Le corps de la réponse 403 est la page d'erreur Apache de l'hébergeur LWS**, pas la page 404 du site (corps intégral capturé le 14/12, 1 514 octets) :

```html
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html lang="fr"><head>
<meta name="robots" content="none,noindex,nofollow">
<TITLE>403 Forbidden</TITLE></HEAD><BODY><H1>Forbidden</H1>
You do not have permission to access this document. …
<ADDRESS>Web Server at bttspredict.com | Powered by www.lws.fr | ID: b592af1f117cbf72b36e2bc116b0453d</ADDRESS>
```

En-têtes notables : `HTTP/2 403`, `content-length: 1514`, **`x-cache-status: HIT`** (la réponse 403 est servie depuis le cache de bord de l'hébergeur), `x-orig-rid: …`.

**d) Cause racine démontrée par des URL témoins** (testées le 14/12) :

| URL témoin | Statut | Corps |
|---|---|---|
| `/match/never-existed-xyz-2026-01-01` (jamais déployée) | 404 | page 404 du site (`lang="fr-SN"`) |
| `/en/match/never-existed-xyz-2026-01-01` (jamais déployée) | 404 | page 404 du site |
| `/en/match/club-brugge-vs-liverpool-2026-11-25` (déployée puis expirée) | **403** | erreur Apache LWS |
| `/match/barcelona-vs-aston-villa-2026-11-03` (retenue dans l'export) | 200 | page match normale |

Mécanisme : le déploiement FTP différentiel (`scripts/ftp-diff.mjs`) retire les fichiers HTML expirés mais **laisse les répertoires** `/match/<slug>/` sur le serveur. Un répertoire existant sans `index.html` déclenche Apache : `DirectoryIndex index.html` échoue → `Options -Indexes` (`.htaccess` ligne 49) → **403 Forbidden**. La règle `.htaccess` lignes 59–61 ne peut pas s'appliquer car elle exige `RewriteCond %{REQUEST_FILENAME} !-d` (le répertoire existe). À l'inverse, les URL dont le répertoire a été entièrement retiré tombent dans la règle → 404 propre. Corollaire mesuré : `/predictions-archive` (sans slash) → 403, `/predictions-archive/` (avec slash) → 200 — même mécanique `DirectorySlash Off` (ligne 47).

### 3.2 Hypothèses (non prouvées)

- Googlebot réessaie les 403 plusieurs fois avant d'abandonner ; à terme il les traiterait comme des pages supprimées — le 403 prolonge l'indétermination au lieu de clore proprement.
- Le cache de bord (`x-cache-status: HIT`) peut continuer à servir ces 403 même après correction serveur, tant que le cache n'est pas purgé ou expiré.

### 3.3 Corrections possibles (aucune exécutée ; toutes préservent URL, résultats et données)

- **Option S1 — Nettoyage serveur** : supprimer les répertoires match résiduels sans `index.html` (opération FTP de production, à autoriser explicitement). Effet : ces URL retombent dans la règle `.htaccess` existante → 404 propre du site. Aucune donnée touchée.
- **Option S2 — Règle `.htaccess` plus robuste** (modification de configuration de production, à autoriser) : remplacer les lignes 59–61 par une règle sans condition `!-d` (ex. `RewriteCond %{REQUEST_FILENAME} !-f` seul, `RewriteRule ^((en/)?match)/.+ /404.html [L,R=404]`) pour que tout match non exporté réponde 404 **avec la page du site**, y compris en présence de répertoires résiduels. Les URL restent dans l'index avec un signal de fermeture net ; aucune donnée de résultat n'est modifiée (les résultats restent dans `win-history.json` et `/historique`).
- **Option S3 — Page « match terminé » 200** (décision produit) : servir pour les matchs expirés une page dynamique reconstituée depuis `win-history.json` (résultat final, renvoi vers `/resultats-verifies`). Coût plus élevé, bénéfice UX/SEO supérieur ; ne jamais inventer de données.
- **Dans tous les cas** : les URL ne sont ni supprimées ni redirigées vers autre chose que leur sémantique ; les données (`win-history.json`, archives, flux) restent intactes ; les 3 options sont cumulables (S3 > S2 > S1 en valeur, l'inverse en simplicité).

---

## Point 4 — Double chargement de `predictions.json` : composants, dépendances, chronologie, cause du retard

### 4.1 Faits vérifiés (code + manifeste navigateur + production)

**a) Inventaire exhaustif des appelants (8 fichiers, grep du 15/12)** — un seul `fetch('/predictions.json')` par fichier :

| Composant / hook | Monté sur | Cache | Usage réel des données |
|---|---|---|---|
| `Navbar.tsx` (ligne 162, via `ApplicationNavigationShell` du layout racine) | **toutes les pages** | défaut (HTTP cache 3600 s) | **seulement `lastUpdated`** (badge « données du jour ») — télécharge tout le fichier pour une date |
| `MatchCenter.tsx` (ligne 111) | accueil FR `/` et EN `/en` (+ `Promise.all` avec win-history) | défaut | cartes accueil |
| `BttsTodayDashboard.tsx` (ligne 217) | `/btts/predictions/today` FR/EN | défaut | tableau du jour (a une graine statique) |
| `FreePredictions.tsx` (ligne 801, dépendance `[activeDayOffset]` → re-fetch à chaque changement de jour) | combiné BTTS+Over FR/EN, over-2.5 du jour FR/EN, `/resultats-verifies` | défaut | cartes (graine statique + refresh) |
| `FreePredictionsWidget.tsx` (ligne 42) | `/btts-c-est-quoi`, `/cgu` | défaut | widget |
| `useCompetitionFeed.ts` (ligne 15) | `/competitions` + 12 slugs | **`cache: 'no-store'`** → contourne le cache HTTP | grilles compétitions |
| `LiveTicker.tsx` (ligne 67), `HomeEditorial.tsx` (ligne 76) | **aucun** (composants orphelins, non importés) | — | mort |

**b) Preuve du double chargement (manifeste navigateur Phase 1, 51 combinaisons route × viewport)** : **7 routes à 2 requêtes × 3 viewports** = `/`, `/en`, `/btts/predictions/today`, `/resultats-verifies`, `/competitions`, `/en/btts-and-over-2-5-predictions-today`, `/en/over-2-5/predictions/today` — toujours Navbar + composant de page. Les pages à 1 requête (vip, promos, historique, statistiques) = Navbar seule. `/resultats-verifies` : 2ᵉ requête = `FreePredictions` rendu en bas de page (shell `ResultatsLocalizedShell` ligne « `<section …><FreePredictions /></section>` »). Le mécanisme anti-doublon de Navbar (`insideGlobalShell`, ligne 85) fonctionne : les ~32 pages qui rendent aussi `<Navbar />` hors shell ne le rendent pas deux fois.

**c) Nuance importante** : la 2ᵉ requête est servie du **cache navigateur** (`transferSize: 0`) partout… **sauf `/competitions`** où `useCompetitionFeed` déclare `cache: 'no-store'` → le manifeste montre un **2ᵉ téléchargement réseau complet** (transferSize 709 613 octets). Les pages compétitions téléchargent donc réellement le flux deux fois.

**d) Chronologie du rendu des pronostics** (lecture du code, cohérente avec les délais mesurés) :

1. HTML statique contient déjà les cartes sur les pages à **graine** (`FreePredictions` via `seedMatchesFromBuild`, `BttsTodayDashboard` via `import buildTimePredictions` → `buildBttsTodayDashboardData`) → visibles en ~370–850 ms localement.
2. Hydratation → `useEffect` de Navbar → fetch (souvent depuis le cache 3600 s).
3. `useEffect` du composant de page → fetch complet → parse → remplacement de l'état.
4. Sur les pages **sans graine** (accueil FR `/` et `/en` : `MatchCenter` démarre `useState([])` + `loading=true`), les cartes ne s'affichent qu'après l'étape 3 — d'où l'écran « 0 matchs affichés » jusqu'à la fin du téléchargement.

**e) Poids réel — correction de Phase 1** :

| Fichier | Taille mesurée 15/12 | Rôle |
|---|---:|---|
| `public/predictions.json` (source) | **1 103 291 octets** (1,1 Mo, pretty-printed) | source brute |
| **`out/predictions.json` (ce qui est servi)** | **709 313 octets** — version compactée par la route `src/app/predictions.json/route.ts` (`publicPredictionPayload`, `retireLegacyAiNumbers`) | flux public servi |
| gzip possible du fichier servi | **85 114 octets (−89 %)** | jamais appliqué en production |
| `out/correct-score-feed.json` | 6 433 octets | flux compact existant (Score Exact) |

La Phase 1 avait écrit « out/predictions.json = 1 103 291 octets » : **c'est la taille de la source `public/`** ; le fichier servi et mesuré en production fait **709 313 octets** (confirmé par `content-length: 709313` et par le `decodedBodySize: 709313` du manifeste). Contenu servi le 15/12 : `date=2026-12-14`, 56 entrées `free`, 196 `fixtures`, `cache-control: max-age=3600`.

**f) Le fichier est servi NON compressé en production** : réponse du 15/12 avec `Accept-Encoding: gzip, br` → **aucun en-tête `content-encoding`, 709 313 octets transférés** (téléchargement complet mesuré : 10,7 s depuis ce environnement de mesure — valeur indicative dépendante du réseau, à comparer aux ~100 Ko qu'aurait donnés gzip). Le `DEFLATE application/json` déclaré dans `.htaccess` (lignes 115–117) n'est pas appliqué à ce fichier en production.

**g) Le JSON brut de 1,1 Mo est aussi embarqué dans le bundle JS** : 4 imports statiques (`FreePredictions.tsx:134`, `src/lib/competition-static-feed.ts:1`, et les deux pages btts/today) → deux chunks minifiés embarquent les données : `4285c0ca…js` = **710 399 octets** et `c0a84f4b…js` = **522 787 octets**, chargés par les pages FreePredictions/compétitions/promos (vérifié par référence des chunks dans les HTML exportés). C'est le coût caché de la graine statique.

### 4.2 Hypothèses (non prouvées)

- Sur les réseaux mobiles est-africains (91,7 % du trafic, positions moyennes 11,95), les 709 Ko non compressés + le parse JSON + le re-render sont la cause dominante du retard d'affichage des pronostics sur les pages sans graine ; la mesure 6,1 s du 12/12 (session antérieure, à 405 Ko) le rend plausible, mais aucune mesure production contrôlée n'a été refaite pendant cet audit (aucun trafic artificiel généré).

### 4.3 Corrections possibles (aucune exécutée ; aucune ne touche au schéma public ni aux données)

1. **Flux compact par usage** (modèle `correct-score-feed.json`, 6,4 Ko) pour l'accueil, BTTS du jour, Over 2.5, Match Center — préconisé Phase 1, inchangé.
2. **Compression serveur** du JSON (gzip/br, ou précompression `.json.gz` + règle) : gain immédiat ×8 sans changement de code applicatif.
3. **Navbar** : ne plus télécharger le flux complet pour lire une date (champ dédié, requête légère ou lecture du `date` déjà présent dans le HTML).
4. **Graine statique pour `MatchCenter`** (accueil FR/EN) comme sur les autres pages : les cartes apparaîtraient sans attendre le réseau.
5. **Dédoublonnage** des fetches (cache de module / contexte partagé / SWR) et retrait de `cache: 'no-store'` sur `useCompetitionFeed` si la fraîcheur 3600 s est acceptable (décision métier).
6. **Sortir le JSON brut du bundle** (graine générée au build réduite aux champs nécessaires).

---

## Point 5 — Les problèmes `hreflang` et `lang` sont-ils déjà corrigés par le postbuild ou le sitemap ?

### 5.1 Faits vérifiés

**a) `lang` : OUI, déjà corrigé en production.** Mesure du 15/12 sur 21 pages vivantes : `/` → `lang="fr"`, `/en` → `lang="en"`, `/ar/code-promo-melbet` → `lang="ar" dir="rtl"`, toutes cohérentes avec leur URL. Le script postbuild `fix-html-lang.mjs` fonctionne (reproductible localement : « en: 78 corrigés — ar: 5 corrigés », vérification interne OK). Le défaut D5 de Phase 1 est donc **résiduel uniquement** : le HTML brut avant postbuild est encore `lang="fr"` sur toutes les pages (fragilité de chaîne, pas un défaut visible ni mesurable par Google).

**b) `hreflang` on-page : Phase 1 s'est trompée (faux positif), il existe bien.** Le build Next.js émet les balises avec l'orthographe **`hrefLang`** (L majuscule) — les noms d'attributs HTML sont insensibles à la casse et les parseurs (navigateurs, Googlebot) les normalisent en `hreflang` ; un grep sensible à la casse les manque. Mesures corrigées du 15/12 :
- **Production** : 20 des 21 pages testées portent des alternates corrects (ex. `/btts/predictions/today` → fr, en, x-default ; promos → fr, en, ar, x-default ; `/en` → fr, en, x-default).
- **Build local reproductible** : **77 pages sur 179 (43 %)** ont de l'hreflang on-page — 5/5 pages AR, 38/97 FR, 34/77 EN.
- **Sitemap** : 79 `<loc>`, 248 liens hreflang (fr 79, en 75, x-default 79, ar 15) — mesuré en production le 15/12.

**c) Les vraies lacunes restantes (listes exhaustives, mesurées)** :
- **102 pages du build sans hreflang on-page** : ~90 pages match (`/match/*` + `/en/match/*` — elles ne sont pas non plus dans le sitemap) et **9 pages non-match** : `/btts/predictions/tomorrow`, `/btts/statistics`, `/over-2-5/statistics`, `/jouer-responsable`, `/pronostics` (alias canonical), + 4 pages système noindex (`linebet-promo-code`, `maintenance`, `predictions-archive`, `vip-admin/admin`).
- **La page n°1 du site (`/en/btts-and-over-2-5-predictions-today`, 1 061 clics/28 j) n'a que 2 alternates auto-référents** (`en` + `x-default` pointant tous deux vers l'URL EN) — **pas de paire `fr`**. Cause identifiée : cette page utilise `englishOnlyAlternates()` (fichier `src/app/[locale]/btts-and-over-2-5-predictions-today/page.tsx` ligne 15) alors que sa jumelle FR utilise `frEnAlternates()` (fr, en, x-default). L'asymétrie est confirmée dans le build local et en production.

### 5.2 Hypothèses (non prouvées)

- L'orthographe `hrefLang` est fonctionnellement équivalente pour Google (hypothèse à très forte confiance d'après la spécification HTML, mais non vérifiable dans les outils du propriétaire) ; une normalisation en minuscules au postbuild serait un cordon de sûreté trivial.
- L'absence d'hreflang sur les pages match est sans conséquence pratique (pages éphémères, non appariées dans le sitemap).

### 5.3 Corrections possibles (aucune exécutée ; toute modification de metadata d'une page protégée requiert votre accord explicite)

1. Ajouter la paire `fr` à la page combinée EN (1 ligne côté `englishOnlyAlternates` ou metadata de la page) — **page protégée** (1 061 clics) : l'ajout d'un signal technique n'est pas un changement de contenu, mais il touche le `<head>` d'une page gelée → à valider séparément.
2. Normaliser `hrefLang` → `hreflang` en postbuild (script existant à étendre d'une ligne de remplacement, sans toucher au code source).
3. Couvrir les 9 pages non-match restantes (déclarer `alternates.languages` dans leur metadata).

---

## Point 6 — Les parcours documentés correspondent-ils au fonctionnement réel en production ?

### 6.1 Faits vérifiés (tests du 15/12)

**a) 39 routes distinctes citées par les 30 parcours de `USER_JOURNEY_PRESERVATION.csv` ont été testées en GET sur la production** : **26 × 200**, **4 × 301** conformes aux redirections legacy documentées (`/linebet-promo-code` → `/en/code-promo-linebet`, `/blog`, `/presse`, `/over-2-5` → `/`), **1 × 404 attendu** (`/ar`, racine arabe volontairement fermée). Les routes de contenu des parcours répondent toutes 200 : `/`, `/en`, `/vip`, `/en/vip`, `/btts/predictions/today`, `/over-2-5/predictions/today`, `/btts-and-over-2-5-predictions-today`, `/ai-correct-score-predictions`, `/resultats-verifies`, `/historique`, `/en/historique`, `/statistiques`, `/btts/statistics`, `/over-2-5/statistics`, `/methodologie`, `/en/methodologie`, `/competitions`, `/codes-promo`, `/en/promo-codes`, les 6 promos FR + 5 EN + **5 AR (200)**, `/btts-c-est-quoi`, `/guide-que-signifie-btts`, `/aviator`, `/en/aviator`, `/cgu`, `/mentions-legales`, `/politique-confidentialite`, `/jouer-responsable`, `/pronostics`, `404.html`.

**b) Pages match vivantes** : les slugs du build courant répondent 200 en FR et EN (ex. `/match/bayern-munich-vs-barcelona-2026-12-16`, `/en/match/al-hilal-vs-abha-2026-12-17`) — la fenêtre SSG fonctionne ; seules les pages expirées sont concernées par le problème 403 (point 3).

**c) Marqueurs HTML des parcours pivots présents en production** (extraction du 15/12) : consentement cookies (accueil), sélecteur de langue, MatchCenter (accueil), teaser VIP + compteur + filtres jour (BTTS du jour), offre et CTA (vip), code `Bttswin` + lien affilié `rel="sponsored"` (promo Melbet FR), `dir="rtl"` + code Bttswin (promo Melbet AR), règle d'intégrité + mention ESPN (résultats vérifiés), archives (historique). `/sw.js`, `/manifest.json`, `/robots.txt`, `/sitemap.xml` → 200 (J29 OK). `/predictions-archive/` cité par J07 avec le slash final → 200 ✓.

**d) Le sélecteur de langue n'offre pas de liens AR cassés** : `getAvailableLocales()` (`src/lib/locale-route-policy.ts`) ne propose l'AR que sur les 5 routes promo — J21 conforme au réel.

### 6.2 Limites honnêtes (non exercées)

- **J12 / J13 (essai VIP 72 h, abonnement crypto)** : vérifiés au niveau code (`VipUnlockModal.tsx`, `VipCryptoCheckout.tsx`, `workers/vip-api/`, CSP dédiée `/vip` dans `.htaccess` lignes 86–88) — **aucun paiement ni notification exercés** (impossible sans transaction réelle).
- **J22–J25** (navigation mobile, popup cadeau, sortie affiliée, téléchargements APK/WhatsApp/Telegram) : présence des éléments et URLs vérifiée dans le HTML ; le comportement interactif JS complet repose sur la suite de tests existante (1 099 tests verts au HEAD) et n'a pas été rejoué au doigt sur production.
- Les délais réels de chargement sur réseaux opérateurs africains ne sont pas mesurables depuis cet environnement (voir point 4).

### 6.3 Conclusion

**Aucune divergence entre les 30 parcours documentés et la production observée** pour tout ce qui est vérifiable sans transaction. Le CSV des parcours reste une base opposable exacte ; aucune ligne n'a besoin de correction. Deux routes EN n'existent pas (`/en/btts/predictions/tomorrow`, `/en/over-2-5/statistics`) mais **aucune n'est citée dans le CSV** — rien à corriger.

---

## Récapitulatif des auto-corrections de Phase 1 (intégrité de l'audit)

| Assertion Phase 1 | Vérification Phase 2 | Résultat |
|---|---|---|
| 40 URL AR en 404 (D1) | Recompte xlsx + 40 GET production | **Confirmé** (39×404 + 1 promo 200) |
| 242 match connues, 403 au lieu de 404 (D2) | 242 GET production | **Confirmé et précisé** : 208×403, 34×404, 0×200 ; cause = répertoires résiduels + `Options -Indexes` |
| predictions.json = 1,1 Mo servi (D3) | `out/` + production | **Corrigé** : servi = 709 313 octets (route compacte) ; 1,1 Mo = source `public/` + bundle JS ; **non compressé en production** (nouveauté) |
| hreflang absent des pages HTML (D4) | Grep insensible à la casse | **Faux positif corrigé** : présent sur 77/179 pages sous `hrefLang` ; vraies lacunes = 102 pages (dont page n°1 sans paire `fr`) |
| `lang="fr"` en brut avant postbuild (D5) | 21 pages production | **Confirmé résiduel** — production correcte grâce au postbuild |
| 442 URLs classées (résumé §3) | Recompte CSV | **Confirmé** ; formulation « 436 à gel éditorial » ajoutée |
| 30 parcours conformes | 39 routes GET + marqueurs HTML | **Confirmé** (paiements VIP non exercés) |

## Fichiers de preuve ajoutés à ce dossier (commit de ce document)

- `AUDIT_COMPLEMENT_PHASE2_2026-12-15.md` (ce document)
- `AR_40_URLS_STATUT_GSC_MAPPING.csv` — les 40 URL AR : statut HTTP réel, clics/impressions/position GSC 28 j, famille d'ancienne route, équivalents FR/EN attendus
- `MATCH_242_URLS_STATUT_GSC.csv` — les 242 URL match : statut HTTP réel + métriques GSC

## Décisions attendues du propriétaire (mise à jour de la liste Phase 1)

1. Point 1 (AR) : choisir A (réactivation), B (301 autorisées par écrit, mapping fourni) ou C (abandon). **Rien n'a été fait automatiquement.**
2. Point 3 (403) : autoriser S1 (nettoyage FTP) et/ou S2 (règle `.htaccess`) ; S3 (page « match terminé ») est une option produit.
3. Point 4 (flux) : autoriser les corrections techniques C1–C6 (recommandées : compression serveur + flux compact + graine accueil).
4. Point 5 (hreflang/lang) : autoriser l'ajout de la paire `fr` sur la page combinée EN (page protégée → accord explicite requis), la normalisation postbuild `hreflang`, la couverture des 9 pages restantes.
5. Valider (ou amender) le plan de refonte `REDESIGN_PROPOSAL.md` — sans validation, rien ne commence.
