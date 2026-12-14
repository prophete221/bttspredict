# AUDIT GÉNÉRAL AVANT REFONTE — BTTSPREDICT
## Instructions obligatoires pour GLM — aucune modification de code pendant cette phase

Dépôt : `prophete221/bttspredict`  
Branche : `glm/seo-safe-technical-repair-2026-12-14`  
Branche de référence : `main`  
SHA de base de la mission : `a93fff7d5d4cb7c25bdc3f201c592f9b68a003c2`

## OBJECTIF

Réaliser un audit général indépendant de BTTSPredict afin de découvrir les problèmes réels, y compris ceux qui ne sont pas encore connus. Il faut comprendre le site, ses parcours, son architecture, ses pages, son référencement, ses performances et ses défauts avant de proposer une refonte.

**PHASE 1 = AUDIT ET RECOMMANDATIONS UNIQUEMENT.**
- Ne modifier aucun code, style, contenu, titre, URL, configuration, donnée ou comportement pendant l'audit.
- Ne pas corriger immédiatement les problèmes découverts.
- Déposer le rapport d'audit, les preuves et la proposition de refonte dans cette branche.
- Attendre la validation de ChatGPT et de l'utilisateur avant de commencer l'implémentation.

## 1. Règles inviolables

### 1.1 SEO
- Toute page qui reçoit des clics Google ou possède une bonne position est protégée.
- Aucun titre, texte, H1/H2/H3, meta title, meta description, canonical, hreflang, JSON-LD, Open Graph, URL, slug, lien interne ou signal d'indexation d'une page protégée ne doit être modifié.
- Les seules pages autorisées à recevoir des changements éditoriaux ultérieurs sont les pages promotionnelles existantes démontrant zéro clic sur 90 jours ET 28 jours, sans position moyenne top 10, après inscription dans une liste blanche vérifiée.
- Données GSC manquantes ou douteuses = page protégée par défaut.
- Ne jamais modifier une page non promotionnelle sur le plan éditorial dans cette mission.

### 1.2 Parcours et fonctionnalités
**Tous les parcours utilisateurs existants doivent rester strictement identiques.** Cela comprend notamment :
- navigation et menus ;
- parcours d'accès aux pronostics et fiches matchs ;
- filtres, recherches, sélections, boutons et actions ;
- historique public et historique VIP ;
- parcours d'inscription, connexion, compte et accès VIP ;
- parcours de choix d'offre, dépôt, preuve de paiement, validation manuelle et notifications ;
- liens affiliés, codes promotionnels et parcours de sortie vers les partenaires ;
- formulaires, contacts, canaux Telegram/WhatsApp/email lorsqu'ils existent ;
- parcours FR/EN/AR et navigation entre langues.

Ne pas supprimer, simplifier, fusionner, déplacer fonctionnellement ou réinventer ces parcours. Ne pas changer les règles, les étapes, les destinations, les validations, les messages métier ou les conditions. Le travail demandé ensuite est une refonte du **design visuel**, pas une refonte produit ou fonctionnelle.

### 1.3 Données et systèmes métier
Ne pas toucher aux données, algorithmes, prédictions, résultats, historiques, archives, VIP, paiements, abonnements, D1, workers, tâches planifiées, API, notifications, tracking affilié ou pipeline de production. Signaler les anomalies et proposer une correction séparée si nécessaire.

### 1.4 Production
Aucun merge, aucun déploiement, aucune publication FTP/LWS, aucun nettoyage d'assets distants et aucune modification de production.

## 2. Sources et contexte à consulter

Lire intégralement :
- `DESIGN_REFACTOR_PROGRESS.md`
- `GLM_ROADMAP_SEO_SAFE_2026-12-14.md`
- ce fichier ;
- les règles SEO et les fichiers de configuration du projet ;
- les composants, pages, routes, tests et scripts d'export.

Étudier les données Google Search Console réellement disponibles pour `sc-domain:bttspredict.com`. Si GLM n'a pas accès à GSC, ne pas inventer d'export ni prétendre avoir consulté la console. Utiliser les exports présents dans le dépôt/projet, préciser leurs dates et demander les exports manquants dans le rapport.

### Indications GSC historiques à vérifier
Un audit antérieur a rapporté, sur une fenêtre d'environ 30 jours, les chiffres suivants pour les pages promotionnelles :
- ensemble des 12 URL promotionnelles : 4 219 impressions, 4 clics, CTR environ 0,095 % ;
- `/ar/code-promo-melbet` : 3 232 impressions, 4 clics, CTR 0,12 %, position moyenne 25,82 ;
- `/code-promo-linebet-senegal` : 439 impressions, 0 clic, position moyenne 25,79 ;
- `/bonus-888starz` : 322 impressions, 0 clic, position moyenne 21,92 ;
- `/en/code-promo-1xbet` : 202 impressions, 0 clic, position moyenne 26,52.

**Ces chiffres sont des pistes historiques, pas des données garanties à la date de l'audit.** Vérifier les exports GSC les plus récents, les périodes exactes, les filtres et les requêtes. Ne pas conclure que la cause du manque de clic est uniquement le titre ou le contenu.

Des mesures Lighthouse antérieures ont aussi signalé de faibles scores mobiles et des ressources CSS/JS inutilisées importantes sur certaines pages. Elles doivent être reproduites sur le HEAD audité avant de tirer des conclusions.

## 3. Audit SEO approfondi

Pour toutes les routes indexables :
- clics, impressions, CTR, position, requêtes, pays, appareils et évolution GSC ;
- correspondance intention de recherche / requête / contenu ;
- titre, meta description, H1, H2, qualité et unicité du contenu ;
- cannibalisation entre pages, duplication et pages trop proches ;
- indexabilité, statut HTTP, canonical, hreflang, robots, sitemap ;
- données structurées et erreurs éventuelles ;
- liens internes, profondeur de clic, ancres, pages orphelines ;
- cohérence entre contenu rendu et contenu accessible aux robots ;
- concurrence SERP et type de résultats présents, si les outils permettent une observation fiable.

Pour les pages promotionnelles sans clic, rechercher des causes démontrables :
- impressions par requête et position réelle par requête ;
- CTR comparé aux résultats de position équivalente, avec prudence ;
- inadéquation de l'intention de recherche ;
- titres/snippets trop génériques, peu différenciants ou non alignés sur les requêtes ;
- ciblage géographique ou langue inadéquats ;
- concurrence et qualité des pages concurrentes ;
- cannibalisation, duplication, maillage insuffisant ;
- problème technique d'indexation, canonical, rendu, vitesse ou données structurées ;
- offre ou code peu clair, information non vérifiable ou manque de confiance ;
- affichage du snippet et cohérence du contenu de destination.

Chaque diagnostic doit être relié à une preuve : export GSC, requête, capture SERP datée, rapport technique, URL inspectée, test ou comparaison concurrentielle sourcée. Séparer clairement faits, hypothèses et recommandations. Ne pas présenter une hypothèse comme une cause prouvée.

## 4. Audit technique intégral

Inventorier 100 % des routes du dépôt et de l'export publié, en FR/EN/AR. Vérifier :
- erreurs JavaScript, React, hydratation, console et réseau ;
- routes cassées, 404/5xx, liens, boutons, formulaires et navigation ;
- rendu serveur/statique, indexabilité et contenu visible par les robots ;
- API, chargement des données et requêtes répétées ;
- responsive sur petits mobiles, mobiles, tablettes et desktop ;
- débordements, superpositions, contraste, lisibilité et accessibilité ;
- langues, attributs `lang`, direction RTL arabe ;
- poids et blocage CSS/JS, images, polices, cache et hydratation ;
- sécurité des parcours et absence d'exposition de secrets ;
- tests, build, lint et qualité de code.

Mesurer le problème déjà signalé : les pronostics sur les pages d'accueil apparaissent tardivement alors que la page semble déjà chargée. Mesurer précisément le délai jusqu'au premier pronostic visible et rechercher la cause racine, sans changer le moteur ou les données de prédiction.

## 5. Audit UX et design sans modification

Faire des captures avant toute intervention, mobile/tablette/desktop, des pages représentatives et de tous les parcours clés.

Analyser le design actuel : hiérarchie, navigation, cartes, tableaux, typographie, contrastes, densité, cohérence, responsive, états vides/chargement/erreur, éléments VIP et promotions.

Préparer une proposition de design premium cohérente, sombre et lisible, orientée application sportive moderne, sans apparence blog, casino ou bookmaker. Mais ne pas implémenter le design pendant cette phase.

**Le redesign futur peut transformer complètement l'apparence visuelle, mais il doit conserver les mêmes routes, mêmes étapes, mêmes actions, mêmes données, mêmes règles et mêmes résultats fonctionnels.** Produire une matrice avant/après prévue pour démontrer cette équivalence.

## 6. Livrables à déposer dans la branche

Créer au minimum :
1. `reports/glm-audit/EXECUTIVE_SUMMARY.md` — synthèse et risques prioritaires.
2. `reports/glm-audit/FULL_TECHNICAL_AUDIT.md` — audit technique complet avec routes et preuves.
3. `reports/glm-audit/SEO_GSC_AUDIT.md` — analyse GSC, causes des faibles clics et preuves.
4. `reports/glm-audit/SEO_PROTECTED_URLS.csv` — liste noire des pages protégées.
5. `reports/glm-audit/SEO_EDITABLE_PROMO_URLS.csv` — liste blanche limitée aux promotions réellement éligibles.
6. `reports/glm-audit/UX_DESIGN_AUDIT.md` — défauts UX/visuels observés.
7. `reports/glm-audit/REDESIGN_PROPOSAL.md` — proposition complète de refonte visuelle, sans toucher aux parcours.
8. `reports/glm-audit/USER_JOURNEY_PRESERVATION.csv` — parcours, étapes et comportements actuels à conserver.
9. `reports/glm-audit/TEST_BASELINE.md` — résultats initiaux de tests, lint, build, console, réseau et performances.
10. Captures d'écran datées et classées par route et viewport, dans `reports/glm-audit/screenshots/`.

Chaque constat doit contenir : URL ou composant concerné, gravité, preuve, cause probable, risque SEO/fonctionnel, recommandation et statut de confiance (confirmé / probable / à vérifier).

## 7. Plan de refonte à proposer, pas à exécuter

La proposition doit préciser :
- système visuel global (couleurs, typographie, espacements, composants, icônes) ;
- navigation mobile/desktop ;
- modèles de pages et cartes ;
- traitement visuel des pronostics, matchs, statistiques, historique public et VIP ;
- pages promotionnelles éligibles ;
- pages FR/EN/AR et RTL ;
- responsive et accessibilité ;
- performance sans altérer le rendu SEO ;
- ordre des lots et dépendances ;
- risques, régressions possibles et contrôles de non-régression ;
- estimation de l'impact attendu et critères de succès mesurables.

Fournir une matrice de traçabilité : chaque élément visuel prévu, les parcours qu'il touche, la preuve que le comportement reste identique et le test qui le vérifiera.

## 8. Critères d'acceptation de la phase audit

La phase est terminée seulement si :
- toutes les routes identifiées ont été auditées ou explicitement listées comme non testables ;
- les données GSC utilisées sont datées et traçables ;
- chaque page est classée protégée, promotionnelle éligible, bloquée ou hors périmètre ;
- les causes du manque de clic des promotions sont analysées avec preuves et hypothèses distinguées ;
- les problèmes techniques sont classés par gravité ;
- les parcours existants sont documentés ;
- une proposition de refonte visuelle complète est remise ;
- les fichiers et captures sont déposés dans la branche ;
- aucun fichier applicatif, texte, titre, style, configuration ou donnée n'a été modifié pendant cette phase.

**À la fin, GLM s'arrête. Il remet le rapport et attend la validation. Il ne commence pas la refonte et ne corrige pas les problèmes avant approbation.**
