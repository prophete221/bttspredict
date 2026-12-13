# Concept C — proposition de cartes de match (Minimaliste Data Terminal)

Proposition de refonte des cartes de match de BTTSPredict, validée visuellement
puis re-teintée pour être **100 % cohérente avec la palette officielle du site**
(design system Phase 6 de `src/app/globals.css`).

## Contenu de la branche

| Emplacement | Contenu |
| --- | --- |
| `src/components/design/ConceptC/PredictionCardCompact.tsx` | Composant React typé (présentationnel) |
| `src/components/design/ConceptC/concept-c.css` | Styles scoped `.cc3-*` (responsive + RTL) |
| `src/components/design/ConceptC/index.ts` | Exports publics |
| `src/components/design/ConceptC/README.md` | Usage + mapping des couleurs |

## Palette appliquée (extraite du site, Phase 6 finale)

La palette de la maquette dorée initiale a été re-mappée sur les tokens réels
du site via un script de substitution (38 substitutions exactes) :

| Élément | Avant (maquette dorée) | Après (palette site) |
| --- | --- | --- |
| Fond page | `#0A0C0F` | `#0a111a` (`--color-bg-main`) |
| Surface carte | `#11151C → #0E1117` | `#111c26 → #101a25` (`--color-card`) |
| Bordures | `rgba(255,255,255,.07/.05)` | `rgba(219,230,234,.13/.09)` |
| Accent (barres, %, ligue, scores) | or champagne `#E3C072` | cyan analytique `#63c6d7` (`--color-market-btts`) |
| Dégradé accent clair | `#E9CB84` | `#9adbe3` (`--color-market-over`) |
| Accent sombre | `#D3A853` | `#3fa5b8` |
| VIP (badge, cover, Débloquer) | or champagne | lavande `#8B8DD6` (`--color-vip-accent`) |
| WIN (résultats validés) | `#5BC489` | `#4CC38A` (vert WIN réservé du site) |
| LIVE / Top pick | `#E8A33D` | `#FFB86B` (ambre live du site) |
| LOST | `#C96A6A` | `#F87171` (`badge-danger`) |
| Textes | `#F0F3F7 / #98A2B3 / #5D6B7E` | `#f1efe8 / #aeb7bb / #7f8d96` |
| CTA primaire | dégradé or | ivoire `#f1efe8` sur texte `#101820` (traitement des CTA du site) |
| Fonds neutrals | `rgba(255,255,255,…)` | `rgba(219,230,234,…)` (slate du site) |

Les couleurs des pastilles d'équipes (identités de clubs : Arsenal, Chelsea,
Bayern, Dortmund, Barça, OM…) sont conservées telles quelles — elles sont
sémantiques, pas décoratives.

## Variantes couvertes

1. **Carte standard** (à venir) — barres BTTS + Over 2.5, cotes, 2 CTA.
2. **VIP verrouillé** — cover lavande « Cotes réservées VIP » + Débloquer.
3. **LIVE** — score en direct, badge ambre pulsé.
4. **Terminé** — résultats validés (vert WIN) + verdict.
5. **VIP débloqué** — badge 💎, analyse VIP détaillée.
6. **Comparateur multi-sources** — Pinnacle ⭐ / Bet365 / 1xBet + meilleure cote.
7. **Top pick analytique** — xG / possession / forme, bordure cyan.

## Ce qui a été validé avant composantisation

- Maquette HTML/CSS statique rendue en 4 captures (desktop 1440 px, mobile
  390 px, RTL arabe, variantes) et vérifiée visuellement.
- Syntaxe du composant validée (esbuild, zéro erreur).
- Aucun fichier protégé modifié (les captures et scripts de validation restent
  hors dépôt, dans les livrables de session).

⚠️ **Toutes les données affichées dans les captures et exemples sont fictives**
(équipes, probabilités, cotes inventées) — elles servent uniquement à
illustrer le design.
