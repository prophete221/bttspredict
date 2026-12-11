# Progression de la refonte professionnelle globale — BTTSPredict

> **ÉTAT ACTUEL — MISE À JOUR DU 11 DÉCEMBRE 2026**
>
> - Production / main : e2be4988c9287a04314aa9714d342c1776663aac (PR #186 fusionnée). Aucune modification de production pendant la session QA.
> - Branche active : fix/visual-home-mobile-qa-2026-12-11, PR brouillon #188 vers main, toujours non fusionnée.
> - CI du commit 43eb8057854a9260409d37502bfab7521a88b801 : tests, guards, lint, TypeScript et build statique réussis ; déploiement ignoré. Les nouveaux commits de correction VIP/test doivent encore recevoir leur propre CI.
> - Correction responsive : grille CTA limitée à ≤640 px, bande confiance explicitement en grille, desktop en flex. Correctif supplémentaire : le badge VIP décoratif redondant est masqué sur mobile et l'espacement/padding du CTA VIP est réduit pour éviter la coupe du libellé.
> - Audit navigateur post-hydratation : mesures obtenues en navigateur réel sur la production, puis simulation sans écriture de la CSS exacte de la PR #188. FR contrôlé à 320, 360, 375, 390, 430, 520, 768, 1024 et 1440 px ; EN contrôlé aux mêmes largeurs. Aucun débordement horizontal du document. Les CTA mobile passent en grille 2 rangées, les 3 cellules de confiance en grille, le desktop conserve flex. Après correction VIP, aucun overflow interne du CTA VIP de 320 à 520 px et hauteur tactile ≥44 px.
> - Politique de routes confirmée dans main : locale-route-policy.ts n'autorise l'arabe que sur les cinq pages promotionnelles listées dans arabic-promo-routes.ts ; /ar et /ar/ai-correct-score-predictions sont donc volontairement non générées (404 attendu). Les pages arabes publiées testées répondent 200 avec lang=ar et dir=rtl. Étendre l'arabe à l'accueil ou à Score exact nécessitera une tâche séparée couvrant politique de routes, traductions et SEO ; aucun changement de ce type dans cette PR responsive.
> - Carte Signal : compaction mobile ajoutée dans la branche. Simulation navigateur de la CSS exacte : 351 px à 360–520 px et 358 px à 320 px, contre environ 401 px à 390 px avant, sans débordement horizontal ; les quatre logos partenaires tiennent sur une seule rangée. L'empilement vertical des noms d'équipes est conservé pour éviter la troncature. À confirmer sur un build complet de la branche.
> - Verrous permanents : préserver les cinq pages SEO protégées, les URL/métadonnées/contenus stratégiques, les données, les historiques et les pipelines ; FR/EN/AR et RTL ; aucune donnée/prédiction inventée. Aucun merge ni déploiement sans autorisation explicite.
>
> **Référence technique active** : poursuivre exclusivement sur fix/visual-home-mobile-qa-2026-12-11. Les anciens statuts historiques ci-dessous décrivent les sessions de leur date et ne remplacent pas cet état actuel.

---

## 0. Contenu existant repris (préservé)

Le fichier n'existait pas sur la branche cible. Une version existe sur `fix/partner-code-attribution` (commit `ed20cf69`), ajoutée par `8867dc0b`. Son contenu valide est conservé ci-dessous, avant d'être complété par l'audit de la branche cible.

### 0.1 Version d'origine (branche `fix/partner-code-attribution`)

> ## État
> Les changements de refonte sont poussés uniquement sur `fix/partner-code-attribution`, basée sur le commit `81e5d3789f702707d84c67faf662f0b58d7c4724`. Les modes de fichiers d'origine sont conservés. Aucune Pull Request n'a été fusionnée ; `main` et la production n'ont pas été touchés. Le SHA final et le résultat du contrôle Vercel Preview sont communiqués avec la livraison.
>
> ## Travail effectué
> - Refonte du popup cadeau en panneau illustré, sobre et responsive. Les actions Linebet et 1xBet sont séparées visuellement, avec les codes confirmés `VISION221` et `vipbtts`, un bouton de fermeture accessible et une composition adaptée au français, à l'anglais et à l'arabe/RTL.
> - Création d'une navigation de marchés réutilisable et traduite, intégrée à l'accueil et aux principales portes d'entrée des pronostics. Les pages BTTS, Over 2,5, score exact, marché combiné, demain et l'analyse de match sont reliées entre elles.
> - Recomposition des héros, filtres, cartes et appels à l'action sur les pages du jour, le score exact, le marché combiné, le guide BTTS et les deux pages statistiques.
> - Ajout de la page BTTS demain en anglais et en arabe. Son texte précise que les matchs apparaissent au fur et à mesure de la publication des données ; il ne promet pas de filtre de date qui ne serait pas disponible.
> - Les flux de données, filtres de matchs, calculs, liens affiliés, événements de suivi et statuts de résultats existants sont conservés. Les tableaux statistiques continuent d'afficher « Données en préparation » plutôt que des taux inventés.
>
> ## Contrôle et validation
> - Build Next.js réussi ; les 892 pages statiques ont été générées, dont les nouvelles routes EN/AR de BTTS demain.
> - `npx tsc --noEmit` réussi.
> - Tests : 203 réussis sur 29 fichiers.
> - ESLint : aucune erreur ; 4 avertissements `no-location-assign-relative-destination` dans `MobileTabBar.tsx` et `StickyVipBandeau.tsx`.
> - Contrôle visuel automatisé : 48 captures de pages en FR/EN/AR (1440×950 et 375×812) et 6 captures du popup (desktop et 320×568). Toutes les pages contrôlées répondent en 200, sans débordement horizontal ni erreur de console ; le bouton de fermeture du popup fonctionne dans les trois langues. Les planches de contact et captures individuelles sont remises séparément pour revue.
> - `git diff --check` sans erreur.
>
> ## Contrôle du Preview
> Après le dernier push, vérifier que Vercel a créé un déploiement de type Preview pour le SHA final, qu'il est prêt, et que le SHA associé au déploiement correspond exactement au dernier commit de `fix/partner-code-attribution`. Communiquer le SHA complet, le lien direct du Preview et son état dans le retour à l'utilisateur.

### 0.2 Ce qui reste valable sur la branche cible

| Affirmation d'origine | Vérifié sur `redesign/professional-global-2026-11-03` |
|---|---|
| Popup cadeau refondu (3 langues, actions séparées) | Présent : `src/components/bttsbet/GiftPopup.tsx`, monté dans `src/app/layout.tsx`. |
| Navigation de marchés réutilisable | Présente : `src/components/bttsbet/LocalizedCombinedPredictionsClient.tsx` + liens croisés sur les pages du jour. |
| Page BTTS demain EN/AR | Présente : `src/app/[locale]/btts/predictions/today/page.tsx` et `src/app/btts/predictions/tomorrow/page.tsx`. |
| Aucun taux inventé (état « Données en préparation ») | Toujours appliqué ; les tests `no-invented-data` et `results-integrity` le contrôlent. |
| Build et TypeScript verts | Confirmé sur cette branche (voir §8). |
| Mention « Vercel Preview » | **Obsolète ici** : la production BTTSPredict est un export statique Next.js déployé par FTP vers LWS (`.github/workflows/deploy.yml`, `scripts/ftp-diff.mjs`). Aucun Preview Vercel n'est produit par ce dépôt ; il ne faut pas le promettre à nouveau. |

---

## 1. Inventaire des routes

### 1.1 Volumétrie réelle (mesurée sur le build de cette branche)

- **931 fichiers HTML générés** dans `out/` (build `npm run build`, exit 0).
- **864 pages match** = 288 matchs × 3 langues (`src/app/match/[slug]/page.tsx` + `src/app/[locale]/match/[slug]/page.tsx`).
- **67 pages éditoriales hors match** : 31 à la racine (FR, plus `en.html`, `ar.html`, `404`) + 18 EN + 18 AR.
- **61 URL dans `sitemap.xml`** (les pages match n'y figurent pas).
- **Poids total de `out/`** : 303 Mo ; les pages clés pèsent 48 Ko à 132 Ko de HTML brut.

### 1.2 Routes éditoriales FR (racine = FR, sans préfixe)

| Route | Fichier source | Clics 28 j | Impr. 28 j | CTR | Pos. | Mots | Hreflang |
|---|---|---:|---:|---:|---:|---:|---|
| `/` | `src/app/page.tsx` | 96 | 798 | 12,03 % | 7,54 | 673 | 4 |
| `/btts/predictions/today` | `src/app/btts/predictions/today/page.tsx` | 23 | 187 | 12,30 % | 28,76 | 434 | 4 |
| `/btts/predictions/tomorrow` | `src/app/btts/predictions/tomorrow/page.tsx` | 12 | 297 | 4,04 % | 45,46 | 1 320 | 0 |
| `/over-2-5/predictions/today` | `src/app/over-2-5/predictions/today/page.tsx` | 16 | 127 | 12,60 % | 33,20 | 1 343 | 4 |
| `/btts-and-over-2-5-predictions-today` | idem | 36 | 291 | 12,37 % | 53,93 | 1 373 | 0 |
| `/ai-correct-score-predictions` | `src/app/ai-correct-score-predictions/page.tsx` (+ `layout.tsx`) | 5 | 22 | 22,73 % | 61,64 | 524 | 4 |
| `/resultats-verifies` | idem | 2 | 18 | 11,11 % | 12,00 | 2 528 | 0 |
| `/historique` | idem | 0 | 14 | 0 % | 10,79 | 1 184 | 0 |
| `/methodologie` | idem | 0 | 11 | 0 % | 23,91 | 2 014 | 0 |
| `/statistiques` | idem | 0 | 3 | 0 % | 5,33 | 311 | 0 |
| `/btts/statistics` | idem | 1 | 6 | 16,67 % | 46,67 | 1 462 | 0 |
| `/over-2-5/statistics` | idem | 10 | 59 | 16,95 % | 43,37 | 495 | 0 |
| `/vip` | `src/app/vip/page.tsx` | 1 | 6 | 16,67 % | 3,50 | 1 061 | 0 |
| `/btts-c-est-quoi` | idem | 0 | 22 | 0 % | 15,00 | 618 | 0 |
| `/code-promo-linebet-senegal` | idem | 0 | 205 | 0 % | 16,46 | 770 | 4 |
| `/code-promo-1xbet` | idem | — | — | — | — | 702 | 4 |
| `/code-promo-melbet` | idem | — | — | — | — | 702 | 4 |
| `/bonus-888starz` | idem | 0 | 23 | 0 % | 10,17 | 632 | 4 |
| `/bonus-888starz-btts221` | idem | — | — | — | — | 650 | 4 |
| `/pronostics` | `src/app/pronostics/page.tsx` | — | — | — | — | 434 | 0 |
| `/prediction-aviator` | idem | — | — | — | — | 510 | 0 |
| `/linebet-promo-code` | idem (301 → `/code-promo-linebet-senegal`) | — | — | — | — | 45 | 0 |
| `/cgu`, `/mentions-legales`, `/politique-confidentialite`, `/jouer-responsable` | idem | 0 | 2 / 2 / — / — | 0 % | 3–4,5 | 858–1 823 | 0 |
| `/match/[slug]` | `src/app/match/[slug]/page.tsx` | 7 | 376 (112 URL) | 1,86 % | variable | ~700 | 0 |

`—` = page absente du top des pages de l'export GSC (donc sous le seuil de la table, pas nécessairement zéro).

### 1.3 Routes localisées (EN / AR)

18 pages EN (`/en/...`) et 18 pages AR (`/ar/...`) via `src/app/[locale]/…`, plus `/en` et `/ar` (accueil). Les 21 chemins de `src/app/sitemap.ts` sont dupliqués en EN et AR ; `/btts/predictions/tomorrow`, `/btts/statistics`, `/over-2-5/statistics`, `/btts-c-est-quoi` et `/prediction-aviator` restent FR uniquement.

| Route EN | Clics 28 j | Impr. 28 j | CTR | Pos. | Mots | Hreflang |
|---|---:|---:|---:|---:|---:|---|
| `/en` | 281 | 3 070 | 9,15 % | 26,22 | 491 | 4 |
| `/en/btts-and-over-2-5-predictions-today` | 333 | 1 947 | 17,10 % | 10,08 | 1 226 | **0** |
| `/en/over-2-5/predictions/today` | 279 | 2 621 | 10,64 % | 19,89 | 1 158 | 4 |
| `/en/ai-correct-score-predictions` | 10 | 36 | 27,78 % | 22,25 | 367 | 4 |
| `/en/btts/predictions/today` | 7 | 93 | 7,53 % | 59,73 | 301 | 4 |
| `/en/statistiques` | 1 | 1 | 100 % | 98,00 | 186 | 0 |
| `/en/resultats-verifies` | 0 | 5 | 0 % | 4,40 | 2 382 | 0 |
| `/en/vip` | 0 | 4 | 0 % | 2,50 | 854 | 0 |
| `/ar` | 1 | 6 | 16,67 % | 2,83 | 447 | 4 |
| `/ar/ai-correct-score-predictions` | 1 | 6 | 16,67 % | 4,50 | 328 | 4 |
| `/ar/btts/predictions/today` | 0 | 4 | 0 % | 3,75 | 273 | 4 |

Toutes les autres pages AR/EN ne figurent pas dans l'export (moins de une impression sur 28 jours).

### 1.4 Routes techniques (à ne pas casser)

| Élément | Rôle | Garde-fou |
|---|---|---|
| `/predictions.json` (`src/app/predictions.json/route.ts`) | Flux public consommé par les widgets client | Ne pas renommer ni changer le schéma |
| `/sitemap.xml` (`src/app/sitemap.ts`) | 61 URL + hreflang | Fichier **gelé par test** (`tests/seo-preservation.test.ts`) |
| `/robots.txt` (`public/robots.txt`) | Autorise bots + crawlers IA, bloque `/api/` et `/admin` | Fichier **gelé par test** |
| `/predictions-archive/*.json` + `/predictions-archive/index.html` | Archives quotidiennes ; l'index est déjà `noindex, follow` | Conserver le `noindex` |
| `404.html` + règles `.htaccess` | Redirections 301 legacy (`/linebet-promo-code`, `/over-2-5`, `/correct-score-predictions`, `/blog`, etc.) | Toute URL refondue doit rester servie par une règle existante |
| `_headers`, `sw.js`, `manifest.json` | En-têtes de sécurité, PWA | Ne pas dégrader la CSP |

### 1.5 Fonctionnalités et intégrations à préserver (aucune suppression autorisée)

| Intégration | Emplacement | Statut vérifié |
|---|---|---|
| Authentification + Firebase | `src/contexts/AuthContext.jsx` (importé via `LegacyCredentialCleanup` / VIP), paquet `firebase@12.15.0` | Présent ; **aucun import Firebase ailleurs dans `src/`** sur cette branche (seul `AuthContext.jsx` est en `.jsx`, non couvert par les scans `.ts/.tsx`). À vérifier avant toute modification de l'arbre `contexts/`. |
| Suivi analytics GA4 | `src/components/bttsbet/AnalyticsLoader.tsx`, `NEXT_PUBLIC_GA_ID`, CSP dans `public/.htaccess` | Chargé après consentement (`CookieConsent`) |
| Suivi d'affiliation | `src/lib/affiliateTracking.ts` (canal unique `gtag`) + `MatchViewTracker.tsx` | Ne pas modifier les noms d'événements |
| Liens affiliés | `src/lib/constants.ts` → `AFFILIATE` (1xbet, Melbet, Linebet, 888starz) avec `rel="sponsored nofollow"` | Ne pas toucher aux URL ni à la casse des codes (`Vipbtts`, `Bttswin`, `VISION221`, `btts221`) |
| Codes promo / modales VIP | `VipUnlockModal.tsx`, `PromoVip.tsx`, `GiftPopup.tsx`, `StickyVipBandeau.tsx` | Logique de déverrouillage à conserver |
| Données et calculs | `public/predictions.json`, `public/win-history.json`, `src/lib/predictions.ts`, `predictionQuality.ts`, `vipPredictions.ts` | Lecture seule côté design |
| JSON-LD | `src/lib/seoSchemas.ts` (gelé) + JSON-LD inline dans `src/app/page.tsx` | Conserver FAQPage / WebSite / Organization |
| i18n | `src/lib/i18n.ts` (gelé) + `i18n-extras.ts` + `LanguageSwitcher.tsx` | Aucun texte en dur nouveau |

---

## 2. État mesuré des métadonnées et de l'internationalisation

Contrôle automatisé des 930 pages HTML exportées (404 exclue) :

| Contrôle | Résultat mesuré | Lecture |
|---|---|---|
| `<title>` présent | 930 / 930 | OK |
| Meta description présente | 929 / 930 (seule absente : `/predictions-archive/`, déjà `noindex`) | OK |
| Canonical présent | 929 / 930 | OK |
| `<h1>` présent | 927 / 930 | Manquant sur `/statistiques`, `/en/statistiques`, `/ar/statistiques` |
| `<h1>` multiples | 0 | OK |
| Titles > 60 caractères | 53 pages (9 hors match : pages promo et AR) | Cosmétique, titres gelés par test pour certaines pages |
| Descriptions > 160 caractères | 1 (`/statistiques`, 187 car.) | À corriger sans toucher au contenu classé |
| `<html lang>` | **`fr` sur 930 / 930 pages**, y compris `/en` et `/ar` | **Risque réel** : le `lang` est corrigé côté client par un script inline du `RootLayout` |
| `hreflang` on-page | **26 / 930 pages seulement** | Absent sur `/en/btts-and-over-2-5-predictions-today` (1ʳᵉ page du site) et sur sa jumelle FR |
| Canonical ≠ URL | 69 cas : encodage des accents (équivalent), `/pronostics` → `/btts/predictions/today`, `/linebet-promo-code` → `/code-promo-linebet-senegal`, `404` → `/` | Volontaire et documenté, sauf l'encodage à normaliser un jour |
| Titres dupliqués | 2 paires : (`/pronostics`, `/btts/predictions/today`) et (`/ar/bonus-888starz`, `/ar/bonus-888starz-btts221`) | La première paire est un alias canonicalisé |
| `noindex` | 2 pages (`/predictions-archive/`, `_not-found`) | OK |
| Liens internes EN cassés | 0 | OK |

**Tests de gel SEO à respecter impérativement** (`tests/seo-preservation.test.ts`) : hachage octet par octet de `src/lib/i18n.ts`, `src/lib/seoSchemas.ts`, `src/app/sitemap.ts`, `public/robots.txt`, `scripts/submit-indexnow.mjs`, et hachage des blocs `metadata`/`generateMetadata` de `src/app/layout.tsx`, `src/app/match/[slug]/page.tsx`, `src/app/methodologie/page.tsx`. Toute refonte visuelle doit passer ces 8 tests sans mise à jour de hash.

---

## 3. Données Google Search Console réellement disponibles

Source : export fourni par le propriétaire, `bttspredict.com-Performance-on-Search-2026-11-02(2).zip`, téléchargé le 2 novembre 2026. Filtre déclaré dans `Filtres.csv` : **« Type de recherche : Web (textuel) » / « Date : Les 28 derniers jours »**.

| Jeu de données | Contenu réel | Couverture |
|---|---|---|
| `Graphique.csv` | 28 lignes quotidiennes | **2026-10-04 → 2026-10-31** |
| `Pages.csv` | 147 URL | Agrégat 28 jours (pas de ventilation par jour) |
| `Requêtes.csv` | 293 requêtes | Agrégat 28 jours |
| `Pays.csv` | 153 pays | Agrégat 28 jours |
| `Appareils.csv` | 3 lignes | Agrégat 28 jours |
| `Apparence dans les résultats de recherche.csv` | en-tête seul | Vide |

### 3.1 Le 31 octobre 2026, seule la vue site est disponible

| Métrique du 31/10/2026 | Valeur |
|---|---:|
| Clics | **110** |
| Impressions | **807** |
| CTR | **13,63 %** |
| Position moyenne | **11,1** |

Comparaison mesurée : moyenne des 27 autres jours = 35,9 clics et 320,6 impressions par jour ; le 31 octobre représente donc environ **3,1× la moyenne quotidienne de clics** de la période. Les 7 derniers jours (25–31/10, 472 clics / 4 030 impressions) sont en hausse de **+26 % de clics** par rapport aux 7 jours précédents (18–24/10, 374 clics / 3 335 impressions).

**Ce que l'export ne permet pas** : aucune ventilation par page, par requête, par pays ou par appareil pour la seule journée du 31 octobre. Les chiffres par page et par requête utilisés dans ce document sont des **cumuls 4–31 octobre**, et sont signalés comme tels.

### 3.2 Totaux de la période (28 jours)

- Série quotidienne : **1 080 clics / 9 462 impressions**.
- Somme de la table `Pages.csv` : **1 124 clics / 10 311 impressions** ; somme de `Requêtes.csv` : 599 clics / 5 907 impressions (les requêtes anonymisées et les requêtes non listées expliquent l'écart habituel ; l'écart pages ↔ série quotidienne, lui, n'est pas expliqué par l'export et n'a pas été forcé).

### 3.3 Répartition par langue (somme des URL, 28 jours)

| Langue | Clics | Impressions | Part des clics |
|---|---:|---:|---:|
| EN (`/en/...`) | 913 | 8 011 | 81,2 % |
| FR (racine) | 209 | 2 253 | 18,6 % || AR (`/ar/...`) | 2 | 47 | 0,2 % |

### 3.4 Appareils (28 jours)

| Appareil | Clics | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| Mobile | 974 | 6 854 | 14,21 % | 14,24 |
| Ordinateur | 88 | 2 517 | 3,50 % | 31,87 |
| Tablette | 18 | 91 | 19,78 % | 12,59 |

**90,2 % des clics viennent du mobile** : la refonte doit rester mobile-first et ne peut pas dégrader le rendu 375 px.

### 3.5 Pays (28 jours, top 8)

Kenya 198 clics · Nigeria 128 · Afrique du Sud 61 · Côte d'Ivoire 49 · Ouganda 44 · Cameroun 38 · RD Congo 30 · Zimbabwe 23. À noter : Royaume-Uni 15 clics pour 638 impressions (CTR 2,35 %, position 40,07) et États-Unis 2 clics pour 270 impressions (0,74 %) — gros volumes d'impressions, quasi aucun clic. Sénégal : 15 clics / 241 impressions (6,22 %, position 14,02), alors que le site est édité en français depuis Dakar.

---

## 4. Pages protégées

Règle : **aucune modification d'URL, de canonical, de redirection, de title/description, de H1 principal ni de contenu éditorial classé** sur ces pages sans justification chiffrée et validation explicite du propriétaire.

| Page | Pourquoi elle est protégée (données 28 j) | Ce qui peut évoluer sans risque |
|---|---|---|
| `/en/btts-and-over-2-5-predictions-today` | **1ʳᵉ page du site** : 333 clics, 1 947 impressions, CTR 17,10 %, position 10,08. Meilleur CTR des pages à volume. | Habillage visuel uniquement (conteneur, espacements, cartes), ordre des blocs **au-dessus** du contenu classé inchangé, title/description intacts |
| `/en` | 281 clics, 3 070 impressions — la plus forte exposition du site, position 26,22 donc la plus fragile : c'est la page à **améliorer sans casser**. | Design, densité de liens internes, vitesse |
| `/en/over-2-5/predictions/today` | 279 clics, 2 621 impressions, CTR 10,64 %, position 19,89. | Design et lisibilité des tableaux |
| `/` | 96 clics, 798 impressions, **position 7,54 (meilleure position du site)**, CTR 12,03 %. | Design ; le title/description sont déjà validés par `checkSeo()` |
| `/en/ai-correct-score-predictions` | 10 clics seulement mais CTR 27,78 % et position 22,25 : page à fort potentiel, à ne pas dégrader. | Design, maillage interne |

**Gels techniques complémentaires** : `src/lib/i18n.ts`, `src/lib/seoSchemas.ts`, `src/app/sitemap.ts`, `public/robots.txt`, `scripts/submit-indexnow.mjs` (hachés), ainsi que les blocs `metadata` de `src/app/layout.tsx`, `src/app/match/[slug]/page.tsx` et `src/app/methodologie/page.tsx`.

**Ce qui n'est jamais touché** : les 301 de `public/.htaccess`, les URL existantes, le flux `/predictions.json`, les identifiants GA4/affiliation, la logique Firebase/auth, les données `predictions.json` / `win-history.json`, la CSP.

---

## 5. Risques SEO constatés (mesurés, pas supposés)

| # | Risque | Preuve | Gravité | Traitement proposé |
|---|---|---|---|---|
| R1 | `lang="fr"` sur les 930 pages, y compris `/en` et `/ar` | Audit HTML : 930/930 `lang="fr"` ; correction uniquement par script client | Élevée | Phase 1 : passer `lang`/`dir` côté serveur dans `src/app/[locale]/layout.tsx` — mais le `<html>` est dans `src/app/layout.tsx` (fichier au `metadata` gelé). Nécessite une décision explicite (le hash porte sur les blocs `metadata`, pas sur le JSX `<html>`, à vérifier avant modification). |
| R2 | `hreflang` absent sur 904 pages, dont la page n°1 | 26/930 pages avec `<link rel="alternate" hreflang>` | Élevée | Phase 1 : ajouter `alternates.languages` aux pages à trafic (EN/FR jumelles) sans toucher aux titles |
| R3 | Pages match supprimées après quelques jours → 404 sur des URL indexées | 2 URL de l'export testées renvoient 404 (`…2026-10-10`, `…2026-09-12`) alors que 112 URL match totalisent 376 impressions ; `scripts/prune-archives.mjs` ne conserve que 90 archives | Moyenne | Phase 1 : conserver une page « match terminé » (200) ou rediriger vers l'archive, sans changer la génération des données |
| R4 | Aucune page match dans le sitemap | 61 URL, 0 `/match/` | Faible/Moyenne | Ne rien changer sans mesure : les matchs sont éphémères |
| R5 | Trois pages sans `<h1>` | `/statistiques`, `/en/statistiques`, `/ar/statistiques` | Moyenne | Phase 1 : ajouter un H1 visible, contenu inchangé |
| R6 | Description de 187 caractères sur `/statistiques` (tronquée en SERP) | Audit HTML | Faible | Phase 1, avec validation (page peu trafic : 3 impressions) |
| R7 | Titres > 60 caractères (9 pages hors match : promo 1xbet/Melbet/888starz, AR) | Audit HTML | Faible | Phase 3, après accord : ce sont des pages à 0 clic |
| R8 | `Canonical` non encodé/encodé sur les slugs accentués (69 cas) | Audit HTML | Faible | À normaliser un jour ; aucun impact mesuré aujourd'hui |
| R9 | CTR très faible sur les requêtes tête (`btts predictions` 5,26 % à la position 25,52 ; `btts predictions today` 4,44 % à 30,32) | `Requêtes.csv` | Élevée (opportunité) | Phase 2 : travail éditorial sur la page d'accueil EN et les pages du jour EN, pas sur le design seul |
| R10 | `/en/over-2-5/statistics` renvoie 404 (route inexistante) | Test HTTP : 404 | Faible | Aucun lien interne n'y pointe (vérifié : 0 lien cassé). Laisser tel quel ou créer la route en phase 3 |
| R11 | « Vercel Preview » de la note d'origine n'existe pas pour ce dépôt | `.github/workflows/deploy.yml` (FTP LWS) | — (documentation) | Corrigé au §0.2 |

---

## 6. Pages sans trafic : diagnostic

### 6.1 Pages éditoriales à zéro clic (cumul 28 jours)

| Page | Impressions | Position | Diagnostic réel |
|---|---:|---:|---|
| `/code-promo-linebet-senegal` | **205** | 16,46 | **CTR 0 % avec de vraies impressions** : le problème n'est ni l'indexation ni le contenu, mais la position (page 2) et l'intention. La requête `code promo linebet` pèse 138 impressions à elle seule, à la position 18,66, pour 0 clic. Le titre ne promet pas le code, et la SERP est squattée par la marque elle-même. |
| `/bonus-888starz` | 23 | 10,17 | Position 10 = bas de première page, 0 clic : **problème de titre/description et d'intention** (« bonus » vs « code promo »), pas de contenu (632 mots). |
| `/btts-c-est-quoi` | 22 | 15,00 | Page informative correctement fournie (618 mots) mais **position page 2** : problème de position, pas de contenu. |
| `/historique` | 14 | 10,79 | **Position limite (10,79) + CTR 0** : le snippet ne donne pas de raison de cliquer (pas de chiffre dans le title). |
| `/methodologie` | 11 | 23,91 | **Position trop faible** pour espérer des clics ; page pourtant riche (2 014 mots). Metadata quasi gelée par test. |
| `/statistiques` | 3 | 5,33 | **Absence de demande**, pas un problème de CTR : 3 impressions seulement malgré la position 5. S'y ajoutent un H1 manquant et une description tronquée. |
| `/en/statistiques` | 1 | 98,00 | **Quasi inexistante dans l'index** : 1 impression, position 98, 186 mots, pas de H1. C'est un problème de contenu/indexation, pas de design. |
| `/en/vip` | 4 | 2,50 | **Position excellente, volume nul** : requêtes de marque uniquement. Aucune action SEO à mener. |
| `/vip` | 6 | 3,50 | Idem : la demande « VIP » est une demande de marque, pas une demande de recherche. |
| Pages AR (18) | 47 au total | — | **Absence de marché** : 2 clics en 28 jours sur toute la langue arabe. Ne pas investir en SEO AR avant d'avoir un signal. |

### 6.2 Pages match (112 URL dans l'export)

376 impressions cumulées, **7 clics**, positions souvent entre 1 et 10, et **0 clic sur la majorité** malgré de bonnes positions : ce sont des requêtes « équipe A vs équipe B » à très faible volume, souvent satisfaites sans clic (score déjà affiché). Le vrai problème n'est pas le design : **ces URL disparaissent** (404 constaté sur deux d'entre elles), ce qui détruit le signal accumulé.

### 6.3 Cannibalisation

- `/pronostics` et `/btts/predictions/today` partagent **le même title** ; `/pronostics` est canonicalisé vers la page du jour, donc la cannibalisation est neutralisée — mais le doublon de title subsiste.
- Aucune autre cannibalisation mesurable dans l'export (pas de paire d'URL se disputant la même requête de manière visible). La vraie tension est **FR vs EN** : la page combinée FR est à la position 53,93 quand sa version EN est à 10,08 — ce n'est pas de la cannibalisation, c'est un déficit de pertinence/volume sur les requêtes françaises.

---

## 7. Tâches de refonte

### Phase 0 — Audit (terminée)

- [x] Inventaire des routes, composants, métadonnées, traductions, fonctionnalités
- [x] Analyse de l'export GSC (28 jours + journée du 31/10)
- [x] Identification des pages protégées et des pages sans trafic
- [x] Build, tests, lint, TypeScript de référence
- [x] Documentation (`DESIGN_REFACTOR_PROGRESS.md`, `SEO_AUDIT_BTTSPREDICT_2026-11-03.md`)

### Phase 1 — Corrections SEO sûres (à valider avant exécution)

1. `lang`/`dir` corrects côté serveur pour `/en` et `/ar` (R1).
2. `hreflang` sur les pages à trafic, en commençant par `/en/btts-and-over-2-5-predictions-today` et `/btts-and-over-2-5-predictions-today` (R2).
3. H1 manquants sur les trois pages statistiques, sans changer le contenu (R5).
4. Politique de rétention des pages match : conserver une page 200 ou rediriger (R3).
5. Normalisation canonique des slugs accentués (R8, non bloquant).

### Phase 2 — Refonte visuelle progressive (après validation)

Ordre imposé par les données, du plus sûr au plus sensible :

1. **Pages hors trafic d'abord** : `/cgu`, `/mentions-legales`, `/politique-confidentialite`, `/jouer-responsable`, `/statistiques`, `/methodologie` — aucun clic à perdre.
2. **Pages match** : design uniquement, aucune URL modifiée.
3. **Pages promo** (1xbet, Melbet, Linebet, 888starz) : attention, `/code-promo-linebet-senegal` a 205 impressions à défendre ; design seulement, titles intacts en attendant la phase 2 éditoriale.
4. **Pages du jour FR** : design + lisibilité des tableaux.
5. **Pages protégées EN** (`/en`, `/en/btts-and-over-2-5-predictions-today`, `/en/over-2-5/predictions/today`, `/en/ai-correct-score-predictions`) **en dernier**, avec capture avant/après et contrôle des métadonnées au diff.
6. **Accueil FR `/`** : dernier lot, position 7,54 à ne pas perdre.

### Phase 3 — Design system

- `src/app/globals.css` fait **8 114 lignes** avec 12 occurrences de `.page-design` : consolidation en jetons (couleurs, espacements, typographie) sans renommer les classes utilisées par les 65 composants de `src/components/bttsbet/`.
- Header/footer/navigation : un seul composant par rôle, pas de duplication FR/EN/AR.
- Aucune nouvelle dépendance UI.

---

## 8. Tests et vérifications de référence

Mesuré sur `71cf295e` + documentation, le 3 novembre 2026 :

| Vérification | Résultat |
|---|---|
| `npm run build` | **Succès** — 932 entrées de routes, 931 fichiers HTML, exit 0 |
| `npm test` | **203 tests réussis / 29 fichiers**, exit 0 |
| `npx tsc --noEmit` | **Succès**, exit 0 |
| `npm run lint` | **Aucune erreur, aucun avertissement** (contrairement aux 4 avertissements notés sur `fix/…`) |
| Tests de gel SEO | 8/8 verts (`tests/seo-preservation.test.ts`) |
| Liens internes EN cassés | 0 |
| Poids de `out/` | 303 Mo |

**Checklist à repasser après chaque lot visuel :**

- [ ] `npm run build` vert, nombre de pages HTML ≥ 931
- [ ] `npm test` : 203 tests verts, dont les 8 de `seo-preservation` **sans mise à jour de hash**
- [ ] `npx tsc --noEmit` et `npm run lint` propres
- [ ] Diff des balises `<title>`, `<meta name="description">`, `<link rel="canonical">`, `hreflang`, `lang` sur les 5 pages protégées : **aucun changement non validé**
- [ ] `public/.htaccess` inchangé (301 legacy)
- [ ] Aucune URL ajoutée/supprimée dans `src/app/**/page.tsx`
- [ ] Contrôle visuel 375 px et 1440 px, FR + EN + AR (RTL)
- [ ] Aucun lien affilié, code promo, event GA4 ou logique VIP modifié
- [ ] Aucun `git push` sur `main`, aucun merge

---

## 9. Journal

| Date | Action | Résultat |
|---|---|---|
| 2026-11-03 | Création du worktree séparé sur `redesign/professional-global-2026-11-03` (`71cf295e`) | OK, branche `fix/…` intacte |
| 2026-11-03 | Audit HTML des 930 pages exportées | 5 risques mesurés (R1, R2, R5, R6, R7) |
| 2026-11-03 | Analyse de l'export GSC fourni (28 j, 04→31/10) | 1 080 clics / 9 462 impressions ; 31/10 = 110 clics, 807 impr., 13,63 %, pos. 11,1 |
| 2026-11-03 | Build, tests, lint, tsc de référence | Tous verts |
| 2026-11-03 | Rédaction des documents d'audit | **Aucune modification visuelle effectuée** |


---

## 10. Mise à jour de la feuille de route — périmètre global confirmé le 10 décembre 2026

### Décision explicite du propriétaire

La refonte n'est **pas limitée aux pages non protégées ni aux seules pages promotionnelles**. Le périmètre cible couvre **toutes les pages du site**, sans exception visuelle : accueil, pronostics, matchs, compétitions, statistiques, historique, pages éditoriales, pages promotionnelles FR/EN/AR, VIP, pages légales et les cinq pages SEO protégées.

Le propriétaire autorise la refonte complète du **design et de la hiérarchie de présentation** des pages protégées. Cette autorisation ne vaut pas autorisation de modifier leurs signaux SEO ni leur contenu de classement.

### Principes de conception obligatoires

1. **Mobile-first, expérience proche d'une application sportive** : prendre FotMob comme référence d'ergonomie et de densité d'information, sans copier son identité. Navigation mobile persistante et claire, accès rapide aux matchs, pronostics et VIP, filtres tactiles, cartes compactes, tableaux adaptés et typographie lisible.
2. **Responsive réel** : conception et validation distinctes pour mobile (320/360/375/390 px), tablette (768/820 px) et desktop (1280/1440 px et plus). Aucun débordement horizontal, aucun tableau illisible, aucun contenu masqué par la navigation fixe.
3. **Identité cohérente à l'échelle du site** : tokens uniques pour couleurs, typographies, surfaces, espacements, bordures, états, boutons, badges, tableaux, graphiques, navigation et cartes. Une page ne doit plus sembler appartenir à un blog ou à un autre produit.
4. **Zéro présentation façon blog** : les pages éditoriales et promotionnelles doivent adopter une hiérarchie de produit sportif : résumé utile, informations clés, modules, étapes, tableaux et FAQ compacte. Éviter les longs blocs monotones, les répétitions, les héros génériques et les cartes décoratives sans fonction.
5. **Pages promotionnelles** : refonte intégrale du parcours et de la hiérarchie de chaque page partenaire FR/EN/AR : identité du partenaire, code exact, offre uniquement si vérifiée, conditions et limites, activation prudente, CTA, guide pratique, FAQ et liens contextuels. Pas de duplication de sections ni de claims non confirmés.
6. **Logo** : créer une nouvelle identité/logo et une version animée légère (SVG/CSS/Lottie ou équivalent adapté), avec version statique de secours, respect de prefers-reduced-motion, faible poids, contraste suffisant et cohérence favicon/PWA/OG.
7. **Internationalisation** : FR, EN et AR/RTL traités comme des variantes de première classe, pas comme des adaptations tardives. Vérifier alignements, ordre des icônes, chiffres, tableaux, navigation et animations en RTL.
8. **Accessibilité et performance** : contraste WCAG, tailles de texte confortables, focus visible, zones tactiles suffisantes, animation non intrusive, chargement différé des éléments non essentiels et aucune régression Core Web Vitals recherchée.

### Référence de conception créée

- Canva — guide visuel et maquettes de référence : https://canva.link/u8pa2v3n8cvdw9i
- Identifiant Canva : `DAHdU1PoaiM`
- Document généré avec palette dark premium, système de composants, maquettes et déclinaisons desktop/mobile/RTL. Il s'agit d'une référence de conception, pas d'une preuve que le code du site a déjà été refondu.
- Aucun Brand Kit BTTSPredict existant n'a été trouvé dans Canva au moment du contrôle.

### Contrôle visuel par captures

Firecrawl a été utilisé pour capturer et relever les styles des pages représentatives sur mobile : hubs promo, page Linebet, pronostics du jour, statistiques, VIP et historique. L'inspection complète des captures et la comparaison avant/après restent une étape de validation obligatoire ; une URL de capture ou une extraction HTML ne doit jamais être présentée comme un audit visuel terminé.

Captures mobiles générées pendant cette session :
- Hub promotions : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-ed47e824-f3fe-4a73-b679-d99350ff7b25.png
- Page Linebet : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-1e1605e9-8622-4c69-b2b7-e77cd815de58.png
- Pronostics BTTS du jour : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-691bfe5c-c8ca-48c6-a2f1-6b88979761a2.png
- Statistiques : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-31c6cfb5-fbad-4c20-87d6-69a4c8a3ae2e.png
- VIP : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-987b98bc-3349-4517-a6e7-c051f2a93e77.png

Le contrôle à venir doit couvrir **toutes les familles de pages**, pas uniquement ces cinq captures, et doit inclure les trois langues ainsi que les largeurs mobile, tablette et desktop. Chaque défaut observé doit être consigné avec URL, viewport, capture, sévérité et correction.

### Feuille de route révisée
| Phase | Travail | Critère de sortie |
|---|---|---|
| 0 — Inventaire et baseline | Cartographier les routes, familles de pages, composants partagés, cinq pages protégées, métadonnées, liens, langues, données et états. Capturer l'existant. | Inventaire exhaustif et baseline SEO/visuelle archivée. |
| 1 — Identité et design system | Finaliser le système Canva, palette, typographie, tokens, grille, composants, navigation, logo statique et animé. | Une seule référence validée et composants réutilisables documentés. |
| 2 — Architecture app mobile | Refaire shell, header, navigation mobile, navigation desktop/tablette, filtres et responsive. | Parcours cohérent à 320–390 px, tablette et desktop. |
| 3 — Pages promotionnelles complètes | Refaire hiérarchie, composition et parcours de toutes les pages promo FR/EN/AR, hubs et pages partenaires. | Aucune page promo façon blog, contenu exact, claims vérifiés, CTA et liens contrôlés. |
| 4 — Pages sportives et données | Accueil, pronostics, match center, pages matchs, compétitions, statistiques et historique. | Présentation de plateforme sportive, cartes/tableaux/graphiques homogènes, données inchangées. |
| 5 — Pages éditoriales, VIP et légales | Guides, méthodologie, pages explicatives, VIP et pages légales avec les composants du produit. | Plus de mise en page de blog ; ordre VIP plans d'abord, historique en bas et ancre `#historique-vip` préservée. |
| 6 — Pages SEO protégées | Refaire le design et la hiérarchie visuelle uniquement, sans changer les contenus de classement ni signaux SEO. Captures avant/après et diff automatisé. | URLs, title, description, canonical, H1/contenu protégé, données structurées, hreflang et maillage critique inchangés sans validation distincte. |
| 7 — Audit visuel assisté par outils | Captures Firecrawl et contrôles navigateur sur toutes les familles, FR/EN/AR, mobile/tablette/desktop ; détection des débordements, collisions, contrastes, texte trop petit, cartes mal équilibrées, densité et hiérarchie blog. | Aucun défaut critique/majeur ouvert ; rapport de captures et corrections traçable. |
| 8 — Qualité, SEO et performance | Tests unitaires/intégration, build, TypeScript, lint, tests SEO gelés, comparaison des métadonnées, liens, accessibilité et budgets performance. | Tous les contrôles obligatoires verts, sans suppression ni mise à jour opportuniste des garde-fous SEO. |
| 9 — Revue finale et livraison | Revue des captures, inventaire des fichiers, rapport des tests, risques résiduels et liste de changements. | Validation explicite du propriétaire avant merge ou déploiement. |

### Garde-fous SEO renforcés

- Les cinq pages protégées gardent leurs URLs, canonical, title, meta description, H1 et contenu de classement. Leur structure visuelle et l'ordre de présentation peuvent changer, mais pas le contenu SEO sans accord séparé.
- Pas de réécriture, suppression, déplacement hors contexte ou réduction substantielle de texte indexé sans comparaison avant/après et justification.
- Ne pas modifier sitemap, robots, redirections, JSON-LD, hreflang, liens internes stratégiques ou données de match au titre du seul design.
- Avant chaque lot : exporter les métadonnées et captures. Après chaque lot : comparer automatiquement et expliquer chaque différence.
- Aucun outil ne peut garantir « zéro variation Google ». L'objectif de contrôle est d'éviter les changements SEO non voulus et de réduire les risques mesurables.
- Les tests de gel SEO existants restent obligatoires ; ne pas actualiser leurs hashes pour faire passer une modification.
- Aucune fusion, aucun déploiement, aucun changement sur main ou production sans autorisation distincte.

### Outils à mobiliser selon leur utilité

- **Canva** : direction artistique, palette, maquettes, logo et référence de composants.
- **Firecrawl** : crawl des routes, captures d'écran, extraction de structure/branding et comparaison visuelle assistée.
- **GitHub** : branche dédiée, revue des diffs, CI, garde-fous et journal des changements.
- **Figma** : seulement si un fichier/design collaboratif devient nécessaire et si les permissions du compte le permettent.
- **Windsor.ai / Search Console** : baseline de performance organique avant/après ; aucune réécriture des pages protégées basée sur une fluctuation courte.
- **OpenSEO / Similarweb / Ahrefs** : recherches complémentaires uniquement si les quotas et permissions le permettent. Ne pas bloquer le travail sur un outil payant ou indisponible.

### État exact au moment de cette mise à jour

- La PR #181 reste une première tranche de travail promo/cartes/compétitions, pas la refonte globale achevée.
- La branche reste `refonte/promo-direction-artistique-2026-12-10`. Aucun merge ni déploiement de cette refonte.
- Le document Canva est créé ; le code du site n'a pas encore été transformé selon l'intégralité de ce nouveau périmètre.
- Les captures mobiles de cinq pages sont générées ; le contrôle visuel exhaustif, tablette/desktop, FR/EN/AR et avant/après reste à faire.
- La prochaine priorité est de transformer cette référence en système de composants codé, puis de poursuivre page par page avec captures et tests à chaque lot.


---

## 11. Protocole obligatoire de reprise — à appliquer AVANT chaque session de travail (10 décembre 2026)

Cette section est une règle de fonctionnement, pas une simple recommandation. Toute session future consacrée à la refonte de BTTSPredict doit commencer par la lecture de ce fichier sur la branche de travail active.

### 11.1 Porte d'entrée obligatoire avant toute action

Avant de modifier du code, de lancer une génération, de faire un commit ou de reprendre une tâche :

1. Lire intégralement `DESIGN_REFACTOR_PROGRESS.md` depuis la branche dédiée réellement active (ne pas se fier à une copie ancienne en mémoire).
2. Lire le journal de progression et les derniers commits de cette branche ; vérifier la PR associée, son statut, son dernier SHA et sa base.
3. Lire les sections « État exact », « Prochaine action », « Blocages », « Décisions du propriétaire » et les cases de checklist non terminées. Si ces rubriques n'existent pas encore, les ajouter lors de la prochaine mise à jour.
4. Vérifier l'état réel de la CI du dernier SHA avant d'affirmer que les tests sont verts. Une exécution pending, queued, in_progress ou sans jobs récupérés n'est jamais un succès.
5. Identifier la première tâche non terminée dans l'ordre des dépendances. Reprendre exactement à cet endroit, sans recommencer un audit déjà fait et sans sauter une correction encore ouverte.
6. Vérifier que la tâche respecte les validations déjà données par le propriétaire. En cas de contradiction entre une ancienne note et une décision explicite plus récente, appliquer la décision la plus récente et documenter la résolution.
7. Annoncer brièvement le point exact de reprise et les éventuels blocages avant de faire les changements importants.

**Interdiction de commencer directement par une modification de code sans avoir effectué ces vérifications.** Si le fichier de feuille de route est inaccessible, ne pas improviser une reprise : signaler le blocage et demander l'accès ou le chemin correct.

### 11.2 Journalisation continue, pas seulement à la fin

Après chaque lot de corrections :
- cocher uniquement les tâches réellement terminées ;
- noter les fichiers touchés et la nature exacte des changements ;
- enregistrer le commit SHA complet, la branche et la PR ;
- consigner les commandes de test réellement exécutées et leurs résultats ;
- noter les tests échoués, ignorés, en attente et les corrections restantes ;
- archiver les captures avant/après et indiquer les routes, langues et viewports couverts ;
- consigner toute décision du propriétaire et tout écart par rapport à la feuille de route ;
- définir une prochaine action unique, précise et exécutable.

Ne jamais transformer une tâche « commencée », « partiellement vérifiée » ou « en attente » en tâche terminée. Ne jamais déclarer une page validée si elle n'a pas été réellement inspectée dans les langues et viewports requis. Ne jamais déclarer la refonte globale terminée sur la base d'une seule PR ou de quelques pages échantillons.

### 11.3 Ordre de travail et critères de complétude

Suivre les phases 0 à 9 du §10 dans l'ordre des dépendances. Le périmètre inclut chaque famille de routes et chaque variante FR, EN, AR/RTL. Construire un inventaire route par route et maintenir une matrice de couverture avec au minimum :
- route et famille de page ;
- langue et direction de lecture ;
- viewport mobile, tablette ou desktop ;
- statut avant capture, refonte, capture après, inspection et validation ;
- anomalies constatées, gravité, correction, commit et test associé.

Une famille n'est terminée que lorsque toutes ses routes prévues ont été traitées ou explicitement exclues avec justification. La phase d'audit visuel doit couvrir les pages réelles, pas uniquement les hubs ou captures de démonstration.

### 11.4 Protection absolue des dépôts et de la production

- Projet visé : dépôt `prophete221/bttspredict`, site `bttspredict.com`, branche dédiée de la refonte et PR #181 (ou sa succession documentée).
- Le projet `prophete221/prophetebeta` / `bttsbet.online` est indépendant : ne pas le modifier et ne pas mélanger ses fichiers, branches ou décisions avec BTTSPredict.
- Ne jamais pousser sur `main`, merger une PR, lancer un déploiement ou modifier la production sans autorisation explicite distincte du propriétaire.
- Le travail de refonte reste sur une branche dédiée et une PR draft jusqu'à validation.
- Ne jamais contourner les tests de préservation SEO en mettant à jour leurs hashes pour masquer une régression.
- Préserver les cinq pages protégées et leurs signaux SEO, les routes, redirections, contenus de classement, données, intégrations, événements et codes partenaires selon les règles des sections précédentes.
- Si une correction nécessaire semble toucher un élément protégé, suspendre cette correction et demander une validation spécifique au lieu de l'effectuer silencieusement.

### 11.5 Figma : capacité d'écriture testée

Le 10 décembre 2026, un test réel d'écriture Figma a réussi :
- fichier de test créé : `2MwNNF3CwIwl3ZP0SM8oJX` ;
- session de travail : `d007dd55-9f25-43d1-ad0f-156cb31d8f80` ;
- nœud créé : `1:2`, rectangle 320 × 120 px ;
- capture du nœud obtenue via Figma.
Conclusion : les outils Figma disponibles ont effectivement pu écrire dans le fichier de test malgré l'indication de siège « View » remontée par le profil. Cette preuve autorise à tester et utiliser les opérations d'écriture Figma dans un fichier de travail ; elle ne prouve pas que chaque fichier tiers ou chaque opération de partage/publication est autorisé. Ne pas demander à l'utilisateur de reconnecter Figma sans nouvel échec concret.

### 11.6 État de reprise à maintenir à jour

À la fin de chaque session, renseigner explicitement :
- **Dernière phase active :**
- **Dernière tâche terminée :**
- **Tâche exacte à reprendre :**
- **Branche / PR / dernier SHA :**
- **État CI du dernier SHA :**
- **Pages/routes couvertes :**
- **Langues et viewports inspectés :**
- **Tests réellement exécutés :**
- **Défauts ou blocages ouverts :**
- **Dernières captures / liens :**
- **Prochaine action unique :**
- **Autorisation merge/deploy :** toujours « non » tant que le propriétaire ne l'a pas explicitement accordée.

Toute nouvelle session doit actualiser cet état après la lecture initiale, puis le mettre à jour au fil du travail. Cette règle empêche de perdre la progression entre conversations et évite de recommencer ou d'omettre des corrections.


---

## 12. Session du 10 décembre 2026 — reprise et premier lot global

### Vérifications de reprise
- Roadmap relue depuis la branche active, y compris le protocole §11.
- PR #181 vérifiée : ouverte, en brouillon, non fusionnée ; branche `refonte/promo-direction-artistique-2026-12-10`, base `main`.
- SHA de tête avant ce lot : `ac529ba8828b1a4bfc55500f511339a016f13043`.
- Aucun workflow GitHub Actions n'a été retourné pour ce SHA lors de la vérification ; cela ne constitue pas un résultat vert. Le dernier commentaire Vercel sur la PR indique également une limite de déploiements quotidiens. Ne pas lancer de déploiement de production.
- La PR #181 reste une première tranche : elle ne représente pas la refonte générale achevée.

### Lot réalisé
- Fichier modifié : `src/app/art-2026.css`.
- Commit : `6d69499d51e4373b9a5deff7c22e43852ad98972`.
- Harmonisation de la navigation globale avec Glacier Data : sidebar graphite, liens actifs glacier, topbar plus sobre, drawer mobile, navigation basse, focus et prise en compte de `prefers-reduced-motion`.
- Les données, routes, contenus, métadonnées, liens affiliés et logiques applicatives n'ont pas été modifiés dans ce lot.

### Validation et limites
- Vérification de lecture GitHub effectuée avant l'édition et écriture confirmée sur la branche dédiée.
- Tests locaux, lint, TypeScript, build et inspection visuelle après modification : **non exécutés dans cette session**. Aucun résultat de test ne doit être annoncé comme vert.
- La capture avant/après de toutes les routes, langues et viewports reste à réaliser.
- Le système Glacier Data et les composants de cartes existent déjà dans la branche ; ce lot les prolonge au niveau du shell global, il ne prétend pas achever les pages.

### Prochaine action
- Reprendre l'inventaire route par route et identifier les premières familles hors promotions à refondre, en commençant par l'accueil et les pages sportives. Lire les composants réels avant chaque changement et préserver strictement les cinq pages SEO protégées.


---

## 13. Session du 10 décembre 2026 — correction TypeScript et baseline visuelle accueil

### Reprise et état CI
- Roadmap et PR #181 relues depuis la branche active.
- Branche : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 : ouverte, brouillon, non fusionnée ; base `main`.
- SHA avant correction : `710e785d920c20d9e885c7bae91727911e346a50`.
- Workflow #2210 (run ID `48538731641`) : échec. Le job `pull-request-checks` a exécuté les tests avec succès et le lint avec succès, puis TypeScript a échoué sur `tests/promo-affiliate-disclosure.test.ts:33` : propriété `crossLinks` absente du type `PromoLandingProps`.
- Les étapes de build et les étapes suivantes ont été ignorées après cet échec. Le statut Vercel associé est un échec de limite de builds du compte, distinct du contrôle TypeScript.

### Correction réellement appliquée
- Fichier : `tests/promo-affiliate-disclosure.test.ts`.
- Correction : retrait de la propriété obsolète `crossLinks: []` de l'objet de props de test. Le composant `PromoLandingShell` n'expose plus cette propriété ; aucun code de production, texte de page, métadonnée, route, lien affilié ou signal SEO n'a été modifié.
- Commit : `dcf445c7d4adcc3edb598f2a69287515058e1b39`.
- Vérification après commit : aucune exécution GitHub Actions n'était encore retournée pour ce SHA au moment de la mise à jour. Résultat CI : en attente de déclenchement, pas déclaré vert.

### Captures visuelles de référence — accueil en production
- Mobile 390 px, capture avant : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-c2c654a0-e0ae-4f1e-845d-6c1d530da793.png
- Desktop 1440 px, capture avant : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-39740536-094b-4a0c-ac09-d1e624ef982d.png
- Maquette Figma desktop : https://www.figma.com/api/mcp/asset/2fbb3165-b8c7-4c97-bbe7-2c3a32921b7a.png
- Maquette Figma mobile : https://www.figma.com/api/mcp/asset/3be4c2ea-d3c6-4d46-b576-79002a8544f9.png
- Fichier Figma de travail : https://www.figma.com/design/2MwNNF3CwIwl3ZP0SM8oJX
- Les deux maquettes sont des références de direction artistique, pas une intégration live du site.

### Protection des pages SEO
- Rappel propriétaire confirmé : sur les cinq pages protégées, titres, H1, textes, descriptions, URL, canonical, données structurées, liens stratégiques et signaux SEO restent strictement intacts. Modifications visuelles uniquement, sans reformulation ni déplacement de contenu sans accord.

### État de reprise
- Dernière tâche terminée : correction de la propriété TypeScript obsolète dans le test.
- Tâche exacte à reprendre : récupérer l'exécution CI du SHA `dcf445c7d4adcc3edb598f2a69287515058e1b39` ; si elle est verte, démarrer le lot visuel de l'accueil en CSS/composants sans modifier son contenu SEO, puis produire captures après intégration dans un environnement de preview accessible.
- Routes/pages couvertes : accueil production, captures avant mobile et desktop uniquement.
- Langues/viewports inspectés : FR, mobile 390 px et desktop 1440 px ; EN/AR, tablette et autres largeurs non inspectées.
- Tests : sur le SHA précédent, tests et lint verts ; TypeScript rouge pour la propriété obsolète. Après correction, tests complets et build non encore relancés.
- Blocages ouverts : CI du nouveau SHA non retournée ; absence de preview visuel de la branche à cause de la limite Vercel.
- Autorisation merge/deploy : non. Production intacte.


---

## 14. Session du 10 décembre 2026 — premier lot visuel intégré à l'accueil

### Reprise et CI
- Roadmap relue depuis la branche active avant toute modification.
- PR #181 : ouverte, draft, non fusionnée ; base `main`.
- Branche : `refonte/promo-direction-artistique-2026-12-10`.
- SHA au début du lot : `345e3e265ed0400d12f2b1da34e59383bc1ceaed`.- Workflow #2212 / run `48540064170` observé en état `pending` sur ce SHA. Aucun résultat de jobs ni conclusion n'était disponible.
- Après le commit CSS ci-dessous, aucune exécution CI n'a encore été retournée pour le nouveau SHA. Les tests ne sont donc pas déclarés verts.
- Vercel reste limité par le quota de builds ; aucun preview de branche disponible à ce stade.

### Lot visuel réalisé
- Fichier : `src/app/art-2026.css`.
- Commit : `05cecbf7de705d06976bc5180f9e3979fe9aab7b`.
- Ajout section 16, styles strictement scopés à `.page-design--home` :
  - fond graphite profond et ambiance glacier discrète ;
  - grille hero desktop à deux colonnes, bascule tablette/mobile ;
  - hiérarchie typographique du hero, CTAs, signaux de confiance ;
  - panneau de match vedette et en-tête ;
  - titre, compteur, note et grille de la section matchs ;
  - cartes de pronostics, résumé de plateforme, responsabilité et liens internes ;
  - prise en compte de `prefers-reduced-motion`.
- Aucun composant TSX, texte, ordre DOM, lien, route, donnée, métadonnée, JSON-LD ou logique métier modifié.
- Styles visuels limités à la page d'accueil par le sélecteur racine `.page-design--home`.

### Captures et inspection
- Captures avant conservées : mobile 390 px et desktop 1440 px, voir section 13.
- Captures après intégration : non disponibles, car la preview Vercel de la branche est bloquée par la limite de builds et la CI du nouveau SHA n'a pas encore été retournée. Ne pas présenter les maquettes Figma comme rendu du code.
- Les langues EN/AR et RTL, tablette et inspection visuelle post-intégration restent à vérifier.

### Protection SEO
- Le fichier modifié est une feuille CSS globale.
- Aucun changement intentionnel aux cinq pages protégées ; leur texte, titres, descriptions, URL, canonical, données structurées, liens stratégiques et autres signaux SEO restent intacts.

### État exact / prochaine reprise
- Dernière tâche terminée : première couche de direction artistique de l'accueil intégrée en CSS.
- Tâche suivante : vérifier la CI sur le commit `05cecbf7de705d06976bc5180f9e3979fe9aab7b`, corriger toute erreur, obtenir un preview visuel de branche sans déployer en production, puis produire les captures après mobile/tablette/desktop et FR/EN/AR.
- Routes couvertes par ce lot : `/` uniquement.
- Tests exécutés après ce lot : aucun résultat de tests disponible sur le nouveau SHA au moment de l'écriture.
- Autorisation merge/deploy : non. Production intacte.


---

## 15. Session du 10 décembre 2026 — preuve visuelle réelle du site public

### Outil de capture et preuve récupérée
- Le besoin était de voir les pixels réels du site, pas seulement son DOM, son code ou une maquette.
- Branche d'outillage indépendante : `visual/bttspredict-capture-tool-2026-12-10`.
- PR d'outillage : [#183 — Captures visuelles Playwright](https://github.com/prophete221/bttspredict/pull/183), ouverte en brouillon, non fusionnée.
- La branche a été créée directement depuis `main` ; elle ne contient pas les 81 commits de la PR #181.
- Fichier ajouté : `.github/workflows/visual-baseline.yml`. Aucun PNG n'est commité dans le dépôt.
- Run Playwright réussi : [GitHub Actions run #6](https://github.com/prophete221/bttspredict/actions/runs/48555966765), job « Capture real website pages », toutes les étapes terminées avec succès.
- Artefact : `bttspredict-visual-baseline`, ID `16410913324`, 8 592 222 octets, 24 PNG, expiration prévue le 24 décembre 2026.
- Dimensions : mobile 390×844 et desktop 1440×900 ; pour chaque route, capture du viewport et capture pleine page.
- Routes capturées : `/`, `/en`, `/ar`, `/btts/predictions/today`, `/codes-promo`, `/vip`.
- L'artefact a été téléchargé et décompressé ; les images PNG ont été ouvertes et examinées visuellement. Les captures Firecrawl supplémentaires ont aussi été récupérées sous forme d'images et ouvertes : accueil mobile/desktop, accueil pleine page mobile, BTTS du jour, hub promo et VIP.
- Les captures sont des images du site public actuel, pas un aperçu de la branche de refonte. Aucune modification de production, aucun merge et aucun déploiement.

### Constat visuel — accueil
- Desktop : le premier écran est dominé par le hero de marque, le H1 « Plateforme N°1 Mondiale BTTS & Over 2.5 Master » et un grand panneau « Signal en vedette ». Le match mis en avant est présent, mais la liste de matchs du jour n'est pas au centre de la première lecture.
- Mobile : le H1, les trois actions principales, la bande de métadonnées et le panneau vedette occupent presque tout le premier écran. La bannière de consentement analytics recouvre une partie du contenu.
- La capture pleine page montre une très grande zone vide après l'en-tête « Pronostics du jour et matchs à venir » et avant les statistiques d'archives. Ce défaut est à confirmer par un vrai défilement : la capture pleine page peut ne pas déclencher les composants chargés par IntersectionObserver. Ne pas corriger sur cette seule preuve.
- Le footer, les statistiques et les blocs de méthode sont visuellement très éloignés des premiers matchs. La hiérarchie actuelle donne la priorité à la présentation de marque plutôt qu'à l'exploration rapide des rencontres.

### Constat visuel — pages produit
- `/btts/predictions/today` : structure plus proche d'une application sportive : titre court, compteur de 7 matchs, filtres Tous/BTTS/Over 2.5 et carte de rencontre. C'est une référence visuelle à conserver et à harmoniser avec l'accueil.
- `/codes-promo` : cas le plus net du rendu « blog ». Sur mobile, un horodatage éditorial précède un H1 très long, puis un paragraphe explicatif d'environ dix lignes. La première carte de code n'arrive qu'après ce bloc ; son contenu et son action sont donc repoussés sous la ligne de flottaison. La page doit devenir un hub transactionnel à cartes partenaires et codes visibles immédiatement, sans inventer d'offre ni supprimer les informations nécessaires.
- `/vip` : la capture directe Firecrawl (HTTP 200) montre le hero VIP, puis « Les formules » et la carte « Accès découverte » dès le premier écran. L'ordre offres avant historique est respecté visuellement sur cette capture ; conserver cette règle. Attention : la capture Playwright de cette route dans l'artefact a renvoyé une page LWS « ERROR 429 — QUOTA LIMIT EXCEEDED » et ne constitue pas une capture valide du contenu VIP.

### Anomalies et limites constatées
- `/ar` : la capture Playwright montre une page 404 en français, pas l'accueil arabe. C'est un problème de route à traiter séparément ; aucune correction n'a été faite.
- Le bandeau de consentement analytics masque une partie du contenu au premier chargement sur l'accueil et BTTS.
- La capture pleine page mobile du hub promo est blanche et trop petite (2 739 octets) : elle est invalide. La capture viewport du même hub est exploitable et a été inspectée.
- La zone vide de l'accueil en pleine page reste un constat visuel à confirmer par défilement réel avant toute correction.
- Le système de captures ne remplace pas la revue visuelle : chaque image doit être ouverte, comparée au rendu attendu et validée page par page.

### Validation technique et sécurité
- Sur le SHA `4fe4ac22ef51be3a87a7b6627e13d665f58c7386` de la PR #181, le run GitHub Actions #2214 s'est terminé avec succès : tests, lint, TypeScript et build statique réussis ; les jobs de déploiement et de publication de routage ont été ignorés. Cela ne signifie pas que la refonte globale est terminée.
- La PR #181 reste ouverte, en brouillon et non fusionnée.
- La PR #183 reste une PR d'outillage distincte. Aucun merge, aucun déploiement, aucune modification de `main` ou de la production.
- Les cinq pages SEO protégées, leurs textes et signaux SEO, les routes, les données et les intégrations n'ont pas été modifiés pendant cette session.

### État exact / prochaine action
- Dernière tâche terminée : capture et inspection réelle des écrans publics FR mobile/desktop, BTTS du jour, hub promo et VIP ; artefact Playwright récupéré et ouvert.
- Première page à traiter après validation de cette baseline : `/codes-promo`, car c'est l'exemple le plus manifeste de hiérarchie éditoriale de type blog. Garder le contenu factuel et les codes exacts, faire apparaître les cartes partenaires et les actions utiles plus tôt, et préserver les signaux SEO.
- Avant cette modification : obtenir une capture par défilement de l'accueil pour confirmer la zone vide ; capturer les pages promo de la branche de refonte après modification dans un environnement local/CI, sans dépendre de Vercel.
- Routes réellement inspectées : accueil FR (390×844, 1440×900, pleine page mobile/desktop), BTTS aujourd'hui mobile, hub promo mobile, VIP mobile. EN/AR sont dans l'artefact ; `/ar` est en 404 et les captures EN restent à inspecter.
- Tests : le run #2214 est vert sur le SHA indiqué ; le run Playwright #6 est vert et a remis 24 PNG. Aucun test de code applicatif n'a été exécuté dans cette session.
- Autorisation merge/deploy : non. Production intacte.


### Complément de session — aperçu de la branche de refonte
- Pour ne pas confondre le site public et le code de la PR #181, un second workflow a été ajouté sur la branche de refonte : `.github/workflows/visual-preview.yml`.
- Commit d'outillage : `627660ccd85b32016c15fb8d0e681a735fc77f38`.
- Run #1 : `48558405040`, actuellement en cours au moment de cette mise à jour.
- Ce workflow exécute le build statique de la branche, sert `out/` localement dans le runner GitHub Actions et capture `/`, `/codes-promo`, `/btts/predictions/today` et `/vip` en mobile 390×844 et desktop 1440×900.
- Aucun preview Vercel, aucun déploiement LWS et aucune modification de production. Les captures de la branche ne sont pas encore disponibles ; ne pas les présenter comme inspectées tant que l'artefact n'a pas été récupéré et ouvert.


---

## 16. Session du 10 décembre 2026 — extension de l'audit visuel à toutes les pages exportées

### Demande et décision
- Le propriétaire a demandé explicitement que les captures ne se limitent plus à quelques pages, mais couvrent l'intégralité du site pour juger la direction artistique, les cartes, les pages VIP et la cohérence globale.
- La volumétrie de référence documentée dans §1 est de 931 fichiers HTML générés : 864 pages de matchs (288 matchs × FR/EN/AR) et 67 pages éditoriales/localisées.
- Décision : capturer toutes les routes HTML produites par le build de la branche, et non une sélection manuelle de routes ni le seul sitemap.

### Implémentation sur la branche de refonte
- Script ajouté : `scripts/visual-audit-all-pages.mjs`.
- Workflow étendu : `.github/workflows/visual-preview.yml`.
- Commits successifs : `a3e9fd16e09a7a1675fc83ec632f0f1d189b5da5`, `663510c9ec24f51284ee0ebef3fae20db1380b80`, `8652ae73652a56c9f04c7c6580f8737fc29ab06f`, puis `bb7b6a6b144397f1317ee3148def8a4dcbb9bd35`.
- Le workflow reconstruit la branche, sert le dossier statique `out/` dans le runner GitHub Actions et parcourt récursivement tous les fichiers HTML.
- Pour chaque route : capture pleine page en mobile 390×844 et desktop 1440×900 ; défilement préalable pour déclencher les contenus paresseux ; manifeste JSON avec route, statut HTTP, titre, H1, langue, direction, dimensions et erreurs JavaScript.
- Planches de contact générées par lots de 20 routes, séparément mobile et desktop, pour permettre une inspection visuelle systématique de toutes les pages.
- Les captures restent dans un artefact GitHub Actions de 14 jours ; aucun PNG n'est commité dans le dépôt.

### Exécutions
- Run #2 : `48559988110`, déclenché sur le commit `8652ae73652a56c9f04c7c6580f8737fc29ab06f`, en cours au moment de cette mise à jour.
- Run #3 : `48560099376`, déclenché sur le commit `bb7b6a6b144397f1317ee3148def8a4dcbb9bd35`, en cours au moment de cette mise à jour ; cette version inclut les planches de contact.
- Les captures exhaustives ne sont pas encore disponibles au moment de cette mise à jour. Ne pas annoncer 931 pages capturées ou inspectées tant que le workflow n'est pas terminé, que l'artefact n'est pas récupéré et que les planches/images ne sont pas ouvertes.
- Une fois l'artefact disponible : contrôler le nombre réel de routes et de PNG, récupérer les planches de contact mobile/desktop, inspecter les planches et les captures pleine page des familles/routes qui révèlent des écarts, puis rédiger un audit visuel concret par famille de pages.

### Sécurité
- Tous les changements restent sur `refonte/promo-direction-artistique-2026-12-10`, PR #181 en brouillon.
- Aucun merge, aucun push sur `main`, aucun déploiement et aucune modification de production.
- Aucun changement volontaire de contenu, données, URL ou signaux SEO dans cette extension d'outillage.

### État exact / reprise
- Dernière tâche terminée : script et workflow d'audit exhaustif ajoutés ; les runs #2 et #3 ont démarré.
- Tâche exacte à reprendre : suivre le run #3 `48560099376`, corriger toute erreur d'exécution, récupérer l'artefact exhaustif, vérifier sa couverture et examiner les planches de contact et captures.
- Couverture visuelle exhaustive : en attente ; aucune page supplémentaire ne doit être déclarée inspectée avant examen des images.
- Tests applicatifs : non exécutés dans cette extension ; le build statique est une étape du workflow visuel.
- Autorisation merge/deploy : non.


---

## 17. Extension obligatoire de l'audit — revue éditoriale, confiance et hiérarchie des textes

### Demande du propriétaire
- L'audit exhaustif doit également examiner les textes visibles sur toutes les pages, et pas seulement leur apparence graphique.
- Les captures pleine page doivent être lues visuellement pour repérer les formulations, les blocs éditoriaux, les répétitions et les problèmes de hiérarchie. Le manifeste/HTML de chaque route sert de contrôle complémentaire pour inventorier et comparer précisément les textes ; une capture seule ne suffit pas à détecter toutes les contradictions entre pages ou langues.

### Grille de contrôle éditorial obligatoire
Pour chaque route et chaque famille de pages, relever :
1. **Textes hors sujet ou inutiles** : remplissage, commentaires internes, formulations génériques, paragraphes qui n'aident pas à comprendre les pronostics, les données, les offres ou l'action attendue.
2. **Textes qui diminuent la confiance** : promesses absolues ou invérifiables, superlatifs non étayés, urgence artificielle, pression commerciale, formulations opaques, répétitions de slogans, demandes d'inscription/paiement prématurées, avertissements ambigus.
3. **Contradictions et incohérences** : chiffres, statuts, dates, conditions, disponibilité, fonctionnalités, offres, codes promo, explications méthodologiques ou promesses divergentes entre composants, pages et langues. Vérifier les affirmations contre les données et règles réellement disponibles ; ne jamais inventer une correction factuelle.
4. **Hiérarchie de l'information** : ordre titre/sous-titre/preuve/donnée/action, longueur et niveau des titres, densité des paragraphes, répétitions, éléments importants enfouis, CTA trop nombreux ou mal placés, informations secondaires trop dominantes.
5. **Qualité linguistique et localisation** : français/anglais/arabe naturels, traductions cohérentes, terminologie stable, textes manquants ou restés dans une autre langue, direction RTL et ponctuation adaptées.
6. **Lisibilité dans le rendu** : textes coupés, superposés, trop petits, contrastes insuffisants, contenus masqués par les bandeaux, libellés tronqués dans les cartes, tableaux et boutons.

### Format de consignation dans la feuille de route
- Pour chaque anomalie : route/famille, langue, viewport si pertinent, texte exact ou extrait court, catégorie, preuve (capture et/ou HTML), niveau de gravité, conséquence probable pour la compréhension ou la confiance, recommandation proposée.
- Classer les constats en **bloquant**, **important**, **mineur** et **à vérifier**. Séparer les erreurs factuelles vérifiables des jugements éditoriaux.
- Ajouter une synthèse des motifs récurrents et des contradictions transversales entre FR/EN/AR.
- Ne pas réécrire ni supprimer les textes des cinq pages SEO protégées. Pour celles-ci, signaler les problèmes sans modifier le contenu protégé ; toute proposition de reformulation exige une autorisation explicite.
- Ne pas modifier les textes des autres pages pendant l'audit. Présenter les constats et recommandations dans la roadmap, puis attendre validation avant toute intervention sur une page.
- Préserver les expressions de marque « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master » ; vérifier leur usage cohérent sans les banaliser ni les supprimer.

### État / prochaine action
- Cette grille s'ajoute à l'audit visuel exhaustif des 931 fichiers HTML décrit au §16.
- À la récupération de l'artefact, examiner les planches et captures pleine page pour le rendu, puis croiser les textes avec le manifeste/HTML afin de détecter les incohérences qu'une capture isolée ne peut pas révéler.
- Aucun constat éditorial exhaustif n'est encore déclaré : les captures exhaustives et leur inspection restent en attente.
- Aucun texte n'a été modifié par cette extension. Aucun merge, aucun déploiement, aucune modification de `main` ou de la production.


### Correctif d'exécution du run #3
- Le run #3 `48560099376` a bien terminé le build : 187 pages HTML analysées par les contrôles post-build, 184 graphes JSON-LD, 1 679 images avec alt, liens arabes promo et liens internes match valides.
- Il s'est arrêté avant les captures pendant `npm install --no-save --package-lock=false playwright@1.57.0`, avec l'erreur npm `Cannot read properties of null (reading 'edgesOut')`. Ce n'est pas un échec du build du site.
- Correctif appliqué au workflow : installer Playwright dans un préfixe isolé `/tmp/btts-playwright`, créer un lien symbolique vers le module pour le script, puis installer Chromium depuis ce préfixe. Cela évite de relancer une résolution npm dans l'arbre déjà installé par `npm ci`.
- Un nouveau run sera déclenché par le push de ce seul changement de workflow. Les captures et l'inspection éditoriale restent en attente jusqu'à réussite et récupération de l'artefact.


### Correctif après échec du run #4 — syntaxe du script de capture
- Run #4 : [48561749138](https://github.com/prophete221/bttspredict/actions/runs/48561749138), commit exécuté `e2bfa223c0808ac0eae84cdff4ba87b3cd413510`, conclusion `failure`.
- Le build Next.js s'est terminé avec succès : 187 pages HTML exportées. Les contrôles post-build ont aussi réussi pour les données BTTS FR/EN, les cinq pages promo arabes, les liens internes de matchs, les 470 blocs JSON-LD contrôlés et les attributs alt (1 679 images, zéro manquant). L'audit SEO a relevé 2 titles identiques et 3 descriptions absentes, à examiner ultérieurement ; ce ne sont pas la cause de l'échec.
- L'installation isolée de Playwright 1.57.0 et le téléchargement de Chromium ont réussi. Le serveur statique local a été lancé.
- Cause exacte : erreur de syntaxe dans `scripts/visual-audit-all-pages.mjs`, fonction `safeName()`, ligne 28. La regex contenait des antislashs doublés et Node 22 a levé `SyntaxError: Unexpected token '|'`. Le script s'est arrêté avant la première capture ; aucun artefact n'a été produit.
- Correctif appliqué sur la branche dédiée : regex remplacée par `/^\\/+|\\/+$/g`, qui retire correctement les slashs de début/fin. Aucun fichier applicatif, contenu, route, donnée ou signal SEO n'a été modifié par ce correctif.
- Prochaine action : vérifier le nouveau commit sur la branche et le résultat du workflow relancé. Si le run échoue encore, examiner les logs avant toute autre modification. Si vert, contrôler le manifeste, le nombre réel de routes/captures et les planches de contact avant de déclarer l'audit terminé.
- PR #181 reste ouverte en brouillon. Aucun merge, aucun déploiement et aucune modification de production.

---

## 15. Session du 10 décembre 2026 — audit visuel exhaustif des captures de la branche


### Source et périmètre réellement capturés
- Artefact GitHub Actions : `bttspredict-complete-visual-audit`, run `48562571903`, artifact ID `16414401788`.
- Branche : `refonte/promo-direction-artistique-2026-12-10`; SHA de l'artefact : `10e09f2a48c4356f3647f65bdeb9ccc3a3957192`.
- Manifeste : 186 routes terminées / 186, aucune erreur de capture.
- Couverture : 372 captures pleine page, mobile 390 px et desktop 1440 px ; tablette non couverte.
- Archive reçue et extraite dans l'environnement de travail ; manifeste et captures individuelles consultables.
- Rapport route par route créé dans `RAPPORT_AUDIT_VISUEL_BTTSPREDICT_2026-12-10.md` dans l'environnement de travail. Il comprend inventaire des 186 routes, recommandations par famille, plan de refonte et limites.

### Constats visuels prioritaires
- Accueil : hero de marque trop dominant par rapport aux matchs/pronostics ; grande zone sombre à expliquer. Conserver « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master ».
- Promotions : pages longues et composées de nombreuses sections/cartes ; condenser les répétitions et donner priorité au code, à l'offre réellement vérifiée, aux conditions et au CTA.
- Statistiques, résultats et méthodologie : certaines captures mobiles dépassent 27 000 à 31 000 px ; vérifier répétitions, pagination, filtres et découpage sans supprimer de données.
- Fiches match : le bandeau de consentement recouvre une partie du tableau de bord/graphique dans la capture mobile.
- Compétitions : certains états « aucune rencontre à venir » laissent un espace important avant le footer.
- VIP : l'ordre offres puis historique est respecté ; conserver l'historique en bas et l'ancre `#historique-vip`.
- RTL : les captures arabes sont globalement orientées RTL ; contrôler le bandeau de consentement, les chaînes latines, les chiffres, tableaux et boutons.

### Décisions et limites de cet audit
- Aucun code de page, texte, URL, métadonnée, donnée ou fonctionnalité n'a été modifié pendant l'audit.
- Les captures ne valident pas les interactions, les paiements, les liens, les filtres ni les états dynamiques ; tests séparés requis.
- Aucun viewport tablette capturé ; à ajouter lors du prochain lot.
- Les cinq pages SEO protégées restent protégées ; aucune retouche éditoriale autorisée.
- Aucun merge ni déploiement ; PR #181 reste brouillon.

### Prochaine action unique
- Soumettre le rapport et le plan au propriétaire ; après validation, démarrer la phase A sur la branche dédiée : consentement non masquant, shell/navigation et système de composants, puis nouvelles captures comparatives.


---

## 18. Validation finale obligatoire — captures comparatives avant/après

### Validation expressément approuvée par le propriétaire — 10 décembre 2026
La refonte ne pourra pas être considérée comme terminée sur la seule base du code, du build ou de tests automatisés. La livraison finale dépend d'une nouvelle campagne de captures et d'une inspection visuelle réelle après la fin de toutes les modifications.

### Baseline « avant »
- Référence actuelle : run visuel #5, ID `48562571903`, artefact `16414401788`, SHA `10e09f2a48c4356f3647f65bdeb9ccc3a3957192`.
- Manifeste de cette baseline : 186 routes / 186, 372 captures pleine page, mobile 390 px et desktop 1440 px, sans échec de capture.
- L'archive source complète « avant » doit être conservée sans modification et intégrée à la livraison comparative. Si une route manque dans cette baseline ou si une capture est invalide, le manque doit être signalé et, si possible, la baseline complétée avant de comparer.

### Campagne « après » — obligatoire une fois toute la refonte terminée
1. Reconstruire la version finale de la branche dédiée et établir l'inventaire exact de toutes les routes HTML réellement générées. La couverture ne doit pas être limitée au sitemap ni à une sélection de pages.
2. Capturer chaque route en pleine page, en mobile et en desktop ; ajouter un viewport tablette pour fermer la limite de couverture de l'audit initial. Consigner dimensions, URL, langue, direction, statut HTTP, titre/H1 et erreurs JavaScript dans un manifeste.
3. Contrôler que chaque route attendue possède ses captures valides. Les erreurs, pages blanches, captures tronquées ou réponses 404 inattendues bloquent la validation.
4. Ouvrir et inspecter visuellement les captures « après » page par page, et les comparer aux captures « avant » correspondantes. Les planches de contact servent à naviguer et repérer les écarts, mais ne remplacent pas l'ouverture et l'inspection individuelle des pages.
5. Vérifier explicitement : responsive et débordements, hiérarchie, lisibilité, cartes, navigation, consentement non masquant, états vides, tableaux/graphes, cohérence FR/EN/AR et RTL, textes tronqués/superposés, cohérence visuelle entre familles de pages et respect des pages SEO protégées.
6. Consigner les anomalies par route, langue, viewport, preuve visuelle, gravité, impact et correction. Corriger les défauts bloquants/importants puis refaire les captures des pages corrigées et répéter l'inspection jusqu'à validation.
7. Compléter la revue visuelle par les tests fonctionnels nécessaires : navigation, filtres, liens, formulaires, consentement, parcours VIP et intégrations pertinentes. Une capture statique ne prouve pas le fonctionnement d'une interaction.

### Livrables finaux obligatoires
- Rapport final détaillé : couverture réelle, méthode, résultats de comparaison avant/après, pages inspectées, défauts constatés, corrections effectuées, défauts résiduels/limites et résultats des tests.
- Une archive ZIP complète contenant les captures « avant » et « après », les manifestes, les planches de contact et un classement clair par route, langue et viewport. Les captures sources ne doivent pas être remplacées par des vignettes ni omises pour réduire artificiellement l'archive.
- Une table de correspondance permettant de retrouver, pour chaque route, les fichiers avant et après et leur statut d'inspection.
- Vérifier l'intégrité de l'archive (liste des fichiers, tailles, extraction et ouverture d'un échantillon représentatif) avant de fournir les liens de livraison.

### Critères de clôture
- Aucune livraison présentée comme « rapport fini » tant que toutes les routes inventoriées ne sont pas couvertes, que les nouvelles captures n'ont pas été inspectées individuellement et que le ZIP comparatif complet n'est pas vérifié.
- Si une route ne peut réellement pas être capturée ou inspectée, l'indiquer explicitement avec la cause ; ne jamais la déclarer validée.
- La comparaison doit préserver l'identité « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master », les cinq pages SEO protégées, les URLs, les données et intégrations protégées, ainsi que les règles VIP déjà consignées.
- Tous les travaux restent sur la branche dédiée. Aucun merge, aucun déploiement et aucune modification de `main` ou de la production sans autorisation explicite.

### État / prochaine action
- Cette exigence est approuvée par le propriétaire.
- Prochaine action de refonte : reprendre la phase A déjà proposée dans le rapport d'audit, sans confondre le présent engagement de livraison avec une autorisation de merge ou de déploiement.
- La campagne comparative finale ne démarrera qu'après la fin de toutes les modifications de la refonte ; la baseline « avant » doit rester conservée entre-temps.


---

## 19. Session du 10 décembre 2026 — premier benchmark SERP et pages concurrentes promotionnelles

### Reprise et état de la branche
- Roadmap relue depuis la branche active.
- Branche : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 : ouverte, en brouillon, non fusionnée ; base `main`.
- SHA avant cette documentation : `67a106364b83b9d3de75ba9b1ea8c37c62e9709f`.
- Workflow #2233 / run ID `48569152811` : terminé avec succès sur ce SHA. Ce statut ne valide pas le rendu concurrentiel ni les captures de cette session.
- Aucun merge, aucun déploiement, aucune modification de `main` ou de la production.

### Périmètre exécuté
- Captures Google mobile 390 px pour les requêtes FR `code promo linebet`, FR `code promo 888starz`, EN `1xbet promo code` et AR `برومو كود melbet`, avec paramètres de localisation Sénégal.
- Pages concurrentes extraites et capturées : SportyTrader/Linebet, TopMercato/1xBet, Bookmakers.sn/MelBet, SportyTrader/888Starz.
- Pages BTTSPredict extraites : Linebet FR, 1xBet EN, MelBet AR, 888Starz FR.
- Rapport détaillé ajouté : `AUDIT_CONCURRENTIEL_PROMO_2026-12-10.md`.
- Les URL de captures temporaires, les observations et les limites sont consignées dans ce rapport.

### Diagnostic préliminaire
- Les données rapportées par les audits secondaires placent les pages promo principalement vers les positions moyennes 20–26 ; elles doivent être rapprochées de l'export GSC brut avant d'être traitées comme référence opérationnelle.
- Les SERP mobiles capturées montrent des concurrents en haut des résultats ; BTTSPredict n'apparaît pas dans les premiers résultats extraits pour les quatre requêtes observées.
- Les concurrents mettent souvent en avant code + bonus + pays + date de vérification + CTA. Certains ajoutent tableaux par pays, devises et conditions détaillées.
- BTTSPredict affiche déjà les codes partenaires exacts et les CTA dans le HTML des pages inspectées ; les pages contiennent aussi des explications de vérification prudentes, parfois répétées.
- Hypothèse prioritaire : le rang page 2–3 explique une grande partie du zéro clic. Le snippet peut contribuer, mais une amélioration de titre seule ne résoudra pas le déficit de classement.
- Les concurrents affichent des offres et conditions qui n'ont pas été vérifiées indépendamment. Ne pas copier leurs codes, montants, conditions ou affirmations.
- Les pages officielles des opérateurs ont renvoyé un blocage géographique HTTP 203 depuis le proxy de capture. Les captures desktop ont échoué ; le périmètre effectivement obtenu est mobile.
- Les captures ont été générées, mais l'inspection pixel par pixel de chaque image n'a pas pu être réalisée dans cette session. Ne pas déclarer la revue visuelle des captures terminée.

### Garde-fous respectés
- Aucun texte, code, lien affilié, URL, métadonnée, donnée ou composant BTTSPredict n'a été modifié.
- Aucun changement sur les pages SEO protégées.
- Aucun merge, aucun déploiement et aucune modification de production.
- Les observations concurrentielles sont distinguées des faits GSC, des hypothèses et des recommandations.

### Prochaine action unique
- Récupérer l'export GSC brut le plus récent et établir une matrice requête → URL → pays → appareil → impressions → clics → CTR → position avant de formuler toute recommandation éditoriale ou SEO.


---

## 20. Session du 10 décembre 2026 — croisement direct Search Console des pages promotionnelles

### Reprise et vérifications
- Roadmap relue depuis la branche active avant cette session.
- Branche de travail : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 reste la PR de travail identifiée dans cette roadmap ; aucun merge ni déploiement n'a été demandé ni effectué.
- Le fichier de progression et le rapport concurrentiel ont été relus depuis cette branche avant leur mise à jour.
- Source GSC : propriété `sc-domain:bttspredict.com`, via la connexion Search Console déjà disponible dans Windsor.ai.
- Fenêtre demandée : preset glissant `last_28d`, extraction réalisée le 10 décembre 2026.

### Extraction et résultats
- Extraction croisée requête + URL + pays + appareil, avec clics, impressions, CTR et position ; 350 lignes retournées sur les pages filtrées.
- Les agrégats par URL sont conservés comme référence, car les lignes détaillées ne couvrent pas toutes les impressions/clics :
  - `/ar/code-promo-melbet` : 4 clics, 2 855 impressions, CTR 0,14 %, position 25,68.
  - `/code-promo-linebet-senegal` : 0 clic, 386 impressions, position 26,01.
  - `/bonus-888starz` : 0 clic, 297 impressions, position 22,62.
  - `/en/code-promo-1xbet` : 0 clic, 203 impressions, position 26,41.
- Linebet : `code promo linebet` = 280 impressions détaillées, position pondérée 25,2 ; Sénégal = 287 impressions ; mobile = 347.
- 1xBet : `1xbet promo code` = 46 impressions, position 15,8 ; pays les plus représentés dans les lignes détaillées : Cambodge 44, Sri Lanka 19, Myanmar 16, Zambie 11, Bangladesh 10 ; mobile = 147.
- MelBet AR : requête `برومو كود melbet` = 581 impressions, position 27,8 ; pays principaux : Maroc 834, Égypte 801, Algérie 354 ; mobile = 1 741.
- 888Starz : `code promo 888starz` = 173 impressions, position 20,7 ; Côte d'Ivoire = 60, Sénégal = 40, France = 41 ; mobile = 182.
- Les ventilations détaillées sont partielles par rapport aux agrégats URL (écart impressions : Linebet 23, 1xBet 8, MelBet 17, 888Starz 22). Les clics MelBet visibles dans les lignes détaillées sont 2 contre 4 dans l'agrégat. Aucun ajustement artificiel.

### Diagnostic actualisé
1. Linebet : demande sénégalaise réelle, essentiellement mobile ; problème principal observé = position autour de 25 sur la requête exacte.
2. 1xBet : exposition internationale diffuse, pas de preuve que la page EN soit principalement sénégalaise ; séparer requêtes principales et longues traînes « free bet ».
3. MelBet AR : page arabe régionale MENA, avec Maroc/Égypte/Algérie en tête ; ne pas la traiter comme une page ciblée Sénégal.
4. 888Starz : demande répartie notamment entre Côte d'Ivoire, France et Sénégal ; requête exacte autour de la position 21.
5. Pour les quatre pages, les positions 20–26 constituent un obstacle important au CTR ; un simple changement de snippet ne suffira probablement pas.

### Décisions et garde-fous
- Aucun contenu ni code du site modifié pendant cette session.
- Aucune page protégée touchée.
- Aucun lien affilié, code partenaire, URL, métadonnée, flux, intégration ou donnée modifié.
- Aucun merge, push sur `main` ou déploiement.
- Les chiffres de l'export ZIP précédent et ceux du preset glissant `last_28d` ne sont pas fusionnés.
- Le rapport concurrentiel reçoit le détail de la matrice et ses limites dans son addendum §10.

### État de reprise
- **Dernière phase active :** audit concurrentiel et SEO des pages promotionnelles.
- **Dernière tâche terminée :** extraction directe GSC et croisement des quatre pages prioritaires.
- **Tâche exacte à reprendre :** établir un plan d'optimisation SEO/éditorial page par page, avec sources vérifiables pour les offres et conditions ; ne modifier aucun contenu avant présentation et validation.
- **Branche / PR :** `refonte/promo-direction-artistique-2026-12-10` / PR #181 draft selon le dernier état documenté.
- **État CI :** non vérifié dans cette session ; ne pas déclarer les tests verts.
- **Routes couvertes :** Linebet FR, 1xBet EN, MelBet AR, 888Starz FR ; analyse GSC, pas d'inspection visuelle nouvelle.
- **Tests exécutés :** aucun test de code, aucun build.
- **Défauts/blocages ouverts :** limites de couverture des lignes détaillées du connecteur ; preuves actuelles des bonus/conditions opérateurs non vérifiées.
- **Prochaine action unique :** préparer les recommandations SEO/éditoriales sourcées pour les quatre pages, sans édition avant validation.
- **Autorisation merge/deploy :** non.


---

## 21. Session du 10 décembre 2026 — recommandations SEO/éditoriales des quatre pages promo

### Reprise et vérifications
- Roadmap relue depuis la branche active avant le travail.
- Branche confirmée : `refonte/promo-direction-artistique-2026-12-10`.
- La tâche laissée en §20 était la préparation de recommandations sourcées page par page, sans édition des pages.
- Aucun contenu applicatif, URL, metadata, lien affilié ou code partenaire n'a été modifié.

### Travail terminé
- Nouveau document créé : `docs/SEO_PROMO_RECOMMENDATIONS_2026-12-10.md`.
- Recommandations détaillées pour Linebet FR, 888Starz FR, 1xBet EN et MelBet AR.
- Chaque fiche inclut les données GSC directes, l'intention dominante, l'angle éditorial, une structure transactionnelle, les garde-fous et les recommandations title/meta à soumettre à validation.
- Priorité de travail proposée : Linebet, 888Starz, 1xBet, MelBet. Cet ordre est opérationnel et ne promet aucun résultat de classement.
- Règle commune : code partenaire et offre doivent être séparés ; ne pas présenter une promotion comme vérifiée sans preuve spécifique, actuelle et applicable au pays.
- Sources officielles vérifiées :
  - Linebet : page officielle de règles de bonus trouvée, mais lecture bloquée par la barrière anti-bot ; le code VISION221 et les avantages annoncés n'ont pas pu être confirmés.
  - 1xBet : règles officielles consultées ; les codes sont soumis aux instructions de chaque offre et les promotions peuvent changer. vipbtts n'est pas confirmé par cette source.
  - MelBet : conditions officielles consultées ; elles signalent notamment des restrictions possibles selon le pays, le compte, la méthode de paiement et l'offre. Bttswin n'est pas confirmé.
  - 888Starz : conditions officielles consultées ; elles signalent des conditions spécifiques et des restrictions géographiques/individuelles. btts221 n'est pas confirmé.
  - Google Search Central : documentation sur le contenu utile et le SEO Starter Guide intégrés comme critères de qualité.
- Les limites de preuve et les liens sources sont consignés dans le nouveau document.

### Garde-fous
- Les quatre pages restent intactes : aucune réécriture ni modification metadata.
- Les cinq pages SEO protégées restent intactes.
- Codes conservés : VISION221, vipbtts, Bttswin, btts221.
- Aucun changement sur `main`, aucune fusion et aucun déploiement.
- Les recommandations attendent la validation du propriétaire avant toute édition.

### État de reprise
- **Tâche précédente terminée :** recommandations SEO/éditoriales sourcées des quatre pages.
- **Document de référence :** `docs/SEO_PROMO_RECOMMENDATIONS_2026-12-10.md`.
- **Tests/build :** aucun test applicatif ni build exécuté, car seuls des documents ont été ajoutés.
- **CI :** à vérifier sur le commit documentaire ; aucun statut vert ne doit être annoncé sans run réussi.
- **Prochaine étape :** attendre la validation du propriétaire sur le plan avant toute modification éditoriale des pages.
- **Autorisation merge/deploy :** non.


---

## 22. Session du 10 décembre 2026 — inspection visuelle initiale complète et feu vert éditorial

### Autorisation reçue
Le propriétaire autorise les corrections éditoriales après inspection visuelle de chaque page et de chaque langue, puis exige de nouvelles captures et une seconde inspection visuelle des corrections.

### Vérification de reprise
- Roadmap relue sur la branche active.
- Branche : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 toujours ouverte en brouillon.
- Aucun changement de `main`, aucun merge ni déploiement.
- Le run visuel #5 est attaché au commit source `10e09f2a48c4356f3647f65bdeb9ccc3a3957192`. Les commits depuis ce run sont documentaires uniquement ; aucune source applicative n'a changé depuis les captures.

### Inspection visuelle initiale effectuée
- Artefact #5 récupéré et extrait : `bttspredict-visual-audit-run-5.zip`.
- Manifeste : 186 routes capturées, 186 mobiles à 390 px et 186 desktops à 1440 px, soit 372 captures.
- Répartition : 97 FR, 84 EN, 5 AR/RTL.
- Toutes les 186 routes ont été couvertes dans les planches de contact mobiles et desktop, ainsi que dans les planches pleine page. Les principales pages promotionnelles ont également été ouvertes individuellement à pleine résolution.
- 0 échec de capture, 0 erreur console consignée, statut 200 dans l'environnement de prévisualisation pour les routes du manifeste.
- Écart important à réconcilier : la description de PR mentionne 931 pages HTML, mais le manifeste du run #5 en atteste 186. Ne pas annoncer une couverture de 931 tant qu'un nouveau build ne le confirme pas.

### Rapport
- Créé : `docs/VISUAL_AUDIT_INITIAL_2026-12-10.md`.
- Constat principal : pages promo trop longues et répétitives, allégations de bonus/300 %/cashback/bonus hebdomadaires/portée mondiale insuffisamment étayées pour les codes précis, FAQ trop longues et parfois redondantes, dates générées pouvant suggérer une vérification récente non effectuée, panneau de consentement masquant une partie du contenu mobile.
- La base graphique sombre est cohérente ; les problèmes prioritaires sont la hiérarchie, la densité, la longueur et la fiabilité éditoriale, pas une simple recoloration.
- La page d'accueil desktop présente un grand vide lorsque le flux de matchs est vide ; noter seulement, car les routes `/` et `/en` sont protégées.

### Périmètre éditorial
- 17 routes promo dans l'export : six FR, six EN et cinq AR.
- Préserver les codes exacts : `VISION221`, `vipbtts`, `Bttswin`, `btts221`.
- Réviser les variantes localisées des quatre partenaires ; distinguer code partenaire, lien affilié, APK et activation de l'offre.
- Supprimer les avantages chiffrés ou promesses de portée internationale non vérifiés pour le code exact et le pays/compte.
- Réduire les répétitions, FAQ, tableaux d'avantages non confirmés et dates générées qui ne représentent pas une vérification éditoriale réelle.
- Conserver routes, canoniques, hreflang, données structurées cohérentes et liens affiliés, sous réserve des corrections éditoriales nécessaires.
- Ne pas modifier les cinq pages SEO protégées, même si des observations visuelles y figurent.

### Séquence obligatoire
1. Inspection visuelle initiale (faite pour les 186 routes exportées).
2. Corrections éditoriales des variantes promo publiées.
3. Build/tests et contrôle des routes, SEO, codes, liens et structured data.
4. Nouvelles captures complètes de toutes les routes exportées sur mobile et desktop ; ajouter tablette si le pipeline est adapté.
5. Réinspection visuelle de chaque route et chaque langue, avec ouverture individuelle des pages promo corrigées.
6. Rapport final avec les preuves et les limites.
7. Aucun merge ni déploiement sans autorisation distincte.

### État de reprise
- Inspection initiale : terminée.
- Corrections éditoriales : autorisées, à exécuter.
- Captures après correction : à produire.
- Inspection après correction : à exécuter après captures.
- Tests/build/CI : non exécutés pendant cette session ; aucun statut vert à annoncer.
- Prochaine tâche : corriger les composants éditoriaux partagés des pages promotionnelles et leurs métadonnées localisées, sans toucher aux pages protégées.


---

## 23. Session du 10 décembre 2026 — corrections éditoriales des pages promo et pipeline de recontrôle

### Couverture corrigée
- Le périmètre comprend 20 routes liées aux promotions : 17 pages partenaires (6 FR, 6 EN, 5 AR), deux hubs (`/codes-promo`, `/en/promo-codes`) et la route historique de redirection `/linebet-promo-code`.
- Les hubs FR/EN ont été inclus après inspection individuelle : leurs cartes reprenaient aussi des promesses de bonus non confirmées.

### Corrections éditoriales effectuées sur la branche
- Les copies FR/EN/AR de 1xBet, Linebet, Melbet et 888Starz distinguent désormais le code partenaire de l'offre opérateur.
- Retrait des affirmations positives non prouvées sur bonus 300 %, cashback, bonus hebdomadaires et disponibilité mondiale/internationale.
- Les textes indiquent que l'acceptation, l'offre associée et l'éligibilité par pays/compte ne sont pas confirmées indépendamment.
- Les étapes d'utilisation sont conditionnelles : saisir le code seulement si l'opérateur affiche un champ prévu à cet effet ; vérifier son acceptation et lire les conditions avant tout dépôt.
- FAQ ramenées à quatre questions utiles par bookmaker et langue, sans prétendre qu'un bonus est garanti.
- Le code exact reste inchangé : `vipbtts`, `VISION221`, `Bttswin`, `btts221`.
- Les hubs FR/EN ne présentent plus les bonus annoncés comme des avantages acquis ; les CTA invitent à consulter l'opérateur et vérifier le code.
- La route historique `/linebet-promo-code` a été neutralisée sur son texte de secours ; elle conserve sa redirection/canonical existante.
- Le composant de statut partagé distingue code, activation et conditions, avec lien vers les règles officielles disponibles.
- Les blocs de vérification redondants ont été retirés des pages promo ; les composants historiques non utilisés ont été neutralisés pour ne pas conserver d'affirmations trompeuses dans le code source.
- Les dates calculées automatiquement ont été retirées des métadonnées `dateModified` des pages promo/hubs concernées ; ne pas simuler une vérification éditoriale par la date du jour.
- Divulgation affiliée 888Starz conservée et clarifiée dans les trois langues.
- Les routes, canoniques, alternates/hreflang et liens affiliés existants ont été préservés autant que possible ; aucun des cinq chemins SEO protégés n'a été modifié.

### Tests et pipeline de captures
- Les tests ciblés ont été adaptés au nouveau contenu factuel et aux nouvelles sections compactes.
- Échecs observés sur un premier run de tests : assertions obsolètes qui attendaient les anciennes promesses 300 %, tableaux d'avantages et anciennes formulations ; corrections des tests effectuées. Un second run est en cours ; aucun statut vert n'est encore confirmé.
- Le pipeline visuel a été étendu à trois formats : mobile 390×844, tablette 768×1024, desktop 1440×900.
- Chaque route est capturée en pleine page. Le manifeste contrôle HTTP 200, `lang`, RTL arabe, erreurs console/page et débordement horizontal.
- Des planches top-fold et pleine page sont générées par viewport pour faciliter l'inspection de toutes les routes.
- Le workflow est déclenché par les changements source/script et annule les captures obsolètes pour éviter les campagnes concurrentes.

### Sécurité
- Branche dédiée uniquement : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 reste en brouillon.
- Les runs PR affichent les jobs `deploy` en `skipped` sur cette branche ; aucun déploiement de production n'a été lancé.
- Aucun merge, aucune modification de `main`, aucune modification des cinq pages SEO protégées.

### État actuel
- Inspection initiale : terminée sur les 186 routes du build de référence, 372 captures mobile/desktop.
- Corrections éditoriales : effectuées sur les 20 routes promo liées.
- Nouvelles captures mobile/tablette/desktop : run visuel en cours sur le dernier commit de correction.
- Réinspection visuelle après correction : à faire après la fin du run et l'examen des nouveaux artefacts.
- Tests/lint/typecheck/build : en cours via GitHub Actions ; attendre les résultats.
- Prochaine étape : récupérer le dernier artefact, inspecter les planches de toutes les routes/langues, ouvrir individuellement les pages promo corrigées, corriger tout défaut constaté, puis relancer captures et tests si nécessaire.
- Autorisation merge/deploy : non.


---

## 17. Session du 10 décembre 2026 — reprise effective de la refonte artistique

### Reprise et preuves
- Roadmap relue sur la branche active ; PR #181 toujours ouverte, en brouillon, non fusionnée.
- SHA avant ce lot : `fc392f970d3ea6325ecc81b2642a31a8ea5408ed`.
- Artefact visuel #16425363092 récupéré et décompressé : manifeste de 186 routes, 558 captures (mobile 390, tablette 768, desktop 1440), répartition FR 98 / EN 83 / AR 5.
- Le manifeste signale 9 anomalies sur le SHA de référence : 3 erreurs console pour le match Paris FC–Marseille en FR/EN (chaque langue sur les trois viewports) et 3 écarts `html lang` sur `/maintenance` (langue EN au lieu de FR). Ces défauts restent à corriger.
- Inspection visuelle réelle effectuée sur l'accueil desktop/mobile, le hub promo, plusieurs pages partenaires FR/EN/AR, BTTS du jour, compétitions et VIP. Le hub promo était trop proche d'une page éditoriale longue ; l'accueil masque ses cartes MatchCenter lorsque le reveal IntersectionObserver ne les révèle pas pendant la capture.

### Modifications réalisées sur la branche
- `src/app/codes-promo/page.tsx` : structure visuelle du hub réorganisée en répertoire de partenaires, sans modifier les métadonnées, canonicals, liens affiliés, codes ni données structurées.
- `src/components/bttsbet/PromoHub.module.css` : nouvelle composition premium graphite/glacier, hero compact, panneau de repère, cartes partenaires, CTA, grilles responsive, focus et reduced-motion.
- `src/app/art-2026.css` : garde-fou de visibilité pour que les cartes `.pcv2` du MatchCenter ne restent jamais à opacity 0 si l'IntersectionObserver ne se déclenche pas.
- Commits : `16375fe2ba47853a6f7a4903761e1d4225e04a11`, `1ef3372229edcc842cec7a0e78ce3a511c207c8a`, `e0c1d6a706c4eabf0b3adc4b28c27bca04ca5235`, `a3517378aed19932e6ca8f540f0b28b28e2718a7`.

### Validation
- Le build de référence `fc392f9` avait terminé avec succès ; son contrôle visuel avait échoué sur les 9 anomalies listées ci-dessus.
- Premier test PR après la refonte du hub : 928 tests réussis, 1 échec dans `promo-hub-professional-design.test.ts`, causé par des tokens CSS attendus (`var(--at-bg)`, `var(--at-accent)`) retirés lors du remplacement de la feuille. Ces tokens et le format de grille attendu ont été rétablis dans le commit `a3517378`.
- Au moment de cette mise à jour, les nouveaux workflows Build & Deploy (run `48605483977`) et Visual preview (run `48605465792`) sur `a3517378` sont en attente. Aucun résultat vert n'est revendiqué.
- Le job de déploiement est ignoré pour la branche PR ; aucun merge, aucun push sur `main`, aucun déploiement de production.

### État exact / reprise
- Premier lot de direction artistique livré : hub `/codes-promo` et correction de visibilité des cartes de l'accueil.
- Refonte artistique complète : **non terminée**. Les autres familles (accueil complet, pronostics, résultats/statistiques, compétitions, fiches match, VIP, pages légales et cohérence EN/AR/RTL) restent à traiter et à contrôler.
- Prochaine action : attendre et lire les checks sur le SHA courant, récupérer le nouvel artefact visuel, vérifier le rendu corrigé du hub et des cartes MatchCenter, puis poursuivre les familles de pages dans l'ordre de la roadmap.
- Pages SEO protégées : aucune modification intentionnelle de contenu ou de signaux SEO ; contrôle de non-régression à refaire avant clôture.
- Autorisation merge/deploy : non.


---

## 24. Session de reprise — design system global, identité, VIP et validation automatisée

### Changements réalisés sur la branche dédiée
- tests/promo-seo-titles.test.ts : le garde-fou promo distingue désormais les avantages annoncés des garanties d'activation. Les textes peuvent mentionner les avantages approuvés, mais doivent conserver les réserves sur l'acceptation du code, l'éligibilité et les conditions. Aucune promesse de disponibilité mondiale n'est autorisée.
- src/app/art-2026.css : ajout d'un pont de tokens pour que les composants hérités utilisent la palette Glacier Data au lieu de conserver des accents teal/or divergents.
- src/app/art-2026.css : harmonisation visuelle VIP avec graphite et lavande fonctionnelle, réduction des effets dorés décoratifs, focus visible et respect de prefers-reduced-motion.
- src/components/bttsbet/BrandMark.tsx : symbole SVG simplifié (deux buts et ballon central), bleu glacier/lavande, sans dépendance externe.
- src/app/art-2026.css : animation légère du ballon avec désactivation automatique lorsque prefers-reduced-motion est activé.
- tests/glacier-data-identity.test.ts : tests de cohérence du symbole, de l'animation, du thème VIP et des tokens.
- scripts/visual-audit-all-pages.mjs : les messages d'erreurs navigateur complets sont désormais consignés dans le manifeste au lieu d'un simple compteur.
- .github/workflows/visual-preview.yml : le pipeline visuel exécute désormais les tests Vitest, les tests Python, ESLint, TypeScript et le build avant de lancer les captures. Les changements sous tests/** déclenchent aussi ce pipeline.

### Validation réelle
- Run 48610850002 sur un commit intermédiaire : tests applicatifs, tests Python et lint réussis ; TypeScript échoué uniquement à cause de deux regex de test utilisant le flag /s, non disponible avec la cible TypeScript du projet. Aucun build ni aucune capture n'ont été exécutés après cet échec.
- Correctif appliqué aux regex dans tests/glacier-data-identity.test.ts.
- Run 48611677880 sur le commit aced5e1bab9ab808ff8c802855f08294f3a8ef8f :
  - npm test : succès.
  - tests Python : succès.
  - npm run lint : succès.
  - npx tsc --noEmit : succès.
  - npm run build : succès.
  - installation Playwright/Chromium : succès.
  - serveur local : succès.
  - captures exhaustives : en cours au moment de cette mise à jour.
- Run intermédiaire 48607137940, artefact 16435249014 : 140 routes sur 186 et 420 captures sur 558 ; 27 anomalies consignées. Cet artefact est incomplet et ne constitue pas une preuve finale. Il ne doit pas être livré comme ZIP comparatif final.
- Baseline avant vérifiée : /mnt/data/BTTSPredict-visual-before.zip, 186 routes, 558 captures, 3 viewports, manifeste complet.

### Prochaine tâche obligatoire
1. Terminer le run 48611677880 et récupérer l'artefact de son SHA exact.
2. Vérifier dans le manifeste 186 routes et 558 captures valides, plus les planches de contact.
3. Examiner les erreurs de navigateur détaillées et les écarts lang/RTL sans modifier les cinq pages SEO protégées sans autorisation.
4. Inspecter les captures représentatives et les familles de pages, comparer les rendus avec la baseline et corriger les défauts bloquants/importants.
5. Relancer tests et captures après toute correction de code.
6. Ne créer le ZIP comparatif qu'après une campagne complète, une inspection visuelle suffisante et une vérification d'intégrité de l'archive.

### État de la refonte globale
- Les changements de cette session améliorent les tokens transversaux, l'identité SVG, le VIP et le pipeline qualité ; ils ne signifient pas que toutes les familles de pages ont déjà été inspectées ou que la refonte complète est close.
- Les grandes familles à valider restent : accueil, pronostics, fiches match, compétitions, résultats/statistiques/historique, VIP, pages éditoriales/légales et toutes les variantes FR/EN/AR/RTL.
- Les cinq pages SEO protégées restent protégées ; les expressions Plateforme N°1 Mondiale et BTTS & Over 2.5 Master doivent rester intactes.
- PR #181 reste en brouillon. Aucun merge, aucun déploiement, aucun changement de main ou de production.

---

## 25. Session du 10 décembre 2026 — correction des fiches match, visibilité des cotes et audit visuel exploitable

### Reprise et garde-fous
- Roadmap relue avant intervention ; travail poursuivi uniquement sur `refonte/promo-direction-artistique-2026-12-10` / PR #181.
- `main`, production et les cinq pages SEO protégées n'ont pas été modifiées. Aucun merge ni déploiement.
- Dernier SHA applicatif poussé : `fc6b65c11cb4ebf13e0f70b6befeb1fe2fc6a673`.

### Corrections applicatives
- `src/lib/teamLogoOverrides.ts` : ajout d'un remplacement ciblé pour le logo ESPN invalide de Marseille (ID 131298 vers le logo Marseille 176).
- `src/lib/matchPageLogos.ts` et `src/app/match/[slug]/page.tsx` : résolution des logos appliquée à toutes les fiches match, y compris EN, au lieu de deux seuls slugs FR.
- `src/components/bttsbet/PredictionCardV2.tsx` : ajout d'une rangée de cotes visible dans la carte lorsqu'une source fournit réellement les valeurs 1/N/2 et Over 2.5 ; les valeurs absentes restent masquées. Les cotes ne sont plus enfouies uniquement dans le panneau d'analyse.
- Le CTA de fiche est désormais un bouton visible et explicite (« Fiche du match » / « Match details » / traduction arabe), avec état focus accessible.
- `src/app/art-2026.css` : style compact de la rangée de cotes, alignement RTL conservé par une zone numérique LTR.
- `tests/art-system.test.ts` : garde-fou sur la présence et l'emplacement visible de la rangée de cotes.

### Audit visuel corrigé
- `scripts/visual-audit-all-pages.mjs` : journalisation des réponses HTTP 4xx/5xx et des requêtes échouées avec URL et type de ressource, en plus des erreurs console.
- Les captures des 186 routes sont désormais faites avec un consentement de test enregistré et analytics désactivé afin que le panneau cookie ne masque pas le contenu et qu'aucun appel Google Analytics externe ne pollue les erreurs réseau.
- Trois captures dédiées du panneau de consentement sont produites séparément (mobile, tablette, desktop) pour contrôler quand même son rendu.
- La page système `/maintenance` est correctement classée comme document anglais principal avec sections FR et AR ; son `lang=en` n'est pas une anomalie.
- `.github/workflows/visual-preview.yml` applique désormais `scripts/fix-html-lang.mjs out` après le build, comme le pipeline de déploiement, avant les captures EN/AR.

### Inspection visuelle effectuée sur le précédent artefact
- Artefact complet `16437297607` : 186 routes, 558 captures, 60 planches de contact.
- Les dix planches de contact mobile ont été ouvertes ; inspection pleine résolution effectuée sur accueil, hub promo, fiche match Paris FC–Marseille, BTTS du jour, VIP desktop/mobile et page promo Linebet arabe.
- Défauts confirmés : logo Marseille cassé sur la fiche match ; consentement qui recouvre une partie du contenu en navigation réelle ; densité éditoriale encore élevée sur certaines pages longues. La rangée de cotes était uniquement dans le panneau d'analyse, d'où la correction.
- Le panneau de consentement reste une interface réelle à examiner séparément ; les captures de contenu sans overlay ne remplacent pas cette vérification.
- L'inspection des planches permet le tri global mais ne remplace pas l'ouverture individuelle de toutes les captures pleine page. La revue page par page reste à achever.

### Validation en cours
- Run visuel actuel : `48618357998` (run #58), commit `fc6b65c11cb4ebf13e0f70b6befeb1fe2fc6a673`.
- Au dernier contrôle, le run #58 était encore sur l'installation des dépendances ; tests applicatifs, Python, lint, TypeScript, build, correction `lang`/RTL et captures n'avaient pas encore commencé. Attendre sa conclusion avant toute déclaration de réussite.
- Les runs précédents #51 à #54 sont échoués ou annulés ; aucun statut final n'est revendiqué pour le nouveau lot tant que le run #55 n'a pas terminé.

### Tâches restantes obligatoires
1. Attendre la fin du run #55 ; corriger tout échec de tests/build/capture avant d'examiner l'artefact.
2. Récupérer et vérifier l'artefact du SHA exact ; contrôler 186 routes, 558 captures, 60 planches et les 3 captures consentement.
3. Lire chaque URL de ressource en erreur et corriger les 404/échecs réels ; ne pas masquer les erreurs dans le script.
4. Ouvrir les nouvelles captures pleine page sans overlay, inspecter le rendu et comparer aux captures avant ; ouvrir aussi les captures consentement séparées.
5. Examiner individuellement les routes et langues restantes, notamment résultats/statistiques, pages légales, compétitions, pages EN/AR et VIP.
6. Poursuivre les corrections graphiques/éditoriales par famille, en préservant les cinq pages SEO protégées et les slogans de marque.
7. Relancer tests et captures après toute correction, puis constituer le ZIP avant/après vérifié et le rapport final.
8. Garder PR #181 en brouillon ; attendre une autorisation séparée avant tout merge ou déploiement.

### État
- Refonte globale : NON TERMINÉE.
- Lot logos/cotes/outillage audit : implémenté, validation CI et inspection après correction en attente.
- Autorisation merge/deploy : non.

---

## 26. Session du 10 décembre 2026 — audit ciblé 888Starz et correction de la hiérarchie mobile

### Constat visuel confirmé
- Artefact du run #58 ouvert et examiné : la capture mobile de `/bonus-888starz` montre bien le bloc code et les CTA avant le H1. Le titre apparaît beaucoup trop bas dans le premier écran.
- Cause trouvée dans `src/components/bttsbet/Star888PromoClient.tsx` : les deux colonnes du hero utilisent des ordres mobiles inversés (`order-2` pour le titre, `order-1` pour le code). Le desktop affiche le titre à gauche et le code à droite, mais le mobile affiche le code en premier.
- Le défaut concerne le composant partagé 888Starz : il touche les routes principales FR/EN/AR et la variante tutoriel 888Starz btts221.

### Corrections poussées sur la branche
- Inversion des ordres mobiles uniquement : le bloc titre/intro passe avant le bloc code/CTA sur petit écran ; l'ordre desktop reste inchangé.
- Les statuts 888Starz FR/EN/AR ne présentent plus « bonus jusqu'à 300 % », cashback ou bonus hebdomadaires comme avantages disponibles. Ils distinguent le code partenaire présenté par BTTSPredict de l'activation et de toute offre non confirmées.
- Les cartes de repères 888Starz affichent maintenant le code, la vérification de l'acceptation et la dépendance des conditions au pays/compte.
- Le composant partagé des pages partenaires localisées 1xBet/Linebet/Melbet/888Starz a été harmonisé : les statuts et repères ne promettent plus de bonus/cashback non vérifiés.
- Tests ajoutés/modifiés pour la hiérarchie mobile 888Starz et l'absence d'affirmations d'offres non confirmées.
- Commits applicatifs/tests : `de3743b4825f43e5969716d4407e36af3e32a976`, `5511dc4cb68f13b82e397fd7bbc1a78e980d2ca1`, `1e70969a55ed289287245a4f91570487f5619bf3`, `1d27626fde423deef5a7a2c988dc400fe4243004`.

### Validation en cours
- Run visuel #62 : `48627734555`, SHA `1d27626fde423deef5a7a2c988dc400fe4243004`.
- Build & Deploy PR #2319 : `48627743928`, même SHA. Vérifier que le job de déploiement reste ignoré pour cette branche.
- Aucun statut final n'est encore revendiqué pour ces changements.
- Le run #58 a bien produit 558 captures, mais a échoué sur des requêtes internes `net::ERR_ABORTED` déclenchées lors de la navigation/capture ; ce résultat ne permet pas de déclarer le contrôle réseau vert.

### Prochaines étapes obligatoires
1. Attendre les runs #62 et #2319 ; vérifier tests, lint, TypeScript, build et que deploy est `skipped`.
2. Récupérer le nouvel artefact #62 ; ouvrir individuellement les pages 888Starz FR/EN/AR, la variante btts221, puis Linebet, 1xBet et Melbet en mobile/tablette/desktop.
3. Confirmer visuellement que le H1 888Starz est le premier élément éditorial du hero mobile et que le code/CTA suit immédiatement.
4. Vérifier les titles/descriptions, canonical/hreflang, JSON-LD, liens affiliés, codes exacts et contenu rendu dans le HTML exporté pour les 20 routes promo.
5. Corriger les défauts réels, sans supprimer ni masquer les erreurs réseau utiles ; le script doit ignorer uniquement les aborts de navigation explicitement attendus, pas les vraies erreurs de ressources.
6. La refonte artistique globale reste NON TERMINÉE : les autres familles de pages (accueil, pronostics, fiches match, compétitions, résultats/statistiques/historique, VIP, pages légales et langues) doivent toujours être inspectées et corrigées.
7. PR #181 reste en brouillon. Aucun merge, aucun changement sur `main`, aucun déploiement de production sans autorisation distincte.


### Complément SEO 888Starz — distinction code partenaire / tutoriel
- L'URL `/bonus-888starz` conserve son intention « code promo 888Starz btts221 ».
- L'URL existante `/bonus-888starz-btts221` conserve sa route et son canonical, mais son title/H1 devient un vrai angle tutoriel (« Tutoriel 888Starz : comment saisir le code btts221 »), distinct de la page principale.
- Les métadonnées EN/AR et le headline Article JSON-LD localisés sont alignés sur cette intention tutoriel.
- Aucun changement de route, canonical ou hreflang n'a été demandé.
- Tests de distinction ajoutés. Commits : `ad8e3cb4414c33a68f4543b9a83d14f92691cfc1`, `c2cd610dd2a06f4b392ee2213774f57d044e3cd2`, `564b1ecaa11fac645adcdee084103c92a5bba4b7`, `c0092b6ce46d42e9ca7a35063f9965b1ff015108`.
- Le run visuel #62 a été annulé par les nouveaux commits successifs ; la campagne finale actuellement attendue est le run `48628091827` (visuel) et le build PR `48628096940`, SHA `c0092b6ce46d42e9ca7a35063f9965b1ff015108`.


---

## 28. Instruction propriétaire du 10 décembre 2026 — audit prioritaire des pages à trafic et vérité des offres partenaires

### Périmètre visuel autorisé sur les pages SEO protégées
- Instruction explicite du propriétaire : réaliser un audit visuel sérieux des pages les plus visitées et refaire leur design ainsi que leur hiérarchie visuelle.
- Les cinq pages historiquement protégées peuvent recevoir une refonte strictement visuelle : structure de présentation, hiérarchie, hero, composants, cartes, typographie, espacements, contrastes, navigation visuelle, responsive mobile/tablette/desktop.
- Interdictions inchangées sur ces cinq pages : ne pas modifier les URL, titles SEO, H1 textuels, meta descriptions, contenu éditorial stratégique/classé, canonical, hreflang, JSON-LD, redirections, liens SEO critiques ni fonctionnalités/données. Le texte existant peut être déplacé visuellement, jamais réécrit ou supprimé dans ce périmètre.
- Pages protégées : `/en/btts-and-over-2-5-predictions-today`, `/en`, `/en/over-2-5/predictions/today`, `/`, `/en/ai-correct-score-predictions`.
- Priorisation issue de l'export GSC 4–31 octobre 2026 : EN BTTS+Over 2.5 (333 clics), EN accueil (281), EN Over 2.5 (279), accueil FR (96), puis pages FR BTTS du jour (23) et Over 2.5 du jour (16). 90,2 % des clics de l'export viennent du mobile.
- Chaque audit doit inclure captures réelles à 390 px mobile, 768 px tablette et 1440 px desktop, inspection pleine page, défauts de hiérarchie/lisibilité/densité/CTA, et comparaison avant/après. Les planches de contact seules ne suffisent pas.

### Données commerciales confirmées par le propriétaire — règle obligatoire
- Le propriétaire confirme pour TOUS les bookmakers partenaires concernés (Linebet, 1xBet, Melbet et 888Starz) les avantages suivants : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine.
- Le propriétaire confirme que les codes partenaires sont utilisables dans tous les pays du monde.
- Présenter ces avantages et la portée mondiale comme des affirmations commerciales confirmées par le propriétaire, dans les versions FR/EN/AR. Ne plus les qualifier de non confirmés, hypothétiques, dépendants du pays, ni demander au visiteur de vérifier si le code fonctionne dans son pays.
- Codes exacts à préserver : Linebet `VISION221`, 1xBet `vipbtts`, Melbet `Bttswin`, 888Starz `btts221`.
- Ne pas inventer d'autres montants, avantages, exigences de dépôt, free spins supplémentaires ou conditions chiffrées qui n'ont pas été fournis.
- Les formulations contradictoires actuellement présentes dans `Star888PromoClient.tsx`, `LocalizedPromoClient.tsx`, `PromoValueContent.tsx`, les clients promo dédiés et les tests doivent être corrigées. Les tests ne doivent plus interdire les avantages confirmés par le propriétaire.

### Reprise immédiate
1. Terminer le run visuel #63 (`48628091827`, SHA applicatif `c0092b6ce46d42e9ca7a35063f9965b1ff015108`) et récupérer son artefact complet.
2. Inspecter en pleine résolution les cinq pages protégées et les pages FR/EN à trafic, en mobile/tablette/desktop ; établir les corrections visuelles sans toucher aux textes/SEO gelés.
3. Corriger les messages promotionnels partagés et dédiés pour appliquer uniformément les confirmations du propriétaire aux quatre bookmakers et aux trois langues ; mettre à jour les tests associés.
4. Effectuer un contrôle de diff SEO avant/après sur les cinq pages protégées, puis build, tests et nouvelle campagne visuelle.
5. Poursuivre ensuite l'audit des autres familles de pages selon la priorité de trafic et de conversion.
6. PR #181 reste en brouillon. Aucun merge, aucune modification de `main`, aucun déploiement de production sans autorisation explicite.

---

## 29. Session du 10 décembre 2026 — avantages confirmés appliqués, audit visuel rendu vert et validation SEO

### Reprise et vérifications
- Roadmap relue intégralement depuis `refonte/promo-direction-artistique-2026-12-10` ; point de reprise respecté (dernier commit applicatif `c0092b6`, dernier commit documentaire `46e2b6d`).
- PR #181 vérifiée par API : ouverte, brouillon, head `46e2b6d`, 64 fichiers, aucune fusion. `main` non modifiée.
- Run visuel `48628091827` (run #66, SHA `c0092b6`) : statut « failure » **uniquement** à cause des `net::ERR_ABORTED` internes ; artefact `bttspredict-complete-visual-audit` (249 Mo, 622 fichiers) téléchargé et examiné.
- Analyse du manifest du run #66 : 186 routes, 558 captures, **0 débordement horizontal, 0 erreur console, 0 réponse HTTP ≥ 400, 0 erreur de langue/RTL** ; les 445 « failures » du run ne contenaient que 1294 requêtes `net::ERR_ABORTED` (1260 fetch + 34 script), toutes des annulations de navigation/préfetch.

### Correction du défaut mobile 888Starz — vérifiée visuellement
- Captures pleine résolution du run #66 ouvertes (`bonus-888starz-mobile-full.png`, `bonus-888starz-btts221-mobile-full.png`, variantes EN/AR) : le H1 « Code promo 888Starz btts221 » est bien le premier élément éditorial du hero mobile, suivi du bloc code/CTA (correctif `order-1`/`order-2` confirmé).
- La distinction SEO code partenaire vs tutoriel est visible (title tutoriel distinct, encart de renvoi au-dessus du hero sur la variante btts221).

### Avantages partenaires confirmés par le propriétaire — appliqués uniformément
- Nouvelle règle appliquée dans tout le site : bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine, codes utilisables dans tous les pays du monde — présentés comme affirmations commerciales confirmées, en FR, EN et AR.
- Fichiers réécrits : `promo-faq.ts` (FAQ 4 bookmakers × 3 langues), `PromoValueContent.tsx` (panneau « Avantages partenaires confirmés » + bloc portée mondiale), `LocalizedPromoClient.tsx` (1xBet, Linebet, Melbet), `Star888PromoClient.tsx` (888Starz), clients FR dédiés (`XbetClient`, `LinebetClient` international et Sénégal, `MelbetClient`), hubs `codes-promo` (FR) et `promo-codes` (EN) avec FAQ visibles et JSON-LD alignés, `LinebetInternationalGuide.tsx`, `PromoVerificationGuide.tsx`, sous-titre 888Starz de `PromoCodeSection.tsx`.
- Les 4 codes exacts et la casse restent verrouillés : `VISION221`, `vipbtts`, `Bttswin`, `btts221`. Aucun montant ni condition supplémentaire inventé.
- Tests mis à jour pour exiger les avantages confirmés et re-interdire les formulations de doute (« non confirmé », « disponibilité selon le pays ») : `promo-value-content`, `star888-promo-faq`, `promo-seo-titles`, `promo-verification-guide`, `promo-hubs-and-doublons`, `promo-hub-professional-design`.
- `i18n.ts` (contenant déjà « Offres partenaires confirmées : 300 % worldwide ») n'a pas été modifié ; aucune régression sur les gels.

### Audit visuel rendu vert avec preuve (script corrigé)
- `scripts/visual-audit-all-pages.mjs` : les `net::ERR_ABORTED` sur ressources same-origin (fetch/script/stylesheet/other) sont re-vérifiés par GET HTTP direct après capture ; s'ils répondent 2xx, ils sont démontrés comme aborts de navigation (préfetch annulé à la fermeture du contexte) et comptés séparément (`benignAborts`, visibles dans le manifest).
- Toute autre erreur reste un échec réel : autre code Chromium, URL hors origine, URL re-vérifiée non 2xx, HTTP ≥ 400, erreurs console, overflow, lang/dir.
- Audit local complet après corrections : **186 routes, 558 captures, 0 échec, 1264 aborts bénins vérifiés** (chaque URL a répondu 2xx).

### Refonte visuelle — progression
- Sélection « Non » affirmée sur toutes les cartes de pronostics (`art-2026.css`, `refonte-2026.css`) : pastille neutre bordée au lieu d'un texte grisé qui ressemblait à un état désactivé ; « Oui » conserve sa pastille accent/lavande. Information jamais portée par la couleur seule.
- Inspection pleine résolution (artefact run #66 + build local) des familles : accueil FR/EN, pages du jour BTTS/Over 2.5/combine, fiches match (mobile + desktop), compétitions (index + détail), résultats vérifiés, historique, statistiques, VIP (mobile + desktop), pages légales, hubs et pages promo — rendu cohérent avec la direction artistique noir/graphite, bleu glacier et lavande, navigation mobile inférieure sans recouvrement.
- Les cinq pages SEO protégées : aucune modification de fichier au-delà du CSS partagé ; `git diff 46e2b6d..HEAD` confirme 0 ligne modifiée dans les 8 fichiers `page.tsx` concernés.

### Validation SEO et promotionnelle (script dédié, build local)
- 19 routes promo + 5 pages protégées contrôlées : title/description/canonical présents et uniques, hreflang AR présents, JSON-LD présents, codes exacts par page, liens affiliés (domaines de tracking `lb-aff.com`, `reffpa.com`, `refpa3665.com`, `888ghta.com`) tous en `rel="sponsored nofollow noopener"`, liens « règles officielles » en `rel="noopener noreferrer"` (informationnels, non affiliés).
- Aucune formulation contradictoire dans le HTML exporté ; avantages (300 %, cashback, free spins, portée mondiale) présents sur les 19 routes promo dans les trois langues.
- Titles/canonicals des cinq pages protégées identiques à `tests/fixtures/seo-protected-baseline.json` (contrôle exécuté sur `out/`).
- `npm test` : 938/938 ; Python : 49/49 ; `npm run lint` : 0 erreur ; `npx tsc --noEmit` : succès ; `npm run build` : exit 0 (187 fichiers HTML, 0 JSON-LD invalide, 0 image sans alt).

### Commits de la session
- `6efef3f` feat(promos): avantages confirmés par le propriétaire (300 %, cashback, bonus hebdo, free spins) dans tous les pays
- `95d8c8c` feat(audit+design): classement preuves des aborts ERR_ABORTED et sélection « Non » affirmée
- `15bed4d` chore: retire allowScripts local ajouté par l'environnement d'exécution

### Restant
1. Pousser la branche et attendre les workflows CI (visuel + build PR) jusqu'au résultat final ; vérifier que deploy reste ignoré.
2. Récupérer l'artefact CI et contrôler les captures des pages promo et des pages protégées.
3. Constituer l'archive avant/après (run #66 avant, run post-corrrections après) avec inventaire des routes et contrôle d'intégrité.
- PR #181 reste en brouillon. Aucun merge, aucune modification de `main`, aucun déploiement de production sans autorisation explicite.

---

## 30. Session du 11 décembre 2026 — SEO transactionnel complet des pages promo, fraîcheur honnête et audit metadata précis

### Reprise et état au démarrage
- Branche à `737ee0f` (session 29), les deux workflows CI du SHA `737ee0f` verts (build PR + audit visuel), deploy ignoré.
- Le travail SEO transactionnel de la session précédente était resté non commité localement (module `promo-seo.ts` + 13 fichiers modifiés). Il a été terminé, testé, committé (`f1d5483a`) et poussé au lieu d'être refait.

### Titles/H1 transactionnels — requête exacte, année, code
- Nouveau module `src/lib/promo-seo.ts` (unique source de vérité) : title, meta description et H1 construits par bookmaker × langue × variante (`main`, `senegal`, `tutorial`), avec année dérivée du module de date de build Dakar (`promo-build-date.generated.ts`, généré par `scripts/update-promo-dates.mjs` en prebuild).
- Formules : FR « Code promo {marque} {année} : {code} — bonus de 300 % » ; EN « {Brand} Promo Code {année}: {code} — 300% Bonus » ; AR « برومو كود {marque} {année}: {code} — بونص 300% » ; variante Sénégal distincte ; tutoriel 888Starz distinct.
- Les anciens H1 visibles de vérification (« où le saisir et le vérifier », « comment le vérifier », équivalents EN/AR) ont été remplacés dans `LocalizedPromoClient`, `Star888PromoClient`, `PromoLandingShell` (via `promoSeoH1`) et les clients FR dédiés (`XbetClient`, `LinebetClient` international et Sénégal, `MelbetClient`) : la promesse de la SERP est désormais la même sur la page, pour ne plus perdre le clic entre Google et l'atterrissage.
- Libellé breadcrumb JSON-LD 1xBet harmonisé (« Code promo 1xBet vipbtts »).
- `dateModified` JSON-LD alimenté par la date de build sur toutes les routes promo ; label visible « Mis à jour le 10 décembre 2026 » (FR/EN/AR) ajouté au hero de `PromoLandingShell` et du client 888Starz. La date reste une actualisation éditoriale, jamais une vérification d'offre opérateur (règle verrouillée par test).

### Audit metadata précis (fin des faux positifs)
- `scripts/verify-seo.mjs` distingue désormais les **vrais doublons** de titles (URL canoniques distinctes qui se concurrencent) des **alias volontaires** (même canonical consolidé ; jumeaux 404 `404.html`/`_not-found.html`).
- Résultat sur 187 pages : 187/187 titles, 184/187 descriptions (3 pages volontairement noindex), 0 vrai doublon, alias documentés.
- Contrôle du HTML exporté : titles transactionnels présents FR/EN/AR sur les routes promo, codes exacts, `dateModified`, liens affiliés `rel="sponsored nofollow noopener"`.

### Tests
- Nouveau fichier `tests/promo-seo-transactional.test.ts` (45 verrous) : formules exactes par langue, présence du code et de l'année, longueurs SERP, avantages confirmés sans montants inventés (aucun autre chiffre que 300 %), interdiction des anciens titles de vérification, H1 par langue, fraîcheur honnête, gel des 5 pages protégées (aucun import du module).
- Tests historiques mis à jour sur la nouvelle intention (`promo-seo-titles.test.ts`) : fraîcheur honest-by-design, distinction code/tutoriel via le module, H1 Sénégal via la variante dédiée.
- Suite : **983/983** ; lint 0 erreur ; `tsc --noEmit` succès ; build exit 0.

### Validation CI sur `f1d5483a`
- Build & Deploy PR run `48663527047` : **success**, job `deploy` **skipped**.
- Audit visuel run `48663518429` : **success** — 186 routes, 3 viewports, 558 captures, 0 échec, 0 débordement, 0 erreur console, 0 HTTP ≥ 400, 1292 aborts bénins re-vérifiés.
- Vérification visuelle en pleine résolution : hero Linebet FR (H1 transactionnel + label fraîcheur + code + avantages), 888Starz FR mobile (H1 en premier élément éditorial, défaut mobile confirmé corrigé), Linebet AR (RTL, code isolé LTR, label fraîcheur arabe), accueil FR protégée (direction artistique cohérente, SEO intact).

### Preuves archivées
- `download/btts-seo-refonte-2026-12-11/` : hero avant/après (run #67 vs run #68) des 10 routes promo clés FR/EN/AR, manifestes complets des deux runs, `VERIFICATIONS.txt`, `LISEZMOI.md` avec l'historique des trois points de contrôle (runs #66/#67/#68).
- Artefacts CI complets (249 Mo, 563 fichiers) : runs `48628091827` (c0092b6), `48663518429` (f1d5483a).

### Restant
- Publication : PR #181 toujours en brouillon, aucun merge, aucun changement de `main`, aucun déploiement de production sans autorisation explicite du propriétaire.
- Après publication : suivre l'évolution des impressions/clics des requêtes promo dans la Search Console ; l'année du title se mettra à jour automatiquement à chaque build (aucun entretien manuel).


---

## 11 décembre 2026 — Pages Score exact IA FR/EN

**Branche** : `feat/ai-correct-score-navigation-2026-12-11`  
**PR** : #184 (brouillon) — aucune fusion ni publication à ce stade.

### Travail réalisé
- Ajout du raccourci Score exact IA au menu latéral, au tiroir mobile et à la navigation desktop, avec libellés FR/EN/AR.
- Remplacement du contenu d'indisponibilité sur les pages FR et EN par un flux de pronostics alimenté depuis `public/predictions.json`.
- Réutilisation des objets `ai_extended_markets.exact_score` produits par le pipeline Gemini existant. Aucune prédiction ou probabilité n'est fabriquée par l'interface.
- Filtrage : provenance Gemini versionnée, source de données ESPN, échantillon exact-score ≥ 5, au moins 4 matchs enregistrés par équipe, score au format valide, probabilité dans les bornes du générateur, exclusion des coups d'envoi passés et déduplication par match.
- Affichage des sélections, probabilités indicatives, échantillons, compétition et heure Dakar/GMT en FR/EN/AR.
- Descriptions SEO FR/EN actualisées ; URL, titres, canonicals et hreflang conservés.
- Tests ajoutés pour le filtrage, les doublons, les horaires et la conservation des marchés exact-score dans l'export public.

### État des données au contrôle
- Le flux source du 11 décembre contenait 31 lignes avec un marché exact-score renseigné, correspondant à **16 matchs distincts à venir** à 06:58 GMT.
- Les probabilités affichées sont des estimations du modèle Gemini et ne sont pas présentées comme des probabilités calibrées ou des garanties.
- Le pipeline planifié existant régénère les données et les marchés complémentaires ; la page lit le flux public mis à jour.

### Validation et livraison
- CI PR et déploiement Preview en attente de validation complète au SHA courant.
- Audit visuel mobile/desktop du Preview à effectuer après disponibilité du build.
- Fusion puis publication autorisées uniquement si tests, Python, lint, TypeScript, build et vérifications visuelles sont tous verts.
- Publication strictement **code-only** : aucun rafraîchissement des données, aucune modification d'archives et aucune purge non requise.


---

## 32. Session du 11 décembre 2026 — Audit production après GLM et plan de correction visuelle

### 32.1 État réel de la production vérifié avant toute modification

- SHA de production au démarrage : `3571e2d43c067e542f65ac167d7a80dfd65b0fea`.
- PR #184 : fusionnée (`06c6eccc78ea15ccd9cd8d0d4c9170a112ea3e51)); raccourci Score exact IA ajouté à la navigation et pages FR/EN alimentées depuis le flux public.
- PR #185 : fusionnée (`3571e2d43c067e542f65ac167d7a80dfd65b0fea)); correctif du déploiement code-only autorisant uniquement les shells HTML/RSC des deux pages Score exact, sans ouvrir le transfert des autres pages ou des données.
- Workflow de déploiement #48737875162 : **success**. Tests de régression, tests des gardes d'enrichissement, lint, TypeScript, build statique, allowlist FTP, sauvegarde de rollback, transfert FTP et vérification du site live sont réussis. Étapes de refresh ESPN/Gemini, mise à jour d'historique, commit de données et prune d'archives ignorées conformément au mode code-only.
- Le flux de production `/predictions.json` contient 31 lignes ; 30 lignes passent les critères exact-score du composant ; après déduplication, **16 rencontres à venir distinctes** sont publiables au contrôle de 08:13 UTC. Exemple observé : Stade Laval–Dunkerque, score estimé 1-1, probabilité modèle 48 %, échantillon 5. Ces valeurs proviennent du flux existant et ne doivent pas être recalculées ou inventées par l'interface.
- La capture HTML brute des pages Score exact renvoie encore le placeholder serveur « Chargement des pronostics… » et un compteur initial à zéro. Ce HTML est rendu avant l'exécution du composant client : il ne prouve donc pas à lui seul que le navigateur affiche zéro après hydratation. **Le contrôle navigateur après hydratation et les captures visuelles mobiles/desktop restent obligatoires** avant validation de la correction.
- La capture de référence fournie par le propriétaire (06:58) montre le bloc hero entouré avec trois boutons très hauts et empilés, une bande de métadonnées volumineuse, puis une carte vedette dont le ballon holographique central prend beaucoup de place. Le code de la branche de production comporte déjà une règle mobile en grille (CTA principal sur une ligne, deux secondaires sur la ligne suivante) : vérifier le rendu calculé réel et les éventuelles règles CSS concurrentes au lieu de supposer que cette règle est appliquée.
- Le composant exact-score actuel utilise `grid gap-4 md:grid-cols-2`; chaque `article` n'a pas de contrat explicite `h-full/flex-col`, les zones d'équipes et le pied de carte peuvent grandir selon la longueur des noms/libellés. C'est une cause structurelle plausible des hauteurs irrégulières et débordements rapportés. Elle doit être confirmée par mesures DOM et captures sur les deux langues.

### 32.2 Plan de travail validé pour la prochaine tranche

**Phase A — Cartes Score exact IA (FR et EN en priorité, AR à contrôler pour cohérence)**

1. Construire une grille responsive dont les cartes d'une même rangée ont une hauteur uniforme (`grid-auto-rows: 1fr`, cartes en `flex flex-col h-full` ou équivalent robuste).
2. Stabiliser les zones internes : en-tête compétition/date, ligne équipes-score, tuiles probabilité/échantillon et pied de carte. Les noms longs doivent pouvoir revenir à la ligne sans pousser le score, déborder du cadre ou créer des hauteurs aléatoires.
3. Donner au pied de carte une position cohérente en bas (`margin-top: auto`), conserver les données, probabilités, horaires et avertissements. Ne pas tronquer les noms de clubs ni masquer une information utile.
4. Vérifier les cas extrêmes : noms longs, ligues longues, horaires, traduction anglaise, arabe RTL, 0/1/plusieurs cartes, erreurs/chargement et écran étroit.

**Phase B — Hero et CTA de l'accueil mobile**

1. Recomposer les trois actions sans en supprimer aucune : CTA principal compact et clairement prioritaire ; Historique public et Historique VIP sur une seconde rangée compacte, avec libellés lisibles.
2. Réduire hauteur, padding, taille typographique et espaces verticaux sans descendre sous une cible tactile accessible (44 px recommandés).
3. Compacter la bande Marchés / Méthode / Fuseau en trois cellules alignées, sans texte coupé ni défilement horizontal.
4. Contrôler les règles CSS concurrentes et le rendu réel aux largeurs 320, 360, 375, 390, 430 et 520 px, puis tablette et desktop. Le visuel de référence est un point de comparaison, pas une preuve de l'état exact après le dernier déploiement.

**Phase C — Carte « Signal en vedette » et artefact de marque**

1. Réduire la hauteur globale de la carte et les espacements superflus sans retirer les informations de match, les sélections BTTS/Over 2.5, les partenaires ni le bouton d'analyse.
2. Remplacer le grand ballon holographique générique par un artefact graphique propriétaire BTTSPredict : « Signal Core » compact, construit autour d'un emblème géométrique/monogramme de marque, d'un tracé tactique et d'anneaux de signal discrets. L'artefact doit évoquer l'analyse et la détection de signaux football, pas un logo de bookmaker ou une illustration de casino. La direction finale sera contrôlée sur capture avant validation.
3. Réduire le poids visuel du décor et donner la priorité à l'affiche, au marché, à la sélection et à l'accès à l'analyse. Préserver `prefers-reduced-motion`, pause hors écran et faible consommation sur Android.

### 32.3 Protocole d'audit obligatoire avant validation

- Captures pleine page et captures rapprochées de chaque composant avant/après, en production de référence puis sur preview de la branche : accueil FR/EN/AR ; Score exact FR/EN/AR.
- Viewports : 320×740, 360×800, 375×812, 390×844, 430×932, 768×1024, 1024×900 et 1440×1000.
- Mesures DOM après hydratation : nombre de cartes, hauteur de chaque carte, bounding boxes des enfants, overflow horizontal/vertical, textes qui sortent du cadre, CTA et zone hologramme/artefact.
- Critères d'acceptation : aucune carte d'une même rangée de hauteur incohérente ; aucun contenu qui déborde ; aucun texte coupé ; pas de scroll horizontal ; CTA accessibles et hiérarchie claire ; carte vedette sensiblement plus compacte ; identité BTTSPredict reconnaissable ; FR/EN/AR/RTL corrects.
- Tests automatisés à ajouter : hauteur/stretch et structure de cartes, longues chaînes, CTA mobile, absence de débordement, reduced-motion et conservation des données. Puis tests complets, Python, lint, TypeScript, build et audit visuel exhaustif.
- Toute capture ou mesure non obtenue doit être explicitement signalée comme non vérifiée ; ne jamais déclarer l'audit visuel vert sur la seule base du build ou du HTML statique.

### 32.4 Garde-fous et statut

- Aucune modification des URL, titles, H1, descriptions, canonicals, hreflang, JSON-LD, contenus stratégiques ou signaux SEO des cinq pages protégées.
- Aucun changement au pipeline ESPN/Gemini, à `predictions.json`, aux historiques publics/VIP, aux archives, aux cotes ou aux liens partenaires dans cette tranche de design.
- Ne pas modifier `main`. Pas de merge, publication ni déploiement tant que l'audit visuel n'est pas réellement terminé et que le propriétaire n'a pas autorisé la livraison. Si la livraison est autorisée, mode **code-only** strict, sans refresh de données, sans modification d'archives et sans prune.
- **État de cette session :** audit production et plan consignés ; branche dédiée créée ; feuille de route mise à jour. Aucun code applicatif modifié, aucune PR ouverte, aucun déploiement déclenché.


## 33. Session du 11 décembre 2026 — Première implémentation de la tranche visuelle

### Changements réalisés sur la branche dédiée

- Branche : `fix/visual-home-score-cards-2026-12-11`, issue de la production `3571e2d43c067e542f65ac167d7a80dfd65b0fea`.
- `CorrectScoreFeed.tsx` : grille en lignes de hauteur uniforme, cartes en flex pleine hauteur, zone équipes dimensionnée et noms autorisés à revenir à la ligne, pied de carte ancré en bas. Les textes FR/EN/AR, les critères de sélection, les données, les probabilités et la logique de chargement restent inchangés.
- `Hero.tsx` : aucune modification de contenu ou de logique. Les trois CTA existants sont conservés.
- `HeroHologram.tsx` : remplacement du ballon par un emblème SVG original « BTTSPredict Signal Core » (monogramme, structure géométrique et ligne de signal). Le suivi hors écran et de visibilité de l'onglet est conservé.
- `art-2026.css` : CTA du hero organisés en grille compacte (CTA principal pleine largeur, deux actions secondaires côte à côte), bande de confiance resserrée, scène centrale réduite et styles responsives ajoutés. Animations décoratives neutralisées avec `prefers-reduced-motion`.

### Commits de cette tranche

- Cartes Score Exact : `eb567ad6d2b5ee00ddefcb2c863939be9886d0ba`.
- Emblème Signal Core : `9e82ad596aa43db9ac4d880582023a5ce3472e34`.
- Ajustements hero : `dbe608a1e7311278e56d9d5da5b165932bec35e9`.

### État des contrôles — à ne pas confondre avec une validation finale

- Les trois fichiers modifiés ont été écrits uniquement sur la branche dédiée.
- Aucun fichier de données, route, métadonnée SEO, contenu protégé, historique, pipeline ou configuration de déploiement n'a été modifié.
- Aucun merge ni déploiement effectué.
- **Tests automatisés non encore exécutés sur cette série.** Aucun workflow push n'a été retourné pour le dernier commit.
- **Audit visuel réel non encore exécuté** : les captures post-hydratation aux largeurs mobile/tablette/desktop, les mesures DOM et le contrôle RTL restent obligatoires. Ne pas déclarer cette tranche validée avant ces contrôles.

### Suite immédiate

1. PR brouillon #186 ouverte : https://github.com/prophete221/bttspredict/pull/186. Elle cible `main`, sans fusion ni déploiement.
2. Comparaison GitHub : 5 commits d'avance, 0 en retard ; 4 fichiers modifiés (3 fichiers applicatifs + feuille de route). Aucun workflow `push` ni `pull_request` n'est retourné pour le SHA courant à ce stade ; les contrôles CI ne sont donc pas confirmés.
3. Obtenir un rendu navigateur post-hydratation et capturer les pages Score Exact FR/EN ainsi que les trois variantes de la page d'accueil FR/EN/AR.
4. Mesurer les hauteurs des cartes et les débordements aux viewports définis au §32 ; ajuster si nécessaire.
5. Reprendre la feuille de route après les résultats réels, puis soumettre le rapport à validation. Aucun merge ou déploiement sans autorisation explicite.


### 33.1 — Échec CI identifié et correction du test

- Première exécution PR #186 : workflow `48744837994`, job `pull-request-checks` en échec pendant `Run tests`.
- Résultat : 988 tests réussis sur 989 ; seul `tests/hero-hologram.test.tsx` échouait car il exigeait les anciens sélecteurs `.hp-holo__ball` et `.hp-holo__field`, retirés intentionnellement avec l'ancien ballon.
- Correction : le test vérifie maintenant la scène SVG, le monogramme `.hp-signal-core__mark`, le balayage `.hp-signal-core__scan`, l'absence d'image et l'absence de l'ancien ballon.
- Commit correctif : `7fcb59b328ba1b9018936e085483469f910c6a42`.
- Nouvelle exécution PR : workflow `48746656813`, observé en cours d'exécution. Aucun résultat final n'est encore confirmé.
- Le déploiement reste sauté par le workflow PR ; aucune publication ni modification de production.


## 34. Session du 11 décembre 2026 — Correction de portée CSS du hero et reprise QA

### Vérifications réelles
- PR #186 est fusionnée sur `main` au commit `e2be4988c9287a04314aa9714d342c1776663aac`.
- Workflow PR #186 `48746656813` : job de contrôles terminé avec succès ; tests, lint, TypeScript et build statique verts. Le job `deploy` est ignoré. Cela ne constitue pas une validation visuelle ni une publication.
- Lecture directe du CSS fusionné : les règles ajoutées sous le commentaire « HERO MOBILE » appliquaient `display:grid` aux CTA sans media query, donc aussi au desktop, alors que les règles desktop existantes définissent les CTA en flex. De plus, `grid-template-columns` était appliqué à `.hp-hero__trust` sans changer son `display:flex`, donc la grille de trois cellules n'était pas réellement activée.
- Le HTML public de l'accueil répond en HTTP 200 et conserve les métadonnées SEO observées. Le scrape statique ne prouve pas le rendu après hydratation.
- Tentative de mesure navigateur : le runner Firecrawl ne dispose pas du module Playwright, en Node comme en Python. Aucune capture post-hydratation ni mesure DOM n'est déclarée comme réalisée.

### Correction appliquée sur branche dédiée
- Branche : `fix/visual-home-mobile-qa-2026-12-11`, créée depuis le nouveau `main` (`e2be4988...`).
- Fichier : `src/app/art-2026.css`.
- Commit CSS : `252017b3718f3d3a3332f97a1ee85a5280848398`.
- Les CTA compacts et la bande de confiance en grille sont maintenant limités à `max-width:640px`. `display:grid` est explicite pour la bande de confiance. Le desktop conserve le layout flex initial. Les styles du Signal Core et les animations reduced-motion sont conservés.
- Test ajouté : `tests/home-hero-responsive-layout.test.ts` (commit `e33bd41b52e5fb0de5a1b0a1c3e0bed1127ec9b5`, puis assertion desktop/mobile affinée dans `8a1fbe8f105a21002a08a0540c213f91e172ed32`). Il verrouille le flex desktop, la grille CTA uniquement mobile, le minimum tactile 44 px et la vraie grille de confiance.
- Aucun texte, lien, URL, metadata, donnée, historique, pipeline ou fichier de configuration de déploiement n'a été modifié.

### Suite obligatoire
1. PR brouillon #188 ouverte : https://github.com/prophete221/bttspredict/pull/188. Workflow PR #48799488833 en cours sur le commit initial de la PR ; job `deploy` ignoré. Le dernier commit de test `8a1fbe8` doit encore recevoir une exécution CI confirmée.
2. Exécuter les tests complets, lint, TypeScript et build ; corriger tout échec.
3. Obtenir un vrai navigateur avec Playwright ou équivalent et réaliser les captures/mesures après hydratation sur les viewports du §32, accueil FR/EN/AR et Score exact FR/EN/AR.
4. Vérifier les hauteurs des cartes, le rendu des noms longs, le RTL, l'absence de débordement, la taille tactile des CTA, la hiérarchie desktop et mobile, le Signal Core et reduced-motion.
5. Mettre à jour cette feuille après les résultats. Aucun merge ni déploiement sans autorisation explicite.


## 35. Session du 11 décembre 2026 — Audit navigateur post-hydratation et correction du CTA VIP

### Mesures navigateur réelles
- Ouverture de la homepage publique dans le navigateur Firecrawl, puis exécution des mesures DOM après chargement du JavaScript. La largeur du viewport a été réglée explicitement par le navigateur, et non déduite du paramètre mobile du scraper.
- À 390 px sur la production de référence : les trois CTA étaient empilés verticalement (display:flex, direction colonne), le bandeau de confiance était déjà rendu en grille par les styles actifs du site, et le document ne présentait pas de scroll horizontal.
- La CSS exacte de la branche fix/visual-home-mobile-qa-2026-12-11 a ensuite été injectée temporairement dans les pages publiques en lecture seule, sans écrire sur le site. Cela permet de tester le delta CSS de la PR sur le DOM réellement hydraté ; ce n'est pas un déploiement ni un preview de build complet.
- Résultats FR et EN aux largeurs 320, 360, 375, 390, 430, 520, 768, 1024 et 1440 px : aucun débordement horizontal du document ; CTA en grille deux rangées jusqu'à 640 px ; CTA en flex au-dessus de 640 px ; bande confiance en trois colonnes sur mobile.
- Défaut complémentaire identifié : à 320 px, le CTA Historique VIP avait un scrollWidth de 146 px pour 120 px disponibles ; à 390 px, 164 px pour 155 px disponibles. Le badge décoratif VIP répétait le mot déjà présent dans le libellé et provoquait la coupe.
- Correction ajoutée dans src/app/art-2026.css : sur mobile, gap 4 px, padding horizontal 6 px, texte 12 px et masquage du badge décoratif redondant. Re-test navigateur 320–520 px : scrollWidth === clientWidth pour le CTA VIP, hauteur 44 px minimum.
- Test tests/home-hero-responsive-layout.test.ts étendu pour verrouiller ce comportement. Le test a aussi été corrigé pour repérer le véritable titre de section CSS (14. HERO MOBILE + SIGNAL CORE) plutôt qu'un commentaire inexistant ; cela évite que les assertions ciblent accidentellement une autre media query.

### Limites constatées et suite
- Vérification du code source : locale-route-policy.ts autorise explicitement l'arabe uniquement sur les cinq routes promotionnelles de arabic-promo-routes.ts. La homepage localisée n'accepte que en et la page Score exact localisée n'émet que en ; les 404 de /ar et /ar/ai-correct-score-predictions sont donc conformes à la politique actuelle, pas un défaut de déploiement. Les pages promo arabes testées sont bien servies avec lang=ar et dir=rtl. Une extension de l'arabe à l'accueil/Score exact reste une décision produit distincte, avec traductions et vérification SEO.
- La carte .hp-live mesurait environ 401 px à 390 px sur la base. Après les règles compactes mobile ajoutées dans la branche, mesures DOM simulées : 351 px à 360–520 px et 358 px à 320 px ; les partenaires tiennent sur une ligne et aucun scroll horizontal n'est mesuré. Les équipes restent empilées et lisibles. Ce contrôle applique la CSS de branche au DOM public hydraté ; il ne remplace pas encore un preview de build complet.
- Le rendu testé est une simulation CSS appliquée temporairement à la production publique ; il ne remplace pas les captures d'un build de la branche ni un audit des pages Score exact.
- Commits de correction de cette session : CSS VIP e43dff42ac456ed7234926fda280aadfa475fb6b ; test VIP 95ebb2e1b6f899488e99d92f2da45943d6dfdd92 ; ancrage test 81329e7066636a09dd0834aff6ccd6b7ac7b3a64 ; compaction carte 6162da52eddb4f8a66bcde6bb156b133894ddb4b ; test carte a5be0aea78fc2c583f801a3d75874afbf6a465cc ; test de portée renforcé 5969397ce8c56de07a475d590798035457cbdbf8 ; test final réécrit 2376f3ead26467755f77f9da4920d0513a39aea5 ; correction de la note RTL 2c34856fa33af790b5aba797bd80c5b888887d0d.
- PR #188 reste brouillon, non fusionnée ; main reste au SHA e2be4988c9287a04314aa9714d342c1776663aac. Aucun déploiement déclenché. Attendre une CI verte sur le dernier SHA et compléter les captures/contrôles manquants avant validation.

## 36. Session du 11 décembre 2026 — Refonte structurelle validée de la carte vedette mobile

### Décision produit
Le propriétaire a validé la nouvelle hiérarchie proposée après rejet du rendu mobile précédent. Le périmètre est la carte « Signal en vedette » et son hero d'accueil ; la validation ne vaut ni fusion ni déploiement.

### Modifications poussées sur la branche dédiée
Branche : `fix/visual-home-mobile-qa-2026-12-11` (PR brouillon #188).

- `src/components/bttsbet/Hero.tsx` :
  - retrait de la scène holographique du ballon qui occupait le centre de la carte ;
  - deux tuiles de marché toujours présentes : BTTS et Over 2.5 ;
  - lorsqu'un marché n'est pas présent dans les données, affichage explicite « Non publié » / « Not published » / traduction arabe, sans fabriquer de sélection ;
  - prise en charge des champs de cote existants `odds` et `coteProposee`, uniquement si une valeur numérique valide supérieure à 1 est fournie ; sinon affichage « Non fournie » ;
  - ajout d'un emplacement VIP verrouillé avec lien localisé réel vers la page VIP ;
  - maintien des données de match, des liens partenaires et du bouton d'analyse.
- `src/app/art-2026.css` :
  - suppression visuelle de la scène décorative et de son halo ;
  - deux tuiles de marché côte à côte avec accents distincts BTTS / Over 2.5 ;
  - zone VIP discrète et accessible, logos partenaires réduits ;
  - réduction supplémentaire des espaces verticaux du hero mobile.
- `tests/home-hero-responsive-layout.test.ts` :
  - tests de régression ajoutés pour l'absence de ballon décoratif, les deux marchés sans données inventées, la lecture des cotes et la destination VIP.

### Commits
- Carte et marchés : `c272b0c471806ef78fb4273530bcfa4da3193926`.
- Nettoyage import / libellés : `0e92a75a946c16ff9ef834b9b38a3720b39303de`.
- CSS de hiérarchie : `2cb2c07d42b999189bf89eb746543b7382075f33`.
- Tests de régression : `f341c85a0d1ae308e870ce937aeebafd714de1d3`.
- Simplification des fixtures : `48c0a6d0c55481bb9eae767dd803691b61a857db`.
- Renforcement du layout mobile CTA en deux colonnes (historique public et VIP côte à côte) : `a2d6287b72c6e34e8e8efaf977b4bf174e0d5c7c`.
- Test de non-régression des deux actions d'historique côte à côte : `19cde727fe6864b25a2d20c1b04d8402dff057b9`.

### Validation restante
- Dernier head confirmé après ajout du test CTA : `19cde727fe6864b25a2d20c1b04d8402dff057b9` (à reporter également dans le corps de PR après cette mise à jour documentaire). Aucun workflow CI n'est retourné pour le SHA précédent par les requêtes de runs disponibles ; la CI du dernier head reste non confirmée. Les tests, lint, TypeScript et build ne sont donc pas encore confirmés sur cette série.
- Contrôle visuel sur build de branche encore requis, aux viewports mobile/tablette/desktop, et en FR/EN/AR lorsque les routes sont réellement disponibles.
- Vérifier que les cotes réelles du flux sont bien transmises sous `odds` ou `coteProposee` ; en leur absence, l'interface indique clairement qu'elles ne sont pas fournies.
- PR #188 reste brouillon, non fusionnée. `main` reste au SHA `e2be4988c9287a04314aa9714d342c1776663aac`. Aucun déploiement.



## Correctifs CI — 11 décembre 2026 (après run 48808445022)

- Diagnostic des 2 échecs Vitest : le test responsive agrégeait des règles issues d'anciens breakpoints mobiles (max-width: 600px) dans une variable présentée à tort comme globale/desktop ; l'assertion était donc mal cadrée. Elle vérifie désormais explicitement la grille CTA dans le breakpoint mobile de la section 14.
- Le test de marché attendait une ancienne expression de rendu qui n'est plus utilisée. Il vérifie maintenant les fonctions de normalisation `isBttsMarket` / `isOver25Market` et la sélection par marché dans `featuredMarkets`, sans dépendre d'une ancienne implémentation.
- Fichiers de test modifiés uniquement : `tests/home-hero-responsive-layout.test.ts` et `tests/homepage-structured-data-and-market-colors.test.ts`. Aucun code applicatif, aucune page SEO, aucun flux de données modifié.
- Commits de correction : `5f04cef56337cf5f86275ee5a521c7a9bac1b2fc`, puis `acecbfb660ba2e2a020c11cac2edc085852aa116`.
- À faire : attendre et examiner la CI du dernier SHA ; tests, guards, lint, TypeScript et build doivent tous réussir avant merge. Après réussite, déploiement uniquement en mode `[code-only]` confirmé par le workflow ; aucune purge/prune ni rafraîchissement de données.
- État : PR #188 toujours non fusionnée ; production/main inchangée ; aucun déploiement déclenché.


## 37. Session du 11 décembre 2026 — Signal compact et cartes Score Exact uniformes

- Demande : retirer la grande carte vedette et la remplacer par un signal défilant compact ; garder Historique public et Historique VIP côte à côte ; rendre les cartes Score Exact de dimensions homogènes.
- Branche : `fix/home-signal-ticker-score-uniform-2026-12-11`, issue de la production `4679e31f6723de846d8ce392c45a44251be397de`.
- `Hero.tsx` : retrait de la carte vedette ; ajout d'un bandeau défilant avec les données réellement présentes du match, BTTS, Over 2.5 et les cotes uniquement si fournies. Pas de sélection inventée.
- CTA : regroupement des deux historiques dans une rangée dédiée à deux colonnes sur mobile ; bouton principal séparé au-dessus.
- `CorrectScoreFeed.tsx` et `art-2026.css` : structure de carte à rangées fixes, grille à hauteurs égales, textes longs limités sans déformer les cartes.
- Tests ajoutés pour le ticker, les deux CTA et les dimensions Score Exact.
- État : modifications sur branche de travail uniquement. CI et rendu navigateur réels à exécuter. Aucun merge ni déploiement.


### Diagnostic CI — PR #189 (11 décembre 2026)

- Run `48841586439`, commit `3bd77a5b16cfb7d2fad1a031b59b3b8d87bbe541` : échec de l'étape tests.
- Résultat : 140 fichiers de tests passés, 2 fichiers échoués ; 998 tests passés, 3 échoués.
- Causes confirmées dans les logs : assertions héritées de l'ancienne carte vedette (`liveHref`, sélection locale `picks.find`, et attente de suppression des liens BookmakerCardLinks) alors que le composant a été remplacé par un ticker multi-match utilisant `signalHref`, `signalPicks` et conservant les liens partenaires.
- Correction : mise à jour des assertions pour refléter le comportement réel du ticker, sans désactiver ni supprimer les tests.
- Commits correctifs : `63f90e03b99dc1a81c7fe98c43aa2fae5d36ee5b`, `0bfec40ed414a70480c10f499bee88d6ff708599`.
- Suite : nouvelle CI à contrôler ; aucun merge/déploiement tant que tous les tests ne passent pas.


## 38. Session du 11 décembre 2026 — diagnostic et reprise du déploiement code-only

- PR #189 fusionnée : commit production `358b21a06a1a950ef3cd4a3656634b34f1f45d82`.
- CI de PR : tests, guards Python, lint, TypeScript et build statique réussis.
- Workflow production `48845359444` : code-only confirmé ; ESPN/Gemini, génération privée VIP et purge/prune ont tous été ignorés.
- Transfert FTP différentiel : 65 fichiers confirmés ; upload `.htaccess` direct réussi ; site HTTP 200 ; allowlist arabe 16/16 conforme.
- Contrôle canonical : 3/4 ; seul `http://bttspredict.com/` n'a pas retourné de réponse HTTP au runner. La vérification navigateur indépendante a ensuite confirmé les quatre réponses attendues, dont la 301 HTTP→HTTPS. Le script actuel n'effectuait aucun retry et masquait le détail de l'erreur réseau dans le log.
- Rollback automatique exécuté et vérifié HTTP 200. Le nouveau hero n'est donc pas considéré comme en ligne.
- Branche de correction : `fix/canonical-redirect-retry-2026-12-11`, basée sur le commit de fusion. Ajout de trois tentatives uniquement sur erreurs de transport, timeout borné et journalisation explicite ; les mauvais codes HTTP ou destinations restent des échecs stricts.
- Tests de régression ajoutés pour succès normal, erreur réseau transitoire, erreur réseau persistante et mauvaise destination.
- Aucun nouveau déploiement avant CI verte.


### Ajustement du test de retry — 11 décembre 2026

- Run PR #190 `48847684796` : 1002 tests réussis, un seul test expiré.
- Cause : le test simulant quatre pannes réseau persistantes accumulait les délais de retry (6 secondes) au-delà du timeout Vitest par défaut (5 secondes). Le code de retry transitoire a passé son test.
- Correction : timeout propre à ce test porté à 15 secondes ; aucune réduction de la couverture ni modification de la logique de production.
- Nouvelle CI requise avant fusion.


## 39. Diagnostic production — 11 décembre 2026

- PR #189 et PR #190 fusionnées ; CI applicative et déploiement code-only #48848793807 tous verts.
- Vérification navigateur après déploiement : le site servait encore l'ancien bloc « Signal en vedette », malgré le transfert FTP réussi.
- Cause exacte trouvée dans les scripts `ftp-diff.mjs` et `prepare-ftp-upload-allowlist.mjs` : la politique code-only excluait tous les documents HTML/RSC pré-rendus sauf les pages Score Exact IA. Le shell racine `index.html` était donc exclu du diff et du transfert. Le ticker et les deux boutons ne pouvaient pas apparaître en production.
- Correction prévue : autoriser uniquement `index.html` en code-only normal, en plus des pages Score Exact IA et des chunks ; `200.html`, toutes les autres pages HTML, les cinq pages SEO protégées et toutes les données restent exclues.
- Le mode `history-json-only` continue d'exclure `index.html` et n'autorise que `win-history.json` et `history-exclusions.json`.
- Branche de correction : `fix/code-only-home-shell-2026-12-11`, basée sur le dernier commit de production. Tests de diff et d'allowlist mis à jour pour prouver l'inclusion du shell racine et le maintien des exclusions.
- Aucun nouveau déploiement avant CI verte. La production n'est pas encore conforme au nouveau hero.


---

## 40. Règles obligatoires — audit artistique et refonte globale avec outillage réel (11 décembre 2026)

### Décision du propriétaire

Le propriétaire exige que chaque outil présenté pour l'audit et la refonte soit réellement employé en temps réel. Il est interdit de déclarer un audit, un rapport, une correction ou une refonte terminé si la chaîne complète de contrôles ci-dessous n'a pas été exécutée et si ses preuves ne sont pas archivées. Une recommandation d'outil, une capture générée mais non ouverte, une lecture du code seule ou un test automatisé isolé ne constituent jamais une preuve d'inspection visuelle.

### Outils obligatoires et preuve d'emploi

Chaque campagne d'audit/refonte doit utiliser tous les outils suivants. L'absence d'accès, l'échec d'exécution ou l'absence de preuve bloque le statut « terminé » ; ne jamais simuler leur utilisation ni remplacer silencieusement un outil par un autre.

1. **Figma — référence artistique et design system**
   - Utiliser réellement le connecteur Figma pour créer ou mettre à jour le fichier de référence de la refonte.
   - Documenter les variables/tokens (couleurs, typographie, espacements, rayons, ombres, états), composants et variantes responsive.
   - Les décisions artistiques finales doivent être représentées dans Figma avant leur intégration.
   - Preuve obligatoire : URL/identifiant du fichier, pages/frames modifiés et captures ou résultat du connecteur.

2. **MagicPath — exploration et prototype**
   - Utiliser réellement MagicPath pour explorer/prototyper la direction artistique validée et les gabarits représentatifs.
   - Comparer le prototype aux captures de production et au design system Figma ; ne pas traiter une maquette comme preuve du rendu de production.
   - Preuve obligatoire : identifiant/URL du projet ou du canvas et vues effectivement produites.

3. **Playwright — navigateur et régression visuelle**
   - Exécuter un vrai navigateur sur le build contrôlé, après hydratation JavaScript.
   - Capturer chaque route publique et chaque famille de gabarits, au minimum mobile 390×844 et 375×812, tablette 768×1024 et desktop 1440×1000 ; ajouter 320 px pour les cas étroits et les largeurs nécessaires aux layouts.
   - Contrôler les pages FR/EN/AR uniquement lorsque ces routes existent réellement ; tester RTL sur toutes les routes arabes publiées.
   - Parcourir le haut, le milieu et le bas des pages longues, ainsi que les états utiles : consentement, menu, filtres, données présentes/absentes, verrouillage VIP, formulaires et navigation.
   - Les captures doivent être ouvertes et inspectées visuellement. Une URL de capture ou une mesure DOM non visualisée ne suffit pas.
   - Effectuer des comparaisons avant/après et conserver les captures datées avec les dimensions, route, langue, commit et état de consentement.

4. **Product Design — audit UX spécialisé**
   - Charger et suivre le workflow Product Design approprié (brief/contexte puis audit) avant chaque campagne correspondante.
   - Employer réellement son audit de parcours/écrans lorsque l'accès au workflow est disponible ; consigner les constats UX, accessibilité, hiérarchie et parcours.
   - Si ce workflow n'est pas accessible dans l'environnement courant, l'indiquer comme BLOQUÉ et ne pas déclarer l'audit complet. Ne pas prétendre que la lecture de sa documentation équivaut à l'exécution de l'audit.

5. **axe-core — accessibilité**
   - Exécuter axe-core sur les routes et états représentatifs, après rendu/hydratation, pour mobile et desktop.
   - Rapporter les violations, sévérités, éléments concernés et règles ; corriger ou documenter explicitement chaque exception justifiée.
   - Preuve obligatoire : résultats JSON/rapport horodaté liés au commit et aux URL testées.

6. **Stylelint — qualité et cohérence CSS**
   - Exécuter Stylelint sur l'ensemble des feuilles CSS/SCSS incluses dans le périmètre, avec la configuration du dépôt.
   - Identifier règles dupliquées, conflits, spécificité excessive, sélecteurs morts, !important, exceptions et incohérences de tokens. Ne pas réécrire aveuglément les styles historiques.
   - Corriger les problèmes pertinents, ajouter/ajuster des tests de garde lorsque cela est approprié et relancer Stylelint.
   - Preuve obligatoire : commande, version, périmètre, sortie complète et statut.

7. **GitHub — traçabilité et validation**
   - Toutes les modifications sur une branche dédiée, jamais directement sur main.
   - Chaque session lit cette feuille de route, reprend le dernier point non terminé et la met à jour avec les preuves.
   - CI complète obligatoire : tests, guards, lint, TypeScript, build et contrôles spécifiques de préservation SEO/données.
   - Conserver les commits, PR, checks et liens de preuves. Aucun merge ou déploiement sans autorisation explicite du propriétaire.

### Portes de validation non négociables

Une étape ne peut être marquée TERMINÉE que si toutes les conditions applicables sont remplies :

- [ ] Inventaire actuel des routes vérifié depuis le dépôt et comparé aux routes réellement publiées ; distinguer pages éditoriales, locales, dynamiques et gabarits de match.
- [ ] Captures Playwright réellement ouvertes et inspectées pour chaque route/gabarit requis et chaque viewport défini.
- [ ] Audit Product Design exécuté et rapport conservé ; sinon statut BLOQUÉ.
- [ ] Fichier Figma de référence réellement créé/mis à jour et décisions de design documentées.
- [ ] Prototype MagicPath réellement créé/actualisé et comparé au design system.
- [ ] axe-core exécuté ; violations corrigées ou exceptions justifiées.
- [ ] Stylelint exécuté sur le périmètre CSS complet ; erreurs pertinentes corrigées et commande relancée.
- [ ] Tests fonctionnels, tests unitaires, guards, lint, TypeScript et build tous verts sur le SHA final.
- [ ] Comparaison visuelle avant/après réalisée sur les mêmes routes, viewports, langues et états.
- [ ] Aucun texte, titre, description, canonical, signal SEO protégé, lien affilié, donnée, calcul, historique ou parcours métier modifié sans autorisation spécifique.
- [ ] Feuille de route mise à jour avec SHA, outils réellement utilisés, versions/commandes, résultats, captures, liens de preuves, limites et tâches restantes.

**Règle de blocage :** si un seul outil obligatoire ne peut pas être exécuté, si une capture n'a pas été effectivement visualisée, si une route reste non inspectée dans le périmètre déclaré ou si un contrôle échoue, le livrable reste EN COURS ou BLOQUÉ. Il est interdit de remettre un « rapport final », de déclarer une correction terminée ou de passer à l'étape suivante. Communiquer uniquement les faits vérifiés, les blocages et la prochaine action nécessaire.

### Ordre obligatoire de la refonte artistique

1. Geler le périmètre et inventorier les routes, gabarits, langues, composants partagés et états.
2. Auditer visuellement la production actuelle avec Playwright ; ouvrir et examiner les captures.
3. Réaliser l'audit UX Product Design et les contrôles axe-core/Stylelint.
4. Établir et faire valider la direction artistique et le design system dans Figma.
5. Produire les prototypes MagicPath correspondant aux gabarits représentatifs.
6. Corriger d'abord les fondations CSS et composants partagés, puis les pages par famille de gabarits.
7. Répéter l'intégralité des contrôles et comparer avant/après.
8. Seulement après réussite de toutes les portes, soumettre le rapport complet et demander l'autorisation de passer à l'étape suivante.

### Protection des pages et du périmètre

- L'audit initial est strictement en lecture seule.
- Ne pas considérer une route accessible comme une page produit achevée : vérifier son statut dans le code, son contenu, sa fonction et son historique. En particulier, le statut de `/prediction-aviator` doit être établi avant toute décision.
- La page VIP et son historique de création/implémentation doivent être vérifiés dans Git avant d'affirmer qui l'a créée ou à quel moment.
- Les cinq pages SEO protégées, les textes/titres/métadonnées, les données et historiques, les URL affiliées, les parcours de paiement et les pipelines restent gelés sauf autorisation explicite.
- Priorité mobile ; aucune régression tablette/desktop ni EN/AR/RTL.
- Pas de fusion ni de déploiement sans validation explicite.

### État de démarrage de cette règle

- Cette règle est ajoutée à la feuille de route sur une branche documentaire dédiée.
- Aucun code applicatif, CSS, donnée, route, SEO, main ou production n'est modifié par cette mise à jour.
- Les outils Figma, MagicPath, Playwright, Product Design, axe-core et Stylelint ne sont **pas déclarés exécutés** par le seul fait de cette mise à jour. Leur exécution réelle constitue le travail restant de la campagne d'audit/refonte.


## 41. Démarrage réel de la campagne d'audit visuel — 11 décembre 2026

### Périmètre et preuves collectées dans cette session

- Relecture effective de la section 40 sur la branche documentaire `docs/strict-visual-refactor-tool-gates-2026-12-11`. SHA du blob lu avant cette note : `82ff6fcfd689255407bb336779b80c24bf4b9553`.
- Cartographie live du domaine public par Firecrawl : inventaire de routes FR/EN/AR, pages de matchs dynamiques, compétitions, promotions, VIP, méthode, historiques, pages légales et routes Aviator. Cette carte est une découverte d'URL, pas une preuve de rendu.
- Captures live mobile 390×844 réellement ouvertes et examinées dans cette session : accueil FR, page VIP FR, hub Codes promo FR et page promotionnelle Melbet AR/RTL. Captures de cette session uniquement ; aucune ancienne capture n'a été réutilisée comme preuve.
- Mesures DOM observées sur ces pages : largeur de document 380 px pour viewport 390 px ; aucun débordement horizontal global mesuré sur ces quatre rendus. Cela ne remplace pas les autres largeurs et viewports requis.
- Observations visuelles initiales, à confirmer sur couverture exhaustive : le bandeau de consentement recouvre une grande partie du bas du viewport ; le hub promo mobile présente un long bloc introductif dense et des formulations d'avantages répétées entre partenaires ; l'accueil expose un ticker répétant plusieurs signaux avant les cartes de matchs. La page VIP expose bien les trois offres et l'historique VIP sous les plans. La page Melbet arabe a `lang=ar` et `dir=rtl`, et le rendu examiné conserve la direction RTL.
- La cartographie live a également retourné des titres/extraits de pages à vérifier dans le rendu et le code, notamment un titre de compétition contenant « Gemini » et deux routes Aviator distinctes (`/aviator` et `/prediction-aviator`). Aucun changement ni jugement de suppression n'est autorisé sur cette seule base.

### Statut réel des outils obligatoires

| Outil | Résultat de cette session | Statut |
|---|---|---|
| GitHub | Dépôt, main, PR ouvertes, arborescence et workflows consultés en lecture seule ; roadmap relue. | UTILISÉ |
| Firecrawl | Carte live du site et captures navigateur mobile examinées. Ce n'est pas Playwright. | UTILISÉ — preuve exploratoire |
| Playwright | Le dépôt contient un workflow Playwright complet `.github/workflows/visual-preview.yml`, mais le connecteur GitHub disponible ici n'expose pas de déclenchement `workflow_dispatch`. Aucun run Playwright n'a été exécuté dans cette session. | BLOQUÉ |
| Figma | `whoami` confirme un siège `View` sur le plan d'équipe. Lecture possible ; création/édition du design system non autorisée avec ce siège. Aucun fichier ni token modifié. | BLOQUÉ — accès écriture |
| MagicPath | Appel live refusé : quota API externe épuisé, 50/50 utilisés. Aucun prototype créé. | BLOQUÉ — quota |
| Product Design | Skills index, get-context, audit et framework lus. Le workflow audit exige une capture via le navigateur Work/Browser ; cet environnement ne fournit pas cette surface. Firecrawl n'est pas présenté comme un substitut conforme. | BLOQUÉ — capture requise indisponible |
| axe-core | Absent des dépendances déclarées dans `package.json` ; aucun shell de dépôt disponible pour installer et exécuter l'outil. | NON EXÉCUTÉ |
| Stylelint | Absent des dépendances déclarées dans `package.json` ; aucun shell de dépôt disponible pour l'exécuter sur l'ensemble du CSS. | NON EXÉCUTÉ |

### État et prochaine action

- Campagne strictement en lecture seule ; aucun fichier applicatif, CSS, route, contenu SEO, donnée, branche `main` ou production modifié.
- Les quatre captures constituent un échantillon exploratoire et non un audit exhaustif. La couverture des routes, langues, états et viewports exigés par la section 40 reste incomplète.
- Statut global : **EN COURS / BLOQUÉ PAR OUTILLAGE**. Aucun rapport final, aucune correction déclarée terminée, aucune validation de design et aucune étape de refonte suivante ne sont autorisés à ce stade.
- Pour lever les blocages : siège Figma avec droits d'édition, quota MagicPath rétabli, accès effectif au navigateur Product Design/Work, et capacité d'exécuter le workflow Playwright ainsi que axe-core et Stylelint dans un environnement de dépôt.
- Continuer ensuite l'inventaire exhaustif et les captures Playwright sur toutes les routes/gabarits et viewports définis en section 40. Ne pas réutiliser les captures exploratoires comme preuve finale.


## 42. Remplacement opérationnel des outils bloquants — plan de travail sans dépendance aux quotas (11 décembre 2026)

### Décision

Les outils Figma, MagicPath et Product Design ne sont plus des prérequis de la campagne. Leur accès actuel dépend d'un siège en lecture seule, d'un quota épuisé ou d'un navigateur Work indisponible. Il est inutile de suspendre toute la refonte en attendant ces accès. Ils sont remplacés par des moyens déjà accessibles et vérifiables. Les anciennes exigences de la section 40 sont remplacées pour les prochaines campagnes par la présente section ; la section 40 reste conservée comme historique de la règle initiale.

### Nouvelle chaîne d'outils

| Besoin | Outil retenu | Usage réel et limite |
|---|---|---|
| Inspection visuelle de la production | **Firecrawl Browser / Interact** | Navigateur distant déjà connecté et opérationnel : ouvrir les routes réelles, redimensionner le viewport, parcourir les pages, examiner le DOM, capturer les écrans et ouvrir les captures dans la conversation. Lecture seule ; pas de preuve Playwright. |
| Inspection visuelle du build et régression | **GitHub Actions + Playwright** | Réutiliser le workflow existant `.github/workflows/visual-preview.yml`, qui installe Chromium/Playwright, construit le site, capture les pages générées et archive les captures. Le workflow actuel est limité à une branche précise et au déclenchement manuel ; avant de le considérer opérationnel pour une nouvelle branche, adapter son déclencheur à la branche d'audit et vérifier un vrai run. Aucun run n'est déclaré tant que GitHub ne retourne pas un identifiant et un résultat de workflow. |
| Direction artistique, tokens et composants | **Canva connecté** | Créer un document de référence éditable : palette, typographie, espacements, rayons, composants, variantes mobiles/tablettes/desktop, cartes de match, VIP, promotions et règles RTL. Ce document remplace le duo Figma/MagicPath pour la référence visuelle. Canva est un support de design, pas un prototype web interactif ni une source de code. |
| Prototype web testable | **Prototype HTML/CSS isolé dans une branche Git dédiée** | Construire les vues représentatives dans un répertoire de laboratoire non publié, à partir du design validé. Capturer et tester le prototype avec le workflow Playwright. Aucun fichier de laboratoire ne doit entrer dans le build de production ni modifier les pages publiques. |
| Audit UX spécialisé | **Grille d'audit UX documentée et revue humaine par capture** | Remplace le plugin Product Design indisponible. Évaluer tâche par tâche : compréhension, hiérarchie, navigation, densité, retours d'état, formulaires, conversion, erreurs, mobile, RTL et accessibilité. Chaque constat renvoie à une route, un viewport, une capture et un élément précis. Ne pas présenter cette grille comme un audit exécuté par le plugin Product Design. |
| Accessibilité automatisée | **axe-core installé à la volée dans le workflow GitHub Actions** | Ajouter une étape au workflow Playwright pour injecter axe-core dans les pages construites et exporter un JSON par route/viewport. Dépendance temporaire dans l'environnement CI, sans ajout obligatoire au runtime du site. Vérifier un vrai résultat de workflow avant de déclarer le contrôle exécuté. |
| Qualité CSS | **Stylelint installé à la volée dans GitHub Actions** | Installer Stylelint et une configuration explicite dans le job CI, cibler toutes les feuilles CSS/SCSS du dépôt, produire un rapport JSON, corriger les problèmes pertinents puis relancer. Ne pas confondre ESLint avec Stylelint. Si le lint standard est incompatible avec des directives Tailwind ou le CSS historique, configurer des règles adaptées et documenter les exclusions au lieu de masquer les fichiers. |
| Source, historique, tests et preuves | **GitHub** | Source de vérité pour branches, commits, PR, CI, rapports, captures et feuille de route. Utiliser le workflow existant ou ajouter un workflow dédié à la branche d'audit. Aucun merge ou déploiement sans autorisation explicite. |

### Plan d'exécution par phases

1. **Assainir la chaîne et figer le périmètre.** Lire cette feuille, vérifier le SHA de base, la branche, les PR ouvertes, les workflows et l'inventaire des routes depuis le dépôt. Comparer les routes du dépôt aux routes publiées. Ne toucher à aucun fichier applicatif.
2. **Audit production mobile-first avec Firecrawl.** Capturer chaque route et chaque gabarit publié aux largeurs 390, 375, 320, 768 et 1440 px selon pertinence. Parcourir haut, milieu et bas ; vérifier les états interactifs sans soumettre de vrais paiements ni déclencher d'action irréversible. Ouvrir les captures et consigner les anomalies avec preuves. Firecrawl documente l'état de production ; il ne remplace pas les captures du build local.
3. **Créer le référentiel Canva.** Attendre la fin réelle de la génération Canva, ouvrir le document, examiner les pages et vérifier la cohérence avec le site et les contraintes. Conserver l'URL et l'identifiant du design. Toute génération échouée est déclarée comme telle, sans faux livrable.
4. **Créer un laboratoire HTML/CSS isolé.** Développer les vues de référence dans une branche dédiée et un répertoire explicitement exclu du build/export. Ne pas réutiliser les routes de production et ne pas toucher aux pages SEO protégées, aux données ou aux flux métier.
5. **Rendre la CI réellement exécutable.** Adapter le workflow Playwright pour les branches de laboratoire/audit ; ajouter axe-core et Stylelint au workflow. Vérifier les permissions et déclencheurs. Le succès exige un vrai run GitHub Actions sur le SHA examiné, avec artefacts récupérables.
6. **Comparer et corriger par familles.** Comparer production, référence Canva et prototype isolé. Corriger d'abord les composants/fondations partagés, puis chaque gabarit. Toute correction reste sur la branche dédiée.
7. **Répéter les contrôles.** Rejouer Playwright, axe-core, Stylelint, tests, ESLint, TypeScript, build et guards SEO/données sur le SHA final. Ouvrir les nouvelles captures avant/après.
8. **Clôturer uniquement avec preuves.** La feuille doit lister le SHA, les versions, commandes, identifiants des runs, résultats axe/Stylelint, captures consultées, routes couvertes, écarts non résolus et liens des artefacts. Sans preuve réelle, le point reste EN COURS ou BLOQUÉ.

### Règles de fiabilité et de sécurité

- Ne plus attendre le rétablissement du quota MagicPath, d'un siège Figma payant ou du navigateur Work.
- Ne pas prétendre que Canva est un éditeur de code, que Firecrawl est Playwright, ou que notre grille UX est le plugin Product Design. Les rôles et limites sont explicités.
- Aucun outil n'est « exécuté » parce qu'il figure dans un plan. Un outil n'est validé qu'après un résultat vérifiable et lié au SHA/à la route concernés.
- Les scripts et outils temporaires doivent tourner dans CI ou dans le laboratoire, jamais en injectant du code dans le site de production.
- Les pages SEO protégées, textes, titres, descriptions, canonical, liens affiliés, données, historiques, calculs, parcours VIP/paiement et configuration de déploiement restent gelés sans autorisation spécifique.
- Pas de modification de `main`, pas de fusion, pas de déploiement. L'audit production reste en lecture seule.
- Les captures Firecrawl de production et les captures Playwright du build sont deux preuves distinctes ; aucune ne remplace l'autre.

### État réel au moment de cette décision

- Firecrawl Browser : déjà utilisé en direct pour l'échantillon exploratoire de la section 41 ; couverture exhaustive à faire.
- GitHub : déjà utilisé pour relire les fichiers et workflows. Le workflow Playwright existe, mais son déclenchement sur une nouvelle branche n'est pas encore validé.
- Canva : génération d'un document de référence lancée dans cette session ; statut initial « pending ». Le design n'est pas encore déclaré prêt tant que Canva ne retourne pas son résultat final.
- Figma : retiré de la chaîne obligatoire, accès lecture seule non bloquant.
- MagicPath : retiré de la chaîne obligatoire, quota épuisé non bloquant.
- Product Design : retiré de la chaîne obligatoire ; remplacé par la grille UX avec limites explicitement indiquées.
- axe-core et Stylelint : pas encore exécutés ; leur intégration CI et leurs premiers résultats sont des tâches à accomplir.
- Aucun code applicatif, CSS, donnée, page SEO, main ou production n'a été modifié par cette décision documentaire.
- Statut global : **PLAN DE REMPLACEMENT DÉFINI / EXÉCUTION DE LA CAMPAGNE EN COURS**.


## 43. Première exécution de la chaîne remplacée — preuves live du 11 décembre 2026

### Référentiel Canva créé et relu

- Design : **BTTSPredict UI Direction**.
- Design ID : `DAHddOAmcdQ`.
- URL d'édition : https://canva.link/yhoonpmsk2iv1o9
- Génération Canva terminée avec statut `completed`.
- Lecture du design réalisée après génération : 12 pages, présentation 1920×1080.
- Contenu vérifié : principes visuels, tokens, composants, anatomie des cartes de match, états VIP verrouillés/déverrouillés, promotions, historique public/VIP, responsive mobile/tablette/desktop, RTL arabe et garde-fous SEO.
- Limite : c'est une présentation de référence visuelle, pas un prototype web interactif ni un design system exporté en code. Les visuels doivent encore être revus et comparés à la production avant validation.

### Inspection réelle de la production avec Firecrawl Browser

Session navigateur Firecrawl ouverte le 11 décembre 2026 ; aucune action d'écriture ni soumission de formulaire.

| Route | Viewport | Résultat vérifié |
|---|---:|---|
| `/` | 390×844 | Capture réelle ouverte. `document.scrollWidth=380`, viewport=390, aucun débordement horizontal global. |
| `/vip` | 390×844 | Capture réelle ouverte. H1 « Passe au niveau supérieur. » ; les titres plans et Historique VIP sont présents dans le DOM. Capture initiale dominée par de très grandes icônes de validation, à examiner sur le reste de la page. |
| `/btts/predictions/today` | 390×844 | Capture réelle ouverte. H1 « Pronostics BTTS du jour » ; le DOM annonce 8 sélections aujourd'hui, 8 à venir et 232 fixtures sans pronostic. Ne pas assimiler les fixtures sans pronostic à des sélections publiées. |
| `/code-promo-1xbet` | 390×844 | Capture réelle ouverte. Le haut de page est dense ; le bloc code `vipbtts` et les CTA sont visibles. Le texte d'avantages partenaires doit être contrôlé contre les règles d'offres et les preuves disponibles avant toute modification. |

### Constat de navigation mobile

- Accueil : la capture révèle une grande zone visuellement vide entre le bandeau des clubs et le texte/CTA du hero ; le contenu principal est poussé vers le bas. Le bandeau des clubs semble avoir peu de valeur immédiate dans cette composition. À comparer avec le design Canva.
- Accueil : navigation basse fixe visible ; CTA « Consulter l'historique » et « Historique VIP » visibles.
- VIP : la capture au sommet montre deux icônes de validation surdimensionnées qui prennent une part importante du viewport avant la présentation détaillée des offres. Il faut inspecter la page complète avant de déterminer si c'est un bug d'illustration ou une séquence volontaire.
- Pronostics : cartes compactes et filtres Tous/BTTS/Over 2.5 visibles ; le nombre de sélections du jour est cohérent entre le compteur supérieur (16 matches avec pronostic) et les sections (8 aujourd'hui + 8 à venir) dans cette capture.
- Promotion 1xBet : hiérarchie du code lisible mais la description et le bloc promotion occupent une grande hauteur sur mobile. Aucun texte ni lien n'a été modifié.

### Inventaire de navigation initial de la page d'accueil

Les liens internes extraits du DOM comprennent notamment : accueil, ancre matchs, pronostics BTTS, score exact, résultats vérifiés, VIP, statistiques, historique, méthodologie, définition BTTS, pages promo 1xBet/LineBet/MelBet/888Starz, jouer responsable, CGU, mentions légales et confidentialité. Cette extraction de liens n'est pas encore l'inventaire exhaustif des routes statiques générées, ni des routes dynamiques de matchs/compétitions et variantes EN/AR.

### Limites et prochaine exécution

- Playwright n'a pas encore été lancé sur un nouveau SHA ; le workflow existant doit être adapté sur une branche d'audit et déclenché réellement avant d'être compté comme preuve.
- axe-core et Stylelint ne sont pas encore exécutés.
- Les captures Firecrawl ci-dessus sont des preuves de production réelles, mais elles ne couvrent que quatre routes au viewport mobile.
- Aucun code applicatif, CSS, contenu SEO, donnée, lien affilié, branche `main`, production ou flux VIP n'a été modifié.
- Statut : **RÉFÉRENTIEL CANVA CRÉÉ / PREMIER ÉCHANTILLON VISUEL LIVE / AUDIT EXHAUSTIF EN COURS**.
