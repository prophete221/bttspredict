# PLAN D'EXÉCUTION TECHNIQUE — 5 LOTS INDÉPENDANTS
## BTTSPredict — Phase 3 (préparation des corrections sur la base du diagnostic Phase 2 validé)

| Item | Valeur |
|---|---|
| Date | 15 décembre 2026 |
| Branche de référence | `glm/seo-safe-technical-repair-2026-12-14` — SHA de base du plan : `2cd557a0dab14ea7af712c834738919e2c1b555b` |
| Base diagnostic | `AUDIT_COMPLEMENT_PHASE2_2026-12-15.md` + CSV de preuves (`AR_40_URLS_STATUT_GSC_MAPPING.csv`, `MATCH_242_URLS_STATUT_GSC.csv`) — validé par le propriétaire comme base de préparation |
| Statut | **PLAN UNIQUEMENT** — aucune modification de code, de donnée, de contenu SEO, de configuration, de serveur ni de production |
| Autorisation merge / deploy | **NON** — chaque lot passera par une PR dédiée en brouillon + validation explicite distincte avant fusion, et un déploiement reste un acte séparé autorisé explicitement |
| Priorité inchangée | *« Protéger le référencement existant et ne perdre aucune fonctionnalité pendant la future refonte visuelle »* |
| Objectif rappelé | *« Un site visuellement entièrement renouvelé, plus rapide et techniquement fiable, sans perdre une seule fonctionnalité, un seul parcours utilisateur ni le référencement acquis. »* |

> **Règle absolue reprise** : aucune restauration ni redirection automatique ; toute opération sur le serveur (FTP, `.htaccess` de production) est listée, justifiée et soumise à autorisation avant exécution ; tout retour arrière doit rester possible par commit.

---

## 0. Gouvernance commune aux 5 lots

### 0.1 Branches et commits

| Règle | Détail |
|---|---|
| Une branche par lot | `glm/lot1-arabic-restoration-2026-12-15` · `glm/lot2-match-404-2026-12-15` · `glm/lot3-predictions-performance-2026-12-15` · `glm/lot4-hreflang-gaps-2026-12-15` · `glm/lot5-visual-redesign-2026-12-15` (LOT 5 : une branche par sous-lot L0→L10, cf. §5) |
| Base de chaque branche | HEAD courant de `main` au moment de la création (vérifié avant création, jamais une branche divergente) |
| Granularité | **1 commit = 1 modification atomique + son test de garde** ; préfixe `LOT1:` … `LOT5:` dans le message pour permettre un `git revert` sélectif sans toucher aux autres lots |
| PR | Brouillon vers `main` par lot ; CI complète verte obligatoire ; aucun merge sans validation explicite du propriétaire, lot par lot |
| Interdits permanents | aucun push sur `main`, aucun déploiement, aucune suppression de test, aucune mise à jour opportuniste des hashes de gel SEO |

### 0.2 Procédure de retour arrière

1. **Code** : commits atomiques → `git revert <sha>` d'un seul commit annule une seule modification.
2. **Serveur FTP** : le workflow de déploiement crée déjà une sauvegarde de rollback avant transfert ; les opérations serveur du LOT 2 seront précédées d'un inventaire lecture seule archivé (listing des répertoires concernés) et ne toucheront que les éléments listés.
3. **Modes de déploiement** (le jour où un déploiement sera autorisé, à confirmer dans le message du commit de fusion et vérifié dans le log du job `deploy`) : `[code-only]` (shells + assets, aucune donnée), `[code-only] [site-wide-cards]` (shells localisés), `[skip-prune-once]` (sans purge FTP). Les lots 1/2/3/4 sont des changements de code/config → mode `[code-only] [site-wide-cards]` recommandé (les pages AR restaurées et le `.htaccess` doivent être publiés), sans aucun refresh de données ni prune.

### 0.3 Portes CI obligatoires à chaque PR (baseline : `TEST_BASELINE.md`, aucune assertion affaiblie)

- `npm test` — baseline **1 099 tests verts / 151 fichiers** (Vitest)
- tests Python (49), `npm run lint` (0 erreur), `npx tsc --noEmit`
- `npm run build` + les 8 vérifications post-build (`verify-seo`, `verify-jsonld`, `verify-image-alt`, `verify-btts-static-content`, `verify-arabic-promo-internal-links`, `verify-internal-match-links`, `sanitize-public-data`, `fix-html-lang`)
- `tests/seo-preservation.test.ts` : **8/8 verts sans mise à jour de hash**
- Diff automatisé du `<head>` (title, description, canonical, hreflang, JSON-LD) des 5 pages protégées avant/après
- Audit visuel ciblé (règle du 12/12 : uniquement les pages impactées), 390/768/1440 px, FR/EN + AR publiées, 0 débordement, 0 erreur console

### 0.4 Ordre d'exécution recommandé (les 5 lots sont indépendants ; ordre par gain/risque)

| Ordre | Lot | Pourquoi | Dépendance |
|---|---|---|---|
| 1 | LOT 2 (403 → 404 propre) | Gain SEO immédiat sur 242 URL, changement de configuration unique, faible risque | aucun |
| 2 | LOT 3 (performance pronostics) | Gain UX/perf majeur pour 91,7 % du trafic mobile, aucun changement SEO | aucun |
| 3 | LOT 4 (hreflang confirmé) | Diffs `<head>` minimes et contrôlés ; page protégée n°1 = accord explicite requis | aucun |
| 4 | LOT 1 (pages AR) | Décision produit + audit de traductions préalable ; les 20 URL AR match pointent aujourd'hui vers des cibles mortes → LOT 2 d'abord | recommandé après LOT 2 |
| 5 | LOT 5 (refonte visuelle) | Le plus large ; s'appuie sur un socle technique sain | recommandé après LOT 3 pour mesurer la performance finale sur la nouvelle direction |

### 0.5 Décisions attendues du propriétaire (récapitulatif ; détail par lot)

| # | Décision | Lot | Recommandation GLM |
|---|---|---|---|
| D-A | Restaurer les pages AR (Option A) — et lesquelles (Tiers 1/2, §1.2) | LOT 1 | Tiers 1 (7 URL, 210 impr.) puis Tiers 2 (12 URL, 41 impr.) après audit de traductions |
| D-B | Autoriser des 301 AR vers équivalents FR/EN (mapping CSV fourni) | LOT 1 | À éviter pour les fiches match (cibles mortes) ; option secondaire pour les autres, URL par URL |
| D-C | Statut cible des matchs expirés : **404 site** (recommandé), 410, ou page « match terminé » S3 (200) | LOT 2 | 404 site immédiatement ; S3 comme évolution produit optionnelle |
| D-D | Autoriser le nettoyage FTP des répertoires résiduels (S1) après inventaire lecture seule | LOT 2 | Oui, après S2 et inventaire archivé |
| D-E | Autoriser la modification `.htaccess` match (S2) | LOT 2 | Oui — le correctif proposé préserve les matchs vivants |
| D-F | Autoriser la compression gzip/Brotli du flux JSON (C1) | LOT 3 | Oui — gain ×8 sans changement de code applicatif |
| D-G | Autoriser flux compacts + graine accueil + dédoublonnage + sortie du bundle (C2–C6) | LOT 3 | Oui, par étapes commit par commit |
| D-H | Autoriser l'ajout de la paire `fr` sur la page combinée EN (page protégée n°1, 1 061 clics/28 j) | LOT 4 | Oui — une seule ligne d'alternates, aucun changement de contenu |
| D-I | Autoriser les 4 pages non-match + la normalisation postbuild `hrefLang` → `hreflang` | LOT 4 | Oui |
| D-J | Valider le démarrage de la refonte visuelle (sous-lots L0→L10) | LOT 5 | Oui, après les lots techniques |

---

## LOT 1 — Pages arabes (39 URL en 404)

### 1.a Examen des 39 URL et identification des anciennes pages et contenus

Faits validés (Phase 2 §1, CSV joint) : 39 URL `/ar/*` en **404** mesurées en production le 15/12/2026 (la 40ᵉ, `/ar/code-promo-melbet`, reste publiée en 200). Cause mécanique confirmée : `scripts/prune-arabic-nonpromo.mjs` (liste blanche codée en dur des 5 promos) + `public/.htaccess` lignes 38–44 (règles `R=404`). Le sitemap ne référence que les 5 promos AR ; Google maintient les 39 URL dans l'index par historique. Le code du site **supporte déjà l'AR** (`src/app/[locale]/layout.tsx`, polices NotoSansArabic, `fix-html-lang.mjs` pose `lang="ar" dir="rtl"`) — la fermeture ne date pas d'une incompatibilité technique.

Répartition par famille (sommes recalculées et vérifiées par code sur le CSV) :

| Famille (anciennes routes) | URLs en 404 | Impressions 28 j | Clics | Positions | Contenu ancien |
|---|---:|---:|---:|---|---|
| F1 Éditoriales + racine AR : `/ar`, `/ar/vip`, `/ar/methodologie`, `/ar/statistiques`, `/ar/jouer-responsable`, `/ar/aviator` | 6 | 102 | 0 | 1,12 → 23,0 | pages éditoriales AR complètes (déjà générées avant fermeture) |
| F2 Pronostics : `/ar/btts/predictions/today`, `/ar/btts-and-over-2-5-predictions-today`, `/ar/over-2-5/predictions/today` | 3 | 46 | 0 | 1,0 → 3,11 | tableaux du jour AR (chaînes AR déjà présentes dans `BttsTodayDashboard`) |
| F3 Compétitions : `/ar/competitions` + 8 slugs (laliga, bundesliga, premier-league, austrian-bundesliga, eredivisie, scottish-premiership, 2-bundesliga, serie-a) | 9 | 95 | 0 | 4,0 → 8,0 | grilles compétitions AR |
| F4 Fiches match (20 slugs datés 2026-10/11) | 20 | 257 | 1 | 5,2 → 9,14 | fiches match expirées — **non restaurables** : les données match ne sont plus dans le flux et leurs équivalents FR/EN sont eux-mêmes morts (LOT 2) |
| F5 Score exact : `/ar/ai-correct-score-predictions` | 1 | 8 | **2** | 7,62 | page score exact AR |
| **Total non-match (F1–F3+F5)** | **19** | **251** | **2** | — | candidats à la restauration |
| **Total 39 URL** | 39 | 508 | 3 | — | cohérent avec Phase 2 |

### 1.b Détermination : lesquelles restaurer (matrice de décision, aucune action automatique)

| Tiers | URLs | Impr. | Recommandation | Justification |
|---|---:|---:|---|---|
| **T1 — restaurer en priorité** (7 URL, 210 impr., positions 1,12–5,92) | `/ar/vip` (48, pos 1,12), `/ar/methodologie` (44, 2,11), `/ar/btts/predictions/today` (44, 3,11), `/ar/competitions` (37, 5,49), `/ar/competitions/austrian-bundesliga` (13, 4,54), `/ar/competitions/bundesliga` (13, 5,92), `/ar/competitions/premier-league` (11, 4,0) | 210 | **Option A (réactivation)** sous réserve de l'audit de traductions | signaux SEO les plus forts ; contenus déjà existants ; mêmes chemins exacts |
| **T2 — restaurer dans la même passe si le coût marginal est nul** (12 URL, 41 impr., 2 clics) | `/ar/competitions/laliga` (14), `/ar/ai-correct-score-predictions` (8, 2 clics), `/ar/jouer-responsable` (4), `/ar/competitions/eredivisie` (3), `/ar/aviator` (3), `/ar` (2, pos 3,5), `/ar/competitions/scottish-premiership` (2), `/ar/statistiques` (1), `/ar/competitions/2-bundesliga` (1), `/ar/competitions/serie-a` (1), `/ar/btts-and-over-2-5-predictions-today` (1), `/ar/over-2-5/predictions/today` (1) | 41 | Option A ou C (404 assumé) selon l'audit | signaux faibles mais restauration groupée peu coûteuse ; `/ar` racine = décision de politique de langue à part entière (impacte le sélecteur de langue, parcours J21) |
| **F4 — fiches match (20 URL, 257 impr., 1 clic)** | slugs datés 2026-10/11 | 257 | **Aucune restauration** ; après LOT 2 elles répondront 404 propre ; l'option S3 « match terminé » (LOT 2) les couvrirait plus tard si validée | restaurer exigerait de recréer des données de match expirées = interdit (aucune donnée inventée) ; leurs équivalents FR/EN sont morts → une 301 B pointerait vers des 403/404 |

### 1.c Les 6 rubriques demandées

**1) Fichiers concernés** (tous examinés sur la branche, aucun modifié) :
- `src/lib/locale-route-policy.ts` — `getStaticLocalesForPath` (l. 20–22) et `getAvailableLocales` (l. 13) : l'AR n'est servi que sur `ARABIC_PROMO_PATHS`
- `src/lib/arabic-promo-routes.ts` — liste des 5 promos AR
- `scripts/prune-arabic-nonpromo.mjs` — filet de sécurité du build (liste blanche identique)
- `public/.htaccess` lignes 38–44 — règles serveur `R=404`
- `src/app/[locale]/layout.tsx` + `LOCALE_META` — shell AR/RTL (inchangé, déjà prêt)
- `src/app/sitemap.ts` — **gelé par test** (`tests/seo-preservation.test.ts`) : toute réintégration d'URL AR = mise à jour de hash = autorisation explicite distincte
- `src/lib/i18n.ts` + `src/lib/i18n-extras.ts` — **gelés (hash)** : aucun texte nouveau sans validation
- `src/components/bttsbet/LanguageSwitcher.tsx` — si `/ar` ou d'autres routes AR sont restaurées, le sélecteur doit proposer l'AR de façon cohérente (J21)

**2) Modifications envisagées** (séquence de commits, branche LOT 1) :
- **M1.0 (préalable, lecture seule)** : audit de complétude AR — vérifier pour chacune des 19 routes candidates que toutes les chaînes nécessaires existent encore (aucune clé retirée depuis la fermeture). Livrable : tableau de couverture par route → jalon Go/No-Go par route, présenté avant tout commit.
- **M1.1 commit 1** : `locale-route-policy.ts` — ajouter un ensemble `RESTORED_AR_PATHS` (routes validées par vous) et le retourner dans `getStaticLocalesForPath` **et** `getAvailableLocales` (les deux en même temps, sinon le sélecteur de langue proposerait des liens cassés ou masquerait des pages existantes). Test unitaire de garde : promos + restaurées → `['en','ar']`, autres → `['en']`.
- **M1.2 commit 2** : `public/.htaccess` — étendre la liste blanche des règles 38–44 aux mêmes routes restaurées (promos conservées intactes). Test : matrice HTTP locale `out/` (200 restaurées, 404 hors liste, 200 sur les 5 promos).
- **M1.3 commit 3** : `prune-arabic-nonpromo.mjs` — même extension de liste blanche + **nouveau test croisé** qui impose l'égalité des deux listes (policy ↔ prune) pour empêcher toute divergence future.
- **M1.4 commit 4 (si et seulement si autorisé)** : `sitemap.ts` réintégrée (hash de gel mis à jour avec votre accord écrit) — sinon statut transitoire : pages restaurées servies en 200, découvrables par liens internes, hors sitemap (déjà documenté).
- **M1.5 commit 5** : vérification hreflang des pages restaurées — le build re-émettra les alternates `ar` ; le test de la M1.3 vérifie que le prune ne retire pas les balises `ar` des routes restaurées.
- **M1.6 Option B (301)** : **aucun commit sans validation écrite URL par URL** (règle §1.2 de la roadmap). Le mapping complet est déjà fourni (`AR_40_URLS_STATUT_GSC_MAPPING.csv`, colonnes équivalents FR/EN). Recommandation : ne pas rediriger les 20 fiches match (cibles mortes) ; pour les autres, 301 uniquement si vous refusez la réactivation.
- **M1.7 Option C** : aucune modification, surveillance GSC.

**3) Risques** : sitemap gelé (hash) et i18n gelé → tout nouveau texte ou entrée sitemap nécessite votre accord explicite ; traductions AR incomplètes → pages à moitié traduites (d'où le jalon M1.0) ; erreur de syntaxe `.htaccess` → site entier affecté (mitigation : matrice locale avant push + rollback) ; incohérence sélecteur de langue ↔ routes réelles (parade : les deux fonctions étendues ensemble + test) ; GSC : mouvement transitoire de réindexation ; coût de maintenance AR durable.

**4) Tests à exécuter** : audit M1.0 (couverture des clés) ; tests unitaires policy/prune ; build complet (nombre de pages HTML accru du nombre restauré ; `fix-html-lang` AR accru ; `verify-arabic-promo-internal-links` étendu aux routes restaurées) ; matrice HTTP locale des 39 URL + 5 promos ; Playwright RTL sur les routes restaurées (390/768/1440) ; `seo-preservation` 8/8 (hash sitemap uniquement si M1.4 autorisé) ; après déploiement (ultérieur) : re-GET des 39 URL (comparaison avec le CSV), contrôle des 5 promos AR intactes.

**5) Critères précis de validation** : chacune des 39 URL répond au statut décidé (200 restauré / 404 assumé / 301 approuvé par écrit) ; 0 régression sur les 5 promos AR (200) et sur toutes les routes FR/EN ; RTL correct (`lang="ar" dir="rtl"`, 0 débordement) ; sitemap conforme à la décision (avec ou sans M1.4, documenté) ; GSC à 28–56 jours : impressions des URL restaurées non en chute ; aucune URL nouvelle inventée (mêmes chemins exacts).

**6) Protections SEO et fonctionnelles** : URLs restaurées identiques à l'historique GSC ; contenus = traductions existantes uniquement ; aucune redirection automatique ; promos AR et pages protégées intouchées ; parcours J21 (sélecteur de langue) conservé et étendu proprement ; gel i18n/sitemap respecté.

---

## LOT 2 — Anciennes pages de match (403)

### 2.a Rappel des faits validés (Phase 2 §3, CSV joint)

- 242 URL match connues de GSC (28 j : 1 002 impr., 9 clics) mesurées le 15/12 : **208 × 403**, 34 × 404, **0 × 200**. Les 9 pages à clics sont toutes cassées (8 × 403, 1 × 404 AR).
- Le 403 sert la **page d'erreur Apache LWS** (1 514 octets, `x-cache-status: HIT`), pas la page du site.
- Cause racine démontrée par URL témoins : le déploiement FTP différentiel retire les `index.html` expirés mais **laisse les répertoires** `/match/<slug>/` et `/en/match/<slug>/` ; un répertoire sans `index.html` + `Options -Indexes` (`.htaccess` l. 49) → **403**. Les règles 404 existantes (match l. 59–61 et fallback générique l. 66–70) exigent toutes deux `RewriteCond %{REQUEST_FILENAME} !-d` → elles ne s'appliquent pas quand le répertoire résiduel existe.

### 2.b Définition des réponses HTTP appropriées pour les matchs expirés (demandée)

| Statut cible | Effet | Recommandation |
|---|---|---|
| **404 avec la page 404 du site** | clôt proprement l'indétermination ; Google désindexe après quelques réessais ; le contenu du site est servi (marque, liens de secours) | **Recommandation par défaut** (déjà la politique du `.htaccess` pour les matchs dont le répertoire a été retiré) |
| **410 Gone** (`[L,R=410]`) | signal de suppression définitive, désindexation plus franche | option si vous considérez ces pages définitivement fermées ; à décider explicitement |
| **200 « match terminé » (S3)** | page reconstituée depuis `win-history.json` (378 926 octets — résultats réels déjà publiés) + renvoi `/resultats-verifies` ; meilleure UX/SEO ; jamais de donnée inventée | évolution produit optionnelle, décision séparée, lot distinct possible |
| **Interdits** | 301 vers l'accueil (soft 404), 403 persistant, 500 | jamais |

### 2.c Les 6 rubriques demandées

**1) Fichiers concernés** :
- Serveur FTP de production (hors dépôt) — répertoires résiduels `/match/<slug>/` et `/en/match/<slug>/` sans `index.html`
- `public/.htaccess` — l. 47 (`DirectorySlash Off`), l. 49 (`Options -Indexes`), l. 59–61 (règle match `!-f` + `!-d`), l. 66–70 (fallback générique `!-f` + `!-d`)
- `scripts/ftp-diff.mjs` + `scripts/prepare-ftp-upload-allowlist.mjs` — comportement documenté « fichiers retirés, répertoires laissés » (aucune modification nécessaire au correctif ; purge optionnelle des répertoires vides possible plus tard)
- Nouveau script proposé (branche LOT 2) : `scripts/inventory-ftp-residual-dirs.mjs` — **lecture seule** : liste des répertoires match sans `index.html`, sortie CSV archivée dans `reports/glm-audit/`
- `src/app/match/[slug]/page.tsx` + `public/win-history.json` — uniquement si S3 validée

**2) Modifications envisagées** :
- **M2.1 commit 1 (S2 — correction `.htaccess`, recommandée d'abord)** : remplacer la règle match (l. 59–61) par une règle qui ne casse pas les matchs vivants :
  ```apache
  RewriteCond %{REQUEST_FILENAME}/index.html !-f
  RewriteRule ^((en/)?match)/.+/?$ /404.html [L,R=404]
  ```
  ⚠️ **Raffinement important par rapport au croquis Phase 2** : une simple condition `!-f` suffirait à renvoyer 404 sur les **matchs vivants** (leur `REQUEST_FILENAME` est un répertoire). Le test `%{REQUEST_FILENAME}/index.html !-f` préserve les répertoires qui contiennent un `index.html` (matchs vivants → 200 inchangé) et n'attrape que les répertoires résiduels vides → 404 site. Une seule règle couvre FR + EN. Variante 410 : `[L,R=410]`.
- **M2.2 commit 2 (test de garde)** : test statique sur `public/.htaccess` qui verrouille la sémantique : condition `index.html !-f` présente, pattern `^((en/)?match)/`, absence de `!-d` dans cette règle, règles AR (l. 38–44) intactes, 5 promos AR non affectées.
- **M2.3 commit 3 (inventaire, lecture seule)** : script d'inventaire + CSV archivé ; **aucune suppression dans ce commit**.
- **M2.4 opération serveur S1 (après vos autorisations D-D + déploiement de S2)** : suppression FTP strictement limitée à la liste de l'inventaire (répertoires match FR/EN sans `index.html`), listing de sauvegarde archivé avant exécution, sauvegarde rollback du workflow, puis re-test des 242 URL. **Aucune suppression aveugle, jamais un `rm` récursif non listé, jamais un répertoire contenant un `index.html`, jamais `/predictions-archive/`, les données, les historiques ou les archives.**
- **M2.5 cas adjacent (option, même commit que M2.1)** : `/predictions-archive` (sans slash) → 403 par le même mécanisme (`DirectorySlash Off` + répertoire avec `index.html`) ; correctif possible par réécriture interne `RewriteRule ^predictions-archive$ /predictions-archive/ [L]` (pas de 301). Décision séparée, impact faible.
- **M2.6 S3 (option produit)** : page « match terminé » servie pour les slugs expirés présents dans `win-history.json` (statut 200, résultats réels uniquement, renvoi `/resultats-verifies`) — chiffrage et prototype sur demande, jamais de donnée inventée.

**3) Risques** : erreur de syntaxe `.htaccess` → site entier (mitigation : validation locale + matrice témoins avant push + rollback FTP) ; cache de bord LWS continuant de servir des 403 en `HIT` après correction (mitigation : re-tests répétés et purge/expiration à surveiller) ; fausse liste d'inventaire (parade : règle limitée à `^(en/)?match/`, double lecture du listing, répertoires avec `index.html` exclus du nettoyage) ; variation trailing slash (`/match/slug/` vs `/match/slug`) → matrice de test sur les deux formes ; S2 laisse des répertoires morts sur le serveur (hygiène → S1 complémentaire).

**4) Tests à exécuter** : matrice URL témoins locale puis production après déploiement : 2 URL jamais existées → 404 **page du site** ; 3 URL expirées témoins (dont `/en/match/club-brugge-vs-liverpool-2026-11-25`, 1 clic) → plus de 403 ; matchs vivants (ex. slugs du build courant) → **200 inchangés** ; `/predictions-archive/` → 200 ; les 5 promos AR → 200 ; re-GET des 242 URL du CSV (cible : 0 × 403) ; les 9 URL à clics re-testées ; vérification du corps de réponse = page 404 du site (`lang="fr-SN"`) et non la page Apache.

**5) Critères précis de validation** : **0 × 403** sur les 242 URL ; 100 % des matchs non exportés → 404 (ou 410 si choisi) avec page du site ; 100 % des matchs vivants → 200 ; aucune donnée/archives/historique modifiée (empreintes `win-history.json` et archives inchangées) ; GSC à 28 jours : rapport de couverture sans erreur 403, impressions match non en chute accélérée ; retour arrière possible (sauvegardes archivées).

**6) Protections SEO et fonctionnelles** : URL, résultats, archives et données intouchés (`win-history.json`, `/predictions-archive/`, flux) ; aucune suppression aveugle (inventaire archivé + listing limité) ; opérations serveur soumises à autorisation explicite distincte ; pages match vivantes et règles legacy 301 intactes ; le statut 404/410/S3 est documenté avant exécution.

---

## LOT 3 — Chargement des pronostics

### 3.a Rappel des faits validés (Phase 2 §4)

- Flux servi `/predictions.json` = **709 313 octets**, servi **sans compression** (le bloc `mod_deflate` du `.htaccess` l. 115–117 n'est pas appliqué par LWS sur ce fichier) ; gzip possible ≈ **85 114 octets (−89 %)**.
- **Double chargement** : 7 routes × 3 viewports à 2 requêtes (manifeste Phase 1) — Navbar + composant de page ; la 2ᵉ requête est servie du cache navigateur **sauf `/competitions`** où `useCompetitionFeed.ts:15` déclare `cache: 'no-store'` → 2ᵉ téléchargement réseau complet (709 613 octets transférés).
- Appelants (grep vérifié le 15/12) : `Navbar.tsx:162` (toutes pages, ne lit que `lastUpdated`), `MatchCenter.tsx:111` (accueil FR/EN, **sans graine** → « 0 matchs affichés »), `BttsTodayDashboard.tsx:217` (graine statique → cartes visibles ~370–850 ms localement), `FreePredictions.tsx:801` (re-fetch à chaque changement de jour), `FreePredictionsWidget.tsx:42`, `useCompetitionFeed.ts:15`, orphelins `LiveTicker.tsx:67` et `HomeEditorial.tsx:76` (non importés).
- Coût caché : le JSON brut de la source est **embarqué dans 2 chunks JS** (710 399 + 522 787 octets) via les imports statiques (`FreePredictions.tsx:134`, `src/lib/competition-static-feed.ts:1`, deux pages `btts/predictions/today`).
- Modèle déjà validé en production : `/correct-score-feed.json` = 6 433 octets (Score Exact).

### 3.b Les 6 rubriques demandées

**1) Fichiers concernés** :
- `public/.htaccess` l. 115–117 (compression) — C1
- `src/components/bttsbet/Navbar.tsx` (l. 162) — C3
- `src/components/bttsbet/MatchCenter.tsx` (l. 111) — C4 graine
- `src/app/predictions.json/route.ts` (`publicPredictionPayload`, filtre anti-VIP) — modèle des projections
- Nouvelles routes de flux compacts générées au build (ex. `predictions-home-feed.json`, `predictions-btts-feed.json`, `predictions-day-feed.json`) — C2, modèle = `src/app/correct-score-feed.json/route.ts`
- `src/components/bttsbet/FreePredictions.tsx` (l. 134 + l. 801), `src/lib/competition-static-feed.ts` (l. 1), `src/app/btts/predictions/today/page.tsx`, `src/app/[locale]/btts/predictions/today/page.tsx` — C6 sortie de bundle
- `src/hooks-equivalent src/components/bttsbet/useCompetitionFeed.ts` (l. 15) — C5
- `src/components/bttsbet/LiveTicker.tsx`, `src/components/bttsbet/HomeEditorial.tsx` — retrait des fetches morts (composants non importés ; suppression de fichiers optionnelle)
- `src/components/bttsbet/FreePredictionsWidget.tsx` (l. 42) — C2/C5

**2) Modifications envisagées** (ordre : gain immédiat d'abord, chaque étape = 1 commit + 1 test) :
- **M3.1 (C1) Compression — zéro changement de code applicatif** : diagnostiquer pourquoi LWS n'applique pas le `DEFLATE` déclaré (module absent ou désactivé) ; piste A : activer/valider `mod_deflate` pour `application/json` ; piste B (recommandée si A échoue) : **précompression au build** — générer `predictions.json.gz` (et éventuellement `.br` si `mod_brotli` disponible) + règles `AddEncoding`/`RewriteRule` de service ; **Brotli : seulement si le module est disponible**, sinon gzip précompressé suffit. Cible mesurée : ≤ 120 Ko transférés.
- **M3.2 (C3) Navbar** : ne plus télécharger le flux complet pour lire une date — soit import build-time de la date (même mécanique que les graines), soit micro-flux `predictions-meta.json` (< 300 octets) ; le badge « données du jour » conserve son comportement visible.
- **M3.3 (C4) Graine statique `MatchCenter`** (accueil FR/EN) : mécanique identique à `BttsTodayDashboard` (import build-time) → cartes visibles sans réseau dès l'hydratation ; le fetch reste le rafraîchissement, jamais la première peinture.
- **M3.4 (C2) Flux compacts par usage** : projections filtrées du flux public existant (même fonction `publicPredictionPayload`, aucun champ VIP, aucune donnée calculée), champ par champ selon ce que chaque composant consomme réellement (sélections, probabilités, cotes, marchés étendus de l'adaptateur Concept C, logos, horaires Dakar) ; les composants passent au flux compact correspondant ; le flux complet reste disponible et inchangé pour tout autre usage.
- **M3.5 (C6) Sortie du bundle** : remplacer les imports statiques de `public/predictions.json` par des graines générées au build réduites aux champs nécessaires → les 2 chunks (710 Ko + 523 Ko) disparaissent ; le filtre anti-VIP s'applique aux graines aussi.
- **M3.6 (C5) Dédoublonnage + fraîcheur** : cache de module/contexte partagé pour les fetches résiduels ; retrait de `cache: 'no-store'` sur `useCompetitionFeed` **si vous acceptez la fraîcheur 3600 s** sur `/competitions` (décision métier D-G) — sinon conserver `no-store` mais servir alors le flux compact compétitions (le 2ᵉ téléchargement passe de ~709 Ko à quelques Ko).
- **Contrainte permanente** : *ne modifier ni les prédictions ni le moteur de calcul* — aucun recalcul, aucune nouvelle donnée ; les flux compacts sont des projections des mêmes données publiques ; le schéma de `/predictions.json` reste inchangé.

**3) Risques** : divergence flux compact ↔ flux complet (parade : projection par la même fonction + tests de parité : mêmes cartes rendues avant/après sur données réelles) ; fuite de données VIP dans un flux compact ou une graine (parade : test dédié « aucune clé VIP » sur chaque flux/graine) ; LWS ignorant `mod_deflate` (parade : précompression, testée par `curl Accept-Encoding`) ; graine périmée si le flux du jour change après build (comportement identique à l'existant : le fetch remplace la graine) ; fraîcheur `/competitions` réduite si `no-store` retiré (décision métier explicite) ; headers cache `max-age=3600` à conserver.

**4) Tests à exécuter** : tests de projection de chaque flux compact (modèle `extractCorrectScorePicks` existant) ; test anti-fuite VIP (aucune clé VIP dans les flux et graines) ; test « Navbar sans fetch complet » ; `npm test` complet sans affaiblissement ; mesures Playwright Performance API avant/après sur les 7 routes auditées : nombre de requêtes du flux (cible 1), `transferSize` (cible ≤ 120 Ko compressé), heure du premier rendu de carte (accueil FR/EN avant/après — avant : « 0 matchs affichés » jusqu'au téléchargement ; après : graine à l'hydratation) ; comparaison visuelle des cartes (identiques données pour données) ; diff de taille des chunks JS ; après déploiement : `curl` production avec `Accept-Encoding: gzip, br` (présence `content-encoding`, `content-length` réduit).

**5) Critères précis de validation** : 0 double téléchargement réseau du flux sur les 7 routes (y compris `/competitions`) ; flux servi compressé ≤ 120 Ko ; accueil FR/EN : cartes visibles dès l'hydratation (graine), délai mesuré et archivé avant/après ; pages à graine inchangées (~370–850 ms mesurés localement) ; `predictions.json` source et schéma publics inchangés octet pour octet ; poids des 2 chunks JS → 0 ; aucune donnée VIP exposée ; tous les parcours J01–J05/J26 (cartes, filtres, fiche match) inchangés.

**6) Protections SEO et fonctionnelles** : aucun changement de contenu/SEO (aucune page HTML modifiée hors `<head>` technique existant) ; moteur de calcul et données intouchés ; flux public complet conservé à l'identique ; filtre anti-VIP obligatoire testé ; cache HTTP conservé ; aucune suppression de composant vivant (les orphelins gardent leurs fichiers si vous préférez).

---

## LOT 4 — SEO technique (hreflang / lang)

### 4.a Rappel des faits validés (Phase 2 §5)

- **`lang` : déjà corrigé en production** par le postbuild `fix-html-lang.mjs` (D5 résiduel = fragilité de chaîne uniquement) — *aucune correction nécessaire en production ; uniquement l'option de robustesse ci-dessous.*
- **hreflang : présent sur 77/179 pages** (5/5 AR, 38/97 FR, 34/77 EN) sous l'orthographe `hrefLang` (valide HTML, casse insensible) — le faux positif Phase 1 est corrigé. Sitemap : 79 `<loc>`, 248 alternates (15 `ar`).
- **Lacunes réellement confirmées** : 102 pages du build sans hreflang on-page = ~90 pages match (hors sitemap, éphémères) + 9 non-match dont 4 pages système noindex à exclure ; et surtout **la page n°1 `/en/btts-and-over-2-5-predictions-today` (1 061 clics/28 j) n'a que `en` + `x-default` auto-référents, sans paire `fr`** — cause vérifiée : `englishOnlyAlternates()` (`src/lib/seo.ts:48–51` → `languages: { en, 'x-default': en }`) au lieu de `frEnAlternates()` (`src/lib/seo.ts:55–61` → `languages: { fr, en, 'x-default': fr }`) utilisée par sa jumelle FR.

### 4.b Les 6 rubriques demandées

**1) Fichiers concernés** :
- `src/app/[locale]/btts-and-over-2-5-predictions-today/page.tsx` (l. 11 : `englishOnlyAlternates(...)`) — **page protégée n°1 : ajout d'une seule ligne de signal `<head>` ; accord explicite D-H requis**
- `src/lib/seo.ts` (l. 48–61) — si l'on préfère centraliser le correctif dans le helper (1 alternative équivalente, à choisir en implémentation)
- 4 pages non-match actionnables : `src/app/btts/predictions/tomorrow/page.tsx`, `src/app/btts/statistics/page.tsx`, `src/app/over-2-5/statistics/page.tsx`, `src/app/jouer-responsable/page.tsx`
- `/pronostics` — **aucune action recommandée** (alias canonicalisé vers `/btts/predictions/today` : Google ignore l'hreflang d'une page qui canonicalise ailleurs)
- 4 pages système noindex (`linebet-promo-code`, `maintenance`, `predictions-archive`, `vip-admin/admin`) — **aucune action**
- ~90 pages match — **aucune action recommandée** (éphémères, hors sitemap, pas de paire AR existante) ; option produit si vous souhaitez la paire FR/EN sur le template
- `scripts/fix-html-lang.mjs` — extension optionnelle : normalisation `hrefLang` → `hreflang` en sortie (cordon de sûreté, sans toucher au code source des pages)
- `src/app/sitemap.ts`, `public/robots.txt` — **intouchés (gelés)**

**2) Modifications envisagées** :
- **M4.0 (préalable, lecture seule)** : pour chacune des 4 pages non-match, vérifier dans le build quels équivalents de langue sont réellement servis (ex. `/en/btts/predictions/tomorrow` et `/en/over-2-5/statistics` n'existent pas — Phase 2 §6.3). **Règle : ne jamais annoncer une langue qui n'a pas de page servie en 200.**
- **M4.1 commit 1 (page protégée n°1, après D-H)** : remplacer `englishOnlyAlternates('/btts-and-over-2-5-predictions-today')` par `frEnAlternates('/btts-and-over-2-5-predictions-today', 'en')` (helper existant) → alternates `fr` + `en` + `x-default`, canonical EN inchangé. Diff attendu : **exactement une entrée `hreflang` ajoutée au `<head>`, rien d'autre**.
- **M4.2 commit 2 (4 pages non-match)** : ajouter `alternates.languages` selon le résultat M4.0 — page FR avec jumelle EN servie → `{ fr, en, 'x-default': fr }` (helper existant) ; page FR sans jumelle → `{ fr, 'x-default': fr }` (auto-référentiel uniquement). Cohérence FR/EN/AR : l'AR n'est annoncé que là où des pages AR servies existent (5 promos, + routes restaurées du LOT 1 si validées).
- **M4.3 commit 3 (option)** : normalisation postbuild `hrefLang` → `hreflang` dans `fix-html-lang.mjs` (idempotent, aucun autre attribut touché, vérification finale étendue).
- **M4.4 (option, décision séparée)** : paire FR/EN sur le template match — non recommandée en première passe.

**3) Risques** : toucher le `<head>` d'une page protégée (parade : diff automatisé avant/après limité à l'entrée alternates + revue ligne à ligne) ; ensemble hreflang incohérent (parade : règle d'auto-référence vérifiée par test — chaque URL d'un ensemble s'inclut elle-même) ; annoncer une page EN inexistante (parade : M4.0) ; tests de gel — les fichiers modifiés (page combinée EN, 4 pages, helper `seo.ts`) **ne font pas partie des 8 fichiers hashés** (`i18n.ts`, `seoSchemas.ts`, `sitemap.ts`, `robots.txt`, `submit-indexnow.mjs`, metadata de `layout.tsx`, match, `methodologie`) — vérifié, le gel reste intact sans mise à jour de hash ; attentes irréalistes : l'hreflang est un signal de ciblage, pas un levier de classement direct.

**4) Tests à exécuter** : script de diff `<head>` avant/après sur les 5 pages touchées (les seules différences autorisées : entrées `hreflang` ajoutées) ; `seo-preservation` 8/8 sans maj de hash ; `verify-seo` (0 vrai doublon de title, canonicals inchangés) ; build + comptage de couverture hreflang (cible : 77 → 81 pages + page n°1 complète) ; extraction des alternates des 5 pages AR pour vérifier qu'aucune paire `ar` n'est cassée.

**5) Critères précis de validation** : page n°1 → `fr` + `en` + `x-default` avec `fr` pointant vers la page FR combinée, canonical inchangé ; 4 pages non-match → alternates corrects selon l'inventaire M4.0 ; couverture build 77 → ≥ 81 pages ; **zéro variation** de title, description, canonical, H1, contenu et JSON-LD sur toutes les pages (diff automatisé) ; zéro variation du sitemap et de robots.txt.

**6) Protections SEO et fonctionnelles** : seules les entrées `alternates` du `<head>` changent ; 436 pages à gel éditorial intactes ; sitemap/robots/redirections intouchés ; aucune correction « opportuniste » au-delà des lacunes confirmées ; l'accord explicite D-H est documenté dans la PR avant tout commit sur la page protégée.

---

## LOT 5 — Refonte visuelle

### 5.a Cadre (reprise stricte de `REDESIGN_PROPOSAL.md` déjà soumis)

La refonte complète du design suit la proposition validée dans son principe (direction premium, carte de match maître validée via le prototype BTTS Matchday Studio et l'adaptateur Concept C en production) : palette tokens unique (§2.1), typographies existantes (§2.2), carte maître (§2.4), navigation mobile/desktop (§3), modèles par famille (§4), AR/RTL première classe (§4.1). **Ce lot reprend les sous-lots L0→L10 tels quels** et en précise l'exécution : branches, commits, captures et critères.

### 5.b Les 6 rubriques demandées

**1) Fichiers concernés** :
- CSS (recompte frais 15/12 : **10 feuilles `src/app/*.css` = 25 337 lignes** ; Phase 1 comptait 9 fichiers / 24 853 lignes hors `bttspredict-rebuild.css` 484 lignes ; + 3 modules promo = 1 730 lignes → 27 067 au total) : `globals.css` (12 392), `art-2026.css` (2 815), `identity-2026.css` (3 388), `refonte-2026.css` (2 237), `football-intelligence.css` (2 059), `matchday-ui.css` (1 137), `bttspredict-design-system.css` (709), `bttspredict-rebuild.css` (484), `hologram-2026.css` (107), `site-card-system.css` (9)
- Cible de consolidation (proposition §6) : `tokens.css` + `components.css` + `pages.css`, **sans renommer les classes** consommées par les composants
- Composants de présentation uniquement : `Hero.tsx`, `MatchCenter.tsx`, `PredictionCardV2.tsx`, `ConceptCMatchCard.tsx`, `BttsTodayDashboard.tsx`, `FreePredictions.tsx`, `CorrectScoreFeed.tsx`, `VipPlans.tsx`/`vip.css` (visuel seul), `BottomNavigation.tsx`, shell de navigation, familles de pages
- **Interdits** : toute logique métier, donnée, i18n, metadata, route, paiement, code partenaire, événement de tracking

**2) Modifications envisagées** (sous-lots, une branche par sous-lot issue de `main`, PR brouillon) :

| Sous-lot | Contenu | Branche | Captures avant/après | Critère de sortie |
|---|---|---|---|---|
| L0 | `tokens.css` (palette §2.1) chargé en dernier | `glm/lot5-l0-tokens-…` | baseline avant déjà archivée (102 captures 14/12 + manifeste) | ordre de chargement testé, tests verts |
| L1 | Shell de navigation mobile + desktop, consentement compact non masquant | `glm/lot5-l1-shell-…` | nav avant/après | J21/J22 intacts, 3 viewports × FR/EN |
| L2 | Carte maître (harmonisation `PredictionCardV2` + Concept C) | `glm/lot5-l2-card-…` | cartes avant/après | J01–J06 intacts ; 2 panneaux de marché égaux |
| L3 | Accueil FR/EN (hero compact, Match Center immédiat) — pages protégées : visuel seul | `glm/lot5-l3-home-…` | accueil avant/après FR/EN | diff SEO `<head>` + contenu à zéro variation |
| L4 | Dashboards pronostics (BTTS, Over, combiné, Score Exact) | `glm/lot5-l4-dashboards-…` | avant/après | J02–J05 intacts |
| L5 | Fiches match + compétitions | `glm/lot5-l5-match-comp-…` | avant/après | J06, J26 intacts |
| L6 | Statistiques, historique, résultats, méthodologie, légales | `glm/lot5-l6-data-pages-…` | avant/après | J07–J10, J27 intacts |
| L7 | VIP (page, modales, checkout visuel — CSS seulement) | `glm/lot5-l7-vip-…` | avant/après | J11–J14 intacts ; aucun appel/paiement modifié |
| L8 | Promos hub + 19 pages (visuel seul, textes protégés intacts) | `glm/lot5-l8-promos-…` | avant/après | J15–J20 intacts ; codes/liens inchangés |
| L9 | Revue AR/RTL complète des 5 routes (+ routes LOT 1 restaurées si validées) | `glm/lot5-l9-rtl-…` | avant/après RTL | miroir vérifié, 3 viewports |
| L10 | Consolidation CSS finale (résorption des couches) + audit visuel exhaustif (outil existant) | `glm/lot5-l10-consolidation-…` | avant/après toutes familles | 0 débordement, 0 erreur console, tests verts |

**3) Risques** : régression SEO sur les 5 pages protégées (parade : diff automatisé à chaque sous-lot + gel sans maj de hash) ; perte de contenu indexable pendant la consolidation CSS (parade : aucun texte supprimé, diff HTML par famille via l'outil d'audit étendu au texte) ; casse des parcours VIP/crypto (parade : aucun fichier checkout/API modifié au-delà du CSS ; tests contrat J11–J14) ; régression mobile (91,7 % du trafic — parade : validation 320/360/390 px systématique) ; effet « casino » (parade : tokens verrouillés par tests d'interdiction des couleurs exclues) ; régression performance (parade : budget CSS < 15 000 lignes final, aucune police/image ajoutée, mesure LCP avant/après).

**4) Tests à exécuter** (par sous-lot) : suite complète (1 099+ verts sans affaiblissement), Python, lint, `tsc`, build + 8 vérifications post-build ; `seo-preservation` 8/8 sans maj de hash ; diff `<head>` des 5 pages protégées ; captures ciblées avant/après (règle du 12/12 : uniquement les pages impactées) 390/768/1440, FR/EN + AR publiées ; ré-exécution ciblée des parcours concernés du CSV `USER_JOURNEY_PRESERVATION.csv` ; audit visuel exhaustif à L10 (toutes routes × viewports, 0 débordement, 0 erreur console).

**5) Critères précis de validation** : présentation des maquettes/captures avant-après de chaque sous-lot pour votre validation avant de passer au suivant ; baseline « avant » conservée sans modification et restituée dans la comparaison finale ; à la clôture : 0 débordement et 0 erreur console sur toutes les routes, CSS < 15 000 lignes / 3 fichiers, 30 parcours intacts, aucune perte de clics GSC à 28–56 jours sur les pages protégées, identité « Plateforme N°1 Mondiale » / « BTTS & Over 2.5 Master » et codes partenaires exacts intacts.

**6) Protections SEO et fonctionnelles** : contrat de non-régression intégral (mêmes routes, étapes, actions, données, règles, résultats) ; 436 pages à gel éditorial ; paiement/logique VIP intouchés ; aucune nouvelle dépendance UI ; AR non étendu au-delà des décisions LOT 1 ; aucun merge ni déploiement sans autorisation explicite par sous-lot.

---

## 6. Récapitulatif d'exécution

| Lot | Branche | Commits prévus | Mode de déploiement futur (après autorisation) | Décisions |
|---|---|---|---|---|
| LOT 2 | `glm/lot2-match-404-2026-12-15` | M2.1 règle + M2.2 test + M2.3 inventaire (+ variante 410) | `[code-only] [site-wide-cards]` ; S1 = opération FTP autorisée séparément | D-C, D-D, D-E |
| LOT 3 | `glm/lot3-predictions-performance-2026-12-15` | M3.1→M3.6 (1 commit + 1 test chacun) | `[code-only]` (aucune page HTML de contenu modifiée) | D-F, D-G |
| LOT 4 | `glm/lot4-hreflang-gaps-2026-12-15` | M4.1 page n°1 + M4.2 4 pages + M4.3 postbuild | `[code-only] [site-wide-cards]` (shells des 5 pages) | D-H, D-I |
| LOT 1 | `glm/lot1-arabic-restoration-2026-12-15` | M1.0 audit → M1.1→M1.5 (+ M1.6 301 si choisi) | `[code-only] [site-wide-cards]` (pages AR + `.htaccess`) | D-A, D-B |
| LOT 5 | une branche par sous-lot L0→L10 | 1 PR brouillon par sous-lot | regroupé, à définir à la clôture | D-J |

**Séquence de travail par lot** : création de branche depuis `main` vérifié → commits atomiques préfixés → CI verte (portes §0.3) → PR brouillon avec preuves (diffs, captures, mesures) → **attente de votre validation** → (le cas échéant, sur autorisation distincte) merge puis déploiement en mode confirmé, avec vérification post-publication (matrices HTTP des lots concernés).

---

## 7. Arrêt

Ce plan est un document de préparation. **Rien n'a été modifié** : ni code, ni CSS, ni contenu SEO, ni données, ni configuration, ni serveur, ni production. Le commit qui dépose ce plan ne contient que `reports/glm-audit/IMPLEMENTATION_PLAN.md` (nouveau) et la mise à jour de `DESIGN_REFACTOR_PROGRESS.md`.

**GLM s'arrête ici et attend vos validations D-A → D-J (et l'ordre d'exécution que vous retenez) avant de créer la première branche de lot.**
