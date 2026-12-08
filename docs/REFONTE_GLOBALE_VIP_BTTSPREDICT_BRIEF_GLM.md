# Cahier des charges — Refonte complète BTTSPredict / VIP
**Destinataire : GLM — document de travail obligatoire**  
**Dépôt :** `prophete221/bttspredict`  
**Production :** `https://bttspredict.com`  
**Branche de travail :** `glm/refonte-complete` (ou branche dédiée équivalente)  
**Priorité absolue :** qualité réelle, crédibilité, conversion VIP, SEO protégé, stabilité mobile.

> **RÈGLE BLOQUANTE — VALIDATION AVANT PRODUCTION**  
> Tu dois travailler exclusivement sur une branche dédiée et préparer une Pull Request en brouillon. **Tu n'as pas l'autorisation de fusionner, pousser sur `main`, lancer un déploiement de production, modifier les paramètres de production ou déclencher volontairement un workflow de déploiement.** Quand ton travail est terminé, arrête-toi à la PR et fournis les preuves demandées dans ce document. ChatGPT doit examiner le code, le diff, les tests, les métadonnées et les risques avant toute autorisation de fusion/déploiement. Aucun déploiement ne doit avoir lieu avant cette validation explicite.

---

## 1. Mission et résultat attendu

Réaliser une refonte complète, cohérente et finie de BTTSPredict, pas une simple proposition graphique, pas une page isolée, pas une suite de maquettes.

Objectifs :
1. Faire de BTTSPredict une plateforme football premium, crédible et immédiatement compréhensible.
2. Augmenter la confiance, l'utilisation récurrente, les inscriptions gratuites et les conversions VIP.
3. Corriger les défauts fonctionnels déjà signalés, en particulier le parcours d'achat VIP.
4. Améliorer l'expérience mobile en priorité, sans dégrader desktop.
5. Protéger le référencement existant et les pages qui génèrent déjà des impressions/clics.
6. Supprimer les éléments superflus, les textes de remplissage et les signes de contenu artificiel.
7. Livrer un code maintenable, testé et vérifiable.

Ne promets jamais des revenus, des gains de paris ou un résultat sportif garanti. Ne maquille pas une fonctionnalité inexistante en fonctionnalité disponible.

## 2. Identité de marque — éléments intouchables

Conserver exactement les expressions de marque :
- **« Plateforme N°1 Mondiale »**
- **« BTTS & Over 2.5 Master »**

Conserver la marque BTTSPredict et son positionnement spécialisé BTTS / Over 2.5. Ne pas transformer le site en bookmaker, casino, blog généraliste ou page d'affiliation.

Partenaires et codes à préserver sans les mélanger :
- Linebet : code **VISION221**
- 1xBet : code **Vipbtts**
- Melbet : code **Bttswin**
- 888Starz : code **btts221**

Priorité partenaires : Linebet et 1xBet ; Melbet et 888Starz en second plan. Préserver les liens d'affiliation déjà configurés dans le code. Ne jamais inventer une URL, une promotion, un bonus, une condition, une adresse crypto ou un avantage.

## 3. Audit initial obligatoire — avant toute modification

Commencer par inspecter le dépôt complet et établir un état initial :
- branche et SHA de départ ;
- architecture, scripts, dépendances, framework et mode de build ;
- routes/pages et composants partagés ;
- systèmes de données et génération des pronostics ;
- authentification, inscription, profils et accès VIP ;
- API/routes serveur, webhooks et intégrations de paiement ;
- workflows GitHub Actions, export statique et déploiement FTP/LWS ;
- tests existants et couverture réelle ;
- SEO technique et métadonnées ;
- styles globaux, composants responsive, images, polices et animations.

Ne pas supposer qu'un élément est inutilisé simplement parce qu'il semble ancien. Rechercher ses références et vérifier son rendu avant suppression.

Créer un rapport d'audit dans la PR : problèmes constatés, fichiers concernés, gravité, correction prévue. Ne pas modifier les workflows de déploiement sauf nécessité démontrée et explicitement documentée.

## 4. SEO — zone protégée, aucune régression acceptée

Le SEO est un actif commercial. Ne pas réécrire les pages protégées à l'aveugle.

### 4.1 Avant de modifier le contenu
- Relever les URLs existantes et leurs statuts HTTP.
- Comparer titles, meta descriptions, H1, canonicals, robots, hreflang, données structurées et maillage interne.
- Consulter les données Search Console disponibles dans le projet ou les fichiers fournis : requêtes, impressions, clics, CTR et positions.
- Identifier les pages et expressions qui ont déjà de la visibilité.
- Conserver les intentions de recherche et les mots-clés utiles.

Ne pas supprimer automatiquement des expressions telles que « fiable », « pronostic fiable », « meilleur pronostic », « surebet », « BTTS », « Both Teams To Score », « Over 2.5 », « aujourd'hui », « demain », « predictions today » ou équivalents FR/EN/AR. Évaluer leur rôle à partir des données et du contexte de la page. Éviter le bourrage de mots-clés, mais ne pas sacrifier les requêtes qui performent au profit d'un texte plus court sans preuve.

### 4.2 Pages et routes à protéger explicitement
Vérifier au minimum les routes suivantes si elles existent toujours dans le dépôt :
- `/`, `/en`, `/ar`
- `/vip`
- `/pronostics`, `/historique`, `/statistiques`
- `/btts/predictions/today`, `/en/btts/predictions/today`
- `/over-2-5/predictions/today`, `/en/over-2-5/predictions/today`
- `/code-promo-1xbet`
- `/code-promo-linebet-senegal`
- `/code-promo-melbet`
- `/bonus-888starz-btts221`

Cette liste n'est pas exhaustive : recenser et protéger toutes les routes indexables et toutes les URLs déjà présentes dans le sitemap.

### 4.3 Défauts SEO historiques à revérifier
Un audit antérieur avait relevé les anomalies suivantes. Elles doivent être revérifiées dans l'état actuel du dépôt et corrigées si elles sont toujours présentes :
- sitemap contenant 27 anciennes URLs arabes en 404 ;
- route `/ar` en 404 alors que `/en` répondait ;
- absence de hreflang sur plusieurs pages examinées ;
- liens internes cassés, notamment des liens de matchs et des liens arabes ;
- H1 identiques sur plusieurs pages de compétition ;
- titles trop longs sur certaines pages promotionnelles ;
- images sans attribut alt ;
- pages sans données structurées pertinentes ;
- absence de redirection canonique entre HTTP/HTTPS et entre www/non-www.

Ne pas créer des pages vides pour faire disparaître une erreur. Choisir entre restaurer une page utile, rediriger proprement vers une destination réellement équivalente, ou retirer l'URL du sitemap. Ne jamais rediriger en masse vers la page d'accueil sans justification.

### 4.4 Critères SEO finaux
- aucune URL importante supprimée ou changée sans plan de redirection validé ;
- titles/descriptions uniques, utiles et conformes à l'intention ;
- H1 cohérents et distincts lorsque les pages ont des intentions différentes ;
- canonicals absolus corrects ;
- hreflang FR/EN/AR réciproques et URLs réellement accessibles ;
- sitemap ne contenant que des URLs canoniques indexables répondant correctement ;
- liens internes sans 404 ;
- images informatives avec alt descriptifs, images décoratives correctement traitées ;
- données structurées exactes, sans avis, notes, statistiques ou offres inventés ;
- robots.txt et directives d'indexation cohérents ;
- pas de contenu SEO caché ou trompeur.

## 5. Direction artistique et interface

Créer un système visuel cohérent, premium et sportif :
- thème sombre noir / graphite / bleu nuit ;
- accent vert pour BTTS ;
- accent bleu pour Over 2.5 ;
- accent doré discret réservé au VIP ;
- contraste lisible, typographie maîtrisée, hiérarchie nette ;
- densité d'information inspirée des applications sportives modernes (références de qualité : FotMob, SofaScore, Flashscore), sans copier leur identité ;
- interface mobile-first, compacte, rapide et claire.

Éviter :
- grands panneaux vides ;
- répétition du même slogan ;
- cartes décoratives sans utilité ;
- longues explications qui répètent ce que l'interface montre déjà ;
- boutons redondants ;
- badges partout ;
- gradients et effets lumineux excessifs ;
- faux compteurs, fausses statistiques, fausses preuves sociales ;
- texte générique ressemblant à du remplissage IA ;
- notes destinées aux développeurs visibles par les visiteurs.

Chaque élément visible doit avoir une fonction claire : informer, orienter, rassurer, permettre une action ou améliorer la compréhension. Supprimer le reste.

### Navigation mobile
Navigation inférieure claire, avec les destinations principales :
- ACCUEIL
- PRONOSTICS
- HISTORIQUE
- VIP

Respecter les routes réelles et l'état actif. Ne pas afficher de destination qui ne fonctionne pas.

### Langues
Prendre en charge FR / EN / AR. L'arabe doit avoir un vrai RTL : direction, alignements, navigation, composants, icônes, tableaux, nombres et interactions. Ne pas simplement traduire quelques libellés tout en gardant une mise en page LTR.

## 6. Hero — animation holographique

Remplacer l'image statique du hero par une animation holographique football élégante :
- ballon de football 3D/holographique au centre ;
- terrain tactique ou lignes de terrain en arrière-plan ;
- tracés, particules ou anneaux lumineux subtils ;
- mouvement lent, fluide et maîtrisé ;
- rendu premium, sans effet arcade ou casino.

Contraintes techniques :
- priorité à CSS/SVG/Canvas ou technologie déjà présente ;
- limiter le poids, le CPU et la batterie sur Android ;
- respecter `prefers-reduced-motion` ;
- prévoir une image/fallback statique si animation indisponible ;
- éviter les dépendances lourdes ajoutées uniquement pour un effet ;
- aucune animation qui gêne la lecture ou l'interaction.

Vérifier sur petits écrans et appareils modestes.

## 7. Nettoyage éditorial et crédibilité

Supprimer les textes de remplissage, notes internes, commentaires destinés aux visiteurs par erreur, répétitions, explications évidentes et phrases artificielles.

Mais ne pas confondre concision et suppression du contenu utile :
- garder les informations qui aident réellement à comprendre un pronostic ;
- garder les termes SEO utiles ;
- garder les mentions légales et les informations nécessaires à une décision ;
- garder les explications méthodologiques vérifiables ;
- garder les conditions réelles des offres et paiements.

Remplacer les formulations vagues telles que « flux validé » par une information concrète et compréhensible, si cette information existe. Sinon, supprimer la formule.

Aucun texte ne doit prétendre qu'un match, une donnée, un modèle ou une sélection a été vérifié si cela n'a pas été fait.

## 8. Pronostics et données football

Examiner les pages BTTS et Over 2.5, les cartes de match, les détails, l'historique et les statistiques.

- Corriger toute page qui n'affiche aucun pronostic alors que des données valides sont disponibles.
- Vérifier les états chargement, vide, erreur et données périmées.
- Ne pas inventer de matchs, probabilités, cotes, résultats, blessures ou statistiques.
- Distinguer probabilité estimée, cote observée et résultat réel.
- Afficher les heures dans le fuseau pertinent et éviter les dates décalées.
- Présenter les informations importantes de façon compacte : équipes, compétition, heure, marché, estimation disponible, statut et accès au détail.
- Vérifier les filtres et la navigation par date.
- L'historique doit distinguer pronostics publiés, matchs terminés, résultats vérifiés et éventuels résultats inconnus.
- Ne jamais réécrire rétroactivement un pronostic publié pour faire croire qu'il était correct.
- Les statistiques agrégées doivent être calculées à partir de données réelles et leur période doit être claire.

## 9. Inscription, compte et rétention

Examiner les parcours réels et améliorer uniquement les fonctions qui peuvent être livrées et testées :
- inscription et connexion ;
- accès aux pronostics gratuits ;
- historique et favoris si déjà supportés ;
- état du compte et de l'abonnement ;
- retour utilisateur après chaque action ;
- gestion propre des erreurs et états de chargement.

Ne pas ajouter de notification agressive, de faux compteur d'urgence, de fausse rareté ou de pop-up bloquant. Les utilisateurs doivent comprendre immédiatement ce qui est gratuit et ce qui nécessite un abonnement.

## 10. VIP — parcours et conversion

Le VIP doit être simple, premium, transparent et fonctionnel. Vérifier la page complète, les composants, les APIs et la persistance des demandes.

### 10.1 Texte du parcours d'essai
Dans le parcours d'essai de 72 h, le texte doit être exactement :
**« Découvre l’expérience VIP »**

Ne pas réintroduire la phrase « avec le parcours bookmaker existant ».

### 10.2 Paiement et contacts
Un défaut a déjà été signalé : lors de l'achat VIP, si l'utilisateur choisit Telegram ou WhatsApp puis clique sur Continuer, l'interface affiche :
**« Impossible de traiter la demande. Réessaie. »**

Il faut trouver la cause réelle et la corriger de bout en bout :
- reproduire les deux parcours ;
- inspecter le formulaire, validation, payload, API, variables de configuration et réponses serveur ;
- vérifier les champs obligatoires et leur nom exact ;
- vérifier le format du numéro/contact fourni par l'utilisateur ;
- vérifier la création et la persistance de la demande ;
- gérer les erreurs réseau et serveur avec messages utiles ;
- vérifier qu'un double clic ne crée pas plusieurs demandes ;
- tester sur mobile.

L'utilisateur doit pouvoir saisir le numéro WhatsApp ou l'identifiant/coordonnée Telegram où il souhaite être contacté. Ne pas confondre cela avec un canal ou compte déjà configuré par le propriétaire.

Afficher le logo officiel reconnaissable de WhatsApp et celui de Telegram à côté des options correspondantes. Les logos doivent être visibles, alignés et accessibles. Ne pas utiliser un emoji à la place d'un logo.

### 10.3 Paiements crypto
Inspecter les options réellement prises en charge par le backend et l'interface. Les réseaux/actifs évoqués dans le projet sont USDT TRC20, TRX, BTC, SOL et DOGE : ne les afficher comme disponibles que si le code et la configuration confirment leur prise en charge.

- Les adresses de portefeuille doivent provenir exclusivement de la configuration/API réelle.
- Ne jamais inventer ou remplacer une adresse.
- Afficher clairement l'actif et le réseau, les instructions et l'état de paiement.
- Vérifier les validations et retours d'état.
- Ne jamais prétendre qu'un paiement est confirmé sans preuve issue du système.
- Ne pas exposer de secrets, clés privées ou variables sensibles côté client.

### 10.4 Prix, essai et conditions
Vérifier le vrai fonctionnement de l'essai de 72 h, les durées, tarifs, accès et restrictions dans le code. Un audit antérieur avait relevé un essai affiché à 0 $ avec une condition de dépôt externe bookmaker de 3 $ : vérifier si cette condition est toujours réelle et, si oui, la présenter clairement comme une condition externe au service BTTSPredict. Ne jamais laisser penser que l'accès gratuit au site implique un dépôt obligatoire chez un bookmaker.

Ne jamais afficher « abonnement ouvert », « paiement instantané », « accès activé » ou équivalent si le système ne le garantit pas.

## 11. Pages partenaires et affiliation

Vérifier les pages Linebet, 1xBet, Melbet et 888Starz :
- code correct associé au bon partenaire ;
- lien d'affiliation réel conservé ;
- cohérence du contenu avec le partenaire et le pays ciblé ;
- aucune condition promotionnelle inventée ;
- aucune promesse de gains ;
- mention d'affiliation visible et compréhensible ;
- CTA fonctionnels ;
- affichage mobile correct.

Le contenu ne doit pas être artificiellement limité au Sénégal si la page et le programme sont internationaux. En revanche, ne pas présenter une offre comme mondiale si ses conditions réelles ne le permettent pas.

## 12. Accessibilité, responsive et performance

Tester au minimum :
- petit Android (largeur 320–360 px) ;
- Android courant (360–430 px) ;
- tablette ;
- desktop.

Vérifier :
- aucun débordement horizontal ;
- boutons assez grands et espacés ;
- labels de formulaires ;
- focus clavier et navigation accessible ;
- contrastes suffisants ;
- textes lisibles et non tronqués ;
- images optimisées ;
- absence de décalage de mise en page majeur ;
- animation désactivable ;
- chargement rapide sur connexion mobile ;
- absence d'erreurs console bloquantes.

Ne pas alourdir le bundle avec des bibliothèques inutiles. Mesurer les impacts de toute nouvelle dépendance.

## 13. Sécurité et données

- Ne jamais exposer secrets, tokens, clés API ou variables serveur.
- Ne pas placer de secret dans le code client ou dans les fichiers publics.
- Valider les données côté serveur, pas seulement dans le navigateur.
- Vérifier les contrôles d'accès VIP et les droits d'utilisateur.
- Protéger les endpoints contre les soumissions invalides et répétées.
- Ne pas journaliser les informations personnelles ou données de paiement inutilement.
- Ne pas contourner les règles d'accès ou les vérifications de paiement.
- Conserver les mentions légales et de jeu responsable nécessaires.

## 14. Tests obligatoires

Identifier les scripts réels du dépôt et exécuter les tests disponibles. Ne pas inventer des résultats. Ajouter des tests ciblés pour les corrections apportées.

Exécuter, selon les scripts présents :
- lint ;
- TypeScript / typecheck ;
- tests unitaires ;
- tests d'intégration ;
- tests de composants ;
- build de production / export statique ;
- vérification des routes générées ;
- tests SEO (sitemap, canonicals, hreflang, metadata, liens internes) ;
- tests des parcours VIP WhatsApp, Telegram et crypto ;
- tests des pages de pronostics et états vide/erreur ;
- tests responsive automatisables.

Critères :
- aucun test existant ne doit être supprimé ou désactivé pour obtenir du vert ;
- aucun `skip`, `only`, mock trompeur ou assertion affaiblie sans justification ;
- expliquer les tests impossibles à exécuter ;
- joindre les commandes et résultats réels ;
- comparer les résultats à l'état initial pour identifier les régressions.

## 15. Vérification de production — sans déployer

Avant de remettre la PR, vérifier autant que possible :
- génération statique complète ;
- URLs et métadonnées dans les artefacts générés ;
- sitemap et robots ;
- liens internes ;
- configuration de production sans exposer les secrets ;
- compatibilité du workflow de déploiement existant.

Ne pas lancer le déploiement. Ne pas pousser sur main. Ne pas fusionner.

## 16. Livrables exigés dans la PR

La PR doit contenir :
1. Le code complet de la refonte.
2. Le rapport d'audit initial.
3. La liste des problèmes corrigés, avec fichiers concernés.
4. Le tableau des routes protégées et leur statut SEO avant/après.
5. Le rapport de tests avec commandes, résultats et éventuels blocages.
6. Les captures d'écran ou preuves de rendu mobile/desktop si ton environnement le permet.
7. Le détail du parcours VIP testé, avec résultats WhatsApp, Telegram et chaque moyen crypto réellement supporté.
8. Le résumé des changements de performance/dépendances.
9. Les risques restants et les points qui nécessitent une validation humaine.
10. Une confirmation explicite : **aucune fusion et aucun déploiement effectués**.

La PR doit rester en brouillon (Draft) tant que tous les tests ne sont pas documentés. Si GitHub ne permet pas de créer une PR brouillon dans ton environnement, indique-le et arrête-toi avant toute fusion.

## 17. Critères d'acceptation — liste bloquante

- [ ] Identité BTTSPredict et slogans protégés.
- [ ] Refonte cohérente sur les pages principales et VIP, pas seulement le hero.
- [ ] Navigation mobile fonctionnelle.
- [ ] FR / EN / AR cohérents, RTL arabe vérifié.
- [ ] Hero holographique performant avec fallback.
- [ ] Aucun texte interne ou remplissage visible.
- [ ] Contenu utile et mots-clés SEO performants préservés.
- [ ] Routes, metadata, canonical, hreflang et sitemap vérifiés.
- [ ] Aucune régression SEO importante non expliquée.
- [ ] Pronostics et historique affichent des données réelles et des états cohérents.
- [ ] Erreur d'achat VIP WhatsApp corrigée et testée.
- [ ] Erreur d'achat VIP Telegram corrigée et testée.
- [ ] Logos WhatsApp et Telegram visibles.
- [ ] Contact utilisateur correctement collecté et traité.
- [ ] Options crypto affichées uniquement si réellement prises en charge.
- [ ] Codes partenaires et liens exacts.
- [ ] Tests complets exécutés et résultats documentés.
- [ ] Build/export de production réussi.
- [ ] Aucun secret exposé.
- [ ] PR en brouillon, aucune fusion, aucun déploiement.
- [ ] Attente obligatoire de la revue de ChatGPT avant toute mise en production.

**Consigne finale :** termine le travail sur la branche, vérifie-le sérieusement, ouvre une PR en brouillon et arrête-toi. Ne demande pas à l'utilisateur de valider un travail que tu n'as pas encore documenté. Ne déploie sous aucun prétexte avant la revue explicite de ChatGPT.
