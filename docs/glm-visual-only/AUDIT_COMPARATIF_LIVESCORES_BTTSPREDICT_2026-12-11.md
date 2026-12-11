# Audit comparatif LiveScoresWebApp → BTTSPredict
Date : 2026-12-11
Branche : audit/livescores-art-direction-2026-12-11
Base main vérifiée : e2be4988c9287a04314aa9714d342c1776663aac
Périmètre : lecture seule du code applicatif ; ce document ne constitue pas une validation de maquette ni une autorisation d'implémentation.

## 1. Sources effectivement examinées

Référence LiveScoresWebApp, dépôt https://github.com/raul0073/LiveScoresWebApp :
- `app/globals.css`, blob `398e2cede162a7097d7dbf063aa12bbaacc8357e`
- `components/ui/card.tsx`, blob `77e9fb789bf225de3ed80bd10e833ba5495a109d`
- `components/ui/tabs.tsx`, blob `0f4caebb1170ec24e5acab012544ccedb09b15a2`
- Commit de référence précédemment identifié : `4ab65b3c95931cff211047b70a7b4dcad0d6a53f`.

BTTSPredict, branche main au SHA `e2be4988c9287a04314aa9714d342c1776663aac` :
- `src/app/globals.css`, blob `a6d540f69d8baae123599d73f540428f19198f04`
- `src/app/art-2026.css`, blob `1984d38cfd0b40dd1712ec62ac74840c7df83443`
- `src/components/bttsbet/Hero.tsx`, blob `e58075b573f85e9f063339e997d5ee40572ba59c`
- `src/components/bttsbet/PredictionCardV2.tsx`, blob `85bddbab3e739d96c2cfedecf305e541122c4718`.

## 2. Constats factuels sur la référence

- Le thème est construit autour de variables CSS sémantiques partagées : fond, texte, cartes, popovers, primaire, secondaire, muted, accent, bordures et focus.
- Le mode sombre remappe ces mêmes variables dans `.dark`. La cohérence provient d'un petit vocabulaire de tokens, pas d'une couleur différente par composant.
- Les cartes partagent une base compacte : rayon `rounded-xl`, bordure, surface `bg-card`, texte cohérent et ombre mesurée. Les sous-zones utilisent des espacements standardisés.
- Les onglets utilisent une piste `bg-muted` et un état actif `bg-background` avec texte et ombre. L'état actif est lisible sans couleur criarde.
- La référence ne dicte pas une couleur de marque à copier. Il faut reprendre la discipline des surfaces, des états et de la hiérarchie, pas importer aveuglément son thème.

## 3. Constats factuels sur BTTSPredict

- `globals.css` conserve un grand ensemble de tokens historiques et alias, dont plusieurs familles de couleurs et compatibilités héritées.
- `art-2026.css` déclare un système plus resserré « Glacier Data » : fonds neutres, trois niveaux de texte, lignes discrètes, accent glacier, lavande VIP/Over et couleurs sémantiques pour les résultats.
- Le composant Hero est déjà alimenté par `/predictions.json` et filtre les marchés BTTS / Over 2.5 ; il contient des éléments fonctionnels et de navigation à préserver.
- `PredictionCardV2` porte déjà les structures métier nécessaires : équipes, marchés, cotes facultatives, teaser VIP, détail de match, états et analyses. La priorité future est l'harmonisation visuelle, pas la reconstruction du modèle de données.
- La lecture des quatre fichiers ne suffit pas à prouver les styles calculés du navigateur, le comportement post-hydratation, ni l'absence de débordement sur tous les viewports.

## 4. Écarts et risques à traiter dans la phase suivante

1. **Cascade CSS** : établir l'ordre complet des imports et les règles actives par composant ; inventorier les sélecteurs concurrents et `!important`. Ne pas supprimer de couche avant preuve d'absence de dépendances.
2. **Tokens** : définir une seule source visuelle de vérité et une table de correspondance des alias, sans casser les classes historiques encore utilisées.
3. **Surfaces** : harmoniser fond de page, surfaces de cartes, surfaces imbriquées, bordures, rayons et ombres selon un système partagé.
4. **Hiérarchie** : rendre immédiatement visibles équipes, cage BTTS, cage Over 2.5, cotes réellement disponibles, slot VIP verrouillé et accès à la page du match, sans inventer ni déplacer les fonctions.
5. **Navigation et états** : normaliser actif/inactif, focus, hover, disabled et états mobiles/desktop sans modifier les destinations.
6. **Internationalisation** : vérifier FR/EN/AR et RTL, notamment alignements, icônes, chiffres et codes latins.
7. **Preuves** : captures navigateur réelles après hydratation et tests sur la matrice de viewports ; aucun rendu source isolé ne remplace ces preuves.

## 5. Proposition de méthode, sans implémentation à ce stade

- Cartographier les imports CSS et les règles réellement appliquées aux composants partagés.
- Définir un mini design system BTTSPredict adapté de la référence : tokens, surfaces, typographie, bordures, rayons, boutons, cartes, onglets, focus et états.
- Préparer une proposition représentative de l'accueil et d'une page pronostics, avec les textes et actions existants strictement inchangés.
- Soumettre les captures à validation du propriétaire.
- Seulement après validation explicite de la proposition, commencer l'implémentation progressive sur une branche applicative dédiée issue du main alors courant.

## 6. Limites et éléments non vérifiés

- Aucun lancement local de LiveScoresWebApp ou BTTSPredict n'a été effectué dans cette session.
- Aucune capture navigateur nouvelle n'a été produite.
- Aucun calcul de contraste indépendant, audit d'accessibilité complet, test responsive, test RTL ou test post-hydratation n'a été exécuté.
- Aucun fichier applicatif n'a été modifié.
- Aucun workflow, déploiement, transfert FTP, merge ou changement de production n'a été déclenché.
