# Concept C — VALIDATION (résultats réels, branche `design/concept-c-cards-2026-12-13`)

Toutes les valeurs ci-dessous proviennent d'exécutions effectives sur la
branche (dépôt cloné à jour). Aucun résultat n'est extrapolé.

> **Ré-validation complète du 2026-12-13** : chaque contrôle de ce document a
> été ré-exécuté sur l'état final du code (tsc 0 erreur après typage de
> `ci/render.tsx` — `demoCards: ConceptCPrediction[]`, 2 erreurs TS2322
> corrigées ; ESLint 0/0 ; Vitest 14/14 puis 148 fichiers / 1039 tests ;
> build harnais + contre-preuve ; interactions runtime clic/clavier ; captures
> régénérées par le pipeline CI avec 0 débordement et 0 erreur console).
> La contre-preuve « handler depuis un Server Component » échoue bien à la
> compilation : `Property 'onMatchClick' does not exist on type
> 'IntrinsicAttributes & PredictionCardCompactProps'` (exit 1).

> **Ré-validation finale du 2026-12-13 (après push, clone frais)** : clone
> propre de la branche, `npm ci` équivalent, puis ré-exécution intégrale —
> `tsc --noEmit` 0 erreur (exit 0) ; ESLint composant + test 0/0 et sources
> `ci/*.tsx|*.mjs` 0/0 ; Vitest Concept C **14/14** puis suite complète
> **148 fichiers / 1039 tests / 0 échec** ; build du site complet `npm run
> build` **exit 0** (JSON-LD, alt, liens arabes, match-links vérifiés par les
> scripts post-build) ; harnais Next.js 16.1.3 reconstruit à zéro : build exit
> 0 (`/server-pure`, `/server-interactive`, `/client-interactive` statiques,
> HTTP 200), contre-preuve ré-exécutée → `Type error: … Property 'onUnlock'
> does not exist on type 'IntrinsicAttributes & PredictionCardCompactProps'.`
> (exit 1), preuve runtime rejouée → clic « Débloquer » = handler appelé +
> URL inchangée + log `CC3_UNLOCK_CLICKED 015`, clavier Enter = `CC3_MATCH_CLICKED 015`,
> `/server-interactive` conserve `aria-disabled="true"`, 0 erreur console ;
> pipeline previews rejoué localement (esbuild → render → shoot) : 0
> débordement 320/390/768/1440 (page + cartes), RTL correct
> (`border-inline-start` → droite, `awayJustify` `flow-end`), 0 erreur
> console ; `concept-c-maquette.html` régénéré **byte-identique** au commit
> (preuve que le code poussé produit exactement le DOM/CSS publié) ; les 4
> JPEG régénérés ne diffèrent que par le bruit d'encodage du rasteriseur
> (chromium local ≠ CI) et sont re-commités depuis cette exécution ;
> vérification pixel des JPEG : fond `#0a111a` 23–56 %, cartes `#111c26`
> 37–59 %, cyan présent, aucune image blanche ; `git diff --check` propre ;
> build site sans modification de fichier suivi (fichier généré
> `promo-build-date.generated.ts` réverté).

## 1. TypeScript

| Commande | Résultat |
| --- | --- |
| `npx tsc --noEmit` (tout le dépôt) | **0 erreur** |

## 2. ESLint (config du dépôt)

| Commande | Résultat |
| --- | --- |
| `npx eslint src/components/design/ConceptC tests/concept-c-card.test.tsx` | **0 erreur, 0 warning** |

## 3. Tests

| Commande | Résultat |
| --- | --- |
| `npx vitest run tests/concept-c-card.test.tsx` | **14/14 passants** |
| `npx vitest run` (suite complète du dépôt) | **148 fichiers, 1039 tests, 0 échec** |

Couverture des 14 tests Concept C : variantes upcoming/live/finished, actions
avec URL (`<a href>`), actions sans URL (`aria-disabled` + title), `liveActions`
(bouton actif délégué au client), VIP verrouillé avec/sans `unlockUrl`,
markets vides (placeholder), scores manquants (tiret), libellés EN,
comparateur + note + meilleure cote, délégation client (`preventDefault`
+ handler, comportement natif sans handler).

## 4. Frontière Server / Client (Next.js 16.1.3 + React 19.2.7, versions du dépôt)

Preuve empirique sur harnais isolé (`next build` / `next start`) :

| Scénario | Résultat |
| --- | --- |
| Server Component → `<PredictionCardCompact data={…} />` | **prerender statique OK** (`/server-pure`, HTTP 200, cartes rendues) |
| Server Component → wrapper `"use client"` sans handler | **prerender statique OK** (`/server-interactive`, HTTP 200) |
| Server Component transmet un handler `onUnlock` à la carte pure | **échec de compilation** : `Type error: … { data: ConceptCPrediction; onUnlock: () => void } is not assignable to type 'IntrinsicAttributes & PredictionCardCompactProps'` — impossible à merger sans correction |
| Composant client → wrapper avec handlers, clic « Débloquer » | **handler appelé + `preventDefault`** : `console: CC3_UNLOCK_CLICKED 015`, URL inchangée, état affiché |

## 5. Responsive (Playwright, Chromium)

Mesure `document.scrollWidth` vs `innerWidth` et `scrollWidth` vs
`clientWidth` de chaque carte, sur `/maquette` :

| Viewport | Débordement page | Débordement cartes |
| --- | --- | --- |
| 320 px | non (320/320) | **aucun** |
| 390 px | non (390/390) | **aucun** |
| 768 px | non (768/768) | **aucun** |
| 1440 px | non (1440/1440) | **aucun** |

Corrections apportées pendant la validation : suppression de la colonne
grille fantôme `0px` du mobile (le span adverse `nowrap` y débordait de
3 px @390 et 43 px @768) → colonne retirée et côté adverse masqué
(`display:none`) ; wraps du bandeau ; paliers 380 px / 340 px.

## 6. RTL arabe (styles calculés, viewport 1440, section `dir="rtl"`)

| Contrôle | Valeur mesurée | Interprétation |
| --- | --- | --- |
| direction de la carte | `rtl` | contexte correct |
| bordure marchés | `border-inline-start: 1px` → bordure **à droite** (`border-right: 1px`, `border-left: 0`) | propriété logique inversée |
| bordure actions | `border-inline-start: 1px` → **à droite** | inversée |
| équipe away | `justify-content: flex-end` → alignée **à gauche** | miroir correct |
| tuiles de cotes | ordre DOM inversé visuellement (1ʳᵉ tuile à droite) | miroir correct |
| barres de probabilité | dégradé miroir (`270deg` en RTL) | remplissage droite→gauche |

> Mesure du 2026-12-13 (Chromium Playwright récent) : `awayJustify` est
> reporté `flow-end` (valeur calculée logique de `flex-end`, même rendu) ;
> `marketsBorderRight: 1px` confirme que la bordure `inline-start` tombe
> physiquement à droite en RTL.

Capture : `previews/concept-c-arabe.jpg`.

## 7. Erreurs console

Playwright (`console` type `error`/`warning` + `pageerror`) sur `/maquette` :
**0 message**.

## 8. Accessibilité et contrastes (calcul WCAG 2.1)

| Paire (sur carte `#111c26`) | Ratio | Seuil |
| --- | --- | --- |
| texte principal `#f1efe8` | 14,99:1 | AA normal |
| texte secondaire `#aeb7bb` | 8,45:1 | AA normal |
| texte atténué `#7f8d96` | 5,05:1 | AA normal |
| chips `#8b9aa6` | 5,97:1 | AA normal |
| cyan `#63c6d7` | 8,69:1 | AA normal |
| lavande VIP `#8B8DD6` | 5,65:1 | AA normal |
| WIN `#4CC38A` | 7,78:1 | AA normal |
| LIVE `#FFB86B` | 10,12:1 | AA normal |
| LOST `#F87171` | 6,23:1 | AA normal |
| CTA : `#101820` sur `#f1efe8` | 15,55:1 | AA normal |
| bouton VIP : `#0a111a` sur `#8B8DD6` | 6,21:1 | AA normal |

## 9. Palette — vérification des tokens réellement disponibles

Les tokens référencés par `concept-c.css` sont définis dans le bloc `:root`
final de `src/app/globals.css` (lignes 10773–10899) qui écrase les définitions
antérieures : `--color-bg-main:#0a111a`, `--color-card:#111c26`,
`--color-bg-secondary:#101a25`, `--color-border(-strong):rgba(219,230,234,.13/.24)`,
`--color-text-primary/secondary/tertiary:#f1efe8/#aeb7bb/#7f8d96`,
`--color-market-btts/over:#63c6d7/#9adbe3`, `--color-vip-accent:#8B8DD6`,
`--color-action-primary(-text):#f1efe8/#101820`.
Les valeurs littérales de fallback de `concept-c.css` sont **identiques** aux
valeurs résolues (aucun écart). Vérification rendue : fond mesuré
`rgb(10,17,26)`, carte `linear-gradient(rgb(17,28,38)→rgb(16,26,37))`,
accent `rgb(99,198,215)` sur la maquette autonome.

## 10. Données

Les données de démonstration (harnais, maquette, tests) sont **explicitement
fictives** : bandeau « ⚠️ PROTOTYPE DESIGN — toutes les données affichées sont
FICTIVES » sur chaque page, mentions dans les README et le corps des tests.
Aucune donnée réelle du site n'a été modifiée ni remplacée ; le harnais ne
touche pas au dépôt de données.

## 11. Git

| Contrôle | Résultat |
| --- | --- |
| `git diff --check origin/main...HEAD` | **propre** (aucune erreur d'espacement) |
| Diff vs `main` | fichiers **ajoutés uniquement**, aucun fichier existant modifié |
| Fichiers protégés (`src/app/globals.css`, `PredictionCardV2.tsx`, `BttsTodayDashboard.tsx`, `MatchCenter.tsx`, pages SEO…) | **intacts** |

## 12. Régénération des captures en CI

Les 4 captures JPEG et la maquette autonome de `previews/` sont **produites
par le workflow `.github/workflows/concept-c-previews.yml`** à partir du code
poussé sur la branche (renderToStaticMarkup du composant réel + captures
Playwright). Le workflow applique les mêmes gardes-fous que cette validation
locale — overflow page/carte à 320/390/768/1440 px, direction RTL, erreurs
console — et échoue si un contrôle ne passe pas ; les captures ne sont
commitées que si le rendu change. Aucun déploiement : le workflow n'écrit que
sur cette branche et ne touche à aucun fichier du site.

## 13. Problèmes connus restants

- Les emojis (🎯/💎/🔥/⚡) utilisent la police système : leur rendu varie
  légèrement selon la plateforme (comportement identique au site actuel).
- `concept-c-maquette.html` est une capture statique : l'interaction client
  (délégation) n'y est pas active — elle l'est via
  `PredictionCardCompactInteractive` dans l'application.
- L'intégration dans `PredictionCardV2` / `BttsTodayDashboard` /
  `MatchCenter` reste volontairement **non faite** (décision visuelle à
  venir) ; ces fichiers sont intacts.
