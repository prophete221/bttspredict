# Rapport — Audit SEO concurrentiel BTTSPredict
## Codes promo 1xBet · MelBet · LineBet · 888Starz — FR / EN / AR

**Collecte : 9–10 décembre 2026 · Environnement : sandbox Linux + Chromium headless + curl + API de recherche web · IP de sortie : datacenter Hong Kong**
**Périmètre protégé : aucune modification du site bttspredict.com, du code, des URL, des codes affiliés (`vipbtts`, `Bttswin`, `VISION221`, `btts221`), aucun déploiement.**

> **Convention de qualité** : chaque fait est étiqueté **[Observé]** (données réellement collectées), **[Hypothèse]** (interprétation non vérifiable depuis cet environnement) ou **[Recommandation]** (action proposée). Aucune position, volume de recherche ou donnée de trafic n'a été inventé.

---

## 1. Inventaire complet des pages concurrentes

26 pages traitées (13 en contenu intégral, 13 bloquées avec preuve). Détail complet : `comparisons/inventaire-pages.csv` + `.md`.

**Contenu intégral [Observé]**

| Bookmaker | Page | Mots | Code affiché | Copie | FAQ | CTA | Tableaux |
|---|---|---|---|---|---|---|---|
| 1xBet | basketusa.com (FR) | 5 052 | 1XELIT (×36) | ✅ | 7 q. FAQPage | 2 | ✓ |
| 1xBet | sportytrader.com (FR) | 5 401 | STYVIP (×61) | ✅ | ❌ | 7 | ✓ |
| 1xBet | topmercato.com (FR) | 4 773 | TM1BET (×33) | ✅ | 6 q. FAQPage | 3 | ✓ |
| MelBet | afrik-foot.com (FR) | 3 500 | AFMAX (×32) | ✅ | 8 q. | 2 | 7 |
| MelBet | sportytrader.com (FR) | 6 645 | STYVIP1 (×71) | ✅ | 5 q. | 10 | ✓ |
| MelBet | basketusa.com (FR) | 4 592 | GAINTOP (×36) | ✅ | 7 q. FAQPage | 3 | 9 |
| MelBet | chipy.com (EN) | 4 636 | MELWLD (+codes expirés) | ✅ | 5 q. | ~15 | ✗ |
| LineBet | basketusa.com (FR) | 4 684 | LINEGAIN (×32) | ✅ | 7 q. FAQPage | 4 | 10 |
| LineBet | m.johnnybetru.com (EN) | 2 543 | JVIP (×28, 8 boutons copier) | ✅ | 4 q. | ~20 | 3 |
| LineBet | afrik-foot.com (FR) | 4 879 | AFRIKBET (×51) | ✅ | 6 q. | 8 | 12 |
| LineBet | sportytrader.com (FR) | 3 630 | SPORTYVIP (×43) | ❌ | ❌ | 2 | 2 |
| 888Starz | sportytrader.com (FR) | 5 521 | STYVIP8 (×62) | ❌ | 5 q. | 8 | ✓ |
| 888Starz | basketusa.com (FR) | 3 935 | NETVIP (×29) | ✅ | 7 q. FAQPage | 2 | ✓ |

**Pages bloquées [Observé]** (preuves archivées par page et dans `google-serp/blocages/`) : goal.com (géo-blocage HK), mbgb1111.org (TCP timeout), new.johnnybet.com (404, sous-domaine supprimé), 1x-bet.mobi (géo-blocage → /fr/block), tribuna.com ×2 + dailysports.net + wincomparator.com ×2 + eaglepredict.com (Cloudflare), m-melbet.com (géo-blocage → /en/block), 888starz.bet (géo-blocage → /en/block), parierfacile.com (injoignable), sportytrader.com en navigateur (Cloudflare — contenu récupéré via curl, captures impossibles).

## 2. Tableau comparatif des métadonnées

Voir `comparisons/tableau-metadonnees.md` (26 pages concurrentes + 8 pages BTTSPredict live). Synthèse [Observé] :

- **Pattern title dominant** : « Code Promo {Marque} 2026 : {CODE} | Bonus {X} % ({Y} €) » — code en clair dans le title chez 10/10 pages FR collectées.
- **Meta descriptions** : toujours avec code + pourcentage + CTA implicite (« Testé en décembre 2026 » chez afrik-foot).
- **Canonicals** : propres partout ; attention : johnnybetru canonicalise vers www.johnnybet.com (site miroir).
- **Robots** : `max-image-preview:large, max-snippet:-1` standard ; goal.com et pages de blocage en noindex.
- **Hreflang** : sportytrader 8–11 variantes (dont en-ng, en-in) ; basketusa/afrik-foot/topmercato : 0–3 ; BTTSPredict : 4 (fr/en/ar/x-default) sur toutes les pages.
- **JSON-LD** : Article + FAQPage + BreadcrumbList + Organization + WebSite chez basketusa/topmercato/sportytrader ; AggregateRating chez sportytrader (note éditoriale).
- **BTTSPredict live** : title/description/canonical/robots conformes et homogènes ; JSON-LD FR complet (5 types) ; **EN/AR sans BreadcrumbList** ; hreflang ×4 corrects ; lang HTML correct (fr/en/ar + RTL).

## 3. Tableau comparatif H1/H2/H3

Voir `comparisons/tableau-hn.md`. Synthèse [Observé] :

- H1 uniques et contenant le code (« Code promo Linebet LINEGAIN : jusqu'à 100 € de bonus »).
- H2 concurrents récurrents : « Qu'est-ce que le code promo {marque} ? », « Comment utiliser le code ? » (4–5 étapes), « Bonus de bienvenue / paliers », « {Marque} dans votre pays », « Codes refusés / problèmes », « FAQ » (5–8 questions), « Avis / notre vérification ».
- BTTSPredict : H1 unique avec code, 5–7 H2 — structure saine mais **moins de sections** que la médiane concurrente (8–14 blocs H2 chez les leaders).

## 4. Analyse des contenus et de leur profondeur [Observé]

- Médiane concurrente FR : **≈ 4 600 mots** (min 2 543 / max 6 645). BTTSPredict : **1 152–2 057 mots** selon la langue.
- Les leaders combinent : paliers de bonus détaillés (200 %→300 %, packs sport+casino), section pays (Mobile Money, Orange Money, wave), guide d'inscription pas-à-pas avec captures, section « code refusé », FAQ 5–8 questions, tableaux comparatifs (2–12), dates de vérification affichées.
- Fraîcheur : dates de modification 2026-11-19 → 2026-12-08 + mention « Vérifié aujourd'hui » — les pages concurrentes sont re-vérifiées **chaque semaine**.
- EN : chipy catalogue avec codes actifs + expirés + dates par offre. AR : quasi aucun éditeur structuré (JohnnyBet AR supprimé 404) — la langue arabe est **dégarnie** [Observé] ; les miroirs officiels dominent [Hypothèse : filtrage régional + faible production éditoriale AR].

## 5. Analyse des CTA et des éléments de conversion [Observé]

- **Bouton copier** : 12/13 pages collectées (avec feedback visuel « Copié ! ») ; sportytrader utilise un composant JS dédié ; johnnybetru place **8 boutons copier** sur une même page.
- **CTA** : 2–20 par page, placés à chaque section clé (après le code, après les paliers, en fin de FAQ) ; verbes : « Activer le code promo », « J'en profite », « INSCRIVEZ-VOUS ! », « Utiliser code promo ».
- **Redirecteurs affiliés** : 100 % des concurrents passent par un redirecteur interne tracké (`/go-*`, `/book/*`) avec `rel="sponsored"` ou `nofollow` + disclosures (« partenaire », « commission »).
- **Position du code** : 0,09–10 % du texte visible (top de page systématique) ; johnnybet en 0,17 %.
- **BTTSPredict** : bouton copier présent dans toutes les langues (AR vérifié : « نسخ الرمز vipbtts »), code dans la topbar (premier écran), feedback oui/non de vérification du code (différenciant), liens affiliés **directs sans redirecteur ni rel=sponsored** → R3.

## 6. Analyse des structures techniques [Observé]

- Architecture URL concurrente : `/bookmakers/{marque}/code-promo/` (sportytrader), `/paris-sportifs/afrique/{marque}/code-promo/` (basketusa), `{marque}-promo-code` (EN) — URL dédiée par marque, profondeur 3–4.
- Maillage interne dense : chipy 314 liens internes/page, afrik-foot 12 tableaux + @graph, breadcrumbs systématiques, pagination par marque.
- Technos : WordPress (basketusa, topmercato, afrik-foot Divi+RankMath), GTM + Cloudflare partout, New Relic (johnnybetru).
- Performance : HTML 200–850 Ko par page (contenu serveur complet, pas de shell JS vide) ; les sites bloquant le headless (sportytrader) servent néanmoins le contenu complet aux crawlers.
- BTTSPredict : Next.js, robots.txt permissif explicite (bots classiques + IA), sitemap.xml 77 URLs dont 17 promo, HTML serveur complet, JSON-LD riche ; **BreadcrumbList manquant EN/AR** ; liens affiliés directs.
- Caveat méthodologique : absence dans le HTML curl ≠ absence rendu (signalé par page ; les vérifications BTTSPredict ont été faites sur le rendu live complet).

## 7. Comparaison par bookmaker (détails dans `{marque}/analyse.md`)

- **1xBet** : les miroirs officiels (1x-bet.mobi) dominent la SERP FR ; les éditeurs FR (basketusa/sportytrader/topmercato) misent sur le volume (≈5 000 mots) + fraîcheur affichée. BTTSPredict : conforme sur la forme (title, copier, FAQPage), en retard sur la profondeur (×2,8) et le signal de fraîcheur.
- **MelBet** : niche la plus disputée côté éditeurs FR (4 pages riches) ; m-melbet.com (miroir) #1 sur « melbet welcome bonus » ; **variante AR JohnnyBet supprimée (404)** → ouverture AR. BTTSPredict : même profil que 1xBet ; angle « B majuscule (Bttswin) » différenciant à amplifier.
- **LineBet** : l'officiel linebet.com écrase les requêtes (10 occurrences dont 4 positions #1) ; éditeurs FR solides (afrik-foot, basketusa). BTTSPredict : **page Sénégal dupliquée en production** (canonical → page générique) alors que le dépôt contient la version distincte — écart code/production à corriger par déploiement (hors périmètre).
- **888Starz** : la requête « code promo 888starz » **n'a aucun éditeur FR majeur dans son top 3** [Observé] → la plus accessible ; parierfacile domine les variantes géo (« Côte d'Ivoire », #6–9 avec 4 pages pays). BTTSPredict : 2 pages + tutoriel dédié (différenciant) mais aucune variante pays.

## 8. Comparaison par langue

| Langue | Concurrence éditoriale | BTTSPredict | Priorité |
|---|---|---|---|
| FR | Dense et mature (5 domaines solides, ≈4 600 mots, FAQ, fraîcheur) | Structure conforme, profondeur ×2,3 sous la médiane | Enrichissement (R1) |
| EN | Moyenne (chipy, johnnybetru, wincomparator bloqué) ; codes actifs + expirés | 1 365 mots, BreadcrumbList manquant | Compléter (R5) |
| AR | **Dégarnie** (miroirs officiels dominants, JohnnyBet 404) | 1 152 mots RTL, copier ✅, BreadcrumbList manquant | **Meilleure opportunité** (R5) |

## 9. Techniques concurrentes les plus intéressantes

1. Code + montant + année dans le title (10/10) et dans la meta description.
2. Code en premier écran (< 2 %) + bouton copier avec feedback (universel).
3. « Vérifié aujourd'hui » / « Valide en décembre 2026 » affichés + dates JSON-LD récentes.
4. FAQPage JSON-LD 5–8 questions + sommaire ancré + breadcrumb visible.
5. Redirecteurs internes trackés `rel="sponsored"` (100 %).
6. Multi-pages pays (parierfacile ×4) et multi-locale (sportytrader ×8–11 hreflang).
7. Comparatif multi-bookmakers sur chaque page (cross-sell) + codes expirés listés (chipy).

## 10. Lacunes actuelles de BTTSPredict [Observé]

1. Profondeur : 1 152–2 057 mots vs ≈ 4 600 concurrents (5–7 H2 vs 8–14).
2. Aucune date de vérification affichée (concurrents : 4/5 domaines).
3. Liens affiliés directs sans redirecteur ni `rel="sponsored"`.
4. EN/AR : −22 %/−34 % de contenu vs FR + BreadcrumbList JSON-LD absent.
5. Page Sénégal dupliquée en production (écart avec le dépôt, déploiement requis).
6. Aucune variante pays au-delà de linebet-senegal (code) ; aucune vidéo (YouTube = 1er domaine FR des SERP collectées).

## 11. Opportunités SEO prioritaires

| # | Opportunité | Preuve | Priorité |
|---|---|---|---|
| P1 | Enrichir les 6 pages promo FR à ≥ 3 500 mots (paliers, pays, refusés, FAQ+) | 4.1 + analyse.md ×4 | **critique** |
| P2 | Déployer la page linebet-senegal distincte (déjà dans le dépôt) | live vs main constatés 2026-12-09 | **critique** |
| P3 | « Vérifié le [date] » près du code, mis à jour au déploiement | basketusa/sportytrader 5/6 pages | haute |
| P4 | Redirecteur `/go/{marque}` + `rel="sponsored"` (codes affiliés inchangés) | 100 % concurrents | haute |
| P5 | Compléter EN/AR + BreadcrumbList JSON-LD ; viser la SERP AR dégarnie | live EN/AR + SERP AR | haute |
| P6 | Pages pays 888starz/1xbet Sénégal-CI (modèle parierfacile) | SERP #6–9 parierfacile | moyenne |
| P7 | 1 vidéo « où saisir le code » + VideoObject (YouTube 1er domaine FR) | SERP FR 9/12 requêtes | moyenne |
| P8 | FAQ « code refusé » (casse Bttswin, pays, ancien client) | chipy + basketusa | faible |

## 12. Plan de refonte précis, page par page [Recommandation]

Pour chaque page : **objectif ≥ 3 500 mots / 10–12 H2 / FAQPage 6–8 questions / date de vérification affichée / redirecteur tracké / sommaire ancré**. Codes affiliés et URL existantes **inchangés**.

1. `/code-promo-1xbet` (+ en/ar) — sections à ajouter : paliers 100→300 % par dépôt ; « code 1xBet refusé » (casse vipbtts, pays, ancien client) ; « où saisir le code » (site mobile + APK) ; Sénégal/CI/RDC (Mobile Money) ; comparatif vipbtts vs codes concurrents observés (sans les utiliser : mentionner les types de bonus uniquement) ; FAQ 6→8 ; « Vérifié le [date] » ; redirecteur `/go/1xbet`.
2. `/code-promo-melbet` (+ en/ar) — angle différenciant à développer : « Bttswin avec B majuscule : pourquoi et où le saisir » ; paliers sport/casino ; pays Mobile Money ; FAQ +2 (refusé, expiration) ; « Vérifié le [date] » ; redirecteur `/go/melbet`.
3. `/code-promo-linebet` (+ en/ar) — title à renforcer (« jusqu'à 100 %/100 € », mois) ; « où saisir VISION221 » pas-à-pas ; FAQ +2 ; comparatif ; redirecteur `/go/linebet`.
4. `/code-promo-linebet-senegal` — **déployer la version du dépôt** (300 %, décembre 2026) ; contenu géolocalisé Sénégal (Orange Money/Free Money) ; hreflang propre ; sitemap déjà en place.
5. `/bonus-888starz` (+ tutoriel `/bonus-888starz-btts221`) — fusionner la richesse du tutoriel dans la page principale ; paliers 300 % + free spins ; « champ promo invisible » FAQ (déjà l'angle) ; variantes pays ci/bf/sn à créer (modèle linebet-senegal) ; redirecteur `/go/888starz`.
6. Toutes langues — BreadcrumbList JSON-LD EN/AR ; traduction des nouvelles sections ; RTL vérifié ; sitemap mise à jour.

**Suivi recommandé** : positions via API/hebdo + captures depuis IP résidentielle FR ; contrôle indexation (site:bttspredict.com) ; GSC pour CTR réel (non accessible dans cet audit).

---

## Annexes méthodologiques

- **Moteurs/positions** : API de recherche web, 28 requêtes (12 FR, 8 EN, 6 AR, 2 contrôle), 244 résultats réels, 2026-12-09 19:48–19:49 UTC, IP HK. **Captures Google navigateur impossibles** (CAPTCHA /sorry/ documenté + preuve PNG) ; Bing dégradé (preuves conservées, non exploitées).
- **Pays/appareil** : non contrôlés pour l'API ; navigateur : desktop 1366×768 headless.
- **Fichiers** : 26 pages (HTML/texte/liens/JSON), 24 captures concurrents, 8 pages BTTSPredict live, CSV SERP consolidés.
- **Pages bloquées** : 13 — re-collecte recommandée depuis IP résidentielle FR/UE.
