# MISSION GLM — Refonte artistique visuelle BTTSPredict

**Statut :** mission préparée, exécution non commencée  
**Projet :** `prophete221/bttspredict` — site `https://bttspredict.com`  
**Référence artistique unique :** https://github.com/raul0073/LiveScoresWebApp  
**Branche documentaire :** `docs/glm-livescores-art-direction-2026-12-11`

---

## 1. Instruction prioritaire : arrêt, sécurisation et reprise

Dès réception de cette mission :

1. **Arrêter immédiatement toute tâche actuellement en cours** sur BTTSPredict, y compris toute autre refonte, correction, audit, automatisation ou travail planifié non terminé.
2. Ne pas tuer brutalement un processus qui écrit des fichiers ou effectue une opération Git. Le laisser atteindre un point sûr, puis interrompre proprement le travail.
3. Faire l'inventaire de l'état réel : branche, HEAD, fichiers modifiés/non suivis, commits locaux, push éventuel, PR ouvertes, workflows actifs, commandes/processus encore actifs et éventuelles opérations de déploiement.
4. Préserver absolument tout travail non commité ou non poussé. Ne pas faire `reset --hard`, `clean -fd`, rebase destructif, force-push, écrasement ou suppression pour « nettoyer » le contexte.
5. Si une tâche ou un déploiement est déjà en cours, signaler son état exact et l'arrêter proprement dès que possible. **Ne lancer aucun nouveau déploiement.**
6. Produire un rapport d'arrêt avant de commencer cette mission : ce qui était en cours, ce qui est terminé, ce qui est non commité, les SHA, les branches et les éventuels risques.
7. À partir de ce rapport, ne travailler que sur la mission décrite ici. Toute autre tâche est suspendue jusqu'à nouvelle autorisation.

**Important :** l'arrêt demandé concerne les travaux de GLM sur BTTSPredict. Il ne donne pas le droit d'interrompre des services de production, des pipelines de données ou des processus externes critiques sans en identifier le rôle et le risque.

## 2. Objectif exact

Nous voulons refaire **uniquement l'apparence de BTTSPredict**, en prenant LiveScoresWebApp comme référence artistique.

La règle est absolue :

> **Imiter la direction artistique, pas le produit. Reprendre les codes visuels, jamais les pages, le contenu, les routes, les liens, les données ou les fonctionnalités.**

Le travail consiste à étudier et adapter les choix visuels observables de LiveScoresWebApp :
- direction artistique générale et identité visuelle de l'interface ;
- hiérarchie visuelle, niveaux d'importance et ordre de lecture visuel ;
- composition et mise en page des écrans ;
- grille, colonnes, alignements, espacements, densité et proportions ;
- traitement graphique du logo, sans réutiliser le logo ou le nom de LiveScoresWebApp ;
- familles de polices, tailles, graisses, interlignage et contrastes ;
- couleurs de fond, surfaces, cartes, textes, textes secondaires, bordures et séparateurs ;
- style des boutons, navigation, menus, filtres, badges et états actifs/inactifs ;
- responsive mobile, tablette et desktop.

Ne pas inventer les caractéristiques de la référence. Inspecter les pages et captures réellement accessibles, consigner les observations et distinguer clairement les éléments observés des interprétations.

## 3. Ce qui doit rester intact — périmètre interdit

Aucune modification volontaire des éléments suivants :

### Contenu et identité
- tous les titres de pages, H1, textes, descriptions, libellés, microcopies et contenus éditoriaux ;
- le nom, la marque et l'identité BTTSPredict ;
- la mention « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master » ;
- le sens, l'ordre fonctionnel et la présence des blocs de contenu.

### Structure et navigation
- toutes les routes, URLs, slugs, paramètres, redirections et canonicals ;
- toutes les pages existantes et leurs associations linguistiques ;
- tous les liens internes, externes, affiliés et partenaires ;
- les destinations et comportements de tous les boutons et éléments interactifs ;
- aucune page ajoutée, supprimée, fusionnée, renommée ou déplacée.

### Fonctionnalités et données
- API, schémas JSON, flux de données, pipelines, sources, calculs, filtres et règles métier ;
- pronostics, marchés, sélections, probabilités, cotes et horaires ;
- historique public, historique VIP, archives et résultats ;
- authentification, Firebase, comptes, paiements, accès et parcours VIP ;
- formulaires, modales, menus, recherche, interactions, événements analytics et tracking ;
- intégrations partenaires et codes promo.

### SEO et pages protégées
- titles, H1, meta descriptions, canonicals, hreflang, JSON-LD, sitemap, robots, redirections et données structurées ;
- aucun changement des signaux SEO, du maillage ou du contenu classé ;
- les cinq pages protégées restent intégralement protégées : seule leur présentation visuelle peut changer si cela ne modifie pas leur contenu, ordre éditorial ni signal SEO ;
- les tests de gel SEO existants doivent rester verts sans réécrire leurs empreintes attendues.

**Interprétation pratique :** la hiérarchie visuelle peut être améliorée par le style (taille, graisse, couleur, contraste, espacement, alignement et traitement des surfaces). Elle ne doit pas être améliorée en changeant l'ordre éditorial ou fonctionnel des blocs, en réécrivant un libellé, en supprimant un élément ou en inventant du contenu.

## 4. Références et décisions déjà fixées

- Référence visuelle : LiveScoresWebApp, https://github.com/raul0073/LiveScoresWebApp.
- BTTSPredict conserve sa propre marque. Le logo LiveScoresWebApp ne doit jamais être utilisé.
- Le résultat doit être une plateforme sportive premium, cohérente et lisible, pas un blog, un thème amateur, un bookmaker ou un casino.
- La préférence antérieure pour un fond noir/neutre et des textes lisibles reste une contrainte de qualité, mais ne doit pas servir à ignorer ou déformer la référence : observer d'abord la direction artistique exacte, puis l'adapter avec cohérence à la marque.
- Le site doit rester cohérent en français, anglais et arabe, avec RTL correct.
- Mobile-first, sans sacrifier tablette et desktop.
- La cage BTTS et Over 2.5, les cotes, le bouton de page de match, le slot VIP verrouillé, ainsi que les actions Historique public et Historique VIP doivent rester visibles et fonctionnels là où ils existent déjà. Ne pas les recréer si absents d'une page, ne pas déplacer leur rôle et ne pas modifier leur libellé.

## 5. Gouvernance Git et déploiement

1. Lire d'abord `DESIGN_REFACTOR_PROGRESS.md`, `CHATGPT_PROJECT_CONTEXT.md`, ce dossier de mission et les instructions du dépôt.
2. Vérifier l'état réel de GitHub avant tout travail. Ne pas se fier à un ancien rapport ou à une ancienne branche.
3. Créer/utiliser une branche dédiée issue du `main` actuel. Ne jamais travailler directement sur `main`.
4. Ne jamais réutiliser une branche ancienne sans vérifier son HEAD, son historique, ses PR et son état de fusion.
5. Commits petits, descriptifs et traçables. Aucun force-push.
6. Aucun merge, aucune publication, aucun déploiement FTP/LWS, aucune modification de production et aucune exécution de workflow de déploiement sans autorisation explicite du propriétaire.
7. Les Preview non productifs peuvent être utilisés uniquement si leur mécanisme ne déclenche aucun déploiement de production, aucune mutation de données et aucun transfert FTP.
8. Ne jamais toucher au dépôt `prophete221/prophetebeta`, à `bttsbet.online` ou à un autre projet. Ce travail concerne uniquement `prophete221/bttspredict`.

## 6. Méthode d'exécution obligatoire

### Phase 0 — Arrêt et rapport
- Appliquer les consignes de la section 1.
- Fournir l'état de travail et les risques avant toute nouvelle modification.
- Ne pas supprimer ni abandonner le travail antérieur.

### Phase 1 — Étude de LiveScoresWebApp
- Examiner le README, les captures, les pages et les styles accessibles.
- Lancer le projet localement si cela est possible sans affecter BTTSPredict.
- Capturer les écrans représentatifs : accueil, liste de matchs, match détaillé, navigation, mobile et desktop si disponibles.
- Identifier précisément : logo/traitement de marque, polices, palette, fonds, surfaces, hiérarchie, grilles, espacements, cartes, boutons, navigation et responsive.
- Livrer un relevé factuel avec captures et références de fichiers/styles lorsque disponibles.
- Ne pas copier le code applicatif ou métier de ce dépôt.

### Phase 2 — Audit visuel BTTSPredict
- Inventorier les layouts, composants partagés, feuilles de style, tokens et pages existantes.
- Cartographier les styles existants vers les composants concernés.
- Identifier les zones où un changement CSS seul suffit.
- Détecter les composants dont la structure rendrait une imitation visuelle risquée. Ne pas les modifier structurellement sans autorisation.
- Faire l'inventaire de référence des routes, titres, textes, liens, actions, données et attributs SEO à comparer après intervention.

### Phase 3 — Proposition artistique avant généralisation
- Préparer un mini design system BTTSPredict inspiré de la référence : tokens couleur, typographie, fonds/surfaces, rayons, bordures, ombres, espacements, boutons, cartes, navigation, états et responsive.
- Proposer des captures représentatives de l'accueil et d'une page de pronostics.
- Vérifier que les textes et blocs fonctionnels sont strictement identiques à la référence avant modification.
- **Ne pas généraliser à toutes les pages avant validation explicite du propriétaire sur les captures.**

### Phase 4 — Implémentation visuelle progressive
Après validation des propositions :
- appliquer les tokens et styles partagés ;
- appliquer la direction artistique aux pages existantes, sans changer leur structure fonctionnelle ;
- adapter les éléments existants de l'accueil, pronostics, pages match, historiques, VIP, statistiques et promotions ;
- préserver le comportement responsive et l'accessibilité ;
- maintenir les trois langues et RTL ;
- ne pas introduire de nouveau texte visible.

### Phase 5 — Vérifications anti-régression
Avant toute livraison :
- comparer les routes et redirections avant/après ;
- comparer tous les titres, H1, textes, libellés et contenus ;
- comparer les liens et destinations ;
- comparer le nombre et l'ordre fonctionnel des blocs et éléments interactifs ;
- vérifier les actions, formulaires, modales, flux, marchés, données et intégrations ;
- vérifier les métadonnées et les cinq pages SEO protégées ;
- exécuter les tests, lint, TypeScript, build et tests de gel SEO ;
- capturer les écrans après hydratation, pas seulement le HTML brut ;
- tester FR/EN/AR et RTL sur mobile, tablette et desktop ;
- signaler chaque contrôle non exécuté comme NON VÉRIFIÉ.

### Phase 6 — Rapport et validation
- fournir les captures avant/après ;
- lister tous les fichiers modifiés et expliquer pourquoi chaque modification est purement visuelle ;
- fournir les résultats exacts des tests et contrôles ;
- fournir le rapport de comparaison des routes, textes, liens, fonctions, données et SEO ;
- présenter les écarts et risques non résolus ;
- attendre l'autorisation explicite avant merge ou déploiement.

## 7. Matrice de tests visuels

Viewports minimaux :
- 320 × 740
- 360 × 800
- 375 × 812
- 390 × 844
- 430 × 932
- 768 × 1024
- 1024 × 900
- 1440 × 1000

Langues :
- FR : contrôle complet ;
- EN : contrôle complet et libellés longs ;
- AR : RTL, alignements, chiffres, direction des icônes et coexistence texte arabe / codes latins.

Critères :
- aucun scroll horizontal ;
- aucun texte coupé, chevauchement ou élément hors écran ;
- contraste et lisibilité satisfaisants ;
- tailles tactiles accessibles ;
- aucune perte d'action ou de lien ;
- rendu cohérent sur tous les écrans ;
- aucune régression de données ou d'hydratation.

## 8. Conditions d'arrêt immédiat

Arrêter la tâche et demander arbitrage si :
- une modification visuelle nécessite de changer une route, un titre, un texte, un lien ou une fonction ;
- le design de référence est ambigu ou inaccessible ;
- un changement CSS casse une page ou un état interactif ;
- un test de gel SEO échoue ;
- un écart apparaît dans les données, marchés, cotes, historiques, traductions ou intégrations ;
- une opération nécessite un merge, un déploiement, un transfert FTP ou une mutation de production ;
- l'état Git ou le travail d'un autre agent est incertain ;
- une demande contradictoire apparaît.

Ne jamais contourner un test, masquer un échec, réduire la couverture, modifier les snapshots/empreintes pour faire passer artificiellement la suite, ou déclarer un contrôle vert sans preuve.

## 9. Format des rapports GLM

À chaque phase, fournir :
1. **État** : terminé / en cours / bloqué.
2. **Actions effectuées** : faits vérifiables.
3. **Fichiers modifiés** : chemins exacts.
4. **Preuves** : SHA, PR, captures, commandes et résultats.
5. **Garde-fous** : routes, textes, liens, fonctionnalités, données et SEO comparés.
6. **Risques / blocages**.
7. **Prochaine étape** : une seule étape clairement définie.

Mettre à jour `DESIGN_REFACTOR_PROGRESS.md` après chaque session, avec date, branche, SHA, tâches terminées, tests, captures, tâches restantes et statut de déploiement.

---

## 10. Première tâche autorisée après réception

**Ne pas commencer la refonte immédiatement.**

La seule première tâche autorisée est :
1. arrêter et sécuriser les autres travaux de GLM ;
2. fournir le rapport d'arrêt ;
3. vérifier l'état actuel de `main`, des branches et des PR, notamment l'état réel de l'ancienne PR #186 (ne pas supposer qu'elle est encore ouverte) ;
4. lire les documents de contexte et cette mission ;
5. étudier LiveScoresWebApp et produire l'audit artistique comparatif ;
6. préparer une proposition visuelle/captures pour validation.

Aucune modification applicative n'est autorisée avant validation de la proposition artistique. Aucun merge ni déploiement n'est autorisé à aucun moment sans permission explicite.


## 11. Verrou absolu : branche de travail et validation obligatoire avant livraison

Cette section prime sur toute instruction antérieure ambiguë.

### Branche et protection de `main`
1. GLM doit créer une **nouvelle branche dédiée** pour cette mission, depuis le `main` actuel vérifié, avec un nom explicite (par exemple `design/livescores-art-direction-YYYY-MM-DD`). La branche documentaire ne doit pas devenir la branche d'implémentation.
2. Tous les changements applicatifs, commits, corrections et tests doivent être réalisés exclusivement sur cette nouvelle branche.
3. **Interdiction absolue de modifier `main)** : ne pas y faire de commit, push, cherry-pick, rebase, reset, écriture de fichier ou modification directe. Ne pas basculer le travail applicatif sur `main`.
4. GLM ne peut pas fusionner, publier, déployer ni déclencher un workflow de livraison de sa propre initiative. Même si les tests sont verts ou qu'une PR est prête, il doit attendre.
5. Toute opération touchant `main), y compris la fusion d'une PR, nécessite une autorisation explicite et préalable du propriétaire. Une autorisation de travailler, de créer une branche ou d'ouvrir une PR ne vaut jamais autorisation de fusionner ou déployer.

### Rapport final obligatoire avant toute fusion ou tout déploiement
Avant de demander une fusion ou un déploiement, GLM doit remettre un **rapport final complet**, puis s'arrêter. Le rapport doit être transmis au propriétaire et à ChatGPT pour une vérification indépendante. Il doit contenir au minimum :

- branche de travail, SHA exact du dernier commit, SHA de base `main`, état de synchronisation et lien PR éventuel ;
- liste exhaustive des fichiers modifiés, créés ou supprimés, avec justification visuelle précise de chaque changement ;
- captures avant/après réelles, après hydratation, pour les pages représentatives et tous les viewports/langues prévus ; préciser les captures manquantes ;
- résultats exacts des tests unitaires, tests de régression, lint, TypeScript, build, tests SEO et audits visuels, avec liens/identifiants de workflows et logs utiles ;
- comparatif avant/après démontrant que titres, textes, libellés, contenus, routes, URLs, redirections, liens/destinations, actions, fonctionnalités, données, API, marchés, cotes, historiques, VIP, paiements, intégrations et analytics sont inchangés ;
- preuve de conservation des métadonnées SEO et des cinq pages protégées ;
- vérification FR/EN/AR, RTL, responsive, accessibilité, absence de débordement et fonctionnement des interactions ;
- écarts, risques, régressions, contrôles non exécutés ou éléments NON VÉRIFIÉS ;
- état de la PR, de `main`, des workflows et de la production ; confirmation explicite qu'aucune fusion ni aucun déploiement n'a été effectué.

**Procédure de validation :**
1. GLM remet le rapport complet et les preuves, sans fusionner ni déployer.
2. ChatGPT examine le rapport, les diffs, les captures et les résultats disponibles, puis formule une recommandation motivée : **VALIDER** ou **REJETER / DEMANDER DES CORRECTIONS**.
3. Si le rapport est incomplet, si une preuve manque, si un contrôle échoue ou si une régression est constatée, la livraison est rejetée ou suspendue. GLM corrige sur la même branche dédiée et soumet un nouveau rapport complet.
4. Même après une recommandation « VALIDER », GLM doit attendre l'autorisation explicite du propriétaire pour fusionner dans `main`, puis attendre une autorisation distincte pour déployer en production.
5. Sans ces autorisations explicites, le travail reste sur sa branche et la PR reste non fusionnée. Aucun déploiement automatique ou implicite n'est permis.

Aucun rapport auto-évalué par GLM, aucun statut CI vert et aucune PR prête ne remplacent cette revue indépendante et l'autorisation du propriétaire.


## 12. Preuves visuelles exhaustives : chaque page après refonte

Cette exigence est obligatoire et s'ajoute aux captures représentatives déjà demandées.

1. GLM doit établir un inventaire exhaustif de **toutes les pages et routes existantes** de BTTSPredict avant intervention, en identifiant leurs variantes linguistiques FR, EN et AR lorsqu'elles existent.
2. Après la refonte artistique, GLM doit fournir une preuve visuelle réelle de **chaque page**, sans exception : au minimum une capture pleine page après hydratation pour chaque URL/page et chaque variante linguistique existante. Une capture de la page d'accueil ou d'un composant partagé ne remplace jamais la preuve des autres pages.
3. Pour chaque page, fournir aussi les captures rapprochées des zones visuellement importantes ou complexes (navigation, hero, cartes, tableaux, pronostics, cotes, historique, VIP, formulaires et pied de page, selon les éléments réellement présents).
4. Les preuves doivent montrer le rendu navigateur réel après chargement et hydratation. Le HTML statique, une maquette Figma, un rendu isolé de composant ou une capture avant refonte ne constituent pas une preuve du résultat final.
5. Les captures doivent être classées et nommées clairement par route, langue, viewport et état (ex. `/fr/accueil__FR__390x844__apres.png`). Fournir un index ou manifeste permettant de vérifier qu'aucune page n'a été oubliée.
6. Pour chaque page, fournir au minimum une capture mobile et une capture desktop. Les pages présentant des comportements ou mises en page spécifiques doivent également être vérifiées sur tablette et aux viewports pertinents de la matrice de tests. Les pages arabes doivent être capturées en RTL.
7. Fournir les captures avant/après correspondantes lorsque l'ancienne page existe, afin de comparer la transformation. Si une page n'a pas de variante linguistique ou si une capture avant est techniquement impossible, le signaler précisément sans inventer de preuve.
8. Les captures doivent provenir de la branche/preview exacte correspondant au SHA soumis pour validation. Indiquer le SHA, la date, l'environnement, la route, la langue et la taille d'écran pour chaque capture.
9. Le rapport final doit inclure le nombre total de pages/variantes attendues, le nombre de pages effectivement capturées, le nombre de captures mobile/desktop/tablette et la liste explicite de toute page manquante.

**Critère bloquant :** si une seule page existante ou variante linguistique applicable n'a pas sa preuve visuelle après refonte, le dossier est incomplet et la livraison doit être **REJETÉE / DEMANDER DES CORRECTIONS**. Aucun merge ni déploiement ne peut être autorisé avant réception et vérification de l'ensemble des preuves.
