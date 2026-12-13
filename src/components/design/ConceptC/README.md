# Concept C — PredictionCardCompact (Minimaliste Data Terminal)

Carte de match compacte premium (~120 px desktop) pour BTTSPredict, validée en
maquette puis **re-teintée avec la palette officielle du site** (design system
de `src/app/globals.css`). Composant 100 % présentationnel, zéro dépendance,
zéro modification de fichier existant.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `PredictionCardCompact.tsx` | Composant React typé — Server Component pur (sans `"use client"`, sans props fonction, sans état) |
| `PredictionCardCompactInteractive.tsx` | Enveloppe `"use client"` — seule responsable de l'interactivité (handlers optionnels) |
| `concept-c.css` | Styles scoped `.cc3-*` + responsive (320/390/768/1440) + RTL logique + accessibilité |
| `index.ts` | Exports publics |

## Architecture Server / Client (Next.js 16 · React 19)

Le point clé du design : **le rendu et l'interactivité sont séparés**, pour
pouvoir recevoir les données d'un Server Component sans aucune erreur de
sérialisation.

1. `PredictionCardCompact` ne déclare **aucune** props fonction et **aucun**
   event handler. Il est rendu côté serveur tel quel ; les données transitent
   en props sérialisables. Conséquence vérifiée : tenter de lui passer un
   handler depuis un Server Component échoue **à la compilation**
   (`Type error: … is not assignable to type 'IntrinsicAttributes &
   PredictionCardCompactProps'`) — l'erreur runtime
   « Functions cannot be passed directly to Client Components » est rendue
   impossible par construction.
2. Les actions portent un attribut `data-cc3-action`
   (`"match" | "analyse" | "unlock"`).
3. `PredictionCardCompactInteractive` (unique fichier `"use client"`) pose un
   **seul** listener `onClick` sur son enveloppe et délègue vers l'attribut
   `data-cc3-action`. Clavier natif préservé (`<a>` et `<button>` émettent
   `click` sur Enter/Espace). Il transmet à la carte pure une liste
   **sérialisable** `liveActions` : une action gérée côté client sans URL
   rend un bouton réellement actif (sans `aria-disabled` fantôme).

```tsx
// ✅ Depuis un Server Component (aucune fonction transmise) :
<PredictionCardCompact data={prediction} />

// ✅ Depuis un composant client (handlers autorisés ici uniquement) :
<PredictionCardCompactInteractive
  data={prediction}
  onMatchClick={(d) => router.push(`/match/${d.id}`)}
  onAnalyseClick={(d) => track("analyse", d.id)}
  onUnlockClick={(d) => openVipModal(d.id)}
/>
```

### Liens et interactions

| Action | URL fournie | Comportement |
| --- | --- | --- |
| Fiche du match | `data.matchUrl` | Ancre native (`<a href>`) |
| Analyse / Analyse VIP | `data.analysisUrl` | Ancre native |
| Débloquer (cover VIP) | `data.unlockUrl` | Ancre native |
| N'importe laquelle | handler client via wrapper | `preventDefault` + handler |
| URL absente + handler client | — | Bouton actif délégué au client |
| URL absente + aucun handler | — | Bouton `aria-disabled="true"` + `title` explicite « Action indisponible — lien non configuré » |

Aucun bouton n'est décoratif : sans destination ni handler, l'état
indisponible est annoncé aux lecteurs d'écran et visible visuellement
(pointillés, opacité réduite).

## Palette (identique au site — design system vérifié)

La palette de référence est celle **réellement résolue** par
`src/app/globals.css` au runtime : le bloc `:root` final (lignes 10773–10899)
écrase les définitions antérieures et porte exactement les valeurs ci-dessous.
Les fallbacks littéraux de `concept-c.css` ont été alignés sur ces valeurs
résolues (aucun écart possible si les tokens changent).

| Rôle | Token CSS site | Valeur résolue | Usage carte |
| --- | --- | --- | --- |
| Fond plateforme | `--color-bg-main` | `#0a111a` | arrière-plan de page |
| Carte | `--color-card` → `--color-bg-secondary` | `#111c26` → `#101a25` | surface de la carte (dégradé) |
| Bordure | `--color-border` / `--color-border-strong` | `rgba(219,230,234,.13/.24)` | hairlines |
| Texte principal | `--color-text-primary` | `#f1efe8` | noms, cotes |
| Texte secondaire | `--color-text-secondary` | `#aeb7bb` | ligue, labels |
| Texte atténué | `--color-text-tertiary` | `#7f8d96` | VS, meta |
| Accent analytique | `--color-market-btts` | `#63c6d7` | barres, %, scores, ligue |
| Accent clair | `--color-market-over` | `#9adbe3` | fin de dégradé des barres |
| VIP | `--color-vip-accent` | `#8B8DD6` | badge 🔒, cover, bouton Débloquer |
| WIN (réservé) | règle site (non tokenisé) | `#4CC38A` | résultats gagnés uniquement |
| LIVE | `.hp-mc-when.is-live` | `#FFB86B` | badge ⚡ LIVE, 🔥 Top pick |
| LOST | `--color-error` historique | `#F87171` | résultat non validé |
| CTA primaire | `--color-action-primary(-text)` | `#f1efe8` / `#101820` | bouton « Fiche du match » |

> Les tokens `--cc3-*` sont portés par `.cc3-card` elle-même : le composant
> est autonome, aucune classe wrapper n'est exigée (`.cc3-scope` reste
> disponible pour un conteneur global).
>
> Règles du site respectées : le vert `#4CC38A` est réservé aux résultats
> gagnés ; la lavande `#8B8DD6` n'apparaît que sur les cartes VIP ; le CTA
> primaire reprend le traitement ivoire des boutons du site.
> Contrastes calculés (WCAG) : 5,05:1 → 15,55:1, AA normal sur toutes les
> paires texte/fond utilisées.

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
    chips: ["+1.5 buts", "Corners 9.5"],
    matchUrl: "/match/arsenal-chelsea",
    analysisUrl: "/match/arsenal-chelsea#analyse",
  }}
/>
```

### Variantes

- **LIVE** : `status: "live"` + `minute: "67'"` + scores `homeScore`/`awayScore`
  (match terminé sans score transmis → tiret « – » explicite).
- **VIP verrouillé** : `vipLocked: true` → cover « 💎 Cotes réservées VIP 🔒 »
  (lavande) + bouton `Débloquer` (`unlockUrl`, ou handler client).
- **VIP débloqué** : `vipUnlocked: true` → badge 💎 + bouton « Analyse VIP
  détaillée » (libellé surchargeable `analyseVip`).
- **Top pick** : `topPick: true` + `stats: ["xG 2.1 · 1.4", "Poss. 58%"]`.
- **Comparateur de cotes** : `oddsSources: [{ book: "Pinnacle", value: "1.85", best: true }, …]`
  + `oddsSourcesNote` + `oddsBestLabel` / `oddsBestTiles`.
- **Match terminé** : `status: "finished"` + `results` + `verdict`.
- **Marchés vides** : `markets: []` sans comparateur → placeholder explicite
  « Marchés en préparation » (libellé `noMarkets` surchargeable).

### Internationalisation (FR / EN / AR)

```tsx
<PredictionCardCompact
  data={prediction}
  labels={{ analyse: "🧠 Analysis", matchSheet: "📋 Match sheet", soon: "Upcoming" }}
/>
```

Libellés surchargeables : `analyse`, `analyseVip`, `matchSheet`, `unlock`,
`unavailable`, `noMarkets`, `vipLockedOdds`, `vipBadge`, `vipUnlockedBadge`,
`topPickBadge`, `soon`, `live`, `done`, `yes`, `no`.

Pour l'arabe, monter le composant sous un conteneur `dir="rtl"` : la feuille
utilise des **propriétés logiques** (`padding-inline`, `border-inline-start`,
`text-align:end`, flex-end) — bordures, alignements, ordre des équipes,
marchés, cotes et boutons s'inversent automatiquement ; seul le dégradé de
remplissage des barres est mis en miroir via une règle `[dir="rtl"]`.

### Accessibilité

- `aria-label` sur l'article (`Équipe A vs Équipe B · Ligue`) ;
- `role="progressbar"` + valeurs sur les barres de probabilité ;
- actions indisponibles : `aria-disabled="true"` + `title`, bouton focusable
  mais annoncé indisponible ;
- `:focus-visible` cyan sur toute la carte ; navigation clavier native
  (liens + boutons) ;
- clés React composées (`index-valeur`) sur toutes les listes ;
- `prefers-reduced-motion` respecté.

### Tests

`tests/concept-c-card.test.tsx` (Vitest + jsdom + Testing Library, déjà dans
les devDependencies — aucune dépendance ajoutée) : 14 tests couvrant les
variantes, les actions avec/sans URL, `liveActions`, les libellés EN, les
tableaux vides et la délégation client. Exécution : `npx vitest run
tests/concept-c-card.test.tsx`.

### Intégration future

Le composant est conçu pour remplacer à terme le rendu de `PredictionCardV2`
sans toucher aux fichiers protégés : brancher `data` sur le flux de
prédictions existant depuis un Server Component, et poser les handlers via
`PredictionCardCompactInteractive` côté client. Captures et maquette
autonome : `docs/design-proposals/concept-c/previews/`.

⚠️ **Données de démonstration fictives** — tout exemple affiché (équipes,
probabilités, cotes) est inventé et sert uniquement à illustrer le design.
