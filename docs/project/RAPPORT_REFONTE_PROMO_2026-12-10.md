# RAPPORT — Refonte SEO des pages promotionnelles (2026-12-10)

**Branche :** `refonte/promo-bookmakers-complete-2026-12-10` (base : tip `317200a`) · **PR :** #180 (draft, non fusionnée, aucun déploiement)
**Périmètre strict :** pages promo LineBet / 1xBet / MelBet / 888Starz en FR/EN/AR. Aucune autre page touchée.
**Codes affiliés inchangés :** VISION221 · vipbtts · Bttswin · btts221. Liens et paramètres d'affiliation inchangés.

---

## 1. Données réelles utilisées (GSC export 2026-12-10, période ~28 jours 2026-11-10 → 2026-12-07)

- Site entier : 2 572 clics / 23 703 impressions (316 pages listées).
- Pages promo listées : **11 URLs, 4 clics / 3 929 impressions (0,10 %)**.
- Requêtes promo (filtre large) : **121 requêtes, 2 clics / 3 837 impressions**.
- MelBet AR (`/ar/code-promo-melbet`) : **4 clics / 3 024 impressions / CTR 0,13 % / position 25,25** — les chiffres cités dans la mission correspondent exactement à cet export.
- Fichier brut : `gsc-data/analyse-gsc-2026-12-10.md` (analyse complète : pages, requêtes, pays, appareils, faisceaux).

## 2. Diagnostic — pages avec impressions sans clics

| URL | Clics/Imp | Pos | Cause principale identifiée | Correction appliquée |
|---|---|---|---|---|
| `/ar/code-promo-melbet` | 4 / 3 024 | 25,25 | Cluster AR (~2 700 imp) en positions 19-36 (pages 2-4) ; profondeur −34 % vs FR ; variantes orthographiques arabes absentes (ميلبيت، ميل بيت، الرمز الترويجي) ; pas de date de vérification ; BreadcrumbList absent | Intro/H1 enrichies (الرمز الترويجي، ميلبيت), +2 FAQ ciblées (الرمز الترويجي، أفضل برومو كود), guide 12 sections ×3 langues approfondi, breadcrumb JSON-LD, date de vérification, étapes 03-04 |
| `/code-promo-linebet-senegal` | 0 / 388 | 25,7 | Titre sans fraîcheur ni « bonus » ; contenu −55 % vs concurrents ; FAQ sans « jeux crash » ni « liste » | Titre daté « bonus 300 % (décembre 2026) », FAQ crash ajoutée, guide approfondi |
| `/bonus-888starz` | 0 / 299 | 22,7 | Pas de réponse « vérifier coupon »/« 2027 » ; FAQ list-pays grammaticalement cassée | FAQ 2026/2027 ajoutée, FAQ list-pays réparée (FR+EN), guide approfondi |
| `/en/code-promo-1xbet` | 0 / 202 | 26,5 | Angles « free bet / today » non couverts ; profondeur EN −22 % | Intro « free-bet promotions (promo store) », FAQ « free bet today », étapes 03-04, guide EN approfondi |

## 3. Diagnostic — pages quasi sans impressions

| URL | Imp | Pos | Lecture | Décision |
|---|---|---|---|---|
| `/code-promo-melbet` (FR) | 3 | 1,67 | Présente à la SERP = rang top, mais Google ne la montre presque jamais → couverture/contenu trop proche de la variante sénégal + autorité faible | Conservée + approfondie (pas de suppression, cf. consigne mission) |
| `/code-promo-1xbet` (FR) | 3 | 1,67 | Idem | Conservée + approfondie |
| `/en/code-promo-melbet`, `/en/bonus-888starz*` | 1-2 | 1-4 | Idem (volume de requête EN encore capté par les concurrents) | Conservées + approfondies |
| `/en/code-promo-linebet` | 2 | 28 | Route EN internationale récente | Conservée + approfondie |
| Aucune suppression, aucune redirection nouvelle, aucune fusion — conformes à la mission §4. |

## 4. Modifications appliquées au code (18 URLs concernées)

1. **`PromoGuideContent.tsx` — 36 sections (12 × FR/EN/AR) réécrites en profondeur** : le code affiché aujourd'hui, les bonus annoncés vs à vérifier, où saisir le code, disponibilité pays, liste des 4 codes, offres mensuelles, avant le dépôt, inscription pas à pas, application/APK, vérifier coupon, code refusé (6 vérifications), verdict. ~+900 mots/langue. Zéro invention : pas de montant, minimum, plafond, moyen de paiement ni d'éligibilité pays affirés.
2. **`LocalizedPromoClient.tsx`** : intros FR/EN/AR 1xBet/Melbet/Linebet enrichies (angles « free-bet (promo store) », « الرمز الترويجي ميلبيت ») ; étapes 01→04 (au lieu de 2) sur les 9 blocs.
3. **`promo-faq.ts`** : +5 FAQ calquées sur les requêtes GSC réelles (AR : الرمز الترويجي/ميلبيت, أفضل برومو كود ; EN : free bet today ; FR : crash, 2026-2027) ; réparation de 3 FAQ héritées cassées (grammaire FR/EN/AR + ponctuation collée aux codes).
4. **BreadcrumbList JSON-LD ajouté aux 5 pages `[locale]` qui en étaient dépourvues** (FR déjà conformes).
5. **Titre `/code-promo-linebet-senegal`** : « …VISION221 : bonus 300 % (décembre 2026) » (fraîcheur + tête de cluster).
6. **Fraîcheur affichée** : « Page générée le {date} » déjà rendue côté serveur sur chaque page (PromoValueContent, date Dakar du build) — conservée et vérifiée dans le HTML exporté.
7. **Aucune modification** : sitemap, layout, robots, accueil, pronostics, VIP, navigation, footer, composants hors promo.

## 5. Résultats mesurés (HTML exporté, build 2026-12-10)

- **898/898 tests vitest OK (129 fichiers)** — dont les gardes-fous honnêteté (aucune promesse d'activation, d'éligibilité pays, de moyens de paiement) ; `tsc --noEmit` OK ; build statique OK ; lint OK.
- JSON-LD : 396 blocs validés, 0 invalide ; BreadcrumbList présent sur les 18 pages promo.
- Mots/page (texte exporté) : FR 2 570-2 929 (base auditée : 1 747-2 057) · EN 2 142-2 337 · AR 1 729-1 893.
- `dir="rtl"` + `lang="ar"` vérifiés sur les 5 pages AR ; canonical ×18 ; codes exacts recopiables (handlers de copie = code exact, tests verrouillés).

## 6. Limites connues (honnêteté de ce rapport)

1. **hreflang émis en `hrefLang` (casse camel) par l'export Next 16** — HTML valide (attributs insensibles à la casse), préexistant, hors périmètre promo (layout gelé).
2. **`/ar/code-promo-linebet-senegal` n'existe pas** : politique AR verrouillée à 5 routes promo (tests) — conservée telle quelle.
3. **Écart code↔production** : la production sert aujourd'hui `/code-promo-linebet` (200) et 301 vers elle depuis `/code-promo-linebet-senegal`, alors que la branche conserve DEUX pages distinctes (internationale + Sénégal). La décision finale (redirect vs deux pages) se prend à la revue de la PR — la branche est alignée sur la structure visée par les tests.
4. **Position Google** : aucun classement ne peut être garanti ; le frein principal reste l'autorité de domaine (backlinks) — levier externe hors code.
5. **Hubs `/codes-promo` et `/en/promo-codes`** : création différée — sitemap gelé, aucune demande GSC mesurée aujourd'hui, risque de cannibalisation ; à réévaluer après la mesure GSC de janvier 2027.
6. Les rapports « Meta / Grok / Gemini » cités par la mission n'ont été trouvés ni dans les pièces jointes, ni dans le dépôt (toutes branches), ni dans le bac à sable ; leurs éventuels chiffres n'ont pas pu être recoupés — l'audit `audit-concurrents/` (26 pages, 28 requêtes, 244 résultats) et le PDF d'audit complet du 05/12 ont servi de références secondaires.
7. Mesure d'effet réelle : GSC début janvier 2027 (cibles : « برومو كود melbet » p.27 → top 10 ; « code promo linebet » p.25 → top 10 ; longues traînées déjà p.9-16 → page 1).

## 7. Vérifications exécutées

- `npx vitest run` : 898/898 · `npx tsc --noEmit` : OK · `npm run build` : OK (162 pages) · `npm run lint` : OK.
- Contrôles HTML exportés : titles/H1, canonical, hreflang, breadcrumb, dateModified, RTL, étapes 03-04, sections du guide, fraîcheur, codes exacts — tableau de contrôle dans le compte rendu final.
- Production vérifiée en **lecture seule** (301/200 confirmés) — aucune modification, aucun déploiement.
