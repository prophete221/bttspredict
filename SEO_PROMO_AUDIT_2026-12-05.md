# Audit & refonte SEO — Pages promotionnelles (2026-12-05)

Mission (feu vert propriétaire) : « fais tous ce qui dois être fait pour que les pages
promotionnelles commencent à recevoir du trafic pour gagner de nouveaux inscrits avec
les différents codes promo ». Périmètre : pages promo uniquement, sans modification
des URLs existantes ni des codes affiliés exacts.

## 1. Constats d'audit

| # | Constat | Impact | Décision |
|---|---------|--------|----------|
| 1 | 5 titles quasi identiques (« Code promo X : bonus et conditions ») | Cannibalisation sémantique, CTR faible | Titles différenciés par intent + année |
| 2 | Meta descriptions copiées entre les 4 bookmakers | Google réécrit les snippets | Descriptions uniques, orientées action |
| 3 | Title AR Melbet : « هل يوجد رهان مجاني؟ » (pari gratuit ?) alors que l'offre n'en confirme pas | Mauvais clics, conversion nulle | Remplacé par un title bonus 300 % |
| 4 | IndexNow soumettait des URLs mortes (/blog, /bookmakers, /equipe, /presse, slugs 301) et omettait /code-promo-1xbet, /code-promo-melbet + toutes les versions EN/AR | Blocage d'indexation Bing | Liste resynchronisée (32 URLs) |
| 5 | Maillage interne vers les promos limité (accueil : 2 liens) | Crawl + PageRank limités | Accueil : 4 guides + comparatif interne sur chaque page |
| 6 | Contenu conforme (18+, « annoncé », pas de conditions inventées) | — | Red line préservée, aucun chiffre ajouté |

## 2. Changements livrés

### Titles + meta descriptions différenciés (FR / EN / AR)

| Page | Nouveau title FR | Intent visée |
|------|------------------|--------------|
| /code-promo-linebet-senegal | Code promo Linebet VISION221 : guide du bonus 300 % (2026) | code promo linebet, linebet bonus |
| /code-promo-1xbet | Code promo 1xBet vipbtts : bonus 300 % et activation (2026) | code promo 1xbet, activation |
| /code-promo-melbet | Code promo Melbet Bttswin : bonus 300 % expliqué (2026) | code promo melbet, explication |
| /bonus-888starz | Code promo 888Starz btts221 : bonus 300 % détaillé (2026) | bonus 888starz, code promo |
| /bonus-888starz-btts221 | Où saisir le code 888Starz btts221 ? Tutoriel d'application | où saisir code 888starz (how-to) |
| /linebet-promo-code | Linebet Promo Code VISION221 — How to Activate the 300% Offer (EN) | "linebet promo code" (EN) |

Versions EN/AR alignées dans `src/app/[locale]/...` (mêmes intents, casse des codes
inchangée : VISION221, vipbtts, Bttswin, btts221).

### Contenu de valeur — nouveau composant `PromoValueContent` (FR/EN/AR)

Ajouté sous chaque page promo :
- Ligne de fraîcheur « Guide mis à jour le {date Dakar} ».
- Tableau « Ce que l'offre annonce / Ce que vous devez vérifier » (bonus 300 %, cashback,
  bonus hebdomadaires) — aucune condition financière supplémentaire inventée.
- Comparatif des quatre codes partenaires avec liens internes croisés.
- Section confiance « Pourquoi passer par BTTSPredict » → /resultats-verifies,
  /historique, /methodologie (historique public gagnés/perdus vérifiable).

### FAQ long-tail (+3 par bookmaker × 3 langues)

Ciblent les vraies requêtes : validité par pays (Côte d'Ivoire, Cameroun…), expiration
du code, usage application/mobile, cumul cashback/bonus hebdo. Réponses non inventées :
tout renvoie à la vérification auprès de l'opérateur. Source unique `src/lib/promo-faq.ts`
(visible + JSON-LD FAQPage).

### Maillage interne

- Accueil : la section « Guides et offres » relie désormais les 4 guides (Linebet, 1xBet,
  Melbet, 888Starz) + BTTS signification (métadonnées de la page inchangées).
- Chaque page promo relie les 3 autres (déjà existant) + le comparatif interne ajoute
  des liens contextuels supplémentaires.

### IndexNow (scripts/submit-indexnow.mjs)

Liste resynchronisée (accord propriétaire) : 15 URLs FR principales + 5 promos FR +
6 EN + 6 AR. Les URLs mortes redirigées 301 ne sont plus soumises. Hash mis à jour
dans `tests/seo-preservation.test.ts` (fichier gelé, carve-outs du test respectés).

## 3. Ce qui n'a PAS été touché

- Aucune URL de page promo modifiée ni supprimée (pas de 301 nouveaux à gérer ;
  /linebet-promo-code reste couvert par la 301 .htaccess + canonical existants).
- Aucun code affilié, aucune casse de code, aucune promesse bonus ajoutée.
- sitemap.ts, robots.txt, seoSchemas.ts, layout.tsx, match/[slug], methodologie : inchangés.
- tests/deployment-security.test.ts : inchangé.

## 4. Validation

- `npx vitest run` : 750 tests OK (101 fichiers).
- `npm run lint` : OK.
- `npx tsc --noEmit` : OK.
- `npm run build` : export statique OK ; titles/meta/contenus vérifiés dans out/.

## 5. Suivi post-déploiement (à faire côté propriétaire)

1. GSC : l'export demandé n'est jamais parvenu au chat — le transmettre permettra de
   calibrer précisément (impressions vs CTR par page, requêtes réelles).
2. GSC > Sitemaps : soumettre /sitemap.xml après déploiement (IndexNow couvre Bing).
3. Surveiller dans GSC sous 7-14 jours : CTR des pages promo + indexation des /en/ /ar/.
