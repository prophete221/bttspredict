# BTTSPredict vs concurrents — comparaison par bookmaker et par langue

Données : rendu live bttspredict.com (lecture seule, 2026-12-09) vs pages concurrentes collectées (2026-12-09). Codes affiliés BTTSPredict **preservés** : vipbtts (1xBet), Bttswin (MelBet), VISION221 (LineBet), btts221 (888Starz). Aucun fichier du site modifié, aucune branche/PR/déploiement.

## 1. Synthèse par bookmaker (FR)

| Critère | 1xBet | MelBet | LineBet | 888Starz | BTTSPredict |
|---|---|---|---|---|---|
| Médiane mots concurrents (FR) | 4 773–5 401 | 3 500–6 645 | 2 543–4 879 | 3 935–5 521 | — |
| Mots BTTSPredict (live) | 1 747 | 1 753 | 1 785 | 2 042 / 2 057 | voir colonnes |
| Code dans title | vipbtts ✅ | Bttswin ✅ | VISION221 ✅ (sans montant) | btts221 ✅ | conforme |
| Bouton copier | ✅ | ✅ | ✅ | ✅ | ✅ (toutes langues) |
| FAQPage JSON-LD | ✅ | ✅ | ✅ | ✅ | ✅ FR (+ EN/AR sans BreadcrumbList) |
| Date de vérification affichée | ❌ absent | ❌ absent | ❌ absent | ❌ absent | ❌ |
| Redirecteur affilié tracké + rel=sponsored | ❌ liens directs | ❌ liens directs | ❌ liens directs | ❌ liens directs | à ajouter (standard concurrent) |
| Pages par pays | aucune | aucune | 1 (Sénégal — ⚠️ dupliquée en prod) | aucune | parierfacile ×4 pages pays chez 888starz CI |

## 2. Synthèse par langue (BTTSPredict live, page 1xBet comme référence)

| Langue | Mots | Title localisé | H1 | H2 | JSON-LD | Bouton copier | Constat |
|---|---|---|---|---|---|---|---|
| FR | 1 747 | ✅ | ✅ 1 | 7 | Organization, WebSite, Article, BreadcrumbList, FAQPage | ✅ | version la plus riche |
| EN | 1 365 | ✅ (« 1xBet Promo Code vipbtts: Up to 300% Bonus (December 2026) ») | ✅ | 7 | **BreadcrumbList absent** | ✅ | −22 % de contenu vs FR |
| AR | 1 152 | ✅ RTL (« برومو كود 1xBet vipbtts… ») | ✅ | 7 | **BreadcrumbList absent** | ✅ (« نسخ الرمز » vérifié dans le DOM) | −34 % de contenu vs FR ; concurrent AR JohnnyBet 404 → **dégarnie** |

Les méta descriptions, canonicals et hreflang (fr/en/ar/x-default) sont corrects sur les 8 pages live vérifiées. robots.txt permissif explicite (Googlebot/Bingbot/AI bots) ; sitemap.xml : 77 URLs dont 17 pages promo.

## 3. Écart code ↔ production constaté (fait observé, non modifié)

- `/code-promo-linebet-senegal` **en production** : title « Code promo Linebet VISION221 : inscription et bonus », 1 785 mots, canonical → `/code-promo-linebet` (duplique la page générique).
- **Dans le dépôt (main)** : title « Code promo Linebet VISION221 : jusqu'à 300 % de bonus (décembre 2026) » avec contenu Sénégal distinct.
- Conclusion : la production sert une version antérieure au code actuel du dépôt. Hors périmètre de cet audit (aucun déploiement effectué).

## 4. Recommandations priorisées (format exigé : problème / preuve / concurrent / action / bénéfice / priorité)

### R1 — Profondeur de contenu des pages promo (critique)
- **Problème** : pages BTTSPredict 2,3–2,8× plus courtes que les concurrents mieux positionnés.
- **Preuve** : 1 747–2 057 mots (live) vs 3 500–6 645 mots collectés (médiane ≈ 4 600) ; 5–7 H2 chez BTTSPredict vs 8–14 sections chez sportytrader/basketusa/afrik-foot.
- **Concurrent de référence** : sportytrader.com (5 400–6 645 mots, paliers de bonus + pays + FAQ + guides).
- **Action** : enrichir chaque page à ≥ 3 500 mots — paliers 200/300 %, section « code refusé », « où saisir le code », guides inscription pas-à-pas, modes de dépôt Mobile Money, sous-sections Sénégal/CI/RDC, comparatif avec les 3 autres bookmakers.
- **Bénéfice** : couverture sémantique des longues traînées (« code promo valide aujourd'hui », « inscription », « refusé »…), temps de lecture, signaux de qualité E-E-A-T.
- **Priorité** : **critique**.

### R2 — Date de vérification affichée (haute)
- **Problème** : aucun signal de fraîcheur affiché sur les pages BTTSPredict.
- **Preuve** : « Vérifié aujourd'hui » (basketusa ×3), « vérifié le 10/12/2026 » (sportytrader ×2), « Valide en décembre 2026 » (sportytrader-888starz) — présent chez 4 domaines concurrents sur 5 ; absent du HTML BTTSPredict (recherche DOM).
- **Concurrent de référence** : basketusa + sportytrader (systématique).
- **Action** : bandeau « Vérifié le [date] par BTTSPredict » près du code + mise à jour automatique à chaque déploiement.
- **Bénéfice** : CTR en SERP et confiance (l'internaute voit un code « actif aujourd'hui »).
- **Priorité** : **haute**.

### R3 — Redirecteurs affiliés trackés + rel="sponsored" (haute)
- **Problème** : liens affiliés directs vers les opérateurs (7–10 URLs détectées par page) sans tracking ni attribut.
- **Preuve** : tous les concurrents utilisent des redirecteurs internes trackés (`/go-1xbet-3724`, `/go-linebet-3650`, `/go-888starz-3727`, `/book/1xbet/promo`) avec `rel="sponsored"`/`nofollow`.
- **Concurrent de référence** : basketusa / afrik-foot (même widget), sportytrader.
- **Action** : `/go/<bookmaker>` interne + `rel="sponsored"` + attribution de campagnes — **sans modifier les codes affiliés existants** (vipbtts/Bttswin/VISION221/btts221 passent dans l'URL de destination).
- **Bénéfice** : mesure des conversions, conformité Google (liens commerciaux), PR préservée.
- **Priorité** : **haute**.

### R4 — Déployer la page Linebet Sénégal distincte (critique — écart code/production)
- **Problème** : la production canonicalise la page Sénégal vers la page générique → impossible à indexer sur « code promo linebet Sénégal » (requête où dailysports #10 et linebet.com sont les seuls concurrents observés).
- **Preuve** : live = title dupliqué + canonical → /code-promo-linebet ; dépôt main = version Sénégal complète distincte.
- **Concurrent de référence** : parierfacile (888starz CI : 4 pages pays aux positions #6–9).
- **Action** : déployer la version du dépôt (hors périmètre de cet audit), puis vérifier l'indexation.
- **Bénéfice** : page dédiée sur une requête à faible concurrence, trafic géolocalisé Sénégal.
- **Priorité** : **critique** (déjà corrigé dans le code, déploiement requis).

### R5 — Renforcer les versions EN/AR (haute)
- **Problème** : EN = −22 % et AR = −34 % de contenu vs FR ; BreadcrumbList JSON-LD absent sur EN/AR.
- **Preuve** : live 1 365 (EN) / 1 152 (AR) mots vs 1 747 (FR) ; json_ld_types comparés dans `comparisons/tableau-metadonnees.md`.
- **Concurrent de référence** : sportytrader (8–11 hreflang) ; JohnnyBet AR supprimé (404) → SERP AR dégarnie ; linebet.com officiel domine l'AR.
- **Action** : traduire/compléter les sections FR (paliers, FAQ, pays), ajouter BreadcrumbList EN/AR, viser les variantes AR où l'officiel seul est structuré.
- **Bénéfice** : captures AR/EN quasi vides de concurrents éditoriaux = acquérable ; cohérence i18n.
- **Priorité** : **haute**.

### R6 — Stratégie multi-pages pays (moyenne)
- **Problème** : une seule page par bookmaker, aucune variante pays.
- **Preuve** : parierfacile occupe #6–9 de « code promo 888starz Côte d'Ivoire » avec 4 pages pays ; requêtes « Sénégal »/« Côte d'Ivoire » présentes dans le cahier des charges SERP.
- **Concurrent de référence** : parierfacile.com.
- **Action** : dupliquer le modèle de la page linebet-senegal (dépôt) vers 888starz/1xbet/melbet (Sénégal, CI, Burkina, Gabon, RDC) avec bonus et conditions réellement vérifiés par pays.
- **Bénéfice** : requêtes géo à faible concurrence, CTR supérieur (titre pays + code).
- **Priorité** : **moyenne**.

### R7 — Vidéo YouTube (moyenne)
- **Problème** : YouTube occupe 9 des 12 requêtes FR (47 occurrences toutes requêtes) ; aucune vidéo BTTSPredict.
- **Preuve** : `google-serp/FR/resultats.csv` — www.youtube.com premier domaine FR.
- **Concurrent de référence** : chaînes YouTube de pronostiqueurs/affiliés.
- **Action** : 1 vidéo courte « où saisir le code vipbtts/btts221 » intégrée aux pages promo (vidéo + JSON-LD VideoObject).
- **Bénéfice** : présence double (web + vidéo) sur les SERP FR.
- **Priorité** : **moyenne**.

### R8 — Codes refusés / panneau « code expire » (faible)
- **Problème** : BTTSPredict ne liste pas les erreurs courantes de code.
- **Preuve** : chipy liste les codes expirés (5MELEXC25…) et « code refusé » est une section type chez basketusa/topmercato.
- **Action** : FAQ « pourquoi mon code est refusé » (casse Bttswin, pays éligibles, déjà client…) — Bttswin (B majuscule) est un angle déjà en place à amplifier.
- **Bénéfice** : longues traînées transactionnelles + réduction d'abandons affiliés.
- **Priorité** : **faible** (mais intégrée naturellement à R1).

## 5. Techniques concurrentes les plus intéressantes (récapitulatif)

1. Code en premier écran (< 2 % du texte) + bouton copier universel (13/13 pages collectées) — BTTSPredict ✅ déjà conforme.
2. Fraîcheur affichée (« Vérifié aujourd'hui ») + dates JSON-LD mises à jour au moins toutes les 2 semaines.
3. FAQPage JSON-LD + sommaire ancré + breadcrumb visible (standard 90 %).
4. Redirecteurs internes trackés `rel="sponsored"` (100 % des concurrents).
5. Multi-pages pays (parierfacile) et variantes linguistiques (sportytrader : 8–11 hreflang).
6. Tableaux comparatifs multi-bookmakers (cross-sell : les pages listent les 4 codes) — BTTSPredict le fait déjà (3 occurrences croisées par page) ✅.
7. Catalogue de codes expirés (chipy) = preuve de maintenance continue.
