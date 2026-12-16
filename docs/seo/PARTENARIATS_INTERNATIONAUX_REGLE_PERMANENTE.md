# Règle permanente — partenariats bookmakers internationaux

**Portée : toutes les pages BTTSPredict, toutes les langues (FR / EN / AR), tous les composants et tous les supports éditoriaux.**

## Règle obligatoire

Les partenariats BTTSPredict avec les quatre bookmakers ci-dessous sont des **partenariats internationaux**, et non des affiliations réservées au Sénégal ou à une région :

| Bookmaker partenaire | Code exact | Portée du partenariat |
|---|---|---|
| 1xBet Global | `vipbtts` | Programme international 1xBet Global. Ce n'est pas le programme 1xBet Sénégal. |
| LineBet | `VISION221` | Partenariat international LineBet. |
| MelBet | `Bttswin` | Partenariat international MelBet. |
| 888Starz | `btts221` | Partenariat international 888Starz. |

## Distinction essentielle

Un **partenariat international** ne signifie pas que le bookmaker, le code ou une promotion est légalement accessible dans tous les pays. L'accès, les licences applicables, les devises, les moyens de paiement, les bonus et les conditions peuvent varier selon le marché, l'entité opératrice et le compte.

Il faut donc :
- présenter les quatre relations comme internationales ;
- ne jamais décrire LineBet, MelBet ou 888Starz comme des partenariats africains ou sénégalais ;
- ne jamais remplacer 1xBet Global par 1xBet Sénégal, ni utiliser un domaine national comme source de conditions du partenariat Global ;
- ne jamais reprendre les conditions d'une version nationale pour les présenter comme des conditions internationales ;
- ne jamais promettre une disponibilité « dans tous les pays » sans preuve officielle par juridiction ;
- distinguer clairement les faits confirmés, les informations annoncées mais en attente de confirmation, et les conditions inconnues ;
- attendre les réponses écrites des responsables avant de modifier les pourcentages, plafonds, dépôts minimums, exigences de mise, cotes ou délais non confirmés.

## Zones à contrôler à chaque modification

Cette règle s'applique aux pages FR, EN et AR, aux hubs, titres et meta descriptions, H1, FAQ visibles et JSON-LD, cartes, CTA, guides, composants partagés, liens officiels, liens affiliés, tutoriels et éventuels contenus réutilisables. Les anciens slugs régionaux peuvent être conservés pour la compatibilité SEO, mais leur contenu ne doit pas présenter le partenariat comme régional.

## Référence technique

La politique est centralisée dans `PARTNER_SCOPE_POLICY` dans `src/lib/constants.ts`. Le test `tests/international-partner-positioning.test.ts` doit rester vert. Toute nouvelle page bookmaker doit réutiliser cette règle et les codes exacts ci-dessus.

**Cette règle prévaut sur toute ancienne copie, maquette, branche, recommandation ou implémentation qui présenterait un partenariat comme régional.**
