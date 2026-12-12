

## 66. Utilisation obligatoire et vérifiable des outils à chaque session — 12 décembre 2026

- Instruction permanente du propriétaire : à chaque session de travail sur BTTSPredict, les outils disponibles et pertinents doivent être réellement utilisés pour exécuter le travail demandé. Il ne suffit jamais de décrire ce qui pourrait être fait, de simuler une vérification ou de produire un rapport sans opération effective.
- Avant toute intervention, lire cette feuille de route et consulter l'état réel du dépôt, de la branche, des commits et des workflows concernés. Reprendre le dernier point non terminé ; ne pas supposer que l'état décrit dans une ancienne note est encore actuel.
- Pour chaque tâche, sélectionner et utiliser les outils adaptés au périmètre : GitHub pour lire/modifier le code et contrôler les branches/PR/commits ; CI GitHub Actions pour les tests, lint, TypeScript et build ; navigateur/Playwright ou outil équivalent pour ouvrir les pages, mesurer le rendu et produire les captures ; inspection réelle des captures pour juger la qualité visuelle ; vérification HTTP/navigation pour les routes, liens et fichiers ; outils de données ou services connectés uniquement lorsqu'ils sont pertinents à la tâche.
- Les outils doivent être employés de bout en bout, pas simplement mentionnés. Une vérification doit produire une preuve observable : résultat de commande, statut de workflow, réponse HTTP, capture ouverte, fichier lu ou commit confirmé. Si un outil requis n'est pas disponible, échoue ou ne permet pas de vérifier un point, le signaler explicitement et laisser ce point « non vérifié » ; ne jamais inventer un résultat ni le remplacer par une supposition.
- Ne pas déclarer une tâche terminée sur la seule base de tests automatisés si une revue visuelle, fonctionnelle, de navigation ou de données est également nécessaire. Les tests verts ne prouvent pas à eux seuls que l'interface est premium, correcte ou fidèle à la référence approuvée.
- Après chaque session, inscrire dans cette feuille les outils réellement utilisés, les fichiers et composants touchés, les commits concernés, les preuves obtenues, les échecs/limites et les tâches restantes. Ne consigner que des opérations effectivement réalisées.
- Conserver les règles de sécurité existantes : branche dédiée uniquement ; aucune modification directe de `main` ; aucune fusion ni publication en production sans autorisation explicite ; aucun déploiement implicite.
- Cette règle est permanente et s'applique à toutes les tâches du projet, y compris les audits, corrections, refontes visuelles, contrôles SEO, tests, vérifications de liens et déploiements.


## 67. Reprise du design des cartes premium — 12 décembre 2026

- Demande : reprendre la conception des cartes de pronostics pour atteindre une qualité premium de plateforme sportive internationale, avec une hiérarchie claire et des états interactifs. La conception doit précéder toute correction CSS improvisée.
- Outils réellement sollicités :
  - Figma MCP : compte connecté, forfait Starter, limite d'appels MCP atteinte. L'outil a néanmoins permis de créer le fichier dédié **BTTSPredict — Premium Interactive Match Cards** : https://www.figma.com/design/vdlwWJvsxomERgOuDpAywQ. La création du fichier est confirmée ; aucune carte n'a encore été construite ni validée dans ce fichier, car les appels de lecture/édition suivants ont été bloqués par la limite.
  - MagicPath : connecté, mais quota d'appels externes épuisé (50/50). Aucun prototype n'a été créé avec MagicPath.
  - Recherche de connecteurs : Figma, MagicPath, Canva et Product Design sont déjà présents ; tldraw a été proposé comme outil additionnel. Product Design signale que son workflow complet nécessite ChatGPT Work, non disponible dans cette conversation standard.
- Aucun fichier applicatif du site n'a été modifié pendant cette tentative. Aucun merge ni déploiement.
- Source visuelle de vérité à reprendre : capture fournie par le propriétaire, où BTTS est surdimensionné et Over 2.5 sous-dimensionné, avec un espace vide injustifié. Les deux marchés doivent avoir une importance visuelle égale, une grille cohérente et des proportions maîtrisées.
- Direction conservée : fond graphite/noir, accents bleu glacier, or VIP discret ; carte compacte mobile-first ; compétition, équipes/logos, heure, deux marchés BTTS et Over 2.5 de poids égal, probabilités/indicateurs, cotes lisibles, emplacement VIP verrouillé, accès aux détails et actions nettes. Prévoir des états visuels distincts (pré-match, live, VIP verrouillé/débloqué) et une adaptation mobile/desktop.
- Prochaine étape bloquante : le propriétaire doit rétablir l'accès d'édition Figma (quota/forfait MCP) ou reconnecter un espace/compte Figma disposant d'un accès MCP disponible ; MagicPath nécessite un quota rétabli. tldraw peut servir de tableau de conception, mais ne remplace pas à lui seul la validation d'un prototype interactif.
- Ne pas reprendre les modifications CSS de la carte ni modifier le site tant qu'une proposition de carte éditable n'a pas été construite, inspectée et approuvée. La correction CSS existante sur la branche demeure non validée visuellement.


## 68. Remplacement gratuit des outils de design à quota limité — 12 décembre 2026

- Règle confirmée par le propriétaire : lorsqu'un outil atteint son quota ou impose une limite bloquante, basculer vers une alternative gratuite disponible/connectée au lieu d'arrêter le travail ou de demander systématiquement une mise à niveau.
- Vérification effective : profil tldraw connecté ; aucun tableau préexistant. Création du tableau **BTTSPredict — Cartes premium interactives** : https://www.tldraw.com/f/1Hbqs2p9J_1i_5QVNSFRb.
- Tableau ouvert dans le panneau tldraw. Recherche de l'API de dessin effectuée, puis création effective de 27 formes éditables pour une première ébauche de carte mobile (en-tête, équipes, deux marchés, cotes, zone VIP et actions).
- Capture réelle du tableau générée et inspectée. Cette première ébauche n'est PAS validée : le rendu présente un chevauchement/élément noir parasite et des libellés trop larges ou coupés. Il faut corriger la composition et reprendre une capture propre avant toute approbation.
- Aucun code applicatif BTTSPredict modifié ; aucun merge ni déploiement.
- Politique d'outillage : utiliser tldraw comme tableau gratuit de conception lorsque Figma/MagicPath sont bloqués ; utiliser le code réel du dépôt, un navigateur/Playwright et des captures locales pour le prototype interactif et sa validation fonctionnelle lorsque les outils de design sont limités. Ne jamais prétendre qu'un tableau statique équivaut à un composant interactif final.
