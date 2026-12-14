# MISSION CRITIQUE : REFONTE ARTISTIQUE GLOBALE DE BTTSPREDICT

**Dépôt :** `prophete221/bttspredict`  
**Site :** https://bttspredict.com  
**Branche de travail obligatoire :** `design/full-site-visual-consistency-2026-12-13`  
**Branche de référence :** `main`  
**Issue :** #208  
**Nature de la mission :** refonte visuelle globale, sans modification fonctionnelle.

---

## 1. OBJECTIF PRINCIPAL

Réaliser une véritable refonte artistique de l'ensemble de BTTSPredict.

Le site doit devenir une plateforme sportive premium, cohérente, moderne et professionnelle, avec une identité visuelle homogène sur toutes les pages, toutes les cartes de pronostics et tous les espaces utilisateurs.

Le problème actuel est que plusieurs pages et familles de cartes utilisent des styles différents. Certaines cartes ne suivent pas le nouveau Concept C, certains pronostics semblent absents et l'identité visuelle manque de cohérence.

Il ne faut pas simplement modifier quelques couleurs ou ajouter des ombres.

Il faut construire un véritable système visuel centralisé et l'appliquer à l'ensemble du site.

**Résultat recherché :**
- Une identité artistique unique.
- Un modèle maître de carte premium 3D.
- Toutes les familles de pronostics utilisant le même langage visuel.
- Une hiérarchie visuelle claire.
- Une expérience sportive proche d'une application professionnelle comme FotMob, mais avec une identité propre à BTTSPredict.
- Une expérience mobile irréprochable.
- Une page VIP visuellement intégrée au reste de la plateforme.

## 2. OBLIGATION DE COMMENCER PAR L'ÉTAT RÉEL DU PROJET

Avant toute modification :

1. Lire intégralement `DESIGN_REFACTOR_PROGRESS.md`.
2. Lire les dernières décisions et les dernières tâches enregistrées.
3. Examiner l'état actuel de la branche `main`.
4. Examiner la branche `design/full-site-visual-consistency-2026-12-13`.
5. Examiner les modifications et commits récents, notamment le déploiement du Concept C.
6. Identifier les composants et styles réellement utilisés actuellement.
7. Ne restaurer aucun ancien fichier, ancien composant ou ancien design dépassé.
8. Ne pas repartir d'une ancienne version du site.

La nouvelle refonte doit s'appuyer sur l'architecture et les composants actuels.

Ne pas supposer que les anciens rapports décrivent encore l'état actuel du code.

## 3. DIAGNOSTIC DES PRONOSTICS QUI SEMBLENT ABSENTS

C'est une priorité critique.

Certains pronostics semblent ne pas apparaître correctement sur certaines pages ou certains appareils.

Il faut déterminer précisément pourquoi.

Examiner notamment :
- Les éléments masqués par CSS.
- Les problèmes de `display`, `visibility`, `opacity` et `overflow`.
- Les hauteurs fixes qui coupent les cartes.
- Les problèmes de responsive.
- Les grilles et flexbox qui déplacent ou masquent des éléments.
- Les problèmes de superposition et de z-index.
- Les différences de rendu entre mobile et ordinateur.
- Les composants qui utilisent des styles différents selon les types de pronostics.

**Séparer impérativement les problèmes visuels des problèmes de données ou de logique métier.**

Si un pronostic existe dans les données mais n'est pas visible à cause du CSS, corriger le problème visuel.

Si le pronostic est absent à cause d'une source de données, d'une condition métier ou d'un problème de récupération, documenter précisément la cause sans modifier cette logique.

Ne jamais inventer de pronostics pour remplir les cartes.

Ne jamais modifier les algorithmes, les filtres ou les conditions de récupération des matchs.

Livrer un diagnostic avec les pages, composants et causes identifiés.

## 4. CONSTRUIRE UN MODÈLE MAÎTRE DE CARTE PREMIUM 3D

C'est le cœur de la mission.

Créer ou améliorer un système de carte maître réutilisable, puis l'appliquer à toutes les familles de cartes.

La carte doit présenter :
- Un fond noir ou graphite premium.
- Plusieurs niveaux visuels subtils.
- Un relief 3D maîtrisé.
- Des bordures fines et élégantes.
- Des ombres cohérentes.
- Des reflets lumineux discrets.
- Une bonne séparation entre les informations.
- Une excellente lisibilité.
- Des dimensions et proportions harmonieuses.
- Une hiérarchie claire entre les équipes, les matchs, les marchés et les cotes.

Le relief ne doit pas être excessif. Il ne faut pas produire un effet casino, bookmaker ou interface futuriste agressive.

Le résultat doit être élégant, sportif et professionnel.

### Le modèle maître doit couvrir toutes les familles suivantes :

- BTTS.
- Over 2.5.
- BTTS & Over 2.5.
- Score exact.
- Prédictions IA.
- Matchs.
- Marchés supplémentaires.
- Historique public.
- Historique VIP.
- Cartes des compétitions.
- Toutes les autres cartes de pronostics présentes dans le dépôt.

Toutes les cartes doivent appartenir au même système visuel, même si leurs informations sont différentes.

Il ne doit plus exister plusieurs directions artistiques concurrentes.

Ne pas créer une carte isolée pour chaque page si un composant partagé peut être utilisé sans changer son contrat fonctionnel.

## 5. REFONTE ARTISTIQUE DE TOUTES LES PAGES

Inspecter et harmoniser toutes les pages du site.

Cela comprend notamment :
- Accueil.
- Pages de pronostics.
- Pages de matchs.
- Pages de compétitions.
- Pages de statistiques.
- Historiques.
- Pages publiques.
- Pages VIP.
- Navigation.
- Menus.
- En-têtes.
- Pieds de page.
- Panneaux et sections secondaires.

Chaque page doit respecter la même identité artistique.

Le site doit ressembler à une plateforme sportive complète, pas à un blog composé de blocs de texte.

Éviter les grands espaces inutiles, les sections disproportionnées et les cartes qui prennent trop de hauteur sans raison.

Améliorer la densité d'information sans sacrifier la lisibilité.

Ne pas ajouter de nouveaux paragraphes explicatifs, de nouveaux badges textuels ou de nouveaux libellés.

## 6. TYPOGRAPHIE ET HIÉRARCHIE VISUELLE

Harmoniser :
- Les familles de polices locales déjà présentes.
- Les tailles de titres.
- Les tailles de textes.
- Les graisses.
- Les interlignes.
- Les alignements.
- Les espacements.
- Les marges.
- Les paddings.
- Les hauteurs des composants.
- Les rayons des bordures.
- Les grilles.
- Les séparations entre sections.

Les titres, textes et informations doivent être correctement alignés.

Les éléments similaires doivent avoir des dimensions cohérentes d'une page à l'autre.

Ne pas ajouter de nouvelles polices externes si les polices locales existantes permettent de réaliser le travail.

## 7. IDENTITÉ VISUELLE ET COULEURS

Direction artistique obligatoire :

- Noir profond.
- Graphite.
- Gris neutres.
- Contrastes maîtrisés.
- Accents lumineux discrets.
- Relief subtil.
- Ombres cohérentes.
- Bordures fines.

Éviter :
- Les couleurs criardes de bookmaker.
- Les palettes de casino.
- Les dégradés excessifs.
- Les rouges agressifs pour les états actifs.
- Les cartes trop colorées.
- Les effets lumineux exagérés.
- Les interfaces qui ressemblent à des blogs amateurs.

Conserver une identité reconnaissable et cohérente sur toutes les pages.

## 8. REFONTE DE LA PAGE VIP

La page VIP doit bénéficier de la même qualité visuelle que le reste de la plateforme.

Elle doit être intégrée dans le même système de cartes et de composants.

Améliorer uniquement :
- La présentation des offres.
- Les cartes des abonnements.
- Les espacements.
- La hiérarchie visuelle.
- Les panneaux.
- Les historiques.
- Les alignements.
- La présentation mobile.
- Les effets visuels.

### INTERDICTION ABSOLUE DE MODIFIER LE PARCOURS VIP

Ne modifier en aucun cas :
- L'essai de 72 heures.
- Le dépôt minimum de 3 dollars.
- L'envoi des preuves de paiement.
- La validation manuelle.
- Les abonnements Gold à 10 dollars par mois.
- Les abonnements Diamond+ à 30 dollars par mois.
- Les moyens de paiement crypto.
- USDT TRC20, TRX, BTC, SOL et DOGE.
- Les destinations Telegram, WhatsApp et email.
- Les notifications administratives.
- Les règles d'accès VIP.
- Les verrouillages.
- Les CTA.
- Les historiques.
- Les liens.
- Les destinations de paiement.

Aucun prix, bonus, moyen de paiement ou parcours ne doit être modifié.

Le travail sur VIP est exclusivement esthétique.

## 9. RESPONSIVE ET LANGUES

Tester les interfaces aux dimensions suivantes :

- 320 px.
- 360 px.
- 390 px.
- 768 px.
- 1024 px.
- 1440 px.

Tester les versions :
- Français.
- Anglais.
- Arabe.

Respecter intégralement le sens RTL de l'arabe.

Vérifier :
- Les débordements horizontaux.
- Les cartes coupées.
- Les textes qui se chevauchent.
- Les titres mal alignés.
- Les boutons déplacés.
- Les informations masquées.
- Les grilles cassées.
- Les espaces excessifs.
- Les problèmes de largeur.
- Les problèmes de hauteur.
- Les différences de rendu entre les langues.

Aucun composant ne doit sortir de son conteneur.

## 10. PÉRIMÈTRE AUTORISÉ

Modifications autorisées uniquement si elles sont strictement visuelles :

- CSS.
- Variables et tokens visuels.
- Styles des composants.
- Couleurs.
- Typographies et tailles.
- Espacements.
- Alignements.
- Dimensions.
- Grilles.
- Responsive.
- Fonds.
- Bordures.
- Ombres.
- Relief 3D.
- États visuels.
- Corrections CSS et JSX purement présentatives.

Un refactor de composant est autorisé uniquement si son contrat fonctionnel reste strictement identique.

## 11. INTERDICTIONS ABSOLUES

### A. Textes et contenus

Ne modifier aucun texte existant.

Ne pas :
- Reformuler.
- Corriger.
- Raccourcir.
- Supprimer.
- Déplacer.
- Traduire.
- Masquer.
- Remplacer.

Cela concerne :
- Les titres.
- Les H1 à H6.
- Les paragraphes.
- Les descriptions.
- Les labels.
- Les CTA.
- Les noms.
- Les textes français.
- Les textes anglais.
- Les textes arabes.
- Les contenus des cartes.
- Les contenus VIP.
- Tous les textes de toutes les pages.

Ne pas ajouter de nouveaux textes, badges textuels, titres ou paragraphes.

### B. SEO

Aucune modification SEO n'est autorisée.

Ne toucher à aucun :
- Title.
- H1.
- Meta description.
- Open Graph.
- Twitter metadata.
- Canonical.
- Hreflang.
- JSON-LD.
- Données structurées.
- URL.
- Lien interne.
- Sitemap.
- Robots.
- Redirection.
- Routage.

Les cinq pages SEO protégées doivent rester strictement intactes.

Ne pas modifier les mots-clés existants, notamment :
- surbet.
- surebet.
- meilleur pronostic.
- fiable.
- meilleur pronostic au monde.
- surbets.

### C. Logique métier et données

Ne modifier aucun :
- Algorithme.
- Calcul.
- Pronostic.
- Filtre.
- Tri.
- Condition métier.
- Mapping de données.
- Statut.
- Source API.
- Appel API.
- Récupération de données.
- Transformation de données.
- Gestion de l'historique.
- Gestion des résultats.
- Règle de visibilité fonctionnelle.

Ne modifier aucun hook, state, callback, événement ou comportement interactif.

Ne modifier aucune navigation, route, destination ou lien.

### D. Déploiement et infrastructure

Ne modifier aucun workflow GitHub Actions.

Ne modifier aucune configuration de déploiement.

Ne pas toucher à la configuration FTP ou LWS.

Ne pas supprimer de fichiers, de pages ou d'assets existants sans nécessité visuelle démontrée et autorisation.

## 12. MÉTHODE DE TRAVAIL OBLIGATOIRE

Travailler par étapes.

**Étape 1 : Audit**
- Inventorier toutes les routes.
- Identifier les composants partagés.
- Identifier toutes les familles de cartes.
- Identifier les fichiers CSS et les règles de style.
- Cartographier les incohérences.
- Diagnostiquer les pronostics qui semblent absents.

**Étape 2 : Système visuel**
- Définir les tokens visuels.
- Définir le modèle maître de carte.
- Définir les règles typographiques.
- Définir les règles de grilles et d'espacement.
- Définir les comportements responsive et RTL.

**Étape 3 : Généralisation**
- Appliquer le modèle maître à toutes les familles de cartes.
- Harmoniser les composants partagés.
- Harmoniser toutes les pages.
- Refaire la présentation de VIP sans toucher au parcours.

**Étape 4 : Vérifications**
- Contrôler les textes avant/après.
- Contrôler les métadonnées SEO avant/après.
- Contrôler les routes et liens.
- Contrôler les données et contrats fonctionnels.
- Contrôler le parcours VIP.
- Tester les langues et dimensions.
- Produire des captures réelles.

**Étape 5 : Livraison**
- Mettre à jour `DESIGN_REFACTOR_PROGRESS.md`.
- Fournir un diagnostic détaillé.
- Fournir l'inventaire des fichiers modifiés.
- Fournir les résultats des tests.
- Fournir les captures d'écran.
- Ouvrir une Pull Request en brouillon vers `main`.

## 13. TESTS ET PREUVES EXIGÉS

Exécuter les tests disponibles :
- Tests unitaires.
- ESLint.
- TypeScript.
- Build Next.js.
- Export statique.
- Tests de non-régression.
- Vérifications SEO.
- Vérifications des routes.
- Vérifications des contenus.
- Vérifications des liens.
- Contrôles visuels.

Produire des captures d'écran réelles pour les principales pages, les familles de cartes et les versions FR/EN/AR.

Inspecter les captures à chaque breakpoint demandé.

Ne pas déclarer une vérification réussie si elle n'a pas réellement été exécutée.

Si un test échoue, identifier la cause, corriger uniquement dans le périmètre autorisé et relancer les tests concernés.

## 14. LIVRAISON ATTENDUE

Créer une Pull Request en brouillon depuis :

`design/full-site-visual-consistency-2026-12-13`

vers :

`main`

La Pull Request doit contenir :
1. Le résumé de la refonte.
2. L'inventaire des pages et composants concernés.
3. Le diagnostic des pronostics absents.
4. Le système maître de cartes.
5. La liste des fichiers modifiés.
6. Les captures avant/après.
7. Les résultats des tests.
8. Les vérifications de non-régression.
9. Les problèmes restant éventuellement à résoudre.

**Ne pas fusionner la Pull Request.**

**Ne pas déployer en production.**

L'autorisation de fusion et de déploiement appartient exclusivement au propriétaire du projet.

---

## 15. CRITÈRE FINAL DE VALIDATION

La mission ne sera considérée comme terminée que lorsque :

- Toutes les pages auront une identité visuelle cohérente.
- Toutes les familles de cartes utiliseront le modèle maître premium 3D.
- Aucun pronostic existant ne sera masqué ou coupé à cause du rendu visuel.
- Les causes non visuelles des éventuelles absences seront documentées.
- La page VIP sera harmonisée sans aucune modification de son fonctionnement.
- Les versions FR, EN et AR seront correctement présentées.
- Le RTL arabe fonctionnera correctement.
- Aucun débordement horizontal ou chevauchement ne subsistera aux dimensions demandées.
- Aucun texte, élément SEO, URL, donnée, calcul, comportement ou parcours ne sera modifié.
- Tous les tests requis seront verts.
- Les captures et preuves seront disponibles.
- La feuille de route sera mise à jour.

**PRIORITÉ ABSOLUE : QUALITÉ VISUELLE, COHÉRENCE GLOBALE ET ZÉRO RÉGRESSION.**

Ne cherche pas à terminer rapidement en modifiant seulement quelques fichiers CSS. Inspecte réellement le site et son architecture, puis applique une solution globale, cohérente, vérifiable et maintenable.

En cas de conflit entre une amélioration visuelle et une règle de protection, la règle de protection est prioritaire. Documente le problème au lieu de franchir cette limite.
