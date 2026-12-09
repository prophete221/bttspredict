# Analyse SEO concurrentielle — Code promo 1xBet (FR/EN/AR)

Collecte : 2026-12-09 (curl UA navigateur + navigateur headless) · Méthode et limites : voir `../google-serp/blocages/BLOCAGE-SERP-NAVIGATEUR.md`

## 1. Pages concurrentes collectées

| Page | HTTP | Mots | Code affiché | Occurrences | Position code | Copie | FAQ | CTA | Tableaux | Sommaire | Breadcrumb |
|---|---|---|---|---|---|---|---|---|---|---|---|
| basketusa.com/paris-sportifs/afrique/1xbet/code-promo | 200 | 5 052 | **1XELIT** | 36 | ~2 % | ✅ bouton « Copier » | ✅ 7 q. (FAQPage JSON-LD) | 2 | ✓ | ✓ | ✓ |
| sportytrader.com/bookmakers/1xbet/code-promo | 200 | 5 401 | **STYVIP** | 61 | ~34 % | ✅ (composant HTML) | ❌ aucune | 7 | ✓ | ✓ | BreadcrumbList JSON-LD |
| topmercato.com/paris-sportifs/code-promo-1xbet | 200 | 4 773 | **TM1BET** | 33 | ~0,1 % | ✅ | ✅ 6 q. (FAQPage JSON-LD) | 3 | ✓ | ✓ | ✓ |
| goal.com/en/betting/1xbet-promo-code | 403 | — | — | — | — | — | — | — | — | — | — |

- **goal.com : géobloqué** depuis l'IP HK (« This content is not available in your location », template noindex). Re-collecte impossible depuis cet environnement ; aucune donnée inventée.
- Signaux d'affiliation observés : basketusa `rel="sponsored"` + redirecteur interne `/go-1xbet-3724` ; sportytrader 67 liens `/book/1xbet/promo` et `/book/1xbet/promotion-code` (`target="_blank"`) ; topmercato `/go-1xbet-3740` + `/go-1xbet-cp` en `rel="sponsored"` — tous des **redirecteurs internes trackés**, pas de lien affilié direct.
- Fraîcheur éditoriale : basketusa publié/modifié 2026-12-08 ; sportytrader publié 2026-11-23, modifié 2026-12-07, « vérifié le 10/12/2026 » affiché ; topmercato « Publié le 7 décembre 2026 » + « Vérifié aujourd'hui par notre équipe ». **La date de vérification affichée est un standard chez les concurrents.**
- Technos : WordPress + GTM + Cloudflare (basketusa, topmercato), GTM + Cloudflare (sportytrader).
- Données structurées : Article + FAQPage (basketusa, topmercato), BreadcrumbList + Article (sportytrader). Aucun hreflang sur basketusa/topmercato ; sportytrader = 11 variantes.

## 2. Positions observées (API recherche web, 2026-12-09, pays non contrôlé — voir blocages)

- `code promo 1xbet` : **1x-bet.mobi #1** (miroir officiel, page /fr/promo), global1xbet.com, 1x-bet.mobi #4 (« Coupon de vérification ») — les **miroirs officiels 1xBet** dominent cette requête FR.
- `code promo 1xbet Sénégal` : **1x-bet.mobi #1**.
- `bonus 1xbet` : YouTube dominant (3 occurrences), tribuna.com #8.
- Sportytrader présent sur 6 des requêtes FR du dossier 1xBet ; goal.com présent sur 2 requêtes EN/AR (mais inaccessible depuis HK).
- **bttspredict.com : absent de toutes les requêtes 1xBet** (contrôle `site:bttspredict.com` : 7 URL indexées dont /en et la racine, mais aucune page promo ne sort sur les requêtes promo).

## 3. Modèles communs aux mieux positionnés

1. **Titre = `Code Promo 1xBet 2026 : CODE | Bonus XX €`** — code en clair + montant + année/mois, dans les 3 pages FR accessibles.
2. **Code visible dès le premier écran** (position 0,1–2 % du texte chez basketusa/topmercato) + **bouton copier**.
3. **Bonus fractionné par palier** (200 %/300 %…), tableaux comparatifs, section « comment utiliser le code » en 4-5 étapes.
4. **FAQPage JSON-LD** (2 pages sur 3) + sommaire + breadcrumb.
5. **Signal de fraîcheur affiché** (« Vérifié aujourd'hui ») + dates de modification récentes.
6. Redirecteurs affiliés internes trackés avec `rel="sponsored"`/`nofollow`.

## 4. Comparaison avec BTTSPredict (`/code-promo-1xbet`, live 2026-12-09)

| Critère | Concurrents (médiane des 3 FR) | BTTSPredict FR | Verdict |
|---|---|---|---|
| Mots | 4 773–5 401 (≈ 5 000) | **1 747** | ❌ écart ×2,8 |
| Code dans title | oui (3/3) | oui — « Code promo 1xBet vipbtts : jusqu'à 300 % de bonus (décembre 2026) » | ✅ |
| Bouton copier | 3/3 | ✅ (topbar promo + « Copier le code vipbtts ») | ✅ |
| FAQPage JSON-LD | 2/3 | ✅ (Article + FAQPage + BreadcrumbList + Organization + WebSite) | ✅ |
| Date de vérification affichée | 3/3 (« Vérifié aujourd'hui ») | non détectée dans le HTML rendu | ❌ à ajouter |
| Sommaire + breadcrumb visibles | 3/3 | breadcrumb JSON-LD oui ; sommaire non détecté | ⚠️ |
| Redirecteurs affiliés trackés | 3/3 (rel=sponsored) | liens affiliés directs détectés (7 URLs 1xbet) | ⚠️ à tracker/rel=sponsored |
| Profondeur sémantique (paliers bonus, sections pays, guides APK, codes refusés) | forte (5 000 mots) | moyenne (1 747 mots, 7 H2) | ❌ principal levier |

**Recommandations 1xBet (détail complet et priorités dans `final-report/rapport-audit-seo-concurrentiel.md`)** : enrichir à ≥ 3 500 mots (paliers 200/300 %, section Sénégal/CI/Burkina, guide inscription pas-à-pas, codes refusés), afficher « Vérifié le [date] », ajouter redirecteur tracké + `rel="sponsored"`, sommaire ancré, viser les variantes « Sénégal » où le miroir officiel est seul concurrent FR éditorial sérieux.
