# BTTSPredict — Cahier des charges de refonte artistique intégrale

**Statut :** instructions de conception et d’exécution — à appliquer avant toute demande de validation  
**Projet :** BTTSPredict — https://bttspredict.com  
**Branche de référence :** `glm/refonte-complete`  
**Objectif :** transformer réellement l’expérience visuelle et la lisibilité du produit. Il ne s’agit PAS d’un simple changement de palette, d’arrondis ou de deux composants.

---

## 1. Mission et niveau d’exigence

Réaliser une refonte artistique complète, cohérente et visible de BTTSPredict, sur mobile comme sur ordinateur.

Le résultat doit donner l’impression d’une plateforme sportive d’analyse et de données moderne, premium, claire et fiable. L’interface doit aider l’utilisateur à comprendre rapidement :
- quel match est analysé ;
- quel marché est proposé ;
- quel est le pronostic ;
- quelle est la probabilité ou le niveau de confiance réellement disponible ;
- quelles données justifient l’analyse ;
- quand les informations ont été mises à jour.

**Interdiction de considérer la mission terminée** si le travail se limite à :
- changer quelques couleurs ;
- modifier les bordures, ombres ou rayons des anciennes cartes ;
- déplacer des blocs sans repenser leur hiérarchie ;
- remplacer uniquement le hero ou la navigation ;
- ajouter des dégradés, halos, effets lumineux ou animations sans améliorer la compréhension ;
- conserver l’essentiel des anciennes cartes avec un habillage différent.

Les nouvelles cartes de pronostics, la hiérarchie visuelle, les composants récurrents et les états d’affichage doivent être conçus comme un nouveau système.

## 2. Identité et positionnement à préserver

Conserver les éléments d’identité suivants :
- **Plateforme N°1 Mondiale**
- **BTTS & Over 2.5 Master**
- le nom et l’identité BTTSPredict ;
- les langues français, anglais et arabe ;
- les fonctionnalités et les URL existantes qui sont encore valides.

Positionnement visuel : **centre d’analyse football et de données**, pas casino, pas bookmaker, pas site de paris agressif, pas blog générique.

L’interface doit inspirer la rigueur, la maîtrise, la lisibilité et la confiance. Ne jamais suggérer qu’un pronostic est garanti.

## 3. Nouvelle direction artistique et palette

### 3.1 Couleurs à bannir

Ne pas utiliser comme identité principale les codes visuels classiques des casinos et bookmakers :
- vert bookmaker dominant ou fonds vert de tapis ;
- vert fluo associé aux gains ;
- rouge agressif de promotion ou d’alerte permanente ;
- or, jaune métallique ou doré de jackpot/VIP ;
- combinaisons noir + or + vert fluo ;
- néons multicolores, dégradés criards et couleurs saturées sur chaque carte.

Ces couleurs peuvent apparaître ponctuellement lorsqu’elles ont un sens fonctionnel réel (par exemple un statut d’erreur), jamais comme décoration ou langage de marque.

### 3.2 Palette de départ recommandée

Créer un thème sombre premium, neutre et sportif, avec une palette courte et disciplinée :
- fond principal : graphite profond / bleu ardoise très sombre ;
- surfaces : gris ardoise et charbon différenciés par niveaux ;
- texte principal : blanc cassé, jamais gris trop faible ;
- texte secondaire : gris clair suffisamment contrasté ;
- accent de marque : bleu glacier, cyan doux ou bleu électrique maîtrisé ;
- accent secondaire éventuel : lavande froide ou violet discret, utilisé rarement ;
- états : couleurs sémantiques accessibles et non décoratives.

Exemple de base à ajuster après vérification des contrastes :
- `#0B1017` — fond principal ;
- `#111A24` — surface principale ;
- `#182433` — surface secondaire ;
- `#EAF0F6` — texte principal ;
- `#AAB7C5` — texte secondaire ;
- `#65B9E8` — accent principal ;
- `#9B9DEB` — accent secondaire rare.

Ne pas appliquer mécaniquement ces valeurs si les tests de contraste ou les captures réelles révèlent un problème. Définir des tokens centralisés (couleurs, bordures, surfaces, ombres, espacements, rayons, typographie) et les réutiliser partout. Éviter les couleurs isolées écrites directement dans les composants.

### 3.3 Règles de couleur

- Le fond et les surfaces doivent permettre de distinguer les zones sans multiplier les bordures.
- L’accent principal sert à guider l’œil : action primaire, sélection, donnée importante.
- Les probabilités et niveaux de confiance ne doivent pas tous être colorés en vert.
- Une couleur doit toujours avoir une signification stable.
- Ne jamais communiquer une information uniquement par la couleur : ajouter un libellé, une icône ou une valeur.
- Les textes secondaires, placeholders, badges et données compactes doivent rester lisibles sur téléphone.

## 4. Typographie et hiérarchie

Créer une hiérarchie typographique nette :
1. compétition ou contexte du match ;
2. équipes et heure ;
3. marché / pronostic principal ;
4. probabilité ou indicateur de confiance ;
5. informations complémentaires ;
6. données méthodologiques ou détails secondaires.

Utiliser des tailles, graisses et espacements cohérents. Éviter les textes minuscules, les majuscules partout, les longues phrases dans les cartes et les blocs de texte qui ressemblent à des notes techniques.

Les chiffres (pourcentages, heures, scores, statistiques) doivent être alignés et faciles à comparer. Prévoir une typographie compatible avec le français, l’anglais et l’arabe.

## 5. Refonte des cartes de pronostics — priorité absolue

Les cartes actuelles ne doivent pas simplement être recolorées. Concevoir un nouveau langage de cartes avec une structure, une composition et une hiérarchie différentes.

### 5.1 Carte principale « Match + pronostic »

Chaque carte doit afficher clairement, sans surcharge :
- compétition et éventuellement journée/phase ;
- date et heure locale du match ;
- logo ou écusson de chaque équipe si disponible, avec fallback propre ;
- noms des deux équipes, sans troncature illisible ;
- séparation visuelle nette entre les deux équipes ;
- marché recommandé : BTTS Oui, Over 2.5, Team Over 1.5, etc. ;
- sélection exacte ;
- probabilité ou confiance uniquement si la donnée existe réellement ;
- statut de fraîcheur/mise à jour si disponible ;
- accès discret aux détails du match ou à l’analyse complète.

La carte doit avoir un point focal évident : le pronostic. Le match reste immédiatement identifiable. Ne pas empiler une multitude de badges.

### 5.2 Variantes de cartes dédiées aux marchés

Créer des variantes cohérentes mais visuellement distinctes lorsque cela améliore la compréhension :
- **BTTS** : mettre en évidence « Les deux équipes marquent » et la sélection Oui/Non ;
- **Over 2.5** : représenter clairement le seuil de 3 buts, sans graphique trompeur ;
- **Team Over 1.5** : identifier explicitement l’équipe concernée et le seuil de 2 buts ;
- **Combiné** : montrer chaque sélection séparément, puis le résumé du combiné ;
- **Score exact** : mettre le score en point focal, sans le présenter comme une certitude ;
- **Analyse / statistiques** : privilégier la comparaison des données plutôt que des badges décoratifs.

Ne pas afficher une variante si le type de pronostic correspondant n’est pas réellement disponible dans les données.

### 5.3 Indicateurs visuels compréhensibles

Utiliser des représentations simples et utiles :
- barres de probabilité avec valeur numérique ;
- jauges seulement si leur échelle est compréhensible ;
- mini-comparaisons domicile / extérieur ;
- tendances des cinq derniers matchs sous forme compacte ;
- repères BTTS et Over 2.5 distincts ;
- séparation claire entre données observées et estimation du modèle.

Ne jamais inventer une probabilité, un pourcentage, une forme récente, une cote, une statistique ou une source pour remplir un espace. Si une donnée manque, masquer le champ ou afficher un état neutre et explicite.

### 5.4 Densité et interactions

- Une carte doit être scannable en quelques secondes.
- Ne pas mettre toute l’analyse dans la carte compacte.
- Utiliser un panneau de détail, une page match ou une expansion maîtrisée pour les données longues.
- Les actions principales doivent être visibles, compréhensibles et suffisamment grandes au toucher.
- Éviter les boutons dupliqués, les cartes imbriquées et les zones cliquables ambiguës.
- Ne pas rendre toute la carte cliquable si elle contient plusieurs actions incompatibles.

## 6. Système de composants à reconstruire

Auditer puis repenser les composants partagés :
- cartes de pronostics ;
- lignes et tuiles de matchs ;
- en-têtes de compétition ;
- filtres et sélecteurs de date ;
- onglets et navigation ;
- tableaux et comparaisons statistiques ;
- badges de marché et de statut ;
- boutons et liens ;
- panneaux de détails ;
- graphiques et indicateurs ;
- skeletons de chargement ;
- messages vides, erreurs et indisponibilités ;
- modales et menus ;
- pied de page et navigation mobile.

Créer des composants réutilisables plutôt que des variantes incohérentes page par page. Supprimer les anciens composants et styles devenus inutiles après migration, sans casser les fonctionnalités.

## 7. Refonte de toutes les pages et parcours

La refonte ne doit pas s’arrêter à l’accueil. Faire l’inventaire réel des pages et composants avant modification, puis traiter toutes les familles pertinentes :

- Accueil ;
- Pronostics du jour, demain et autres dates ;
- pages BTTS ;
- pages Over 2.5 ;
- Team Over 1.5 et autres marchés existants ;
- statistiques et analyses ;
- compétitions et championnats ;
- pages de détail de match ;
- pages VIP et parcours d’abonnement ;
- pages de promotion partenaires ;
- pages de compte, aide ou autres parcours actifs.

Chaque famille doit recevoir une mise en page adaptée à son contenu, tout en respectant le même système visuel. Ne pas forcer le même gabarit sur toutes les pages.

Préserver les contenus utiles, les fonctions existantes et les liens internes. Les pages sans données doivent présenter un véritable état vide utile, et non une page cassée ou un espace vide inexpliqué.

## 8. Résolution systématique des problèmes d’affichage

Faire un audit d’affichage réel et corriger les problèmes rencontrés, pas seulement ceux visibles dans le code.

Vérifier au minimum :
- débordement horizontal sur mobile ;
- cartes trop larges ou trop hautes ;
- textes coupés, superposés ou illisibles ;
- noms d’équipes et compétitions longs ;
- logos manquants, déformés ou étirés ;
- boutons masqués ou trop proches ;
- menus qui sortent de l’écran ;
- modales impossibles à fermer ou à faire défiler ;
- éléments fixes qui recouvrent le contenu ;
- en-têtes et barres de navigation qui se chevauchent ;
- tableaux qui cassent la largeur de l’écran ;
- graphiques illisibles sur petit écran ;
- images sans ratio stable provoquant des sauts de mise en page ;
- skeletons qui ne correspondent pas au contenu final ;
- pages avec contenu absent, vide ou décalé ;
- états d’erreur non visibles ;
- chargement tardif qui provoque des sauts de mise en page (CLS).

Ne pas corriger un débordement en masquant aveuglément le problème avec `overflow-x: hidden`. Trouver et corriger l’élément responsable.

### Tailles d’écran à contrôler

Tester au minimum les largeurs suivantes :
- 320 px ;
- 360 px ;
- 375 px ;
- 390 px ;
- 412 px ;
- 430 px ;
- 768 px ;
- 1024 px ;
- 1280 px ;
- 1440 px et plus.

Les interfaces doivent rester équilibrées entre ces tailles, et pas uniquement sur une capture d’écran de téléphone.

## 9. Mobile-first et navigation

Le mobile est prioritaire, mais le desktop doit être conçu, pas simplement étiré.

- Conserver la navigation mobile définie par le projet : Accueil / Pronostics / Historique / VIP, si ces destinations existent dans le produit.
- Respecter les zones de sécurité des téléphones et les safe areas.
- Prévoir des zones tactiles d’au moins 44 × 44 px lorsque possible.
- Éviter les textes secondaires minuscules et les filtres qui occupent tout l’écran.
- Sur desktop, exploiter l’espace disponible avec une grille maîtrisée, sans étirer les cartes à l’excès.
- Les colonnes et panneaux doivent avoir une largeur lisible et constante.

## 10. Français, anglais et arabe RTL

La refonte doit être complète dans les trois langues :
- FR ;
- EN ;
- AR.

Pour l’arabe :
- appliquer un vrai sens de lecture RTL ;
- inverser correctement les alignements et espacements directionnels ;
- vérifier icônes, flèches, menus, tableaux, cartes et graphiques ;
- ne pas inverser les logos ou les éléments qui ne doivent pas l’être ;
- éviter les mélanges désordonnés de chiffres, noms latins et texte arabe ;
- tester les noms d’équipes et compétitions de longueurs différentes.

Ne pas se contenter de traduire les libellés : vérifier la composition réelle des pages en RTL.

## 11. Accessibilité et lisibilité

- Contraste conforme aux bonnes pratiques WCAG AA pour le texte normal et les éléments essentiels.
- États focus visibles au clavier.
- Libellés accessibles pour les boutons uniquement iconographiques.
- Icônes cohérentes, reconnaissables et accompagnées de texte lorsque leur sens pourrait être ambigu.
- Ne pas réduire la lisibilité pour obtenir un aspect minimaliste.
- Respecter `prefers-reduced-motion`.
- Les animations ne doivent jamais empêcher l’accès à une information.

## 12. Animations, visuels et hologramme

L’animation holographique du football peut être conservée ou améliorée si elle est légère, élégante et réellement fluide. Elle ne doit pas être le seul élément nouveau d’une refonte prétendument complète.

- privilégier les animations CSS/SVG légères ;
- éviter les vidéos lourdes et les bibliothèques inutiles ;
- prévoir un fallback si l’animation ne se charge pas ;
- respecter la réduction des animations ;
- ne jamais sacrifier le contraste, les performances ou la lisibilité aux effets ;
- ne pas ajouter d’effets lumineux sur toutes les cartes.

## 13. Performance et stabilité

La refonte doit préserver ou améliorer les performances :
- éviter les dépendances lourdes uniquement décoratives ;
- limiter les images et animations coûteuses ;
- fixer les dimensions/ratios des médias ;
- éviter les recalculs et re-renders inutiles ;
- préserver le chargement des données et les interactions existantes ;
- surveiller LCP, CLS et INP ;
- ne pas introduire d’erreurs console, d’hydratation ou de rendu.

## 14. SEO et pages protégées — règles non négociables

Ne pas dégrader le référencement pendant la refonte.

Avant modification, relever et protéger :
- URL et routes existantes ;
- titres SEO ;
- meta descriptions ;
- canonicals ;
- hreflang ;
- robots et directives d’indexation ;
- données structurées JSON-LD ;
- sitemap ;
- H1/H2 et contenu éditorial utile ;
- liens internes et pages qui performent déjà.

Ne pas modifier ou supprimer les métadonnées des pages protégées sans justification vérifiable et comparaison avant/après. Ne pas supprimer un texte uniquement parce qu’il est moins visible : déterminer s’il contribue au SEO ou à l’accessibilité.

Ne pas réintroduire d’URL supprimée ou en 404 dans le sitemap. Vérifier les pages FR/EN/AR et les règles d’indexation réelles. Ne pas inventer de hreflang vers une page inexistante.

Les textes de marque à conserver sont « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master ».

## 15. Données, pronostics et honnêteté de présentation

La présentation doit refléter exactement les données disponibles.
- Ne pas fabriquer de statistiques pour rendre une carte plus attractive.
- Ne pas transformer un score de confiance interne en probabilité si ce n’est pas sa définition.
- Ne pas afficher de cote si elle n’est pas fournie par une source réelle et actuelle.
- Distinguer clairement estimation, historique et fait observé.
- Les états indisponibles doivent être compréhensibles.
- Aucune formulation ne doit promettre un gain ou présenter un pronostic comme sûr.

La direction artistique doit améliorer la compréhension des données, pas masquer leur absence.

## 16. Méthode d’exécution obligatoire

### Phase A — Audit avant développement
1. Examiner la branche et le code réels, pas uniquement les descriptions précédentes.
2. Faire l’inventaire des pages, composants, styles et variantes existants.
3. Identifier les problèmes visuels réels par famille de pages.
4. Relever les éléments SEO protégés.
5. Identifier les composants réutilisables à reconstruire.
6. Définir la direction artistique et les tokens avant de modifier les pages.

### Phase B — Conception du système
1. Définir palette, typographie, grille, espacements, rayons, ombres et icônes.
2. Concevoir les nouvelles cartes de pronostics.
3. Concevoir les états loading / empty / error / success.
4. Définir les comportements responsive et RTL.
5. Valider la cohérence des composants sur plusieurs types de pages.

### Phase C — Implémentation complète
1. Refaire les composants partagés.
2. Migrer toutes les familles de pages recensées.
3. Corriger les problèmes d’affichage.
4. Vérifier les interactions et données.
5. Supprimer les anciens styles devenus inutiles.
6. Garder les fonctionnalités existantes.

### Phase D — Vérification visuelle
Produire des captures comparables avant/après pour :
- accueil mobile et desktop ;
- liste de pronostics BTTS ;
- liste de pronostics Over 2.5 ;
- une page de statistiques ;
- une page compétition ;
- page VIP ;
- une page en arabe RTL.

Les captures doivent provenir de l’application réellement exécutée sur la branche de travail, pas de maquettes statiques ou d’images inventées.

Faire une revue visuelle page par page. Une page ne peut pas être déclarée terminée si elle conserve visiblement l’ancien design sans raison fonctionnelle.

### Phase E — Tests
Exécuter et documenter :
- TypeScript ;
- lint ;
- tests unitaires ;
- tests d’intégration pertinents ;
- build/export de production ;
- vérification des routes ;
- vérification des liens internes ;
- tests responsive ;
- tests RTL ;
- vérification des métadonnées SEO protégées ;
- vérification des états vides et erreurs ;
- vérification de la console et de l’hydratation.

Corriger les régressions introduites par la refonte. Ne pas désactiver ou affaiblir un test pour faire passer artificiellement la suite.

## 17. Critères d’acceptation — aucun compromis

La mission ne peut être présentée comme « refonte artistique complète » que si toutes les conditions suivantes sont satisfaites :

- [ ] La direction artistique est clairement différente de l’ancienne identité bookmaker/casino.
- [ ] La nouvelle palette est cohérente, lisible et centralisée.
- [ ] Les cartes de pronostics ont une structure et une composition réellement nouvelles.
- [ ] Les différents marchés sont compréhensibles au premier regard.
- [ ] Les cartes montrent les données disponibles sans inventer les données absentes.
- [ ] Toutes les grandes familles de pages ont été repensées.
- [ ] Les composants partagés sont cohérents.
- [ ] Aucun problème majeur de débordement, chevauchement, troncature ou affichage n’est laissé sans explication.
- [ ] Mobile, tablette et desktop ont été vérifiés sur les largeurs demandées.
- [ ] Le français, l’anglais et l’arabe RTL ont été vérifiés.
- [ ] Les contrastes et la lisibilité sont satisfaisants.
- [ ] Les fonctionnalités existantes fonctionnent toujours.
- [ ] Les métadonnées et pages SEO protégées sont préservées ou leurs changements justifiés.
- [ ] Les tests et le build passent.
- [ ] Des captures réelles avant/après permettent de constater l’ampleur de la refonte.

**Si une de ces conditions majeures manque, dire clairement que la refonte est partielle. Ne pas la présenter comme terminée.**

## 18. Livrable et compte rendu obligatoire

À la fin, fournir un rapport court mais vérifiable :
1. pages réellement refaites ;
2. composants remplacés ;
3. description de la nouvelle direction artistique ;
4. problèmes d’affichage corrigés ;
5. captures avant/après ;
6. résultats exacts des tests ;
7. points non terminés et risques connus ;
8. impact SEO constaté ;
9. fichiers et commits principaux.

Ne pas remplir le rapport avec des promesses ou des formulations vagues. Chaque affirmation doit être vérifiable dans le code, les captures ou les résultats des tests.

## 19. Gouvernance — aucune fusion ni aucun déploiement automatique

Ce cahier des charges autorise le travail de conception et d’implémentation sur une branche de travail uniquement.

**Il n’autorise PAS :**
- la fusion dans `main` ;
- le déploiement du site ;
- le déploiement du Worker Cloudflare ;
- l’application de migrations sur la base de production ;
- la modification de données ou paramètres de production.

Attendre une revue explicite et une autorisation distincte avant toute fusion ou mise en production.

---

## Instruction finale à l’agent

Ne cherche pas à terminer vite en maquillant l’existant. Prends le temps de comprendre l’architecture, de construire un véritable système visuel et de refaire les cartes de pronostics. Le résultat attendu doit être immédiatement reconnaissable comme une nouvelle version de BTTSPredict : plus claire, plus élégante, plus professionnelle, plus facile à lire et réellement utilisable sur tous les écrans.

**Une simple retouche de couleurs ou de cartes = travail non conforme.**
