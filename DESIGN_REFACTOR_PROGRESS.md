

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


## 69. Prototypes interactifs construits avec les outils connectés — 12 décembre 2026

- Le propriétaire a rappelé que connecter des outils sans les employer ne sert à rien. En réponse, les outils connectés ont été utilisés réellement, pas simplement listés.
- **Floot** : création effective du projet isolé « BTTSPredict Premium Match Cards » (ID `8abdb197-b950-4e61-bad7-991b7102b58c`). Le brief interdit toute connexion, importation, modification ou publication du site de production. Phase design réalisée (principes visuels + tokens dans `base.css`), puis création de `pages/_index.tsx` et `pages/_index.module.css`.
- La page Floot comprend trois cartes de match d'exemple, en-tête de compétition, équipes, marchés BTTS et Over 2.5 de même largeur et même hiérarchie, probabilités/barres, cotes, zone VIP verrouillée/débloquée et commandes À venir/En direct et aperçu VIP. Direction visuelle graphite/noir, bleu glacier, or VIP discret.
- Un avertissement CSS initial (sélecteur global interdit dans CSS Modules) a été corrigé. Résultat final du typecheck : **clean**. Tests existants : **1 spec PASS, 0 FAIL** ; 2 tests de hooks exclus par défaut par l'outil. Vérification DOM : 3 cartes, 6 panneaux de marché, bascule VIP observée de « VIP DÉBLOQUÉ » à « APERÇU VIP », 3 panneaux verrouillés après bascule. La mesure de largeur dans le navigateur hébergé est restée à 1440 px ; les captures dédiées iPhone 393×852 et Desktop 1280×800 ont bien été générées. Le contrôle des largeurs 390/768/1440 par mesure DOM reste à refaire dans des viewports réellement redimensionnés ; ne pas déclarer l'absence de débordement mesurée tant que ce contrôle n'est pas effectué.
- URL de prévisualisation Floot (lecture seule, jeton temporaire) : https://floot.com/mcp-preview/8abdb197-b950-4e61-bad7-991b7102b58c?ptoken=v4.8abdb197-b950-4e61-bad7-991b7102b58c.266446ab-2a6d-4361-91bc-c80626162f5f.omcp_client_d444fd78-8c5e-4081-bbcd-3da27aff838a.1797095974.1797700774.sxbJS_ogt-Ebv7VeVPhTpBzo7JzsRV7lUekmgVkGtoY
- Point de restauration Floot créé : « Prototype premium cartes interactives » (ID `d68a824b-45aa-4992-8802-7bd40cf594bd`). Projet non publié.
- **Lovable** : projet isolé « BTTS Matchday Studio » créé et terminé, ID `c66f53f5-8784-4d70-95c4-7694133888d7`, statut ready, non publié. Il propose six matchs d'exemple, les deux marchés, cotes et états VIP/live. Capture référencée par Lovable : https://screenshot2.lovable.dev/lovp_5yv73hvh7b8xmre33jrmeteevy/d444bad72071a0173268dec67406c62f_1797095890285.png. Aperçu : https://id-preview--c66f53f5-8784-4d70-95c4-7694133888d7.lovable.app. La revue détaillée du code et des interactions Lovable reste à faire.
- Aucun changement applicatif du dépôt BTTSPredict, aucune modification de `main`, aucun merge et aucun déploiement. Les deux prototypes restent des environnements séparés pour comparaison et approbation visuelle.
- Étapes restantes : examiner les deux rendus côte à côte, tester réellement les interactions et les viewports mobiles/tablettes/desktop, corriger les défauts visibles, puis demander l'approbation du propriétaire avant toute transposition au site réel.
