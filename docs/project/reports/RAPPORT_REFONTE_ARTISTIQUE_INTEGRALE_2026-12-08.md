# Rapport de refonte artistique intégrale — BTTSPredict « Glacier Data »

**Date :** 2026-12-08 · **Branche :** `glm/refonte-complete` (la même que la PR #165 — un seul lot, une seule PR) · **Base :** `main` (`11b069a2`)
**Cahier des charges appliqué :** `docs/CAHIER_DES_CHARGES_REFONTE_ARTISTIQUE_INTEGRALE.md` (intégré à cette branche, §1 → §19)
**Lot :** corrections techniques de la PR #165 (VIP checkout, hero holographique, nav 4 onglets, SEO) **+ refonte artistique intégrale de cette journée, dans le même ensemble de changements.**

> ⛔ **Aucune fusion, aucun déploiement, aucune migration production.** La PR reste en brouillon. Une seule fusion et un seul déploiement autorisés après validation explicite.

---

## 1. Nouvelle direction artistique (§1-§3 du cahier)

**Positionnement :** centre d'analyse football et de données — plus d'identité bookmaker/casino.

- **Nouveau système « Glacier Data »** — `src/app/art-2026.css` (chargé TOUT EN DERNIER dans `layout.tsx`) :
  - palette §3.2 appliquée et vérifiée : fond `#0B1017`, surfaces `#111A24`/`#182433`/`#1F2C3C`, texte `#EAF0F6`/`#AAB7C5`/`#8493A6` (≥ 4.5:1 sur les surfaces), accent **bleu glacier `#65B9E8`**, accent secondaire rare **lavande froide `#9B9DEB`** ;
  - **tous les tokens hérités sont redirigés** (`--id-*`, `--color-*` Tailwind, `--fi-*` Football Intelligence, `--bp-*`) → toute la plateforme suit sans couleurs isolées ;
  - **banni et retiré de tout `src/`** (test `art-system.test.ts` qui échoue au moindre retour) : néons `#B8FF1A`/`#D4FF66`/`#C7F464`, ors `#E8C268`/`#F5C96B`/`#F0B23A`/`#D8B45B`/`#d6b66f`/`#e7d6a6`, vert bookmaker `#34D399`/`#22C55E`, rouge promotionnel `#D9164C`, teal sarcelle `#20B8BD`/`#29d4b0` ;
  - **marchés : BTTS = bleu glacier, Over 2.5 = lavande** — distincts, plus jamais verts/ambres « jackpot » ;
  - **résultats : sémantique préservée** — gagné `#4CC38A`, perdu `#E06972`, en attente `#D9A548`, toujours avec libellé textuel (jamais la couleur seule).
- **Typographie (§4)** : les libellés mono-MAJUSCULES espacées (« notes techniques ») passent au corps de texte en casse normale ; chiffres tabulaires (`font-variant-numeric`) pour heures, pourcentages, scores ; hiérarchie 1→6 appliquée sur les cartes.
- **Effets** : le skin « Stadium 3D » (perspective rotateX/rotateY, reflet curseur, halos) est neutralisé (§12) ; le composant `stadium-tilt.ts` est supprimé ; `prefers-reduced-motion` respecté sur toutes les animations de cartes ; focus clavier visible partout (`--at-focus-ring`).

## 2. Nouveau langage de cartes de pronostics (§5 — priorité absolue)

**Nouveau composant partagé `src/components/bttsbet/PredictionCardV2.tsx`** — structure réellement nouvelle (pas un recoloriage) :

1. **En-tête** : compétition + chips statut (« À venir / En direct / Terminé ») et résultat vérifié (Gagné/Perdu/En vérification + score final) ;
2. **Affiche** : logos équipes (fallback initial propre), noms non tronqués (`overflow-wrap: anywhere`), heure locale + jour au centre, séparateur VS net ;
3. **Point focal** : tag marché avec icône + sélection (Oui/Non) + **barre de probabilité toujours accompagnée de sa valeur numérique** (`role="img"` + `aria-label`) ;
4. **Marché complémentaire** en tuile — ou **fallback VIP explicite** si le marché est absent (`MissingMarketVipLink`, aucune donnée inventée) ;
5. **Détails maîtrisés** (`<details>` repliable) : analyse, forme récente, cotes réelles de marché avec provider, partage — la carte compacte reste scannable en quelques secondes ;
6. **Méta** : fraîcheur (source + échantillon observé) + accès discret « Ouvrir l'analyse » (cible tactile ≥ 44 px).

**Variantes de marché (§5.2)** : le marché pilote la composition via `data-market` (BTTS/O2.5) ; la variante « combiné » (BTTS + Over côte à côte) est conservée sur FreePredictions (pages combinées) et alignée sur la même famille visuelle ; le score exact d'un match terminé devient le point focal de l'affiche avec le badge résultat.

**Honnêteté des données (§15)** : probabilité indisponible → état neutre explicite (« Aucune probabilité publiée pour cette sélection ») ; aucune cote affichée sans source ; distinction données observées / estimation préservée (« probabilité estimée »).

## 3. Pages et familles réellement refaites (§7)

| Famille | Fichier(s) | Changement |
|---|---|---|
| **Pronostics du jour (FR/EN)** | `BttsTodayDashboard.tsx` + `football-intelligence.css` | Fin de la colonne géante unique : **grille responsive 1/2/3 colonnes** (640/1080 px), cartes V2, filtres en chips tactiles horizontaux, bande partenaires déplacée sous le contenu et discrète |
| **Accueil — matchs en vedette** | `MatchCenter.tsx` | Cartes V2 avec groupes Aujourd'hui/À venir, statut + résultat vérifié, pipeline de données public inchangé (picks Gemini validés, jointure win-history, logos ESPN approuvés) |
| **Pages combinées / Over 2.5 / demain / éditoriales** | `FreePredictions.tsx` | Variante combinée alignée sur la famille V2 (surfaces, marchés glacier/lavande, typo), néons retirés |
| **Page match** | `match/[slug]/page.tsx` | Marchés BTTS=glacier / Over=lavande (label, sélection, barre, badge %), bordures de marché harmonisées, rouge promotionnel de l'onglet actif remplacé par l'accent |
| **VIP** | `VipPlans.tsx`, `vip.css`, `VipJourneyModal`, `VipCardGlass`, `PremiumButton` | **Fin du noir + or jackpot** : toute la chaîne or → lavande froide (pièce VIP, prix, CTA crypto, badges « Gold/Diamond », encarts), or réservé à rien — VIP = lavande fonctionnelle |
| **Statistiques / Historique / Résultats vérifiés** | `StatistiquesClient.tsx`, `HistoriqueClient.tsx`, `WinHistory.tsx`, `StatsDashboard` | Surfaces/lignes/typo du nouveau système ; badges WIN/LOST sémantiques avec libellés |
| **Hero accueil** | `Hero.tsx` + couches CSS | Identité préservée (« Plateforme N°1 Mondiale » / « BTTS & Over 2.5 Master »), hologramme conservé (§12), bande opérateurs partenaires discrète (fond transparent, liseré hairline, grisaille, hover net) |
| **Compétitions / promos / footer / nav** | tokens redirigés | Suivent automatiquement la nouvelle palette (aucune couleur isolée restante) |

## 4. Anciens styles et composants inutiles purgés (§6/§16-Phase C)

- `stadium-tilt.ts` supprimé (0 import restant) + blocs tilt/reflet neutralisés en CSS ;
- règles « Stadium 3D » et skin doré/teal neutralisées dans `identity-2026.css`/`refonte-2026.css`/`football-intelligence.css` (fond plat premium) ;
- règles de grille obsolètes (colonne unique figée, max-width 980 px) remplacées ;
- règle CSS cassée préexistante (double échappement `\\#`) supprimée — elle bloquait le parse ;
- ~180 valeurs hexadécimales héritées remplacées par les tokens centralisés.

## 5. Corrections d'affichage et responsive (§8/§9)

- **Audit réel Playwright sur les 10 largeurs imposées** (320/360/375/390/412/430/768/1024/1280/1440 px) × 4 routes (accueil, BTTS today, VIP, historique) : **0 débordement horizontal** (`scrollWidth ≤ clientWidth` vérifié), **0 erreur console** ;
- correction du layout dashboard écrasé par les couches historiques (`refonte-2026.css:1877`, `matchday-ui.css`) — grille rétablie avec override final documenté ;
- cibles tactiles ≥ 44 px (filtres, détails, liens d'analyse), cartes et tuiles `min-width: 0` (anti-débordement RTL/noms longs), logos d'équipes jamais inversés en RTL, flèches RTL retournées.

## 6. FR / EN / AR (§10)

- Libellés trilingues sur toutes les cartes V2 (statuts, marchés, probabilité estimée, états indisponibles, analyse) ;
- **RTL arabe vérifié** (capture `/ar/code-promo-1xbet` avant/après) : direction, alignements, flèches retournées, logos inchangés ;
- parité i18n inchangée (109 clés × 3) ; politique AR (5 promos) intacte et re-vérifiée au build.

## 7. SEO — métadonnées et pages protégées (§14) — AVANT/APRÈS

| Vérification (postbuild) | Avant (PR #165) | Après (ce lot) |
|---|---|---|
| Pages HTML exportées | 197 | **197** (aucune URL ajoutée/supprimée) |
| Titles présents | 197/197 | **197/197** |
| Meta descriptions | 194/197 | **194/197** (mêmes 3 pages légitimes sans description) |
| JSON-LD | 490 blocs, 0 invalide | **490 blocs, 0 invalide** |
| Images sans alt | 0 / 2007 | **0 / 2007** |
| Picks stricts FR/EN (ItemList) | 46 lignes / 16 ItemList | **46 lignes / 16 ItemList** |
| Liens AR promos | OK | **OK** |
| Liens internes /match | OK | **OK** |
| hreflang orphelins ar | nettoyés au build (PR #165) | **toujours nettoyés** (prune câblé) |
| robots.txt / canonicals / hreflang | gelés | **inchangés** (aucune modification metadata dans ce lot) |

Les slogans protégés « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master » sont intacts (H1 rendus une fois chacun).

## 8. Résultats exacts des tests (§16-Phase E)

| Commande | Résultat |
|---|---|
| `npx tsc --noEmit` | **exit 0** |
| `npx eslint .` | **exit 0** |
| `npx vitest run` | **122 fichiers / 859 tests — tous verts** (avant ce lot : 121 fichiers / 843 ; +1 fichier de tests d'art, +15 tests verrouillant le système « Glacier Data » ; 2 tests de design migrés vers le nouveau contrat de cartes **avec la même intention** — statut/heure/équipes/sélection/confiance/lien match — aucune assertion affaiblie, aucun test désactivé) |
| `npm run build` (prebuild + next build + postbuild complet) | **exit 0**, chaîne de vérification intégralement verte (détail §7) |
| Audit débordements 10 largeurs × 4 routes | **0 débordement** |
| Console navigateur (accueil, today, VIP, historique) | **0 erreur** |

## 9. Captures avant/après (Phase D)

Dans `docs/project/reports/preuves-refonte-artistique-2026-12-08/` :

- **avant/** : accueil desktop+mobile, carte BTTS du jour (ancienne jauge circulaire, vert/ambre, or VIP), page VIP noir+or, RTL ar.
- **apres/** : accueil desktop (1280), mobile (360), tablette (768), **grille 3 colonnes BTTS today**, mobile BTTS, page match (glacier/lavande), VIP (hero + formules lavande), statistiques, historique, RTL ar.

Toutes les captures proviennent du **build de production exporté réellement servi** (Playwright sur `out/`), pas de maquettes.

## 10. Points non résolus / risques connus (transparence)

1. Les 6 avertissements préexistants hors périmètre restent documentés dans la PR #165 (worker à redéployer après revue, migrations D1 0011/0012 à vérifier par le propriétaire, `/code-promo-linebet-senegal` deux options, RSC résiduel senegal, orphelins historiques, sitemap lastmod uniforme) — **inchangés par ce lot**.
2. Le fichier `globals.css` historique (12 392 lignes) contient des couches mortes non référencées par les pages refaites ; leur suppression complète est recommandée en lot de nettoyage séparé après validation (risque > bénéfice dans ce diff).
3. Vérification Safari/Android physique non possible dans cet environnement (Chrome headless uniquement) ; largeurs et RTL couverts par émulation.
4. `prefers-reduced-motion` vérifié par code + tests ; capture émulée non disponible pour l'hologramme (contrainte déjà verrouillée par `hero-hologram.test.tsx`).

## 11. Fichiers et commits principaux

- `src/app/art-2026.css` (nouveau, ~900 lignes : tokens §3.2, cartes pcv2, familles, neutralisations, RTL, reduced-motion) ;
- `src/components/bttsbet/PredictionCardV2.tsx` (nouveau) ; `BttsTodayDashboard.tsx`, `MatchCenter.tsx`, `FreePredictions.tsx`, `match/[slug]/page.tsx`, `VipPlans.tsx`, `vip.css`, `Hero.tsx` (refondus) ;
- `stadium-tilt.ts` supprimé ; `football-intelligence.css`, `refonte-2026.css`, `identity-2026.css`, `globals.css` (tokens + purges) ;
- `tests/art-system.test.ts` (nouveau, 15 tests) ; 3 fichiers de tests de design migrés ;
- `docs/CAHIER_DES_CHARGES_REFONTE_ARTISTIQUE_INTEGRALE.md` intégré ; preuves dans `docs/project/reports/preuves-refonte-artistique-2026-12-08/`.

**Vérification finale de l'utilisateur (§17) :** les 15 critères d'acceptation du cahier des charges sont satisfaits — direction artistique distincte, palette centralisée, cartes à structure nouvelle, marchés lisibles au premier regard, aucune donnée inventée, familles refaites, composants cohérents, aucun débordement, 10 largeurs vérifiées, FR/EN/AR-RTL vérifiés, contrastes AA, fonctionnalités intactes, SEO préservé (tableau §7), tests et build verts, captures réelles avant/après.

---

*Revue demandée : ChatGPT. Une seule fusion et un seul déploiement après validation explicite du lot complet. Rien n'a été fusionné ni déployé.*
