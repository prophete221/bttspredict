# Cartographie initiale de la cascade CSS BTTSPredict
Date : 2026-12-11
Base inspectée : `main` @ `e2be4988c9287a04314aa9714d342c1776663aac`
Branche documentaire : `audit/livescores-art-direction-2026-12-11`
Nature : inspection statique des imports et feuilles CSS, sans exécution navigateur.

## 1. Ordre d'import réellement observé

Dans `src/app/layout.tsx`, les feuilles sont importées dans cet ordre :
1. `globals.css`
2. `football-intelligence.css`
3. `bttspredict-design-system.css`
4. `matchday-ui.css`
5. `bttspredict-rebuild.css`
6. `refonte-2026.css`
7. `identity-2026.css`
8. `hologram-2026.css`
9. `art-2026.css`

Conclusion : `art-2026.css` est bien la dernière couche importée. Cela ne garantit toutefois pas qu'elle gagne chaque propriété : spécificité, origine, media queries et déclarations `!important` peuvent inverser la priorité.

## 2. Risques confirmés dans les sources

- Plusieurs couches contiennent des règles `!important` qui ciblent les mêmes zones : navigation, hero, cartes, surfaces, boutons et pages de pronostics.
- `identity-2026.css` déclare une palette historique (fond bleu-noir, bleu royal, BTTS vert, Over ambre) et des alias globaux.
- `football-intelligence.css` contient des règles ciblées BTTS avec accent turquoise et traitements spécifiques, dont des valeurs de couleur codées en dur.
- `bttspredict-design-system.css` redéfinit navigation, hero, CTA, cartes et dashboard avec une palette bleue et des valeurs codées en dur.
- `matchday-ui.css` impose encore des couleurs, rayons, fonds et règles de pages promo avec `!important`.
- `bttspredict-rebuild.css` ajoute une autre famille de tokens et des règles `!important` pour accueil, navigation, cartes et dashboards.
- `refonte-2026.css` comprend plus de 2 200 lignes et plusieurs règles prioritaires, notamment sur CTA, navigation, hero et sections.
- `art-2026.css` redéfinit les tokens centraux vers Glacier Data, mais son commentaire « chargé en dernier » ne suffit pas à neutraliser les sélecteurs plus spécifiques ou les `!important` des couches antérieures.

## 3. Matrice d'intervention recommandée (pas encore exécutée)

| Zone | Couches à examiner ensemble | Risque |
|---|---|---|
| Tokens globaux | globals, identity, refonte, art | Alias historiques qui gardent des valeurs inattendues |
| Hero accueil | football-intelligence, design-system, rebuild, refonte, art | Décorations masquées/réactivées et CTA concurrents |
| Navigation | design-system, matchday-ui, rebuild, refonte, identity, art | États actifs et dimensions contradictoires |
| Cartes pronostics | football-intelligence, design-system, rebuild, refonte, art + classes du composant | Couleurs et densités divergentes |
| Pages promo | matchday-ui, design-system, rebuild, refonte, art | Règles de contenu et masquages à ne pas confondre avec le style |
| RTL/mobile | toutes les media queries et sélecteurs logiques | Décalages, ordre visuel, overflow et icônes |

## 4. Règles de sécurité avant implémentation

- Ne pas supprimer globalement une feuille CSS sur la seule base de son ancienneté.
- Ne pas retirer les `!important` en masse.
- Ne pas changer les classes, le DOM, l'ordre des blocs, les textes, les destinations ou les données.
- Établir pour chaque composant la liste des sélecteurs qui le touchent et distinguer styles partagés, styles locaux et exceptions de page.
- Vérifier les styles calculés dans un navigateur avant toute consolidation ; l'analyse statique ne révèle pas les styles finaux réellement rendus.

## 5. Limites

- Comptage exact des sélecteurs concurrents non encore exécuté.
- Aucune capture après hydratation ni inspection des computed styles.
- Aucun test visuel ou test de régression exécuté.
- Cette cartographie est une base de travail, pas une approbation de la direction visuelle finale.
