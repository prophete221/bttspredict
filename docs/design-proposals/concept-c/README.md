# Concept C — proposition de cartes de match (Minimaliste Data Terminal)

Proposition de refonte des cartes de match de BTTSPredict, validée visuellement
puis **100 % cohérente avec la palette officielle du site** (design system de
`src/app/globals.css`). Prototype finalisé : composant React server-safe,
wrapper client, tests, captures et maquette autonome — le tout isolé sur la
branche `design/concept-c-cards-2026-12-13`, sans aucun fichier existant modifié.

## Contenu de la branche

| Emplacement | Contenu |
| --- | --- |
| `src/components/design/ConceptC/PredictionCardCompact.tsx` | Composant React typé — Server Component pur (aucune props fonction) |
| `src/components/design/ConceptC/PredictionCardCompactInteractive.tsx` | Enveloppe `"use client"` — interactivité par délégation (`data-cc3-action`) |
| `src/components/design/ConceptC/concept-c.css` | Styles scoped `.cc3-*` (responsive 320/390/768/1440 + RTL logique + a11y) |
| `src/components/design/ConceptC/index.ts` | Exports publics |
| `src/components/design/ConceptC/README.md` | Usage + architecture Server/Client + mapping des couleurs |
| `tests/concept-c-card.test.tsx` | 14 tests Vitest (variantes, actions, i18n, délégation) |
| `docs/design-proposals/concept-c/previews/` | 4 captures JPEG + maquette HTML autonome |
| `docs/design-proposals/concept-c/ci/` | Scripts de rendu/capture (render.tsx + shoot.mjs) utilisés par le workflow |
| `.github/workflows/concept-c-previews.yml` | Workflow CI : régénère les captures depuis le code de la branche |
| `docs/design-proposals/concept-c/VALIDATION.md` | Résultats réels des contrôles (commandes + statuts) |

## Palette appliquée (extraite du site — vérifiée au runtime)

La palette de la maquette dorée initiale a été re-mappée sur les tokens réels
du site (38 substitutions exactes). **Vérification des tokens effectuée** :
le bloc `:root` final de `src/app/globals.css` (lignes 10773–10899) écrase les
définitions antérieures et résout exactement les valeurs ci-dessous ; les
fallbacks littéraux de `concept-c.css` sont alignés sur ces valeurs résolues.

| Élément | Avant (maquette dorée) | Après (palette site) |
| --- | --- | --- |
| Fond page | `#0A0C0F` | `#0a111a` (`--color-bg-main`) |
| Surface carte | `#11151C → #0E1117` | `#111c26 → #101a25` (`--color-card` → `--color-bg-secondary`) |
| Bordures | `rgba(255,255,255,.07/.05)` | `rgba(219,230,234,.13/.24)` (`--color-border[-strong]`) |
| Accent (barres, %, ligue, scores) | or champagne `#E3C072` | cyan analytique `#63c6d7` (`--color-market-btts`) |
| Dégradé accent clair | `#E9CB84` | `#9adbe3` (`--color-market-over`) |
| Accent sombre | `#D3A853` | `#3fa5b8` (assombrissement local) |
| VIP (badge, cover, Débloquer) | or champagne | lavande `#8B8DD6` (`--color-vip-accent`) |
| WIN (résultats validés) | `#5BC489` | `#4CC38A` (vert WIN réservé du site) |
| LIVE / Top pick | `#E8A33D` | `#FFB86B` (ambre live du site) |
| LOST | `#C96A6A` | `#F87171` |
| Textes | `#F0F3F7 / #98A2B3 / #5D6B7E` | `#f1efe8 / #aeb7bb / #7f8d96` |
| CTA primaire | dégradé or | ivoire `#f1efe8` sur texte `#101820` (`--color-action-primary[-text]`) |
| Fonds neutres | `rgba(255,255,255,…)` | `rgba(219,230,234,…)` (slate du site) |

Les couleurs des pastilles d'équipes (identités de clubs : Arsenal, Chelsea,
Bayern, Dortmund, Barça, OM…) sont conservées telles quelles — elles sont
sémantiques, pas décoratives.

## Variantes couvertes

1. **Carte standard** (à venir) — barres BTTS + Over 2.5, cotes, 2 CTA.
2. **VIP verrouillé** — cover lavande « Cotes réservées VIP » + Débloquer.
3. **LIVE** — score en direct, badge ambre.
4. **Terminé** — résultats validés (vert WIN) + verdict.
5. **VIP débloqué** — badge 💎, « Analyse VIP détaillée ».
6. **Comparateur multi-sources** — Pinnacle ⭐ / Bet365 / 1xBet + meilleure cote.
7. **Top pick analytique** — xG / possession, bordure cyan.
8. **Actions sans URL** — état « indisponible » explicite (`aria-disabled` + title).

## Captures et maquette (`previews/`)

| Fichier | Contenu | Dimensions |
| --- | --- | --- |
| `concept-c-desktop.jpg` | 7 variantes FR, viewport 1440 px | 1440 × 1434 |
| `concept-c-mobile.jpg` | mêmes variantes, viewport 390 px | 390 × 2579 |
| `concept-c-arabe.jpg` | section `dir="rtl"` arabe, viewport 1440 px | 1440 × 1000 |
| `concept-c-variantes.jpg` | vue complète FR + RTL (toutes variantes) | 1440 × 2067 |
| `concept-c-maquette.html` | maquette HTML **autonome** (CSS inline, zéro script) rendue par le composant réel — ouvrable hors ligne | — |

Les captures proviennent du rendu réel du composant (renderToStaticMarkup du
composant poussé sur la branche + captures Playwright) et correspondent
exactement au code de la branche. Elles sont **régénérées automatiquement en
CI** par le workflow `.github/workflows/concept-c-previews.yml` à chaque
evolution du composant, du CSS ou des scripts `ci/` — avec les mêmes gardes
fous : aucun débordement page/carte à 320 / 390 / 768 / 1440 px, direction
RTL correcte, zéro erreur console (le workflow échoue sinon). Contrôles
overflow identiques validés localement avec le harnais Next.js 16.1.3 +
React 19.2.7 (voir `VALIDATION.md`).

## Ce qui a été validé

- TypeScript (`tsc --noEmit`) : 0 erreur sur tout le dépôt.
- ESLint (config du dépôt) : 0 erreur, 0 warning sur le module et les tests.
- Tests Vitest : 14/14 pour le Concept C ; suite complète du dépôt 148
  fichiers / 1039 tests passants.
- Build Next.js 16.1.3 (harnais isolé, données du site intactes) : succès ;
  l'anti-pattern « handler transmis depuis un Server Component » échoue à la
  compilation — preuve de la frontière Server/Client.
- Rendu RSC runtime (prerender statique), interaction client réelle
  (clic → handler + `preventDefault`), erreurs console : 0.
- RTL arabe : propriétés logiques vérifiées par styles calculés + capture.
- `git diff --check` : propre.
- Aucun fichier protégé modifié (diff = fichiers nouveaux uniquement).

⚠️ **Toutes les données affichées dans les captures, la maquette et les tests
sont fictives** (équipes, probabilités, cotes inventées) — elles servent
uniquement à illustrer le design. Aucune donnée réelle du site n'a été lue,
modifiée ou remplacée.
