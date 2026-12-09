# Analyse SEO concurrentielle — Code promo MelBet (FR/EN/AR)

Collecte : 2026-12-09 · Limites : voir `../google-serp/blocages/BLOCAGE-SERP-NAVIGATEUR.md`

## 1. Pages concurrentes collectées

| Page | HTTP | Mots | Code affiché | Occ. | Pos. code | Copie | FAQ | CTA | Tableaux | Sommaire |
|---|---|---|---|---|---|---|---|---|---|---|
| afrik-foot.com/code-promo-melbet | 200 | 3 500 | **AFMAX** | 32 | ~2,1 % | ✅ | ✅ 8 q. | 2 | 7 | ✓ |
| sportytrader.com/bookmakers/melbet/code-promo | 200 | 6 645 | **STYVIP1** | 71 | ~8,4 % | ✅ | ✅ 5 q. | 10 | ✓ | ✓ |
| basketusa.com/paris-sportifs/afrique/melbet/code-promo | 200 | 4 592 | **GAINTOP** | 36 | ~1,0 % | ✅ | ✅ 7 q. (FAQPage JSON-LD) | 3 | 9 | ✓ |
| chipy.com/bonus-blog/casino/melbet-casino-bonus-codes | 200 | 4 636 | **MELWLD** | 6 | ~28 % | ✅ 1 clic (.js-copy-to-clip) | ✅ 5 q. | ~15 | ✗ | ✗ |
| mbgb1111.org/fr/bonus/promo-code-3057271 | **000** | — | — | — | — | — | — | — | — | — |
| new.johnnybet.com/melbet-promo-code-ar | **404** | — | — | — | — | — | — | — | — | — |
| m-melbet.com / dailysports.net / tribuna.com | bloqués | — | — | — | — | — | — | — | — | — |

- **mbgb1111.org : site injoignable** depuis HK (timeout TCP ×3 — il figure pourtant #1–3 sur plusieurs requêtes SERP : le blocage est régional/IP, le site reste bien indexé).
- **new.johnnybet.com (variante AR) : 404 confirmée** (sous-domaine supprimé, sitemap 404) — la variante AR de JohnnyBet n'existe plus : **la SERP AR melbet est donc dégarnie**.
- Sportytrader melbet : page la plus profonde du dossier complet (6 645 mots), CTA ×10, « vérifié le 10/12/2026 » affiché, 8 hreflang, Article + BreadcrumbList.
- Chipy (EN) : structure « catalogue » — codes actuels + **codes expirés listés** (5MELEXC25…50MELCHIPY), dates par offre, 314 liens internes, 343 images toutes avec alt, hreflang ×9.
- Affiliation : redirecteurs internes `/go-*` (afrik-foot `/go-linebet-3650` modèle), `rel="sponsored"`, liens `?visit_bonus=` chez chipy.
- Auteurs affichés : Thomas Dupalan (afrik-foot), Quentin Despret (sportytrader), Mikael Derbal (basketusa, publié/modifié 2026-11-26).

## 2. Positions observées (API recherche web, 2026-12-09, pays non contrôlé)

- `code promo melbet` : mbgb1111.org absent de la #1 mais présent ; **m-melbet.com #3** (« Get FREE Promo Code »), chipy #7, tribuna #8, dailysports #9 (« Melbet Promo Code Today: ml_179352 »).
- `melbet welcome bonus` : **m-melbet.com #1** (« First Deposit Bonus »), eaglepredict #2, tribuna #7.
- `bonus melbet` : **m-melbet.com #1**, eaglepredict #2, m-melbet #6.
- AR : sur `برومو كود melbet` / `رمز ترويجي melbet` les domaines observés sont majoritairement miroirs officiels et aggregators (cf. `google-serp/AR/resultats.csv`) — **peu d'éditeurs concurrents structurés en arabe**.
- **bttspredict.com : absent de toutes les requêtes melbet**.

## 3. Modèles communs aux mieux positionnés

1. Titre « Code promo Melbet 2026 : CODE - Bonus 200 % (200 €) » — code + pourcentage + montant + année.
2. Code en premier écran (1–2 % du texte) + bouton copier universel (4/4 collectés).
3. FAQ riche (5–8 questions, FAQPage JSON-LD chez basketusa).
4. Tableaux bonus comparatifs (7–9 chez afrik-foot/basketusa), sommaire systématique.
5. Codes expirés listés (chipy) = signal de maintenance continue.
6. Section « pays africains » + Mobile Money (afrik-foot, sportytrader).

## 4. Comparaison avec BTTSPredict (`/code-promo-melbet`, live 2026-12-09)

| Critère | Concurrents (FR) | BTTSPredict FR | Verdict |
|---|---|---|---|
| Mots | 3 500–6 645 (≈ 4 600) | **1 753** | ❌ écart ×2,6 |
| Code dans title | 4/4 | oui — « Code promo Melbet Bttswin : jusqu'à 300 %… » (mention « B majuscule » utile) | ✅ |
| Copier | 4/4 | ✅ (78 occurrences du code, topbar) | ✅ |
| FAQPage JSON-LD | 4/4 | ✅ | ✅ |
| Tableaux comparatifs | 7–9 | présents mais peu nombreux (H2 ×7) | ⚠️ |
| Date de vérification affichée | 3/4 | non détectée | ❌ |
| Sections pays/Mobile Money | 4/4 | présentes (pays africains) mais moins développées | ⚠️ |

**Recommandations MelBet** : profondeur ×2 minimum, tableau paliers 200/300 %, sous-sections Sénégal/CI/RDC, « code refusé » (le B majuscule Bttswin est un angle différenciant déjà présent — le développer en FAQ), date de vérification affichée, tracker affilié + rel=sponsored. **Opportunité AR** : la variante JohnnyBet AR a disparu (404) → créer/renforcer la version AR (`/ar/code-promo-melbet`, 1 152 mots aujourd'hui) est l'ouverture la plus nette du dossier.
