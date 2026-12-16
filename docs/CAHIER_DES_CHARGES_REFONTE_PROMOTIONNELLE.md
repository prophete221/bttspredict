# Cahier des charges — Refonte SEO et éditoriale des pages promotionnelles BTTSPredict

- **Version :** 1.0
- **Date :** 16 décembre 2026
- **Périmètre :** pages promotionnelles partenaires 1xBet, LineBet, MelBet et 888Starz, en français, anglais et arabe.
- **Statut :** spécification de référence. Ce document ne constitue ni une autorisation de fusion ni une autorisation de déploiement.
- **Branche documentaire :** `docs/promo-pages-refactor-spec-2026-12-16`
- **Base :** `da2aec07f6fe26886dbb28cb1213485f696b19ab`

---

## 1. Objectif

Construire un ensemble de pages promotionnelles fiables, réellement localisées, cohérentes entre elles et techniquement accessibles aux moteurs de recherche. L'objectif est d'améliorer leur visibilité organique et leur capacité à informer et convertir les visiteurs, sans sacrifier la confiance, les performances, la conformité locale ou les pages déjà bien positionnées.

La refonte doit produire une amélioration mesurable du contenu et de l'expérience. Elle ne doit pas se limiter à changer les couleurs, réécrire des titres ou multiplier les URL.

### Principe de validation non négociable

Une correction n'est terminée que lorsque les éléments suivants ont été vérifiés :

1. Le code corrigé est présent dans le commit effectivement déployé.
2. Le HTML réellement servi en production contient les corrections attendues.
3. Le HTML initial et le rendu accessibles à Googlebot sont cohérents avec ceux d'un visiteur normal.
4. Les balises techniques, l'indexabilité, les langues et les caches ont été contrôlés.
5. L'inspection en direct de Search Console confirme que Google peut récupérer et rendre la bonne version.
6. Le suivi Search Console permet ensuite de vérifier l'indexation et l'évolution des performances.

Une PR verte, un build réussi, une page de staging ou une capture d'écran ne suffisent pas à déclarer une correction terminée.

---

## 2. Périmètre fonctionnel

### 2.1 Partenaires et codes

| Partenaire | Code à afficher | Bonus de référence du projet |
|---|---|---:|
| 1xBet | `vipbtts` | 300 % |
| LineBet | `VISION221` | 300 % |
| MelBet | `Bttswin` | 200 % |
| 888Starz | `btts221` | 300 % |

Les codes sont strictement associés à leur bookmaker. Ne jamais réutiliser `VISION221` comme code générique de marque, de navigation ou de promotion multi-bookmakers.

### 2.2 Conditions communes de référence

Les pages doivent présenter les conditions communes suivantes, sous réserve de leur cohérence avec les conditions officielles applicables au marché et à la date de consultation :

- Dépôt minimum : 1 € ou équivalent local.
- Exigence de mise : x5 le montant du bonus.
- Combiné : au moins 3 sélections, chacune avec une cote minimale de 1,40.
- Délai : 30 jours.
- Plafond de référence Sénégal : 78 000 XOF.
- Plafond de référence pour les autres marchés : 130 €.

Le bonus varie selon le partenaire, mais les autres modalités constituent la base commune définie pour le projet. Toute divergence observée dans une source publique doit être vérifiée avant modification : ne pas remplacer automatiquement les conditions du projet par celles d'un concurrent ou d'une page ancienne.

**Règle de preuve :** ne pas inventer de conditions, de disponibilité géographique, de date d'expiration, de bonus additionnel, de cashback, de tours gratuits, de retrait garanti ou de montant maximum. Toute condition propre à un pays ou à un partenaire doit être justifiée par une source officielle identifiable et datée. Si la preuve manque, ne pas présenter l'information comme un fait.

### 2.3 Langues

Périmètre prioritaire : français (FR), anglais (EN) et arabe (AR).

Chaque version doit être une véritable localisation, pas une traduction automatique laissée sans contrôle. L'arabe doit être correctement écrit de droite à gauche, avec une interface RTL cohérente.

#### Extension linguistique issue des recommandations Perplexity

Les langues supplémentaires sont intégrées au cahier des charges comme pistes d'expansion, et non comme autorisation de publication immédiate :

| Langue | Décision | Conditions préalables |
|---|---|---|
| Espagnol (ES) | À étudier pour un déploiement progressif | Volumes et intentions de recherche vérifiés, concurrence, marchés légalement accessibles, offres réellement disponibles et capacité de localisation/révision. |
| Portugais (PT) | À étudier pour un déploiement progressif | Même validation, avec analyse distincte des marchés lusophones concernés ; ne pas traiter tous les pays comme un marché unique. |
| Allemand (DE) | Non prioritaire ; aucun lancement à ce stade | Étude réglementaire, restrictions d'affiliation et de publicité, disponibilité des partenaires et potentiel commercial avant toute décision. |

Pour ES et PT, commencer par une étude de faisabilité documentée, puis un pilote limité aux pages et marchés qui démontrent une demande réelle. Chaque page doit être rédigée et relue par une personne compétente dans la langue, adaptée au marché ciblé et fondée sur des conditions d'offre vérifiées. Ne pas publier de traduction automatique brute ni créer en masse des pages pays quasi identiques.

Pour DE, ne créer ni route, ni contenu, ni hreflang tant que l'étude réglementaire et commerciale n'a pas reçu une validation explicite.

Toute nouvelle langue devra disposer d'un inventaire de routes, d'une recherche de mots-clés et d'intentions par marché, d'une analyse de concurrence, d'une validation juridique/réglementaire des offres, d'une preuve de capacité éditoriale et d'un plan de suivi Search Console avant sa mise en production. Les hreflang ne doivent référencer que des variantes réellement publiées et accessibles.

### 2.4 Inventaire préalable obligatoire

Avant toute modification, établir depuis le dépôt et la production la liste exacte des routes existantes pour les 4 partenaires et les 3 langues. Ne pas inventer de slug ni supposer qu'une route existe parce qu'un audit externe la mentionne.

Pour chaque URL, enregistrer :
- partenaire, langue, pays/marché réellement visé et intention de recherche ;
- URL, statut HTTP, redirections et chaîne éventuelle ;
- title, meta description, H1, canonical, hreflang et robots ;
- présence dans le sitemap et liens internes entrants ;
- contenu visible et contenu HTML initial ;
- date/commit de dernière modification connue ;
- impressions, clics, CTR et position par pays/requête lorsque Search Console le permet ;
- statut de la page : protégée, existante à corriger, nouvelle page proposée, doublon potentiel ou URL à investiguer.

---

## 3. Protection SEO et périmètre interdit

### 3.1 Cinq pages SEO protégées

Les cinq pages déjà bien positionnées sont protégées. Leur texte, titre, meta description, URL, canonical, hreflang, données structurées et signaux de classement ne doivent pas être modifiés dans cette mission sans autorisation explicite.

Comme la liste exacte doit être tirée du dépôt et de la baseline Search Console, l'équipe doit :
1. identifier et inscrire les cinq URL exactes dans un manifeste de protection ;
2. enregistrer leurs HTML et métadonnées de référence avant les changements ;
3. mettre en place un contrôle de diff qui bloque toute modification non autorisée ;
4. comparer leur HTML et leurs métadonnées avant/après chaque déploiement promotionnel.

Si le manifeste exact n'est pas disponible, aucun changement transversal susceptible de toucher ces pages ne peut être considéré comme sûr.

### 3.2 Autres éléments protégés

Ne pas modifier dans cette mission :
- les fonctionnalités de pronostics, les marchés BTTS / Over 2.5 et leurs données ;
- les historiques VIP, paiements, abonnements et parcours d'accès ;
- les liens affiliés exacts, les identifiants partenaires et les mécanismes de suivi ;
- les routes non promotionnelles et les pages hors périmètre ;
- la marque et les formulations requises « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master ».

Ne pas lancer de rafraîchissement de données sportives, de synchronisation VIP, de purge d'archives ou d'opération de maintenance dans le cadre d'un déploiement de pages promotionnelles.

### 3.3 Déploiement isolé

- Travailler sur une branche dédiée.
- Ne jamais modifier directement `main`.
- Utiliser une allowlist stricte des fichiers et routes promotionnels réellement concernés.
- Ne pas autoriser globalement le déploiement de fichiers HTML/RSC non liés.
- Aucun merge ou déploiement avant vérification des changements, résumé complet et contrôles verts.
- Tout changement hors périmètre doit bloquer la livraison et être expliqué.

---

## 4. Audit et corrections de contenu

### 4.1 Exactitude de l'offre

Pour chaque partenaire et chaque langue :
- faire correspondre le code affiché au partenaire ;
- faire correspondre le pourcentage du bonus dans le title, H1, texte, tableau, FAQ et éléments structurés éventuels ;
- vérifier que les conditions sont identiques dans tous les blocs d'une même page ;
- vérifier que les montants et devises sont exacts pour le marché ciblé ;
- expliquer clairement le dépôt, le calcul du bonus, le wagering, les cotes minimales, le nombre de sélections, le délai et les plafonds ;
- distinguer une condition générale d'une restriction géographique ;
- préciser les conditions essentielles sans les cacher dans un bloc inaccessible ou ambigu.

Aucune contradiction ne doit subsister entre title, meta, H1, corps de page, FAQ, données structurées et liens internes.

### 4.2 Corrections prioritaires à vérifier

Les observations ci-dessous sont des pistes issues d'audits précédents, pas des faits actuels garantis. Elles doivent être confrontées au code de la branche et au HTML de production avant correction :

- **MelBet :** une ancienne version publique aurait affiché 300 % dans certains titres et 200 % dans le contenu, ainsi que des conditions anciennes x8, cote 2,10 et plafond 130 000 XOF. La référence actuelle du projet est Bttswin, bonus 200 %, x5, 3 sélections à au moins 1,40, 30 jours, plafond Sénégal 78 000 XOF et référence 130 € pour les autres marchés. La PR #231 porte déjà ces corrections sur les pages FR/EN/AR : ne pas les réimplémenter aveuglément ; valider d'abord cette PR et son HTML réellement déployé.
- **LineBet arabe :** une contradiction antérieure entre le bonus du titre/H1 et celui de la meta description a été signalée. Vérifier le code et la production ; corriger uniquement si elle existe encore.
- **Descriptions françaises sur pages arabes :** vérifier les meta descriptions et autres métadonnées des pages AR de méthodologie, résultats et pronostics signalées par un audit externe. Ces routes ne font pas partie du périmètre de modification de ce cahier des charges promotionnel ; documenter le constat séparément et demander une autorisation avant intervention.
- **888Starz arabe :** un audit externe n'aurait pas trouvé la page AR, alors que le lot de travail #231 prévoit les versions FR/EN/AR. Vérifier les routes réellement existantes, leur statut et leur publication. Ne pas créer une URL supposée.
- **Doublon 888Starz :** une possible coexistence entre `/bonus-888starz` et `/bonus-888starz-btts221` a été signalée. Comparer contenu, intention, trafic, canonical, liens entrants et historique Search Console. Aucune suppression, canonicalisation ou redirection sans analyse et validation explicites.

### 4.3 Valeur éditoriale et intention de recherche

Chaque page doit répondre à une intention précise : comprendre l'offre, vérifier le code, connaître les conditions, savoir comment activer le bonus et déterminer si l'offre est adaptée au marché concerné.

Contenu attendu, si pertinent et vérifiable :
- présentation claire de l'offre et du code ;
- procédure d'utilisation étape par étape ;
- exemple de calcul du bonus, explicitement présenté comme exemple ;
- conditions de mise expliquées en langage simple ;
- restrictions géographiques et d'éligibilité confirmées ;
- moyens de paiement ou retraits uniquement si documentés ;
- FAQ qui répond à de vraies questions des utilisateurs ;
- liens vers les pages de prédictions, les guides ou les autres promotions lorsque le lien aide réellement le lecteur.

Éviter :
- le bourrage de mots-clés ;
- les répétitions artificielles du nom du bookmaker ;
- les pages pays quasi identiques créées uniquement pour capter des requêtes ;
- les paragraphes génériques, le remplissage et les formulations manifestement automatiques ;
- les statistiques, témoignages, notes, captures, tests ou expériences inventés ;
- les promesses de gains, de bonus garanti ou de position Google ;
- les affirmations « disponible partout » ou « mondial » sans preuve.

Les termes SEO utiles tels que « code promo », « bonus », « meilleur pronostic », « fiable », « surebet » ou « surbet » doivent être employés seulement lorsqu'ils correspondent naturellement au sujet et au contenu réel. Ne pas ajouter des mots-clés sans rapport avec une offre.

### 4.4 Confiance et transparence

- Identifier un auteur ou relecteur uniquement si cette personne existe et a réellement participé.
- Ajouter une date de vérification seulement si la page a été vérifiée à cette date.
- Citer les conditions officielles du partenaire avec un lien fonctionnel et une date de consultation lorsque possible.
- Expliquer clairement la relation d'affiliation et le fait que BTTSPredict peut recevoir une commission, selon les obligations applicables.
- Ne pas afficher d'adresse, de statut réglementaire, d'agrément ou de preuve qui n'a pas été vérifié.
- Ne pas faire croire que BTTSPredict est le bookmaker ou garantit les offres du partenaire.
- Ajouter des avertissements de jeu responsable et restrictions d'âge adaptés au marché et validés localement.

---

## 5. Architecture SEO internationale

### 5.1 Titles et meta descriptions

Pour chaque page :
- title unique, naturel, descriptif et cohérent avec le bonus réellement proposé ;
- meta description unique, rédigée dans la langue de la page ;
- H1 unique et cohérent avec le title et le contenu ;
- aucune différence de pourcentage ou de code entre les éléments ;
- éviter les titres surchargés de mots-clés, répétitifs ou trompeurs.

Ne pas appliquer de formule mécanique identique à toutes les pages si elle produit des titres artificiels. Les limites de longueur sont des repères éditoriaux, pas des garanties d'affichage Google.

### 5.2 Canonical

- Chaque page linguistique indexable doit normalement posséder un canonical auto-référent.
- Une page ne doit pas pointer vers la version française simplement parce qu'elle est la version par défaut.
- Ne pas canonicaliser des pages localisées distinctes entre elles si elles sont réellement équivalentes et destinées à des publics différents.
- Toute canonicalisation d'un doublon potentiel doit être décidée après étude des URL, contenus et données de performance.

### 5.3 Hreflang

- Déclarer les variantes linguistiques réellement disponibles.
- Les références hreflang doivent être réciproques et pointer vers des URL canoniques accessibles.
- Employer des codes langue/région valides uniquement lorsque le ciblage régional est réel.
- Ajouter `x-default` si une page de sélection ou une version par défaut pertinente existe ; ne pas l'ajouter mécaniquement.
- Ne pas déclarer une traduction inexistante ou une URL qui redirige/renvoie une erreur.
- Vérifier la cohérence entre hreflang, canonical et sitemap.

Le hreflang aide les moteurs à présenter la bonne variante ; il ne constitue pas un facteur direct de classement.

### 5.4 Robots, indexabilité et sitemap

Pour chaque URL :
- statut HTTP 200 lorsqu'elle est destinée à être indexée ;
- aucune directive `noindex` involontaire ;
- aucune interdiction robots.txt involontaire ;
- canonical correct ;
- présence dans le sitemap XML si elle est indexable ;
- liens internes pointant vers les URL canoniques finales ;
- aucune redirection en chaîne ou boucle ;
- sitemap accessible en 200, cohérent avec les routes publiées et déclaré dans Search Console.

Le `lastmod` ne doit refléter que des modifications significatives réelles. Ne pas le mettre à jour artificiellement.

### 5.5 Données structurées

- Auditer les données structurées existantes avant toute modification.
- Utiliser uniquement des types et propriétés conformes au contenu visible et aux règles du moteur.
- Ne jamais inventer des avis, notes, prix, offres ou évaluations.
- Ne pas utiliser FAQPage dans l'espoir d'obtenir des résultats enrichis Google : les FAQ sont conservées pour leur utilité aux visiteurs, pas comme promesse d'affichage enrichi.
- Tester la syntaxe et la cohérence des données structurées après chaque changement.

---

## 6. Exigences techniques : HTML, rendu et Googlebot

### 6.1 HTML initial et rendu

Les éléments SEO essentiels doivent être présents dans le HTML initial autant que possible :
- title ;
- meta description ;
- canonical ;
- hreflang ;
- robots ;
- H1 et contenu principal utile.

Le contenu principal ne doit pas dépendre exclusivement d'une exécution JavaScript côté client. Vérifier le HTML source et le DOM rendu. Si le site utilise du rendu serveur ou une génération statique, s'assurer que les nouvelles pages sont incluses dans le build réellement publié.

### 6.2 Comparaison visiteur / Googlebot

Pour chaque URL modifiée, comparer les réponses :
- user-agent navigateur normal ;
- user-agent Googlebot.

Contrôler statut, redirections, title, meta, canonical, hreflang, robots, H1 et texte principal. Les réponses doivent présenter le même contenu essentiel. Toute variation inexpliquée doit être traitée comme un incident potentiel de rendu ou de cloaking.

Un simple changement de user-agent avec curl ne reproduit pas tout le système de rendu de Google ; compléter avec l'inspection en direct de Search Console.

### 6.3 Statut HTTP et en-têtes

Contrôler :
- statut final et chaîne complète de redirections ;
- `content-type` ;
- `cache-control` ;
- `last-modified` lorsqu'il existe ;
- en-têtes de cache présents dans l'infrastructure réelle, par exemple `cf-cache-status`, `x-cache` ou équivalent.

Un en-tête de version applicative peut être ajouté s'il est compatible avec l'infrastructure et le processus de déploiement. Ne pas prétendre qu'il existe avant de l'avoir implémenté et vérifié.

### 6.4 Cache et ancienne version

Si la production sert encore une ancienne version :
1. confirmer le commit/build réellement publié ;
2. identifier la couche qui sert l'ancienne réponse ;
3. vérifier le cache serveur ou framework réellement utilisé ;
4. purger de manière ciblée les seules URL affectées si nécessaire ;
5. vérifier le cache CDN si un CDN est effectivement présent ;
6. vérifier ISR, génération statique ou service worker uniquement si le projet les utilise ;
7. refaire les requêtes normales et Googlebot après correction.

Ne pas purger Redis, Memcached, un service worker ou une couche inexistante par réflexe. Ne pas purger tout le site lorsqu'une purge ciblée suffit. Le cache navigateur doit être distingué du cache serveur/CDN.

### 6.5 Staging

Si un environnement de staging est utilisé :
- sous-domaine ou environnement distinct de la production ;
- authentification ou restriction d'accès lorsque possible ;
- `noindex` et protection robots appropriés, sans croire que robots.txt seul protège les contenus ;
- aucune réutilisation des URL de production ;
- aucune inclusion dans le sitemap public ;
- vérification qu'il n'est pas indexable publiquement.

Le staging sert à comparer et tester ; il ne remplace jamais la vérification du HTML de production.

---

## 7. UX, design et accessibilité

La refonte doit améliorer la lisibilité, la compréhension et la confiance sans transformer les pages en publicités agressives.

### Exigences
- expérience mobile prioritaire, puis tablette et desktop ;
- hiérarchie claire : offre, code, conditions essentielles, étapes, détails, FAQ ;
- code promo immédiatement repérable et facile à copier ;
- CTA compréhensible, sans fausse urgence ni promesse trompeuse ;
- conditions importantes visibles et lisibles ;
- éléments répétés réduits au strict nécessaire ;
- navigation et maillage internes cohérents ;
- aucun bloc masqué, texte tronqué, chevauchement ou débordement ;
- RTL complet en arabe : direction, alignement, ordre des éléments, nombres, devises, boutons et icônes ;
- contraste, focus clavier, libellés et tailles tactiles vérifiés ;
- aucune publicité ou carte promotionnelle ne doit masquer les conditions.

### Viewports de contrôle minimaux
- mobile étroit : 360 × 800 ;
- mobile courant : 390 × 844 ;
- tablette : 768 × 1024 ;
- desktop : 1440 × 900.

Les captures doivent être prises sur les pages réellement modifiées, avant et après correction, et examinées visuellement. Les tests automatiques ne remplacent pas cette inspection.

---

## 8. Maillage interne et stratégie de contenu

- Relier chaque page promotionnelle aux guides et contenus réellement utiles.
- Relier les pages partenaires entre elles uniquement lorsqu'une comparaison ou une alternative aide le visiteur.
- Utiliser des ancres descriptives et naturelles.
- Éviter les liens répétitifs ou artificiels sur chaque paragraphe.
- Vérifier les liens affiliés, paramètres de suivi, attributs et destination finale.
- Préserver les URL déjà indexées et les backlinks.
- Ne créer une nouvelle page que si elle répond à une intention distincte et apporte une information réellement spécifique.
- Étudier les impressions, requêtes, pays, concurrence et potentiel avant d'ajouter une langue ou une page pays.
- Ne pas supprimer, fusionner, rediriger ou canonicaliser une URL sans étude des performances et validation explicite.

---

## 9. Plan de travail et ordre d'exécution

### Phase 0 — Baseline et inventaire
- extraire les routes exactes du dépôt ;
- récupérer les pages de production ;
- identifier les cinq URL protégées ;
- sauvegarder HTML, métadonnées et captures de référence ;
- collecter les données Search Console disponibles ;
- inventorier les liens affiliés et codes ;
- identifier les routes en doublon potentiel.

**Livrable :** manifeste des URL, baseline technique et visuelle, liste de protection.

### Phase 1 — Validation du lot déjà préparé
- terminer les contrôles visuels ciblés de la PR #231 sur les six pages MelBet/888Starz FR/EN/AR ;
- examiner les captures desktop et mobile, y compris le RTL ;
- confirmer les conditions, codes, titres, meta, liens et absence de débordement ;
- ne pas réimplémenter les changements déjà présents dans cette PR ;
- ne pas fusionner tant que tous les contrôles requis ne sont pas terminés.

**Livrable :** rapport de validation ciblé et décision de merge distincte.

### Phase 2 — Audit LineBet et 1xBet
- comparer les 6 pages FR/EN/AR au contenu réellement servi ;
- vérifier les incohérences de bonus, code, conditions et meta ;
- préserver les liens affiliés ;
- vérifier l'arabe et le RTL ;
- préparer les corrections sur une branche dédiée.

**Livrable :** matrice des écarts et correctifs proposés.

### Phase 3 — Audit transversal des pages promotionnelles
- comparer les 12 variantes attendues aux routes réellement existantes ;
- auditer duplication, canonical, hreflang, sitemap et liens internes ;
- vérifier la cohérence éditoriale et la qualité de localisation ;
- séparer les problèmes hors périmètre dans un rapport distinct.

**Livrable :** matrice de conformité des pages et backlog priorisé.

### Phase 4 — Corrections et tests
- corriger les problèmes confirmés, famille par famille ;
- exécuter tests unitaires/intégration, lint, TypeScript, build et contrôles de contenu ;
- exécuter les tests navigateur sur les pages modifiées ;
- produire et examiner les captures avant/après ;
- vérifier accessibilité, responsive et RTL ;
- vérifier les garde-fous des pages protégées et l'allowlist de déploiement.

**Livrable :** PR isolée, rapport de tests et preuves visuelles.

### Phase 5 — Déploiement contrôlé et validation production
- fournir avant merge le résumé complet des fichiers et changements ;
- vérifier que tous les contrôles sont verts ;
- déployer uniquement les routes/fichiers promotionnels autorisés ;
- ne lancer aucune opération de données, VIP ou archive ;
- vérifier les réponses HTTP et le HTML de production immédiatement après ;
- identifier et corriger toute ancienne réponse de cache ;
- comparer production au commit déployé ;
- exécuter les contrôles Googlebot ;
- effectuer les inspections Search Console en direct.

**Livrable :** preuve du déploiement, diff production/code et résultats de validation.

### Phase 6 — Suivi SEO
- suivre les URL et requêtes par pays/langue ;
- contrôler indexation, canonical choisi par Google et erreurs hreflang ;
- comparer impressions, clics, CTR et position ;
- examiner les conversions si les données sont disponibles ;
- faire un premier bilan après 7 à 14 jours, puis selon le volume de données.

**Livrable :** rapport de suivi séparant observations, hypothèses et décisions.

---

## 10. Tests et preuves obligatoires

### 10.1 Contrôles par URL

| Contrôle | Critère de réussite |
|---|---|
| HTTP | 200 pour une URL indexable, redirections justifiées |
| HTML initial | Title, meta, canonical, hreflang, robots et contenu principal présents |
| Title | Nouveau, unique, exact et cohérent avec l'offre |
| Meta description | Dans la bonne langue, exacte et non contradictoire |
| H1 | Unique, visible et cohérent |
| Canonical | Auto-référent pour chaque variante indexable, sauf décision documentée |
| Hreflang | Valide, réciproque et limité aux variantes existantes |
| Robots | Pas de noindex ou blocage involontaire |
| Googlebot | Même contenu essentiel que le visiteur |
| Rendu | Contenu essentiel disponible sans dépendance exclusive au JS |
| Sitemap | URL canonique présente, sitemap 200 et cohérent |
| Liens | Aucun lien interne ou affilié cassé |
| Redirections | Pas de boucle ni de chaîne injustifiée |
| Langue | Texte et métadonnées dans la langue annoncée |
| Arabe | RTL effectif et rendu vérifié |
| Responsive | Aucun débordement, contenu masqué ou chevauchement |
| Accessibilité | Contrastes, focus, labels et contrôles essentiels vérifiés |
| Cache | Réponse fraîche confirmée ; purge ciblée si nécessaire |
| Protection | Aucun changement non autorisé sur les cinq pages protégées |

### 10.2 Commandes de référence

Exemples à adapter à chaque URL réelle :

```bash
curl -sS -D headers.txt -o page.html -L "https://bttspredict.com/URL-REELLE"
```

```bash
curl -sS -A "Googlebot" -D googlebot-headers.txt -o googlebot.html -L "https://bttspredict.com/URL-REELLE"
```

```bash
diff -u page.html googlebot.html
```

La comparaison brute peut contenir des éléments dynamiques légitimes ; comparer en priorité le statut, les en-têtes et les éléments HTML SEO essentiels.

Vérifier aussi les redirections et en-têtes :

```bash
curl -sS -I -L "https://bttspredict.com/URL-REELLE"
```

Les tests doivent être exécutés depuis l'environnement réellement autorisé. Ne pas annoncer leur exécution si aucun résultat n'a été collecté.

### 10.3 Search Console

Pour chaque URL modifiée :
- inspecter l'URL ;
- lancer le test en direct ;
- vérifier récupération, indexabilité et rendu ;
- examiner le HTML rendu et les ressources bloquées ;
- demander l'indexation lorsque le test est concluant ;
- noter la date, le résultat et les éventuels motifs d'échec.

L'inspection en direct ne garantit pas que l'index Google a déjà été mis à jour. Vérifier séparément l'état indexé dans les jours suivants.

### 10.4 Dossier de preuves

Conserver pour chaque livraison :
- SHA du commit et nom de branche ;
- PR et fichiers modifiés ;
- résultats de CI détaillés ;
- captures desktop/mobile réellement examinées ;
- réponses HTTP et en-têtes avant/après ;
- extraits du HTML de production pour les balises essentielles ;
- comparaison visiteur/Googlebot ;
- état du sitemap ;
- résultats d'inspection Search Console ;
- diff des cinq pages protégées ;
- confirmation du périmètre de déploiement.

---

## 11. Critères de blocage

La livraison doit être bloquée si :
- une page affiche un code, un bonus ou des conditions contradictoires ;
- une traduction ou une meta est dans la mauvaise langue ;
- une URL attendue est absente ou redirige de façon inattendue ;
- canonical/hreflang sont invalides ou incohérents ;
- Googlebot reçoit un contenu essentiel différent ;
- le HTML de production ne correspond pas au commit prévu ;
- le cache sert toujours l'ancienne version ;
- une page protégée a été modifiée sans autorisation ;
- un lien affilié est cassé ou associé au mauvais partenaire ;
- un test obligatoire échoue ;
- les captures n'ont pas été examinées ;
- le sitemap ou l'indexabilité est incorrect ;
- des affirmations non vérifiées ont été ajoutées.

Aucun échec ne doit être masqué par une moyenne de tests réussis.

---

## 12. Définition de « terminé »

Une page promotionnelle est considérée comme corrigée et livrée seulement lorsque :

- [ ] l'inventaire et la route réelle sont confirmés ;
- [ ] le contenu, le code et les conditions sont cohérents ;
- [ ] la localisation et le RTL sont validés ;
- [ ] title, meta, H1 et contenu sont corrects ;
- [ ] canonical et hreflang sont corrects et réciproques ;
- [ ] robots, statut HTTP et sitemap sont conformes ;
- [ ] les tests automatisés sont verts ;
- [ ] les captures desktop/mobile ont été examinées ;
- [ ] les pages protégées sont inchangées ;
- [ ] le bon commit est déployé ;
- [ ] le HTML réellement servi en production correspond au commit ;
- [ ] les réponses normales et Googlebot sont cohérentes ;
- [ ] les caches concernés ne servent plus l'ancienne version ;
- [ ] le test en direct Search Console est concluant ;
- [ ] la surveillance de l'indexation et des performances est planifiée.

Si une condition manque, le statut doit rester **en attente**, **bloqué** ou **déployé mais non validé**, jamais « terminé ».

---

## 13. Règles de reporting

Chaque rapport doit séparer clairement :

1. **Faits vérifiés :** preuves et résultats observés.
2. **Anomalies confirmées :** écarts reproduits dans le code ou la production.
3. **Hypothèses :** pistes qui nécessitent encore une vérification.
4. **Corrections réalisées :** fichiers, commit et tests associés.
5. **Corrections restantes :** responsable, dépendance et critère de clôture.
6. **État de livraison :** non commencé, en cours, bloqué, prêt, déployé, validé en production, suivi SEO.

Ne jamais déclarer qu'un outil, un crawl, une capture, une purge, un test Googlebot ou une inspection Search Console a été réalisé sans preuve correspondante.

## 14. Hors objectifs

Ce cahier des charges ne promet pas la première position Google, ne fixe pas de volume artificiel de pages ou de backlinks et ne garantit pas une hausse immédiate des conversions. Les décisions de création de pages, de localisation et de netlinking doivent s'appuyer sur les données de recherche, la qualité éditoriale, les contraintes locales et des résultats mesurables.

**Priorité absolue : exactitude de l'offre, confiance, protection des pages existantes, qualité réelle du HTML de production et validation par Google.**
