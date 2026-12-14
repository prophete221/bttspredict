# FEUILLE DE ROUTE STRICTE GLM — BTTSPREDICT
## Mission SEO protégée + corrections techniques intégrales
Date : 14 décembre 2026  
Dépôt : `prophete221/bttspredict`  
Branche dédiée : `glm/seo-safe-technical-repair-2026-12-14`  
Branche de base : `main`  
SHA de base vérifié : `a93fff7d5d4cb7c25bdc3f201c592f9b68a003c2`

> **RÈGLE ABSOLUE : protéger le référencement existant avant toute intervention.**
> Cette feuille de route est un contrat de travail. Elle prime sur toute initiative de refonte, d'optimisation ou de nettoyage. En cas de doute, NE PAS MODIFIER et consigner le blocage dans le rapport.

---

## 1. Périmètre autorisé, interdit et priorité

### 1.1 Autorisé
1. Auditer toutes les routes réellement publiées et diagnostiquer les problèmes techniques du site entier.
2. Corriger les problèmes techniques réels sur l'ensemble du site, y compris les pages qui performent, **à condition de ne modifier aucun contenu ni signal SEO protégé**.
3. Corriger les titres SEO, H1, textes, descriptions et contenus **uniquement sur les pages promotionnelles existantes qui ont été formellement classées « ÉDITABLES » selon la procédure GSC du §3**.
4. Corriger sur les pages promotionnelles éditables les problèmes de liens affiliés, de CTA, d'affichage, de traduction et de fonctionnement, sans inventer d'offres ou de conditions.
5. Améliorer la performance, l'accessibilité, la stabilité, le responsive, les erreurs JavaScript/réseau et les défauts d'interface, dans les limites de protection ci-dessous.

### 1.2 Interdit sans autorisation écrite supplémentaire de l'utilisateur
- Modifier, réécrire, raccourcir, enrichir, traduire à nouveau ou supprimer un texte existant sur une page protégée.
- Modifier un titre SEO, meta title, meta description, H1, H2, H3, canonical, hreflang, données structurées, Open Graph, Twitter Card, robots, indexabilité ou maillage interne d'une page protégée.
- Changer l'URL, le slug, le statut HTTP, créer/supprimer une page, faire une redirection, canonicaliser vers une autre URL ou changer les règles de sitemap d'une page existante.
- Changer les mots-clés ou leur présence : « surbet », « surbets », « surebet », « meilleur pronostic », « fiable », « meilleur pronostic au monde ».
- Réaliser une refonte éditoriale ou visuelle massive qui déplacerait/supprimerait le contenu, modifierait la hiérarchie des titres ou réduirait le contenu indexable.
- Fusionner une PR, merger une branche, déployer, transférer des fichiers FTP, lancer un nettoyage/prune distant ou modifier la production.
- Modifier les algorithmes, les prédictions, les sources de données, les résultats, les historiques, les archives, les paiements, les abonnements, les accès VIP, les notifications, D1, les workers, le tracking affilié ou les mécanismes de validation.
- Toucher à la logique ou aux données de l'historique VIP. Même une correction qui semble anodine est hors périmètre sans deux validations explicites.
- Modifier le dépôt de test `prophetebeta`, `bttsbet.online` ou le miroir de sauvegarde. Le seul dépôt autorisé est `prophete221/bttspredict`.

### 1.3 Règle de prudence
Une page est protégée dès qu'un seul des critères suivants est vrai :
- Elle a reçu au moins un clic Google Search Console sur les 90 derniers jours.
- Sa position moyenne Google est égale ou meilleure que 10 sur les 90 derniers jours, même si elle n'a reçu aucun clic.
- Elle a reçu des clics ou possède une bonne position sur une période plus longue, ou l'historique GSC montre une performance régulière.
- Elle figure dans une liste de pages protégées du dépôt, de la roadmap ou d'une instruction antérieure de l'utilisateur.
- Les données GSC sont absentes, incomplètes, contradictoires ou impossibles à relier sans ambiguïté à l'URL.

**En cas d'incertitude, classer PROTÉGÉE.** Une absence de données n'est jamais une autorisation de modifier.

---

## 2. Phase zéro obligatoire : sécuriser le dépôt et établir la référence

Avant de toucher au code :
1. Vérifier le dépôt exact, la branche courante, le SHA, le statut Git et les workflows. Confirmer que le travail se fait exclusivement sur `glm/seo-safe-technical-repair-2026-12-14`.
2. Lire intégralement `DESIGN_REFACTOR_PROGRESS.md`, les règles SEO du projet, les fichiers de configuration SEO, les scripts de génération/export et les tests existants.
3. Examiner les branches/PR antérieures sans les fusionner et sans recopier automatiquement leurs changements. Ne reprendre aucun correctif sans vérifier son utilité et son absence de régression.
4. Établir un état de référence de `main` : routes publiées, titres, H1, meta descriptions, canonicals, hreflang, JSON-LD, robots, sitemap, liens internes, HTML rendu, captures, performances et résultats de tests.
5. Créer un dossier de preuves dans la branche, par exemple `reports/glm-seo-safe/`, avec les exports et rapports non sensibles nécessaires. Ne jamais committer de jetons, identifiants privés ou secrets.
6. Ne jamais prendre une ancienne capture, un ancien export ou un ancien rapport pour preuve du HEAD courant.

**Livrable phase zéro :** SHA de base, SHA de travail, statut Git, inventaire des sources GSC, date/période des données, liste des routes et état initial des tests.

---

## 3. Classification GSC obligatoire : liste blanche et liste noire

### 3.1 Données à utiliser
Utiliser les données réelles de Google Search Console pour la propriété `sc-domain:bttspredict.com`, et les exports GSC disponibles dans le dépôt/projet. Rafraîchir les données si la connexion est disponible. Sinon, utiliser les derniers exports datés et indiquer clairement leur période ; ne pas prétendre qu'ils sont à jour.

Analyser au minimum :
- 90 derniers jours ;
- 28 derniers jours ;
- comparaison avec les 28 jours précédents ;
- si disponibles, 3 à 6 mois pour repérer les pages historiquement performantes.

Pour chaque URL : clics, impressions, CTR, position moyenne, évolution, requêtes principales, pays et appareil lorsque disponibles. Normaliser les variantes d'URL sans fusionner arbitrairement les pages distinctes.

### 3.2 Deux listes obligatoires
Créer et joindre au rapport :
- `SEO_PROTECTED_URLS.csv` : toutes les pages protégées, avec le ou les critères de protection et les métriques GSC.
- `SEO_EDITABLE_PROMO_URLS.csv` : uniquement les pages promotionnelles existantes éligibles à une correction éditoriale, avec métriques, motif d'éligibilité et validation des URL.

Chaque URL doit avoir exactement un statut :
- `PROTECTED_NO_CONTENT_CHANGE`
- `PROMO_EDITABLE_ZERO_CLICK`
- `BLOCKED_GSC_DATA_MISSING`
- `OUT_OF_SCOPE`

### 3.3 Conditions cumulatives pour rendre une page promotionnelle éditable
Une URL ne peut recevoir une modification de titre ou de texte que si TOUTES les conditions suivantes sont remplies :
1. C'est une page promotionnelle existante de LineBet, 1xBet, MelBet ou 888Starz, ou une page hub/code/bonus directement liée à ces promotions.
2. Elle a **zéro clic** dans GSC sur les 90 derniers jours ET zéro clic sur les 28 derniers jours.
3. Sa position moyenne n'est pas dans le top 10 sur 90 jours. Si elle a une position moyenne <= 10, elle est protégée malgré zéro clic.
4. Les données sont suffisamment complètes pour confirmer ces conditions.
5. L'URL et son statut sont consignés dans `SEO_EDITABLE_PROMO_URLS.csv` avant le premier changement.
6. Aucune instruction antérieure ne protège spécifiquement cette URL.

Si une page promotionnelle a reçu un seul clic, même ancien dans la fenêtre retenue, ou a une bonne position, **ne pas modifier son titre ni son texte**. Si elle a zéro clic mais une position de 11 à 20, la garder protégée par prudence et ne demander aucune exception.

### 3.4 Pages protégées connues
Les pages suivantes sont déjà explicitement signalées comme stratégiques et doivent être traitées comme protégées, même si les données GSC récentes semblent faibles :
- `/`
- `/en`
- `/en/btts-and-over-2-5-predictions-today`
- `/en/over-2-5/predictions/today`
- `/en/ai-correct-score-predictions`

Cette liste n'est PAS exhaustive. Il faut retrouver dans la roadmap et les exports GSC toutes les autres pages qui reçoivent des clics ou ont de bonnes positions, puis les ajouter à la liste protégée. Ne jamais supposer qu'il n'existe que cinq pages protégées.

**Les pages déjà bien classées ou qui reçoivent des clics sont intouchables sur le plan éditorial et SEO.**

---

## 4. Protection technique des pages protégées

Les corrections techniques globales sont permises, mais elles doivent être non destructives.

### 4.1 Avant/après obligatoire
Pour chaque page protégée, comparer avant et après :
- texte visible et ordre des blocs de contenu ;
- title, meta description, H1/H2/H3 ;
- canonical, hreflang, robots ;
- JSON-LD et données structurées ;
- Open Graph / Twitter ;
- liens internes et ancres ;
- URL, codes HTTP et indexabilité ;
- HTML rendu et contenu accessible aux robots.

Créer un contrôle automatisé qui échoue si un de ces éléments change, sauf correction technique strictement neutre préalablement autorisée. Par défaut, toute différence de contenu ou de signal SEO est bloquante.

### 4.2 Modifications techniques possibles sous contrôle
Exemples : correction d'une exception JavaScript, d'un chargement bloquant, d'une requête dupliquée, d'un problème de cache, d'une ressource manquante, d'un bug responsive, d'un problème d'accessibilité, d'un chargement d'image, d'une erreur serveur ou d'un composant qui empêche les pronostics de s'afficher.

Mais :
- ne pas supprimer ou déplacer le contenu indexable ;
- ne pas masquer le texte aux robots ;
- ne pas remplacer le rendu HTML statique par un contenu uniquement client ;
- ne pas modifier le contenu visible ou la structure Hn ;
- ne pas retirer de liens internes utiles ;
- ne pas changer le cache HTML en `no-store` ou l'inverse sans preuve et tests de cohérence ;
- ne pas retoucher les canonicals/hreflang/sitemap sous prétexte de performance ;
- ne pas supprimer des scripts ou composants avant d'avoir prouvé qu'ils sont inutiles et vérifié leurs dépendances.

Si une correction technique nécessite un changement de texte, titre, HTML éditorial, metadata ou structure SEO d'une page protégée, arrêter cette correction et la documenter comme bloquée.

---

## 5. Audit technique intégral du site

L'audit doit couvrir toutes les routes existantes générées/publiées, pas seulement la page d'accueil ou quelques routes choisies.

### 5.1 Inventaire et navigation
- Générer la liste des routes depuis le code et l'export statique réel.
- Recouper avec sitemap, hreflang, liens internes et routes dynamiques.
- Tester les routes FR, EN et AR réellement publiées.
- Tester les liens, boutons, formulaires, menus, filtres, ancres et CTA.
- Relever les liens cassés, boucles, 404, erreurs 5xx, pages vides et contenus manquants.
- Ne supprimer, renommer ni rediriger aucune URL.

### 5.2 Fonctionnement et erreurs
- Erreurs console JavaScript et erreurs React/hydratation.
- Requêtes réseau échouées, DNS, timeout, CORS, 4xx/5xx.
- Erreurs API, données absentes, composants bloqués, requêtes dupliquées.
- Liens et boutons sans action, formulaires invalides, navigation cassée.
- Vérifier qu'aucune donnée fictive ou sélection de pronostic n'est affichée.

### 5.3 Affichage et responsive
Tester au minimum 320, 360, 390, 430, 768, 1024, 1280 et 1440 px :
- débordement horizontal ;
- éléments coupés, superposés ou illisibles ;
- menus, tableaux, cartes, formulaires, boutons ;
- contraste, focus clavier, tailles tactiles ;
- images et logos ;
- cohérence du thème sombre premium et lisibilité.

Ne pas entreprendre de refonte générale non demandée. Corriger les défauts observés en respectant l'identité existante et les contenus protégés.

### 5.4 FR / EN / AR
- Vérifier les traductions réellement présentes, les liens entre langues et les routes.
- Vérifier `lang` sur l'élément HTML racine.
- Vérifier `dir="rtl"` sur les pages arabes et le sens des composants.
- Corriger les bugs techniques de RTL sans réécrire les textes.
- Toute traduction éditoriale sur une page non promotionnelle reste interdite.

### 5.5 Accessibilité
Contraste WCAG, labels, noms accessibles, ordre des titres existants, navigation clavier, focus, états des contrôles, alternatives d'images et zones tactiles. Ne pas modifier la hiérarchie SEO des titres pour régler un problème visuel.

### 5.6 Performance
Mesurer avant/après, séparément sur mobile et desktop :
- TTFB, FCP, LCP, CLS, INP si mesurable ;
- poids HTML/CSS/JS, scripts bloquants ;
- images, polices, cache, hydratation ;
- nombre et durée des requêtes ;
- temps réel jusqu'au premier pronostic visible.

**Problème prioritaire déjà signalé :** les pages semblent chargées, mais les pronostics de l'accueil mettent du temps à apparaître. Mesurer le délai entre navigation, HTML reçu, données disponibles, premier match et première carte de pronostic visible. Ne pas se limiter au LCP. Corriger la cause sans changer les prédictions, les algorithmes, les flux ou les textes SEO. Aucun faux placeholder ni pronostic provisoire.

---

## 6. Chantier éditorial limité aux promotions sans clic

Ce chantier ne commence qu'après validation des listes GSC du §3.

### 6.1 Pages autorisées
Uniquement les pages promotionnelles classées `PROMO_EDITABLE_ZERO_CLICK`. Les autres pages promotionnelles restent protégées.

### 6.2 Corrections permises
- Titres SEO, H1, meta descriptions et textes de la page.
- Clarification de l'offre, du code, des étapes et des conditions réelles.
- Meilleure intention de recherche, unicité du contenu et cohérence FR/EN/AR.
- CTA clairs, boutons de copie fonctionnels, liens officiels et FAQ utile.
- Réduction des répétitions et du texte générique, sans inventer de faits.

### 6.3 Règles commerciales et affiliées
Conserver exactement les codes et URLs affiliées existants :
- LineBet : `VISION221`
- 1xBet : `vipbtts`
- MelBet : `Bttswin`
- 888Starz : `btts221`

Ne pas changer les paramètres de tracking, les destinations, les identifiants ou les événements de conversion. Vérifier les liens dans le code avant et après.

Ne pas inventer de bonus, de montant, de garantie, de témoignage, de condition ou d'éligibilité géographique. Les affirmations de bonus 300 % mondial, bonus hebdomadaires et free spins ne peuvent être conservées que si les conditions exactes sont vérifiées auprès d'une source officielle pour le marché concerné. Ne jamais présenter une offre locale comme mondiale.

Préserver les mots-clés stratégiques du site lorsqu'ils sont pertinents : `surbet`, `surbets`, `surebet`, `meilleur pronostic`, `fiable`, `meilleur pronostic au monde`. Ne pas les ajouter artificiellement ni les supprimer automatiquement.

### 6.4 Pas de suppression ou de redirection
Aucune suppression de page, changement de slug, redirection 301/302, canonical croisé ou création de page pays sans données URL et autorisation écrite. Les pages existantes restent accessibles.

---

## 7. Données et fonctionnalités métier intouchables

Aucune intervention sur :
- moteur et logique des pronostics ;
- données de matchs, probabilités, scores, résultats ou historiques ;
- archives publiques et VIP ;
- historique VIP, ses API, son stockage et ses règles ;
- flux d'accès VIP, abonnements, paiements et preuves de dépôt ;
- D1, workers, cron, notifications Telegram/admin ;
- liens et tracking affiliés ;
- pipeline FTP, scripts de déploiement et suppression d'assets distants.

Une anomalie dans ces domaines doit être décrite avec preuves et isolée. Ne pas la corriger de sa propre initiative dans cette mission si elle implique une modification de logique ou de données.

---

## 8. Tests et critères de validation

Exécuter les tests existants sans affaiblir ni supprimer les assertions :
1. Tests unitaires et de non-régression.
2. ESLint.
3. TypeScript.
4. Build et export statique.
5. Tests SEO automatisés.
6. Playwright sur toutes les routes inventoriées.
7. Vérification console et réseau.
8. Contrôles responsive multi-viewports.
9. Comparaison SEO avant/après des pages protégées.
10. Vérification FR/EN/AR et RTL.
11. Contrôle des codes et URLs affiliés.
12. Mesure du délai d'affichage des pronostics.
13. Contrôle de non-régression des parcours VIP sans effectuer de vrai paiement ni déclencher de vraie notification.

Un test échoué reste échoué. Ne pas modifier les tests pour faire artificiellement passer la CI. Distinguer les erreurs réelles du site des limites de l'environnement et fournir les preuves.

### Blocage automatique
Arrêter et ne pas présenter le travail comme terminé si :
- une page protégée a changé éditorialement ou SEO ;
- une page non promotionnelle a reçu une modification de texte/titre ;
- une page promotionnelle éditée ne respecte pas les critères GSC ;
- une URL, canonical, hreflang, redirection ou indexabilité a changé sans autorisation ;
- les données, historiques, paiements ou flux métier ont été touchés ;
- un test requis échoue ;
- une route n'a pas été vérifiée ;
- les preuves avant/après manquent.

---

## 9. Ordre d'exécution obligatoire

1. Lire la présente feuille de route et `DESIGN_REFACTOR_PROGRESS.md`.
2. Vérifier le SHA de base et le périmètre Git.
3. Inventorier les routes et récupérer les données GSC.
4. Produire les listes protégées / éditables / bloquées.
5. Faire valider la classification par les preuves, sans modifier encore les contenus.
6. Établir l'audit technique complet et classer les défauts par gravité.
7. Corriger les défauts techniques non éditoriaux, par petits lots isolés.
8. Après chaque lot : tests ciblés, comparaison SEO, diff, captures.
9. Corriger les titres/textes uniquement sur les promotions autorisées et listées.
10. Refaire tous les tests et contrôles sur le HEAD final.
11. Mettre à jour `DESIGN_REFACTOR_PROGRESS.md` et produire le rapport final.
12. Laisser la branche isolée. Ne pas fusionner, ne pas déployer, ne pas transférer vers FTP.

Ne pas faire de refonte globale esthétique en parallèle. Cette mission est d'abord une mission de préservation SEO et de fiabilisation technique.

---

## 10. Rapport final obligatoire à remettre à ChatGPT

Fournir un rapport vérifiable et concis, accompagné des fichiers de preuve :
- branche, SHA de base, SHA final, statut Git et liste exacte des fichiers modifiés ;
- liste complète des routes contrôlées et routes non contrôlées avec raison ;
- exports GSC, périodes et métriques utilisés ;
- `SEO_PROTECTED_URLS.csv` et `SEO_EDITABLE_PROMO_URLS.csv` ;
- pour chaque page promotionnelle modifiée : URL, clics/impressions/CTR/position, titre et texte avant/après, justification et sources officielles de l'offre ;
- comparaison avant/après des titres, textes, Hn, metadata, canonical, hreflang, JSON-LD et liens des pages protégées ;
- défauts techniques trouvés, cause racine, fichiers corrigés et preuves ;
- mesures de performance avant/après, dont le délai du premier pronostic visible ;
- résultats détaillés tests, lint, TypeScript, build, Playwright, console et réseau ;
- captures mobile/tablette/desktop ;
- confirmation explicite que les données, algorithmes, historiques, VIP, paiements, tracking et production n'ont pas été modifiés ;
- points non corrigés, bloqués ou nécessitant une décision humaine.

**Ne pas annoncer « tout est corrigé » si un contrôle est incomplet.**

---

## 11. Règle finale non négociable

GLM travaille uniquement sur cette branche isolée et suit cette feuille de route à la lettre. Il ne choisit pas lui-même de sacrifier une page performante pour améliorer un score d'audit. Il ne modifie aucun texte ou titre hors des pages promotionnelles explicitement éligibles et listées. Toutes les pages qui reçoivent des clics ou ont une bonne position Google sont protégées. Les corrections techniques doivent préserver leur contenu et leur SEO.

**Aucun merge. Aucun déploiement. Aucune modification de production.** Attendre la vérification indépendante de ChatGPT et l'autorisation explicite de l'utilisateur.


---

# ADDENDUM PRIORITAIRE — AUDIT AVANT TOUTE REFONTE (14/12/2026)

La phase d'exécution de cette feuille de route est désormais précédée d'une phase d'audit indépendante obligatoire. Lire et suivre intégralement `GLM_AUDIT_FIRST_MISSION_2026-12-14.md`.

## Ordre mis à jour
1. Audit général sans modification du code.
2. Dépôt des rapports, captures, preuves GSC, listes protégées/éligibles et proposition de refonte dans `reports/glm-audit/`.
3. Arrêt obligatoire et attente de validation de ChatGPT et de l'utilisateur.
4. Après validation seulement, implémentation par lots isolés selon le plan approuvé.

## Parcours et design
Tous les parcours, étapes, actions, destinations, règles, données et résultats existants doivent rester strictement identiques. La refonte demandée porte sur le design visuel uniquement. Ne pas réinventer l'expérience fonctionnelle.

## Promotions sans clic
GLM doit établir, à partir de données GSC datées et de preuves, pourquoi les pages promotionnelles n'obtiennent pas de clics. Les chiffres historiques cités dans le fichier d'audit sont des indices à vérifier, jamais des métriques à présenter comme actuelles. Distinguer faits confirmés, hypothèses et points non vérifiables.

## Règle d'arrêt
Aucun code, CSS, texte, titre, metadata, configuration, parcours ou donnée applicative ne doit être modifié pendant la phase d'audit. Aucun merge ni déploiement à aucune étape sans autorisation expresse.
