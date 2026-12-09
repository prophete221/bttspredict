# Analyse SEO concurrentielle — Code promo 888Starz (FR/EN/AR)

Collecte : 2026-12-09 · Limites : voir `../google-serp/blocages/BLOCAGE-SERP-NAVIGATEUR.md`

## 1. Pages concurrentes collectées

| Page | HTTP | Mots | Code affiché | Occ. | Pos. code | Copie | FAQ | CTA | Tableaux | Sommaire | Breadcrumb |
|---|---|---|---|---|---|---|---|---|---|---|---|
| sportytrader.com/bookmakers/888starz/code-promo | 200 | 5 521 | **STYVIP8** | 62 | ~10 % | ❌ | ✅ 5 q. visibles | 8 | ✓ | ✓ | BreadcrumbList JSON-LD |
| basketusa.com/paris-sportifs/afrique/888starz/code-promo | 200 | 3 935 | **NETVIP** | 29 | ~1 % | ✅ (widget nsn-coupon) | ✅ 7 q. (FAQPage JSON-LD) | 2 | ✓ | ✓ | visible ✓ |
| 888starz.bet/en/bonus/rules/1st (officiel) | **203→/en/block** | — | — | — | — | — | — | — | — | — | — |
| wincomparator.com/bookmakers/888starz/promo-code | **403** | — | — | — | — | — | — | — | — | — | — |
| parierfacile.com/code-promo-888starz-ci | **000** | — | — | — | — | — | — | — | — | — | — |

- Site officiel : **géo-bloqué depuis HK** (règle 2371, geoCode=HK → /en/block) — il reste #1 sur « bonus 888starz » (5 URLs officielles dans le top 10 de cette requête) : blocage IP local uniquement.
- wincomparator (FR #2) : Cloudflare WAF dur, non collectable ; parierfacile (FR #6, ciblage Côte d'Ivoire « 1TRE ») : site injoignable depuis HK (timeout ×6) — **preuves archivées, aucune donnée inventée**.
- basketusa : publié/modifié 2026-11-26, auteur Mikael Derbal, widget coupon dédié avec bouton « Copier » et redirecteur `/go-888starz-3727` en `rel="sponsored"`.
- sportytrader : publié 2026-11-19, modifié 2026-12-07, « Valide en décembre 2026 » affiché, 74 liens nofollow (maillage affilié dense), breadcrumb Accueil → Bookmakers Afrique → Codes Promo → 888Starz.

## 2. Positions observées (API recherche web, 2026-12-09, pays non contrôlé)

- `code promo 888starz` : wincomparator #2, chipy #3, 888starz.bet #4, nostrabet #7, tribuna #9 — **aucun éditeur FR majeur type sportytrader/basketusa dans le top 3** ; niches et miroirs.
- `bonus 888starz` : **888starz.bet officiel #1–5** (5 URLs) puis chipy #6, eaglepredict #7 — l'officiel écrase cette requête.
- `888starz bonus code` (EN) : nostrabet #2, chipy #3, 888starz.bet #4, wincomparator #6.
- `code promo 888starz Côte d'Ivoire` : **parierfacile.com occupe les positions #6–9 avec 4 pages géolocalisées** (CI, Burkina, Gabon, code « 1TRE ») — stratégie multi-pages pays visible même depuis une collection partielle.
- AR (`برومو كود 888starz`) : miroirs officiels et aggregators ; **quasi aucun éditeur structuré en arabe**.
- **bttspredict.com : absent de toutes les requêtes 888starz** (il possède pourtant 2 pages + locales).

## 3. Modèles communs aux mieux positionnés

1. Titre avec code + montant : « Code promo 888starz 2026 : NETVIP | Bonus 400 € » / « …: 300 % jusqu'à 400 € de bonus à miser ».
2. Bouton copier + widget coupon dédié (basketusa).
3. FAQPage JSON-LD (basketusa) ; FAQ visible (sportytrader).
4. Signal de fraîcheur : « Valide en décembre 2026 » (sportytrader).
5. **Stratégie multi-pages par pays** (parierfacile : une page par pays avec code et bonus recalculés) — la technique la plus intéressante du dossier 888Starz.
6. Comparaison avec autres bookmakers + section casino/free spins (déjà partiellement présente chez BTTSPredict).

## 4. Comparaison avec BTTSPredict (`/bonus-888starz` + `/bonus-888starz-btts221`, live 2026-12-09)

| Critère | Concurrents (FR collectés) | BTTSPredict FR | Verdict |
|---|---|---|---|
| Mots | 3 935–5 521 (≈ 4 700) | **2 042 / 2 057** | ❌ écart ×2,3 |
| Code dans title | 2/2 | oui — « Code promo 888Starz btts221 : jusqu'à 300 %… » + page tutoriel dédiée | ✅ |
| Copier | 2/2 | ✅ (85 et 112 occurrences du code) | ✅ |
| FAQPage JSON-LD | 2/2 | ✅ (Article + FAQPage + BreadcrumbList) | ✅ |
| Pages par pays (CI/Sénégal…) | parierfacile ×4 pages pays | aucune page 888starz par pays | ❌ opportunité |
| Date de vérification affichée | sportytrader oui, basketusa non | non détectée | ⚠️ |
| Profondeur tutoriel « où saisir le code » | basketusa oui | `/bonus-888starz-btts221` = page tutoriel dédiée | ✅ différenciant à amplifier |

**Recommandations 888Starz** : la requête « code promo 888starz » n'a **aucun éditeur FR de premier plan dans son top 3** → c'est la requête la plus accessible des quatre. Enrichir à ≥ 3 500 mots, créer des variantes pays (Sénégal/CI) sur le modèle du dépôt (page linebet-senegal existante), date de vérification affichée, FAQ élargie (codes refusés, champ promo invisible — l'angle tutoriel btts221 est déjà un bon différenciateur), rel=sponsored sur les liens affiliés.
