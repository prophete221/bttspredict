# BTTSPredict — Identité « Signal Noir » (18/12/2026)

Refonte artistique globale, strictement visuelle. Aucun texte, titre,
traduction, mot-clé, URL, métadonnée, canonical, hreflang, donnée
structurée, lien, code promotionnel, offre, condition VIP, donnée ou
fonctionnalité modifié.

## Concept
Plateforme internationale d'intelligence footballistique : noir graphite
verdâtre, un signal lime qui tranche, sarcelle pour le marché Over 2.5,
champagne réservé au VIP. Le signal central du logo — losange entre deux
arcs de but face à face — dit le principe BTTS en un signe.

## Logo
- Principal : `public/brand/logo-signal-noir.svg`, composant `BrandMark`.
- Monochrome : `public/brand/logo-signal-noir-monochrome.svg`.
- VIP champagne : `public/brand/logo-signal-noir-vip.svg`.
- Zone de protection : 25 % de la hauteur du symbole. Taille minimale 24 px.

## Palette (tokens `--sn-*`, `src/app/identite-signal-noir-2026.css`)
| Rôle | Valeur |
|---|---|
| Fond | `#06090a` |
| Surfaces | `#0e1417` / `#141d21` / `#1c282e` |
| Texte | `#f2f6f1` / `#b9c6bd` / `#8fa198` |
| Signal / BTTS | `#b7e332`, clair `#d2f45c`, profond `#86b31c` |
| Over 2.5 | `#2dd4bf` |
| VIP champagne | `#e6bc5a`, clair `#f4d488`, profond `#b98f2e` |
| Gagné / perdu / attente | `#3ddc97` / `#f26d6d` / `#e8b34b` |
| Rayons | 8 / 12 / 18 / 24 px |

## Typographie
Polices du site inchangées (variables `--font-body`, `--font-display`,
`--font-mono`, `--font-arabic`) : display condensée pour les titres,
chiffres tabulaires pour cotes, probabilités et tableaux, arabe RTL
sans letter-spacing.

## Système
Couche unique chargée en dernier dans `layout.tsx` : remap des tokens
hérités (`--at-*`, `--id-*`, `--bp-*`, `--btp-*`, `--rf-*`, `--vipx-*`)
et restyle des familles existantes — navigation verre noir avec liseré
signal sur l'actif, cartes stratifiées à liseré supérieur signal→sarcelle,
boutons signal plein, VIP champagne sur noir, tableaux, formulaires,
filtres, pied de page, focus visible, mouvement réduit respecté.
Aucune classe renommée, aucun composant restructuré hors `BrandMark`
(symbole purement visuel, `aria-hidden`).

## Preuve de préservation
Diff limité aux fichiers artistiques et documentaires ; comparaison
avant/après des occurrences de mots-clés stratégiques et test
`seo-preservation` vert dans le rapport de PR.
