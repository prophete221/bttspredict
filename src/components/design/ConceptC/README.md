# Concept C — PredictionCardCompact (Minimaliste Data Terminal)

Carte de match compacte premium (~120 px desktop) pour BTTSPredict, validée en
maquette puis **re-teintée avec la palette officielle du site** (Phase 6 de
`src/app/globals.css`). Composant 100 % présentationnel, zéro dépendance,
zéro modification des fichiers existants.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `PredictionCardCompact.tsx` | Composant React typé (sans état, sans effet) |
| `concept-c.css` | Styles scoped `.cc3-*` + responsive + RTL |
| `index.ts` | Exports publics |

## Palette (identique au site — Phase 6 approuvée)

| Rôle | Token CSS site | Valeur | Usage carte |
| --- | --- | --- | --- |
| Fond plateforme | `--color-bg-main` | `#0a111a` | arrière-plan de page |
| Carte | `--color-card` | `#111c26` → `#101a25` | surface de la carte (dégradé) |
| Bordure | `--color-border` / `--color-border-strong` | `rgba(219,230,234,.13/.24)` | hairlines |
| Texte principal | `--color-text-primary` | `#f1efe8` | noms, cotes |
| Texte secondaire | `--color-text-secondary` | `#aeb7bb` | ligue, labels |
| Texte atténué | `--color-text-tertiary` | `#7f8d96` | VS, meta |
| Accent analytique | `--color-market-btts` | `#63c6d7` | barres, %, scores, ligue |
| Accent clair | `--color-market-over` | `#9adbe3` | fin de dégradé des barres |
| VIP | `--color-vip-accent` | `#8B8DD6` | badge 🔒, cover, bouton Débloquer |
| WIN (réservé) | règle site | `#4CC38A` | badges « Pronostic validé » |
| LIVE | `hp-mc-when.is-live` | `#FFB86B` | badge ⚡ LIVE, 🔥 Top pick |
| LOST | `badge-danger` | `#F87171` | résultat non validé |
| CTA primaire | `--color-action-primary(-text)` | `#f1efe8` / `#101820` | bouton « Fiche du match » |

> Règles du site respectées : le vert `#4CC38A` est réservé aux résultats
> gagnés ; l'accent VIP (lavande `#8B8DD6`) n'apparaît que sur les cartes VIP ;
> le CTA primaire reprend exactement le traitement ivoire des boutons du site.

## Utilisation

```tsx
import { PredictionCardCompact } from "@/components/design/ConceptC";
// + importer une seule fois "concept-c.css" (parent ou layout)

<PredictionCardCompact
  data={{
    id: "014",
    league: "Premier League",
    kickoff: "Sam 14.12 · 18:30",
    status: "upcoming",
    home: "Arsenal",
    away: "Chelsea",
    homeLogo: { initials: "ARS", from: "#E0313A", to: "#8C1F27" },
    awayLogo: { initials: "CHE", from: "#2563EB", to: "#1E40AF" },
    markets: [
      { id: "btts", name: "🎯 BTTS", pick: "oui", prob: 68, probOther: 32 },
      { id: "over", name: "🎯 Over 2.5", pick: "oui", prob: 71, probOther: 29 },
    ],
    oddsLabel: "💰 Cotes · Pinnacle",
    oddsUpdatedAt: "MAJ 18:02",
    odds: [
      { label: "BTTS Oui", value: "1.85" },
      { label: "Over 2.5 Oui", value: "2.10", hot: true },
    ],
    chips: ["+1.5 buts", "Corners 9.5", "Cartons 4.5", "Score exact"],
    matchUrl: "/match/arsenal-chelsea",
    analysisUrl: "/match/arsenal-chelsea#analyse",
  }}
/>
```

### Variantes

- **LIVE** : `status: "live"` + `minute: "67'"` + scores `homeScore`/`awayScore`.
- **VIP verrouillé** : `vipLocked: true` → cover « 💎 Cotes réservées VIP 🔒 »
  (lavande) + bouton `Débloquer` (`unlockUrl` ou `onUnlock`).
- **VIP débloqué** : `vipUnlocked: true` → badge 💎 + bouton « Analyse VIP détaillée ».
- **Top pick** : `topPick: true` + `stats: ["xG 2.1 · 1.4", "Poss. 58%"]`.
- **Comparateur de cotes** : `oddsSources: [{ book: "Pinnacle", value: "1.85", best: true }, …]`.
- **Match terminé** : `status: "finished"` + `results` + `verdict`.

### Internationalisation (FR / EN / AR)

```tsx
<PredictionCardCompact
  data={prediction}
  labels={{ analyse: "🧠 Analysis", matchSheet: "📋 Match sheet", soon: "Upcoming" }}
/>
```

Pour l'arabe, monter le composant sous un conteneur `dir="rtl"` : la feuille
`concept-c.css` inverse bordures et alignements automatiquement.

### Intégration future

Le composant est conçu pour remplacer à terme le rendu de `PredictionCardV2`
sans toucher aux fichiers protégés : brancher `data` sur le flux de prédictions
existant et poser les handlers côté client. Le design de référence a été
validé en maquette HTML statique (fonds, barres cyan, VIP lavande, CTA ivoire)
avant cette composantisation.

⚠️ **Données de démonstration fictives** — tout exemple affiché (équipes,
probabilités, cotes) est inventé et sert uniquement à illustrer le design.
