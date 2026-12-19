# ⛔ LISTE NOIRE — ANCIENNES BRANCHES / PR À NE PAS RÉUTILISER NI FUSIONNER

**RÈGLE PRIORITAIRE POUR TOUTE REPRISE DU PROJET :** la seule base de vérité est le `main` actuel. Les branches et PR ci-dessous sont barrées (✗). Ne pas les fusionner, ne pas les rebaser en bloc, ne pas restaurer leurs fichiers et ne pas reprendre leurs commits comme base d'une nouvelle refonte. Elles sont conservées uniquement comme archives historiques. Toute idée utile doit être réimplémentée proprement depuis le `main` actuel, après comparaison et validation.

| Marque | Ancienne PR / branche | Motif de mise à l'écart |
|---|---|---|
| ✗ | PR #231 | Contient des conditions MelBet Sénégal non confirmées par le manager. |
| ✗ | PR #232 | Ancienne version documentaire ; ses éléments utiles ont déjà été intégrés dans la feuille de route actuelle. Ne pas fusionner une seconde fois. |
| ✗ | PR #233 | Ancien contenu promotionnel dépassé par les décisions et la refonte MelBet #236. |
| ✗ | PR #234 | CI en échec sur son ancien HEAD ; branche divergente. |
| ✗ | PR #208 / branche `design/full-site-visual-consistency-2026-12-13` | PR #208 déjà fusionnée ; HEAD de branche historique divergent de `main` sur plusieurs composants VIP et prédictions. |
| ✗ | Branche `seo/promo-complete-perplexity-2026-12-16` | Réintroduit des conditions MelBet Sénégal non confirmées ; branche divergente et sans validation récente fiable. |
| ✗ | PR #222 et PR #223 | Branches historiques très en retard sur `main`. |
| ✗ | Anciennes branches Concept C / cartes universelles antérieures | Ne pas réintroduire leurs fichiers ou CSS en bloc ; l'état actuel de `main` prévaut. |

**Interdiction de fusion automatique :** aucune ancienne branche ne devient acceptable parce qu'un ancien rapport disait « tests verts ». Les tests d'un ancien HEAD ne valident pas son intégration dans le `main` actuel.

**Procédure obligatoire pour tout travail futur :**
1. Lire ce bloc et le reste de `DESIGN_REFACTOR_PROGRESS.md` avant toute action.
2. Partir d'une branche fraîche créée depuis le SHA courant de `main`.
3. Ne jamais fusionner une branche barrée. Porter uniquement un changement isolé après vérification de sa pertinence, de ses sources et de ses effets sur les pages protégées.
4. Vérifier le diff complet, tests adaptés, build et captures réelles desktop/mobile/RTL selon le périmètre.
5. Mettre à jour ce fichier avec les résultats réellement obtenus.

**Base publiée de référence MelBet :** PR #236, merge commit `dffc227c85d56279b0dfd6a9466478c4e6322355`, déploiement workflow #2998 réussi. La réponse écrite du manager conservée dans le contexte du projet reste la référence des conditions commerciales ; ne jamais réintroduire les chiffres Sénégal non fournis.

---
# 19 DÉCEMBRE 2026 — CORRECTION FUITE SCORE EXACT (BRANCHE DÉDIÉE, AUCUN MERGE MAIN)

- Fuite confirmée en local sur données réelles du 19/12 : FR/AR, le score exact prédit était présent dans le DOM et s'affichait au clic sur le panneau « Cote » ; EN, il était affiché en clair en permanence ; `correct-score-feed.json` et les flux publics contenaient les scores en clair.
- Correction code-only : le score exact prédit ne quitte plus le serveur. Flux courant sanitisé en marqueur `{ locked: true }` (sélection, probabilité et raison retirées, uniquement si le pick passait les contrôles de publication ; sinon marché retiré), projection compacte/SSR sanitisée en défense en profondeur, flux score exact sans champ score, cartes FR/EN/AR en marché verrouillé sans panneau dépliable créé par le seul marché verrouillé, consommateurs d'analyse verrouillés même sur donnée brute.
- Archives historiques et historique VIP inchangés ; aucun titre, texte SEO, URL, métadonnée, canonical, hreflang, offre, code promo, lien affilié, parcours de déblocage ni paiement modifié.
- Branche + PR en attente d'audit et de décision du propriétaire ; aucune fusion ni déploiement effectués par cette mission.

---
# 16 DÉCEMBRE 2026 — AUDIT DES BRANCHES ET ÉTAT DE FUSION

- Référence vérifiée de `main` : `dffc227c85d56279b0dfd6a9466478c4e6322355`, issue de la fusion de la PR #236.
- PR #236 « feat(melbet): refonte internationale des conditions Bttswin » : fusionnée ; le workflow de déploiement code-only associé au même commit a réussi (run #2998). Les conditions du manager MelBet restent la source commerciale de référence : tableau des 12 pays, Sénégal confirmé sans chiffres inventés, Côte d'Ivoire non acceptée actuellement, Royaume-Uni exclu.
- PR #232 : mise à jour documentaire de la feuille de route, sans code. Son contenu est intégré ici en conservant les ajouts plus récents de la PR #236 présents dans la version actuelle de ce fichier.
- PR #234 : non fusionnable en l'état ; branche divergente de 2 commits et CI échouée (3 tests : ponctuation RTL accolée aux codes et assertion de description SEO). Ne pas fusionner avant correction sur une branche actualisée.
- PR #233 : tests, lint, typecheck et build réussis sur son ancien HEAD, mais branche divergente de 2 commits et tranche initiale désormais dépassée par les informations manager MelBet et la PR #236. Ne pas fusionner telle quelle.
- PR #231 : tests, lint, typecheck et build réussis sur son ancien HEAD, mais contient des conditions MelBet Sénégal (78 000 XOF, dépôt 1 €, wagering x5) qui ne sont pas confirmées par le manager ; ne pas fusionner.
- PR #208 : déjà fusionnée. Sa branche historique de refonte visuelle est très en retard sur `main` ; elle ne doit pas être fusionnée une seconde fois. Les branches Concept C plus anciennes ne constituent pas une livraison récente vérifiée.
- Branche `seo/promo-complete-perplexity-2026-12-16` : 79 commits en avance et 2 en retard sur `main`, sans exécution PR récente retrouvée. Son contenu MelBet réintroduit notamment 78 000 XOF au Sénégal, un dépôt de 1 €, un wagering x5 et 30 jours, informations que le manager n'a pas confirmées. Ne pas fusionner.
- Branche `design/full-site-visual-consistency-2026-12-13` : PR #208 déjà fusionnée, mais le HEAD actuel de la branche n'est pas identique à `main` sur `VipPlans.tsx`, `vip.css`, `FreePredictions.tsx`, `LocalizedCombinedPredictionsClient.tsx` et `tests/site-card-system.test.ts`. `site-card-system.css` et le brief global correspondent à `main`. Ne pas réintroduire ces versions divergentes en bloc.
- PR #223 et #222 : branches très en retard sur `main` (respectivement 115 et 115 commits derrière selon la comparaison GitHub) ; ne pas réintroduire leurs changements en bloc.
- Aucune modification de code, de pronostics, d'historique, de VIP, de paiement ou de pages SEO protégées dans cet audit documentaire.

**Décision :** conserver la refonte MelBet #236 comme base publiée. Ne pas fusionner les branches obsolètes ou en échec. Les changements utiles des autres branches devront être repris sélectivement depuis `main`, dans une nouvelle branche, avec contrôles propres à leur périmètre.


---

# NOUVELLE ORIENTATION — 16 DÉCEMBRE 2026 — VRAIE REFONTE PROMOTIONNELLE PILOTÉE PAR LES PREUVES

> **Cette entrée remplace l'ordre de priorité des anciennes phases promotionnelles.** Les anciennes propositions, maquettes, PR et décisions de l'assistant ne constituent pas une autorité à reconduire automatiquement. Les travaux déjà réalisés restent dans l'historique et peuvent être réutilisés uniquement après vérification de leur utilité, de leur exactitude et de leurs résultats.

## 1. Décision du propriétaire et changement de méthode

Le propriétaire demande une véritable refonte des pages promotionnelles BTTSPredict, car les interventions précédentes n'ont pas produit le changement attendu. La mission ne consiste plus à enchaîner des retouches de titles, de meta descriptions, de CSS ou à valider mécaniquement les anciennes PR.

La refonte doit repenser **l'expérience complète** : intention de recherche, pertinence de l'offre, architecture de la page, hiérarchie visuelle, compréhension immédiate, confiance, parcours d'activation, maillage interne et mesure des clics/conversions.

Règles de décision obligatoires :
- Les intérêts de BTTSPredict et les preuves priment sur les anciennes décisions de l'assistant.
- L'assistant n'est pas l'unique arbitre : confronter les hypothèses aux sources officielles, aux SERP réels, aux concurrents, à une contre-expertise SEO/affiliation indépendante et à une seconde analyse IA.
- Ni accepter aveuglément ni rejeter les recommandations externes : consigner chaque recommandation, sa source, les preuves pour/contre et la décision motivée.
- Séparer systématiquement faits mesurés, déclarations des partenaires, hypothèses et propositions.
- Aucune statistique, condition d'offre, disponibilité géographique, preuve sociale, identité d'expert, avis ou conversion inventée.
- Ne pas multiplier les langues ou pages pays maintenant. FR/EN/AR restent le périmètre de travail ; ES/PT/DE et autres langues seront réévaluées plus tard à partir des données.
- Aucune modification des cinq pages SEO protégées, de leurs textes/titres/meta/canonicals/signaux, ni des liens affiliés/codes/conditions validés sans autorisation explicite.
- Aucune fusion dans `main`, aucun déploiement et aucune opération de données sans contrôles verts et autorisation correspondante.

## 2. Baseline Search Console — fichier fourni le 16/12/2026

Source primaire : `bttspredict.com-Performance-on-Search-2026-12-16.xlsx`, export Search Console, recherche Web, fenêtre des 28 derniers jours, série quotidienne du **17/11/2026 au 14/12/2026**.

| Indicateur | Valeur |
|---|---:|
| Clics | 3 304 |
| Impressions | 27 082 |
| CTR global calculé sur la série quotidienne | 12,20 % |
| Position moyenne pondérée par les impressions | 13,04 |
| Lignes exportées | 564 requêtes, 307 URL, 172 pays |
| Clics mobile | 2 999 (90,8 % des clics) |
| Impressions mobile | 21 455 |

Pages principales dans cet export :
- `/en/btts-and-over-2-5-predictions-today` : 1 344 clics / 5 437 impressions / CTR 24,72 % / position 4,79.
- `/en` : 1 028 / 10 084 / 10,19 % / position 12,46.
- `/en/over-2-5/predictions/today` : 506 / 4 053 / 12,48 % / position 8,64.
- `/` : 195 / 1 375 / 14,18 % / position 4,90.

Pages promotionnelles présentes dans l'onglet Pages :
| URL exportée | Clics | Impressions | CTR | Position moyenne |
|---|---:|---:|---:|---:|
| `/ar/code-promo-melbet` | 4 | 3 181 | 0,13 % | 25,48 |
| `/code-promo-linebet-senegal` | 1 | 428 | 0,23 % | 25,46 |
| `/bonus-888starz` | 0 | 316 | 0 % | 21,78 |
| `/en/code-promo-1xbet` | 0 | 183 | 0 % | 26,29 |
| `/en/code-promo-linebet` | 0 | 5 | 0 % | 27,20 |
| `/ar/code-promo-linebet` | 0 | 3 | 0 % | 37,00 |
| `/en/code-promo-melbet` | 0 | 2 | 0 % | 6,00 |
| `/en/bonus-888starz` | 0 | 1 | 0 % | 8,00 |

**Lecture correcte :** MelBet arabe a le volume d'impressions promotionnelles le plus important dans cet export, mais sa position moyenne est autour de 25. Il serait erroné d'attribuer tout son problème au seul snippet ou au seul design. LineBet FR est également autour de la position 25 ; 888Starz FR est autour de la position 22 ; 1xBet EN autour de la position 26. Il faut croiser chaque URL avec ses requêtes, pays, appareils et SERP avant de choisir le premier pilote.

Le fait que 90,8 % des clics soient mobiles justifie une conception mobile-first, sans supprimer les contrôles desktop/tablette. Les données Search Console ne mesurent ni les clics sortants affiliés ni les dépôts/commissions : ces conversions nécessitent Analytics, événements correctement instrumentés et/ou données des partenaires.

**Limites de cet export :** les onglets Requêtes et Pages sont des tableaux séparés ; ils ne donnent pas à eux seuls une matrice complète requête × URL × pays × appareil. Les requêtes anonymisées et les limites d'export peuvent créer des écarts. Ne pas additionner les lignes des tableaux pour reconstruire les totaux du site. La position moyenne est une moyenne agrégée, pas une position fixe garantie pour chaque recherche.

## 3. Ce qui change par rapport à l'ancienne feuille de route

Les étapes antérieures « valider d'abord PR #231 », « auditer ensuite LineBet/1xBet », puis « corriger les métadonnées » ne sont plus l'ordre directeur de la mission.

- PR #231 n'est pas considérée comme la refonte globale ni comme une validation visuelle acquise. Son dernier état rapporté dans l'historique de travail était une PR ouverte avec un contrôle de capture visuelle en échec sur un périmètre de routes trop large ; les six captures promo annoncées n'ont pas encore fait l'objet d'une inspection visuelle indépendante confirmée. Recontrôler son état GitHub et ses artefacts avant toute reprise. Ne pas fusionner par inertie.
- PR #229 / migration LineBet est un chantier distinct de migration/SEO. Elle ne prouve pas que l'expérience promotionnelle est refondue. Vérifier son état réel avant de la reprendre.
- Les maquettes et composants déjà créés ne seront pas imposés comme direction finale. Ils seront évalués à l'aune des résultats de la recherche concurrentielle et des tests utilisateurs/visuels.
- La refonte ne sera pas déclarée terminée parce que le build est vert, qu'une capture existe ou que les pages ont un nouveau style. Le HTML de production, l'expérience et les résultats mesurables devront être vérifiés.

## 4. Références externes à confronter — pas à copier

Les sources suivantes sont des références de méthode, pas des garanties de résultat pour BTTSPredict :

1. **Google Search Central — contenu utile et fiable :** privilégier une information originale, utile, vérifiable, avec une vraie valeur ajoutée par rapport aux résultats concurrents ; demander aussi un regard honnête à des personnes indépendantes. Éviter la production de pages principalement conçues pour manipuler le classement.  
   https://developers.google.com/search/docs/fundamentals/creating-helpful-content
2. **Google Search Console — analyse des performances :** filtrer une requête puis examiner les pages affichées ; comparer les périodes ; interpréter ensemble clics, impressions, CTR, pays et appareils ; Google recommande d'observer les tendances plutôt que de s'appuyer uniquement sur la position moyenne.  
   https://support.google.com/webmasters/answer/17010961  
   https://support.google.com/webmasters/answer/10268906
3. **Omnia Agency — étude de cas d'un nouvel affilié sportif :** l'agence rapporte +236 % de clics et +262 % d'impressions en quatre mois, avec contenu optimisé, relations presse numériques et liens ciblés. Résultats déclarés par l'agence, non vérifiés indépendamment.  
   https://www.vendry.io/case-study/clicks-up-236-since-launch-for-a-new-sports-betting-affiliate
4. **MeUp — étude de cas betting tips :** l'agence rapporte +84 % de trafic organique au pic et une croissance ×11 de la section betting tips après 49 publications externes sur sept mois ; les pages de marchés ont reçu des liens ciblés. Le cas concerne un site déjà établi et ne permet pas d'isoler causalement l'effet des liens.  
   https://meup.com/sports-betting-link-building-case-study/
5. **Toucan / Pickswise — Digital PR dans l'affiliation sportive :** étude décrivant des campagnes éditoriales récurrentes et des liens vers des pages commerciales profondes. Les chiffres sont ceux de l'agence et doivent être contrôlés avant d'en tirer un budget ou une prévision.  
   https://toucan.international/case-study-category/seo/

Avant le choix final de la stratégie, obtenir une contre-expertise humaine indépendante spécialisée SEO/affiliation et une analyse distincte par une autre IA. Leurs conclusions devront être comparées aux données BTTSPredict, aux pages concurrentes réellement visibles et aux sources primaires. Si aucune contre-expertise n'a été obtenue, l'indiquer comme non réalisée, jamais comme accomplie.

## 5. Nouvelle feuille de route — ordre obligatoire

### Étape A — Reconstitution de la réalité actuelle (aucune modification de code)
1. Confirmer les routes promo réellement publiées, les redirections, canonicals, hreflang, sitemap, titres, metas, contenus et liens affiliés.
2. Comparer le HTML initial, le DOM rendu et les réponses navigateur/Googlebot sur chaque route.
3. Vérifier les pages réellement servies en production, pas seulement les fichiers de branche ou une ancienne capture.
4. Récupérer et analyser l'intégralité des données GSC disponibles : 28 jours, 3 mois et si possible 6 mois ; pages, requêtes, pays, appareils et filtres par URL. Construire une matrice URL × requête × pays × appareil lorsque les exports permettent ce croisement.
5. Vérifier Analytics et les événements disponibles : sessions d'atterrissage, engagement, copie du code, clic affilié sortant, clic CTA et conversion partenaire si les postbacks/rapports existent.
6. Établir une baseline datée et archiver les captures réelles mobile/tablette/desktop FR/EN/AR.

**Livrable A :** inventaire vérifié des routes et des offres, matrice GSC, parcours de conversion, état production et liste de problèmes prouvés. Aucune correction spéculative.

### Étape B — Recherche SERP et benchmark concurrentiel par intention
1. Pour chaque requête commerciale importante, capturer Google réellement localisé par pays et appareil, avec date/heure, requête exacte, résultats et position observée.
2. Identifier les concurrents réellement présents pour chaque page et marché ; distinguer bookmaker officiel, comparateur, affilié éditorial et forum.
3. Examiner les pages concurrentes complètes : premier écran, présentation du code, conditions, preuve/source officielle, étapes d'activation, limites pays, FAQ, liens, expérience mobile, vitesse et signaux de confiance.
4. Comparer BTTSPredict à ces pages et noter les éléments où le site est objectivement moins utile, moins clair ou moins crédible.
5. Étudier les liens entrants et l'autorité des pages concurrentes ; ne pas acheter ni créer de liens avant d'avoir évalué pertinence, qualité, risque et coût.
6. Documenter les recommandations des spécialistes et autres IA, puis les confronter aux faits.

**Livrable B :** benchmark par requête et pays, captures examinées, matrice des avantages/faiblesses, contre-expertise et recommandations classées par preuve/impact/effort/risque.

### Étape C — Concevoir la nouvelle expérience promotionnelle
Concevoir un système de pages et un parcours cohérents, mais pas des copies identiques traduites mécaniquement.

Chaque page doit répondre rapidement aux questions réelles du visiteur :
- De quel bookmaker et de quelle offre s'agit-il ?
- Quel code exact utiliser et comment le copier ?
- Qui est éligible, dans quel pays et sous quelles conditions ?
- Quelles étapes concrètes suivre pour activer l'offre ?
- Quelles limites, exigences de mise, échéances et exclusions faut-il comprendre avant de s'inscrire ?
- Quelle est la source de chaque condition et à quelle date a-t-elle été vérifiée ?
- Pourquoi faire confiance à l'explication de BTTSPredict et où trouver une alternative pertinente ?

La conception doit traiter :
- premier écran réellement transactionnel et informatif, sans long préambule éditorial ;
- code et offre mis en évidence, mais sans fausse urgence ni promesse ;
- conditions essentielles visibles avant le clic affilié ;
- étapes d'activation illustrées seulement si elles sont exactes et vérifiées ;
- preuves, sources officielles, date de vérification et divulgation d'affiliation ;
- comparaison/alternatives uniquement si elles aident vraiment et si les données sont vérifiées ;
- FAQ issue des questions réelles observées ;
- CTA clairs et mesurables, liens affiliés corrects et parcours de retour ;
- contenu original et utile, non réécriture superficielle des concurrents ;
- mobile-first, desktop/tablette, accessibilité et RTL arabe complets ;
- cohérence visuelle de marque BTTSPredict, sans apparence de blog ni de bookmaker trompeur.

**Livrable C :** wireframes et contenu cible FR/EN/AR, règles de composants, parcours de conversion et critères de validation. Faire examiner cette proposition par la contre-expertise avant le développement.

### Étape D — Choisir un pilote par potentiel démontré
Ne pas choisir le pilote selon la préférence de l'assistant. Classer les pages en fonction de :
- demande réelle (impressions et requêtes pertinentes) ;
- écart entre position et potentiel de clic ;
- adéquation du pays/langue avec l'offre ;
- faiblesse démontrée de la page par rapport à la SERP ;
- faisabilité et risque SEO/URL ;
- possibilité de mesurer les clics et conversions.

Le volume d'impressions de MelBet AR (3 181) en fait un candidat à examiner en premier, pas un choix automatique : vérifier d'abord les requêtes et pays associés. LineBet FR, 888Starz FR et 1xBet EN doivent être évaluées avec la même méthode.

**Livrable D :** scorecard sourcée et sélection justifiée d'un seul pilote initial.

### Étape E — Implémentation sur branche dédiée
1. Créer une branche exclusivement dédiée à la refonte promotionnelle.
2. Modifier uniquement le périmètre autorisé ; conserver les URL utiles et leur historique.
3. Préserver strictement les cinq pages SEO protégées, le moteur de pronostics, VIP, paiements, historiques et autres fonctions hors scope.
4. Préserver les codes et URLs affiliées exacts ; vérifier toute condition d'offre contre la source officielle et les confirmations du propriétaire.
5. Construire et tester les composants réutilisables sans imposer un modèle unique si les intentions ou les offres diffèrent.
6. Tester le contenu exact dans les trois langues et le RTL ; aucune traduction automatique brute publiée sans relecture.
7. Instrumenter les événements uniquement si le système de mesure réel le permet et sans envoyer de données personnelles inutiles.

### Étape F — Contrôle indépendant, visuel et technique
- Relecture du contenu par une personne indépendante.
- Vérification des offres, codes, liens, claims et sources.
- Tests unitaires/intégration, lint, TypeScript, build et garde-fous SEO.
- Playwright sur toutes les routes modifiées, pas sur des routes hors périmètre ; corriger le périmètre du workflow si nécessaire.
- Captures avant/après réellement récupérées et ouvertes, sur 360×800, 390×844, 768×1024 et 1440×900 ; FR, EN, AR/RTL.
- Vérifier débordements, chevauchements, contenu masqué, lisibilité, CTA, copie du code, navigation, liens et erreurs console/réseau.
- Comparer le HTML exporté au HTML servi en staging ou production selon l'étape.
- Rejouer les contrôles de non-régression sur les pages SEO protégées.

Aucun rapport visuel ne peut être déclaré terminé si les captures n'ont pas été effectivement examinées.

### Étape G — Livraison et validation de production
Avant toute fusion, fournir le résumé exhaustif des modifications, fichiers, routes, risques et résultats. Vérifier tous les contrôles verts. La fusion et le déploiement restent des étapes distinctes, conformément aux autorisations du propriétaire.

Après publication :
- vérifier HTTP, redirections, HTML initial, title, meta, H1, canonical, hreflang, robots, sitemap et liens affiliés ;
- comparer le contenu visiteur et Googlebot ;
- confirmer que le serveur sert bien le nouveau HTML et non une ancienne réponse de cache ;
- tester l'inspection en direct Search Console pour chaque URL modifiée ;
- conserver les preuves et le SHA exact déployé.

La page n'est pas « terminée » simplement parce que le build est vert ou le déploiement réussi.

### Étape H — Expérience mesurée et décision de croissance
- Comparer les 28 jours suivant l'indexation avec une période de référence comparable, en tenant compte de la saisonnalité et du délai de recrawl.
- Suivre séparément impressions, clics, CTR, requêtes, pays, appareils, clics sortants et conversions réellement attribuables.
- Examiner les effets secondaires sur les autres pages et requêtes.
- Continuer uniquement si des signaux mesurables progressent ; corriger ou arrêter les hypothèses qui échouent.
- Ne pas attribuer une progression à la refonte si d'autres facteurs (saison, liens, évolution de l'offre, algorithme) peuvent l'expliquer.

**Objectif :** augmenter les clics qualifiés et les conversions réelles, sans promettre de classement ni de revenu.

## 6. Règles de protection commerciale et SEO

- Codes confirmés : 1xBet `vipbtts`, LineBet `VISION221`, MelBet `Bttswin`, 888Starz `btts221`.
- Ne pas harmoniser artificiellement les bonus/plafonds : chaque offre garde ses propres conditions confirmées et vérifiées.
- Pour LineBet, la dernière confirmation propriétaire consignée dans le journal indique 200 % et plafond 130 000 XOF dans tous les pays, dépôt minimum 1 €, wagering x5, combiné de 3 sélections minimum avec cote de chaque sélection ≥ 1,40 et délai de 30 jours. Vérifier la source officielle et la version publiée avant affichage.
- Pour MelBet, 888Starz et 1xBet, conserver les conditions propres à chaque offre selon les confirmations et preuves disponibles ; ne pas extrapoler une condition d'un bookmaker à un autre.
- Ne pas réécrire les cinq pages SEO protégées ni modifier leurs signaux de classement.
- Ne pas créer de nouvelles langues, pages pays, redirections, canonicals ou suppressions sans analyse et décision justifiée.
- Conserver les URLs affiliées et paramètres ; tester destination finale et attributs `rel`.
- Aucun avis, témoignage, note, nombre d'utilisateurs, taux de réussite ou garantie non prouvé.

## 7. Critères de réussite de la refonte

La refonte promotionnelle n'est acceptée que si les preuves montrent :
1. Une expérience réellement différente et plus claire que l'ancienne page, et non un simple changement de couleurs.
2. Une réponse immédiate à l'intention de recherche et aux questions du visiteur.
3. Des offres et conditions exactes, sourcées et compréhensibles.
4. Une comparaison concurrentielle et une contre-expertise documentées.
5. Une expérience mobile/desktop/RTL examinée sur captures réelles.
6. Des URL, métadonnées, canonicals, hreflang, indexabilité et liens affiliés conformes.
7. Les tests techniques et les garde-fous SEO verts sans toucher aux pages protégées.
8. Le HTML réellement servi en production conforme au commit.
9. Des mesures de clics qualifiés et de conversion disponibles, ou une limite de mesure explicitement documentée.
10. Un bilan post-publication fondé sur les données, sans attribuer abusivement les variations à la refonte.

## 8. État de reprise

- **Mission active :** redéfinition stratégique et refonte réelle des pages promotionnelles.
- **Branche documentaire créée :** `seo/promo-refactor-roadmap-pivot-2026-12-16`.
- **Fichier de référence :** `DESIGN_REFACTOR_PROGRESS.md` — cette entrée fait foi pour l'ordre de priorité promotionnel à partir du 16/12/2026.
- **Code applicatif modifié dans cette mise à jour :** aucun.
- **Tests applicatifs/CI exécutés dans cette mise à jour :** aucun ; il s'agit d'une mise à jour documentaire uniquement.
- **Données primaires intégrées :** export Search Console fourni le 16/12/2026, onglets Graphique, Pages, Requêtes, Pays et Appareils.
- **Recherche externe consultée :** documentation Google Search Central/Search Console et études de cas Omnia, MeUp et Toucan ; les chiffres des agences sont identifiés comme déclaratifs.
- **Contre-expertise humaine indépendante et seconde IA :** à obtenir, non réalisées à la date de cette entrée.
- **Prochaine action :** reconstituer l'état réel de toutes les pages promotionnelles et produire la matrice URL × requête × pays × appareil, puis lancer le benchmark SERP et la contre-expertise avant de figer les maquettes.
- **Fusion dans main / déploiement :** non effectués et non autorisés par cette mise à jour documentaire.

---

---

# MISE À JOUR — 16 DÉCEMBRE 2026 — REFONTE MELBET BTTSPREDICT (EN COURS)

- Source commerciale : réponse écrite du responsable partenaire MelBet reçue par le propriétaire le 16/12/2026.
- Code Bttswin confirmé actif ; le manager indique qu'il fonctionne dans tous les pays où MelBet est présent. Ne pas traduire cela par « tous les pays du monde ».
- Le manager confirme explicitement le Sénégal. MelBet n'accepte actuellement pas le trafic de Côte d'Ivoire et ne travaille pas avec le Royaume-Uni.
- Bonus communiqué : 200 % pour les douze pays détaillés dans la page MelBet. Dépôt minimum, plafond standard et plafond avec code varient par pays.
- Données exactes : Kenya 130 KES / 25 700 KES / 38 550 KES ; Nigeria 455 NGN / 320 000 NGN / 480 000 NGN ; Ouganda 4 400 UGX / 880 000 UGX / 1 320 000 UGX ; Tanzanie 2 780 TZS / 500 000 TZS / 750 000 TZS ; Cameroun 600 XAF / 130 000 XAF / 195 000 XAF ; Ghana 7 GHS / 3 100 GHS / 4 650 GHS ; Maroc 20 MAD / 2 000 MAD / 3 000 MAD ; Guinée 10 000 GNF / 2 000 000 GNF / 3 000 000 GNF ; Éthiopie 50 ETB / 24 100 ETB / 36 150 ETB ; RDC 2 375 CDF / 570 000 CDF / 855 000 CDF ; RCA 600 XAF / 130 000 XAF / 195 000 XAF ; Burundi 1 000 BIF / 1 400 000 BIF / 2 100 000 BIF. Format : dépôt minimum / plafond sans code / plafond avec Bttswin.
- Sénégal : ne pas inventer dépôt minimum ni plafonds. Code confirmé, montants en attente.
- Conditions variables selon pays : devise, wagering, cotes, paris admissibles, durée, retraits, paiements, commissions, vérification. Bonus de bienvenue généralement premier dépôt ; autres promotions selon marché.
- Sources liées dans la page : https://melbet.org/bonus/rules/1st et https://melbetpartners.com/ru/terms/ ; les montants du tableau sont attribués au responsable partenaire, pas présentés comme audit indépendant du règlement.
- Branche dédiée : `promo/melbet-global-terms-refonte-2026-12-16`.
- Périmètre prévu : pages MelBet FR/EN/AR, FAQ MelBet, composant de conditions par pays et tests ciblés. Aucun autre bookmaker, page SEO protégée, moteur, VIP, paiement, donnée ou historique modifié.
- Déploiement en attente : le workflow de publication complet déclenché après PR #235 est encore en cours sur main (run 49849424039, vérification du 16/12/2026). Ne pas lancer de second déploiement concurrent.


# MISE À JOUR — 16 DÉCEMBRE 2026 — CORRECTION DU PÉRIMÈTRE INTERNATIONAL DES PARTENARIATS PROMO

- Règle permanente : les partenariats BTTSPredict avec 1xBet Global, LineBet, MelBet et 888Starz sont internationaux/globaux, jamais régionaux.
- 1xBet doit être désigné 1xBet Global, pas 1xBet Sénégal. Les pages ne doivent pas présenter les affiliations comme limitées au Sénégal ou à l'Afrique.
- Séparation obligatoire entre partenariat international, disponibilité de l'opérateur dans un pays et éligibilité/conditions d'une promotion dans ce pays.
- Les conditions commerciales non confirmées ne sont pas affirmées. Aucune extrapolation « valable partout dans le monde » sans preuve propre au code.
- Branche de correction : `fix/global-bookmaker-partnership-scope-2026-12-16`, créée depuis `main`.
- Aucune fusion ni aucun déploiement avant tests verts et audit des pages promotionnelles FR/EN/AR.

# MISE À JOUR — 16 DÉCEMBRE 2026 — MIGRATION SEO LINEBET PANAFRICAINE (PR #229, VALIDATION EN COURS)

## Demande et conditions confirmées
- Le propriétaire confirme pour VISION221 : bonus 200 %, plafond 130 000 XOF dans tous les pays, dépôt minimum 1 €, wagering x5, combiné d'au moins 3 sélections avec une cote minimale de 1,40 par sélection, délai de 30 jours.
- Cible d'acquisition : l'ensemble des marchés africains, sans limiter la page au Sénégal. Les marchés francophones et anglophones doivent être adressés dans les pages FR/EN/AR.
- La demande de « nouveau lien » est traitée comme une migration d'URL éditoriale, pas comme un changement du lien affilié. Le code VISION221 et l'URL affiliée LineBet restent inchangés.

## Modifications sur branche isolée
- Branche : `seo/linebet-pan-africa-200-130k-2026-12-16`.
- PR #229 : https://github.com/prophete221/bttspredict/pull/229
- URL canonique internationale conservée : `/code-promo-linebet`, `/en/code-promo-linebet`, `/ar/code-promo-linebet`.
- Anciennes URL FR/EN `/code-promo-linebet-senegal` et `/en/code-promo-linebet-senegal` : redirections serveur 301 vers leurs équivalents internationaux ; pages de secours conservées noindex/canonicalisées.
- Anciennes URL retirées du sitemap, de l'IndexNow et du maillage interne. Les hubs FR/EN n'exposent plus une deuxième page Sénégal.
- Titles/descriptions SEO, landing, tableau des conditions, FAQ et contenus éditoriaux mis à jour en FR/EN/AR. Le plafond 200 % / 130 000 XOF est distingué des conditions d'éligibilité locales.
- Les autres bookmakers, pages SEO protégées, moteur et données de pronostics, paiements, VIP et historiques ne sont pas modifiés.

## Validation et publication
- PR checks : premières exécutions ont détecté 5 assertions obsolètes (ancien slug dans sitemap/maillage, ponctuation accolée au code, ancienne description AR). Les tests concernés ont été réalignés sur la nouvelle architecture et le contenu.
- Dernière exécution connue : run #2918 sur le SHA `2bd291a6890c4a0f8e57285221999650933070de`, en cours au moment de cette entrée. Ne pas fusionner ni déployer tant que la dernière tête de branche n'a pas des tests, lint, typecheck et build verts.
- Après validation, fusion prévue en squash avec marqueur `[code-only]` dans le titre du commit pour déclencher le déploiement code-only : aucun rafraîchissement ESPN/Gemini, aucune génération VIP, aucun pruning d'archives.
- Contrôles production après transfert : status 301 des deux anciennes URL, status 200 des trois pages canoniques, canonicals/hreflang, snippet et présence du code/conditions.

---

# CONSOLIDATION FINALE — 15 DÉCEMBRE 2026 — LOT UNIQUE COHÉRENT ET VÉRIFIÉ (BRANCHE DÉDIÉE, AUCUN MERGE MAIN)

## Cadre de la session
- Demande du propriétaire : regrouper TOUS les travaux de la mission (5 lots + corrections, restauration AR, routage 403/404, chargement pronostics/flux JSON, compression/FTP, hreflang, visuel, refonte VIP « Glacier Premium », tests/scripts) dans un seul lot final cohérent, sur une branche de consolidation dédiée, avec contrôles globaux complets rejoués, captures finales, rapport unique, journal actualisé et SHA exact. Aucun merge dans `main`, aucune mise en production.
- Livrables : branche **`glm/consolidation-finale-2026-12-15`**, rapport unique `reports/glm-audit/CONSOLIDATION_FINALE_REPORT.md`, captures consolidées (`reports/glm-audit/screenshots/consolidation-2026-12-15/` — 9 vues VIP × 3 langues × 3 formats + mesures JSON, 12 vues générales), cette entrée de journal.

## Vérification d'intégrité (zéro perte, zéro conflit)
- Lignée **linéaire** vérifiée ancêtre-par-ancêtre : tips `glm/lot1…lot5` (7c9f3e6, 3e53a3b, ef765b5, b36f6f5, ae0708d) ⊂ `glm/seo-safe-technical-repair-2026-12-14` @ `28258291` (passe corrective) ⊂ `glm/vip-redesign-2026-12-15` @ `a47b82e1` (Glacier Premium) = base exacte de la consolidation. **Aucun merge croisé, aucun conflit, aucune correction antérieure écrasée.** (`glm/refonte-complete` = ancêtre de `main`, hors périmètre mission.)
- Diff `main..consolidation` : **274 fichiers, +10 611/−382, 0 suppression** ; moteur de pronostics, flux source `predictions.json`, paiements/checkout, workers, historiques, sitemap : **diff vide** (intouchés octet-pour-octet).
- Preuves complètes : 165 captures/preuves committées sous `reports/` (les dossiers locaux non suivis `captures/vip-*` sont des copies de travail).

## Contrôles globaux rejoués sur la branche consolidée (résultats réels du 15/12/2026)
- Vitest **1 189/1 189** (156 fichiers) — gels SEO verts **sans mise à jour de hash** ; lint **0** ; `tsc --noEmit` **0** ; Python **49/49** ; `npm run build` **exit 0** (185 pages) + 10 vérifications post-build vertes (titles 184/184, JSON-LD 428 blocs 0 invalide, 2 022 images alt OK, lang/dir en/ar OK, prune AR 0 retrait, hreflang normalisé 58 fichiers, 8 JSON précompressés −81 à −95 %).
- SEO protégé : page protégée n°1 title/canonical EN + alternates `en`+`x-default`, **0 hreflang fr** ; metadata FR/EN des pages protégées identiques à `main` (diff ligne à ligne) ; 442 URL protégées intactes.
- URLs/routes : **24 pages AR publiées** (23 sous `/ar/` + `ar.html`), 0 fiche match AR, liste blanche `.htaccess` cohérente, 8 flux + 16 variantes + 3 compacts dans `out/`.
- VIP/paiements : **20/20 contrôles navigateur PASS** (modale essai 3 $, checkout crypto Gold $10/Diamond+ $30, USDT/TRX/BTC/SOL/DOGE, canaux Telegram/WhatsApp/e-mail, ancre `#historique-vip`, RTL, 0 erreur console) ; fichiers checkout/API non modifiés.
- Visuel : VIP consolidée **9/9 vues — 0 chevauchement, 0 débordement, 0 texte tronqué, 0 erreur console** ; 12 vues générales 0 débordement/0 console ; inspection FR mobile/tablette/desktop + AR RTL confirmée.
- Déploiement : workflow durci testé (`ftp-*`, `deploy-maintenance`, `deployment-security` verts) ; **aucune exécution FTP/déploiement**.
- Constat mineur documenté (non bloquant) : payload RSD React conserve `hrefLang` camelCase interne ; les balises `<link>` réelles sont normalisées `hreflang` — aucune action requise.

## État de reprise (protocole §11.6)
- **Dernière phase active :** CONSOLIDATION FINALE (TERMINÉE, en attente de décision de publication).
- **Branche / SHA :** `glm/consolidation-finale-2026-12-15` — SHA du commit de consolidation communiqué au propriétaire après push (voir rapport §10 et message de livraison).
- **Branches préservées :** `glm/lot1…lot5`, `glm/seo-safe-technical-repair-2026-12-14`, `glm/vip-redesign-2026-12-15` (aucune supprimée).
- **Reste à vérifier après publication uniquement :** status HTTP réels des 242 URL match + 24 URL AR, service effectif `.br`/`.gz` (`curl -H 'Accept-Encoding: br'`), Core Web Vitals réels, rendu devices physiques, effet GSC, cache LWS.
- **Autorisation merge/deploy :** NON accordée — le propriétaire décide de la publication. Rollback : revert par commit atomique (procédure §9 du rapport).

---

# MISSION — 15 DÉCEMBRE 2026 — REFONTE RÉELLE DE LA PAGE VIP « GLACIER PREMIUM » (TERMINÉE, EN ATTENTE DE DÉCISION DE PUBLICATION)

## Cadre de la session
- Demande du propriétaire (mission indépendante et prioritaire) : la page VIP n'a pas réellement bénéficié de la refonte — sur mobile, l'animation décorative (ballon et rubans dorés) recouvre encore le contenu (défaut U1 confirmé). Exiger une véritable interface premium (graphite + bleu glacier), sans aucun élément masquant le contenu, sans aucune régression des parcours VIP, avec captures avant/après réelles × 3 langues × 3 formats.
- Livrables : refonte `VipPlans.tsx` + couche glacier `vip.css`, tests gardiens mis à jour (dont 2 nouveaux tests anti-chevauchement), 36 captures avant/après + 3 rapports JSON (`reports/glm-audit/screenshots/vip-refonte-2026-12-15/`), rapport `reports/glm-audit/VIP_REDESIGN_REPORT.md`, scripts reproductibles `scripts/vip-capture.mjs` et `scripts/vip-journeys-check.mjs`, cette entrée de journal.
- Branche dédiée : **`glm/vip-redesign-2026-12-15`** (créée depuis `glm/seo-safe-technical-repair-2026-12-14` @ `28258291`, branche validée restée intacte). Aucune fusion dans `main`, aucun déploiement, aucune opération FTP, aucune page de maintenance.

## Problème technique (cause racine mesurée)
- `VipPlans.tsx` embarquait un trophée 3D animé (ballon, deux rubans dorés, deux ellipses orbitales de 205/178 px, halo pulsant) **positionné en absolu dans une boîte de 100–230 px** : décors plus grands que leur conteneur ; `perspective`/`preserve-3d` empêchaient l'`overflow:hidden` du hero de les clippier ; à ≤ 640 px, marges négatives (`-22px`) et `scale(.62–.72)` poussaient le décor sur le texte.
- Mesures AVANT (390/768/1440 × FR/EN/AR) : **chevauchements sur 9/9 vues** — ex. FR 390 px : orbite ↔ titre 27 434 px², ↔ sous-titre 8 932 px², ↔ « Les formules » 12 441 px² ; ruban ↔ « Les formules » 3 900 px².

## Refonte réalisée (visuel uniquement — fonctionnement intact)
- **Hero en flux** : copie pleine largeur + emblème VIP exclusif `VipEmblem` (version premium) dans un anneau glacier **dans le flux** (jamais absolu), masqué ≤ 980 px ; halo et filet glacier statiques ; **zéro animation décorative** — chevauchement structurellement impossible (aucun absolu décoratif, aucune marge négative, aucun scale ; seul le reflet 2D `:after` du hero reste absolu, `pointer-events:none`).
- **Cartes Découverte / Gold / Diamond+ entièrement retravaillées** : largeurs croissantes (0,9/1/1,1 fr), filet supérieur glacier, Diamond+ bordé glacier + halo + badge « CHOIX PREMIUM », numéros de formule décalés sous le badge (affleurement FR/EN/AR corrigé), prix tabulaires, avantages glacier, bloc paiement en inset, CTA glacier ≥ 46 px, `prefers-reduced-motion` respecté.
- **Palette** : fond noir/graphite, accents bleu glacier (`--at-accent` #65B9E8 → #3E86D4) sur TOUTE la page VIP (formules, historique, modale, checkout) ; **vert WhatsApp et ambre sémantique conservés** ; or champagne toujours interdit (tests).
- **RTL réel conservé/étendu** : propriétés logiques (`inset-inline`, `padding-inline`, `margin-inline-start:auto`), badge miroir RTL, prix en zone LTR isolée ; hero miroir vérifié par capture AR.
- **Contrats fonctionnels intacts** : `COPY` octet-pour-octet (0 $/72 h + dépôt bookmaker 3 $ ; $10 ; $30 ; USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin), mêmes CTA (modale essai, checkout crypto Gold/Diamond+), logos crypto officiels partagés, canaux Telegram/WhatsApp/e-mail, notifications admin, parcours dépôt/justificatifs/validations, historique public et VIP intouchés, **formules d'abord / historique en bas**, ancre `#historique-vip` et logique de scroll inchangées. `page.tsx`, `layout.tsx`, `VipJourneyModal`, `VipCryptoCheckout`, `VipWinHistory`, moteurs, données, API, workers, paiements, autres pages SEO protégées : **non modifiés**.

## Tests réellement exécutés
- Vitest **1 189/1 189** (156 fichiers) ; lint 0 ; `tsc --noEmit` 0 ; `npm run build` exit 0 + postbuild vert (titles 184/184, JSON-LD 428 blocs 0 invalide, 2 022 images alt OK, lang/dir en/ar OK, flux BTTS/AR/match liens OK) ; gels SEO (`seo-preservation`, `retained-match-page`, `vip-hreflang`, `locale-route-policy`, `no-invented-data`) **tous verts sans mise à jour de hash**.
- Captures APRÈS (9/9 vues) : **0 chevauchement, 0 débordement horizontal, 0 texte tronqué, 0 erreur console** (mesures DOM automatisées + inspection visuelle FR/AR mobile, FR tablette, FR desktop).
- Parcours VIP navigateur réel : **20/20 PASS** (modale essai, checkout Gold/Diamond+ avec actifs listés et 3 canaux, logos × 2 boutons, ancre `#historique-vip` en vue, CTA historique → modale, RTL, 0 erreur console).
- **Local vs production :** tout ce qui précède est vérifié en local (build exporté servi statiquement). Restent à confirmer après publication : rendu sur devices physiques réels, service `.br`/`.gz` par le serveur, Core Web Vitals réels, effet GSC/conversion.
- **Autorisation merge/deploy :** NON accordée — le propriétaire décide de la publication. Rollback : revert du commit unique (`690a032e`) ou retour à `glm/seo-safe-technical-repair-2026-12-14` @ `28258291`. **SHA final poussé : `690a032e`** sur `origin/glm/vip-redesign-2026-12-15`.

---

# MISE À JOUR — 15 DÉCEMBRE 2026 — PASSE CORRECTIVE (VÉRIFICATION INDÉPENDANTE DE `bd07225`) — 5 POINTS TRAITÉS, CONTRÔLES VERTS

## Passe corrective (dernière entrée — fait foi)
- **Déclencheur :** vérification indépendante de la branche `bd07225` → 5 points à corriger avant toute validation finale. Interdictions maintenues : aucun merge dans `main`, aucun déploiement, aucun accès FTP de production.
- **1. LOT 4 (page SEO protégée)** — M4.1 **ANNULÉ** (`fbb10fe8`) : `englishOnlyAlternates` rétabli sur `/en/btts-and-over-2-5-predictions-today` ; état SEO antérieur à la mission vérifié octet-pour-octet (canonical EN, title, description = baseline `7188bb3`) ; gel `retained-match-page` rétabli aux assertions d'origine ; corrections hreflang conservées UNIQUEMENT sur pages non protégées (M4.2, M4.3). **Bug M4.3 corrigé** (`84fc6cd5`) : la normalisation `hrefLang`→`hreflang` était écrasée par la réécriture `lang` sur les fichiers nécessitant les deux correctifs — composition corrigée + test d'intégration. Contrôle build final : alternates = `en` + `x-default` uniquement, **0 hreflang `fr`**, 0 camelCase.
- **2. LOT 1 (comptage AR)** — le « 20 pages » annoncé était une **erreur arithmétique des documents** (l'énumération en contenait 19). Chiffres exacts (build réel) : **19 routes restaurées** = les 19 URL non-match 404 du CSV GSC (correspondance 1:1 vérifiée programmatiquement) + **5 promos AR préexistantes** = **24 pages AR publiées** (24/24 dans `out/`, 200 attendu). Les 20 fiches `/ar/match/*` restent en 404 site (données expirées). **Aucune URL supplémentaire créée.**
- **3. LOT 2 (403)** — règle `.htaccess` **inchangée**, sémantique vérifiée rigoureusement : matchs vivants format actuel (fichiers plats `<slug>.html`) servis 200 par la règle d'extension `.html` antérieure ; format ancien (`index.html`) → condition fausse → 200 ; répertoire résiduel → **vraie page 404 du site** (ErrorDocument) ; slug inexistant → 404 site ; slash final → `stat()` Linux absorbe le double slash (vérifié). Périmètre CSV 242 URL couvert (88 FR + 134 EN + 20 AR par la règle AR). Commentaire `.htaccess` corrigé (`a26c4f25`) — règle intacte, FTP production non touché.
- **4. LOT 3 (flux)** — transfert FTP vérifié : le manifeste inclut tous les fichiers de `out/` (`.json`, `.br`, `.gz`, compacts — 16 variantes présentes). Fraîcheur : compacts régénérés au prebuild/postbuild + resynchronisés par `quick-update` → aucune obsolescence possible dans le pipeline standard. **Deux failles de modes ciblés corrigées** (`e302722c`) : `[code-only]`/`[site-wide-cards]` excluent désormais compacts + variantes `.br`/`.gz` (plus de variante nouvelle sur brut ancien) ; `[history-json]` laisse voyager les variantes `.br`/`.gz` avec leurs bruts (bruts requis, seules leurs variantes autorisées). Regex workflow durcie. 4 nouveaux tests. Moteur/schéma/données source inchangés depuis `7188bb3`.
- **5. LOT 5 (captures)** — 24 captures avant/après vérifiées réelles (0 image vide, différences 3–29 % de pixels par paire) ; **12 captures « après » régénérées sur l'arbre corrigé** : accueil FR/EN/AR (RTL), VIP FR/AR, pronostics BTTS × desktop/mobile → 0 débordement, 0 erreur console ; inspection visuelle OK (accueil FR desktop, AR RTL mobile).
- **Validation finale après corrections :** Vitest **1 188/1 188** (156 fichiers) ; Python 49/49 ; lint 0 ; `tsc --noEmit` 0 ; `npm run build` exit 0 + 10 vérifications post-build vertes (184 pages, titles 184/184) ; gels SEO tous verts sans mise à jour de hash ; **aucune fusion dans `main`, aucun déploiement, FTP production intouché**.
- **SHAs de la passe corrective :** `fbb10fe8` (LOT4 annulation M4.1) → `e302722c` (LOT3 cohérence flux) → `a26c4f25` (LOT2 doc .htaccess) → `84fc6cd5` (LOT4 composition M4.3) → commit docs (ce SHA, voir `git log`).
- **Local vs production :** tout ce qui précède est vérifié en local (tests, build, `out/`, simulations filesystem Linux). Les seules vérifications restantes exigent la production après publication : status HTTP réels des 242 URL match, service effectif `.br`/`.gz` (`curl -H 'Accept-Encoding: br' -I`), LCP réel, effet GSC.

---

# JOURNAL — 15 DÉCEMBRE 2026 — EXÉCUTION COMPLÈTE DES CINQ LOTS (PHASE 4 — TERMINÉE, EN ATTENTE DE DÉCISION DE PUBLICATION)

## Cadre de la session
- Autorisation du propriétaire : exécution complète et autonome des cinq lots sur les branches de travail — « mêmes parcours, mêmes fonctionnalités, mêmes données, mêmes résultats », aucune fusion dans `main`, aucun déploiement, FTP de production intouché, arrêt final avec rapport complet.
- Livrables : code des 5 lots (commits atomiques `LOT1:`…`LOT5:`), `reports/glm-audit/FINAL_REDESIGN_REPORT.md` (nouveau), 24 captures avant/après, 5 suites de tests de garde LOT (60 tests), mise à jour de ce journal.

## État de reprise (protocole §11.6)
- **Dernière phase active :** Phase 4 — exécution des 5 lots (TERMINÉE).
- **Branche de travail / SHA d'intégration :** `glm/seo-safe-technical-repair-2026-12-14` @ `bd07225` (merge `--no-ff` des lots ; base `7188bb3` conforme au dernier commit connu du propriétaire).
- **Branches de rollback préservées :** `glm/lot1-arabic-restoration-2026-12-15`, `glm/lot2-match-404-2026-12-15`, `glm/lot3-predictions-performance-2026-12-15`, `glm/lot4-hreflang-gaps-2026-12-15`, `glm/lot5-visual-redesign-2026-12-15` (historique empilé, commits atomiques revertables).
- **Tests réellement exécutés sur le SHA final :** *(entrée historique — état au SHA `bd07225` ; l'état actuel après passe corrective est 1 188/1 188, cf. entrée en tête)* Vitest **1 182/1 182** (156 fichiers ; baseline 1 099 + 83 nouveaux) ; Python **49/49** ; lint 0 ; `tsc --noEmit` 0 ; `npm run build` exit 0 + 10 vérifications post-build vertes ; `seo-preservation` **8/8 sans mise à jour de hash** ; 30/30 contrôles de parcours PASS ; 24 captures Playwright 0 débordement / 0 erreur console.
- **Résultats clés :** *(entrée historique — le comptage LOT 1 a été corrigé par la suite : **19 restaurées**, cf. entrée en tête)* LOT 1 — 20 pages AR restaurées en 200 (URL historiques exactes, sitemap gelé intact, 0 fiche match AR) ; LOT 2 — règle `.htaccess` verrouillée par test (403 → 404 site, matchs vivants intacts) ; LOT 3 — précompression brotli (predictions 709 Ko → 39 Ko, −94 %), 0 import de predictions.json dans les bundles, graines SSR (accueil FR/EN + dashboards, contenu statique/JSON-LD inchangés), flux compacts par usage ; LOT 4 — paire `fr` ajoutée sur la page protégée n°1 (1 entrée hreflang, canonical inchangé) + 4 pages non-match + normalisation postbuild ; LOT 5 — couche `refonte-final-2026.css` (341 lignes) strictement visuelle.
- **Défauts/blocages ouverts :** publication non déployée (correctifs serveur actifs après déploiement) ; sitemap AR = décision séparée ; inventaire FTP S1 = opération serveur distincte ; réciproque hreflang FR/EN→AR partielle ; mesures production (LCP/GSC/242 URL match) à refaire après publication.
- **Autorisation merge/deploy :** NON accordée pour `main` ni pour la production — le propriétaire décide de la publication.

---

# MISE À JOUR — 15 DÉCEMBRE 2026 — PLAN D'EXÉCUTION TECHNIQUE (PHASE 3 — 5 LOTS, EN ATTENTE DE VALIDATION)

## Cadre de la session
- Demande du propriétaire : le complément Phase 2 est validé comme base de préparation des corrections ; produire un **plan d'exécution technique détaillé en 5 lots indépendants** (1 pages arabes, 2 anciennes pages match, 3 chargement des pronostics, 4 SEO technique, 5 refonte visuelle), sans modifier le code ni la production.
- Livrable : `reports/glm-audit/IMPLEMENTATION_PLAN.md` — pour chaque lot : fichiers concernés, modifications envisagées, risques, tests, critères précis de validation, protections SEO/fonctionnelles ; branches isolées par lot (`glm/lot1-…` → `glm/lot5-…`), commits atomiques préfixés (`LOT1:`…), procédure de rollback (revert sélectif + sauvegarde FTP), modes de déploiement futurs documentés.
- **Aucun fichier applicatif, CSS, texte, metadata, configuration, donnée, route, serveur ni parcours modifié.** Le commit de cette session ne contient que `reports/glm-audit/IMPLEMENTATION_PLAN.md` (nouveau) et cette mise à jour de journal.

## Points clés du plan (vérifiés dans le dépôt le 15/12)
- Ordre recommandé : LOT 2 (403 → 404 propre) → LOT 3 (compression, flux compacts, graine accueil) → LOT 4 (hreflang confirmé) → LOT 1 (AR, décision produit) → LOT 5 (refonte visuelle, sous-lots L0→L10).
- **Raffinement technique ajouté** (correctif 403/S2) : la règle doit tester `%{REQUEST_FILENAME}/index.html !-f` (et non un simple `!-f`), sinon les matchs vivants seraient cassés ; une seule règle `^((en/)?match)/` couvre FR+EN ; les répertoires résiduels sans `index.html` répondent alors 404 avec la page du site.
- LOT 1 : matrice de restauration par famille — T1 (7 URL, 210 impr., pos 1,12–5,92), T2 (12 URL, 41 impr., 2 clics), 20 fiches match **non restaurables** (données expirées, équivalents FR/EN morts) ; jalon préalable = audit de complétude des traductions AR ; `locale-route-policy` + `prune-arabic-nonpromo` + `.htaccess` doivent être étendus ensemble (test croisé d'égalité des listes ajouté au plan).
- LOT 3 : C1 compression en premier (zéro code, −89 % attendu, précompression si LWS ignore `mod_deflate`), puis C3 Navbar (l. 162), C4 graine `MatchCenter` (accueil FR/EN sans graine confirmé), C2 flux compacts (modèle `correct-score-feed.json`), C6 sortie du JSON des 2 chunks (710 Ko + 523 Ko), C5 dédoublonnage/`no-store` (`useCompetitionFeed.ts:15`, décision métier fraîcheur).
- LOT 4 : correctif page protégée n°1 = `englishOnlyAlternates` → `frEnAlternates(path,'en')` (helpers vérifiés `src/lib/seo.ts:48–61`) ; 4 pages non-match (paires uniquement pour les langues réellement servies) ; normalisation postbuild `hrefLang`→`hreflang` en option ; sitemap/robots intouchés.
- LOT 5 : reprise stricte de `REDESIGN_PROPOSAL.md` (L0→L10, une branche par sous-lot) ; CSS recompté : 10 feuilles `src/app` = 25 337 lignes (+3 modules promo = 27 067) ; captures avant/après par sous-lot, baseline avant déjà archivée.
- Décisions propriétaire listées D-A → D-J (§0.5 du plan) ; aucune redirection ni restauration automatique ; aucun merge ni déploiement.

## État de reprise (protocole §11.6)
- **Dernière phase active :** Phase 3 — plan d'exécution technique (5 lots) (TERMINÉE, en attente de validation).
- **Dernière tâche terminée :** dépôt de `reports/glm-audit/IMPLEMENTATION_PLAN.md` + mise à jour de ce journal sur la branche audit.
- **Tâche exacte à reprendre :** ATTENTE DE VALIDATION des décisions D-A → D-J et de l'ordre d'exécution ; ensuite, création de la branche du premier lot autorisé (recommandé : LOT 2).
- **Branche / dernier SHA :** `glm/seo-safe-technical-repair-2026-12-14` ; base du plan : `2cd557a0dab14ea7af712c834738919e2c1b555b` (Phase 2) ; SHA du commit du plan : tête de branche après push (communiqué au propriétaire).
- **État CI du dernier SHA :** non déclenchée (documentation seule) — ne pas déclarer verte.
- **Routes couvertes :** aucune route modifiée ; le plan couvre 39 URL AR (CSV), 242 URL match (CSV), 7 routes à double fetch, 5 pages hreflang (dont page protégée n°1), toutes familles visuelles.
- **Langues et viewports inspectés :** FR/EN/AR publiés ; 390/768/1440 px prévus pour la validation de chaque lot.
- **Tests réellement exécutés :** aucun (documentation seule) ; baseline de référence inchangée : Vitest 1 099 verts, lint/tsc/build verts, 8 vérifications post-build (`TEST_BASELINE.md`).
- **Défauts ou blocages ouverts :** décisions D-A→D-J ; hreflang page protégée n°1 = accord explicite requis ; fraîcheur `/competitions` (`no-store`) = décision métier ; cache de bord LWS pouvant servir des 403 après correction.
- **Prochaine action unique :** obtenir les autorisations par lot ; aucun merge, aucun déploiement sans accord explicite distinct.
- **Autorisation merge/deploy :** NON — aucune fusion ni publication tant que le propriétaire ne l'a pas explicitement accordée.

---

# MISE À JOUR — 15 DÉCEMBRE 2026 — AUDIT GÉNÉRAL COMPLET AVANT REFONTE (PHASE 1 GLM — TERMINÉE, ARRÊT OBLIGATOIRE)

## Cadre de la session
- Mission détaillée : `GLM_AUDIT_FIRST_MISSION_2026-12-14.md` (audit avant refonte) + `GLM_ROADMAP_SEO_SAFE_2026-12-14.md` (contrat SEO).
- Branche exclusive : `glm/seo-safe-technical-repair-2026-12-14`. SHA de base de la mission : `a93fff7d5d4cb7c25bdc3f201c592f9b68a003c2` (main). SHA audité en début de session : `facbc424ebb1aa4660782aac417f25cc9bcff8f0`.
- **Aucun fichier applicatif, CSS, texte, metadata, configuration, donnée, route ou parcours n'a été modifié.** Le commit de cette session ne contient que `reports/glm-audit/**` et cette mise à jour de journal. (Le fichier généré `promo-build-date.generated.ts`, touché par le `prebuild` du build de référence, a été restauré à l'identique et n'est pas commité.)

## Livrables déposés dans `reports/glm-audit/`
1. `EXECUTIVE_SUMMARY.md` — synthèse et risques prioritaires.
2. `FULL_TECHNICAL_AUDIT.md` — audit technique complet (12 défauts D1–D12 avec preuves).
3. `SEO_GSC_AUDIT.md` — analyse Search Console et diagnostic des pages promotionnelles.
4. `SEO_PROTECTED_URLS.csv` — 442 URLs classées : 426 PROTECTED_NO_CONTENT_CHANGE, 10 BLOCKED_GSC_DATA_MISSING, 6 OUT_OF_SCOPE.
5. `SEO_EDITABLE_PROMO_URLS.csv` — **0 URL éligible** (conditions cumulatives §3.3 non réunies ; prudence 11–20 et données 90 j manquantes).
6. `UX_DESIGN_AUDIT.md` — défauts UX avec captures (U1–U7).
7. `REDESIGN_PROPOSAL.md` — proposition de refonte en 10 lots, matrice de traçabilité et critères mesurables.
8. `USER_JOURNEY_PRESERVATION.csv` — 30 parcours documentés (départ, étapes, boutons, routes, validations, résultat attendu, composants).
9. `TEST_BASELINE.md` — tests, lint, TypeScript, build, postbuild, contrôles HTTP production.
10. `screenshots/` — 102 captures JPEG datées 2026-12-14 (17 routes × 3 viewports 390/768/1440, pleine page + premier écran) ; `audit_browser_manifest.json` (console, réseau, débordements, délais, lang/dir) ; `evidence/` (exports GSC bruts en CSV : pages, requêtes, pages promo, requêtes promo).

## Sources de données réellement utilisées (toutes datées, aucune invention)
- Export GSC primaire **présent dans le dépôt** : `bttspredict.com-Performance-on-Search-2026-12-09.xlsx` — filtre Web textuel, 28 derniers jours = **2026-11-10 → 2026-12-07** ; 2 510 clics / 21 631 impressions / CTR 11,6 % (série quotidienne) ; 316 pages ; 519 requêtes.
- Extraction 3 mois Linebet : `docs/seo/linebet-gsc-analysis-2026-12-05.md` (0 clic sur toutes les requêtes Linebet ; page FR 705 impr. pos 20,53 ; page EN 27 impr. 1 clic pos 24,15).
- Fenêtre 04–31/10/2026 publiée dans ce journal (§1.2/§3, export du 02/11).
- Extractions Windsor.ai consignées dans ce journal (07–12/12) — utilisées comme pistes secondaires, jamais comme données primaires.
- **Aucun accès GSC direct dans cette session** ; aucun chiffre fabriqué.

## Problèmes majeurs découverts (preuves dans FULL_TECHNICAL_AUDIT.md)
- **D1** : 40 URLs `/ar/*` indexées (3 532 impressions, 7 clics en 28 j ; `/ar/vip` pos 1,12, `/ar/methodologie` 2,11, `/ar/btts/predictions/today` 3,11) renvoient **404 serveur** (`.htaccess` 38–44 + prune) — vérifié en production le 14/12. Décision produit requise.
- **D2** : pages match expirées → **403** avec page d'erreur hébergeur au lieu de 404 (242 URLs match dans GSC sur 28 j, 1 002 impr., 9 clics) — vérifié en production.
- **D3** : `/predictions.json` = **1,1 Mo**, fetché côté client par **7 composants** ; **2 requêtes observées** sur les pages clés (`/`, `/en`, BTTS du jour, combiné EN…) ; accueil sans graine statique (écran « 0 matchs affichés » le soir) contrairement aux dashboards à graine (cartes visibles ~370–850 ms en local). Remède existant : généraliser `/correct-score-feed.json` — autorisation séparée requise.
- **D4** : hreflang absent des pages HTML (présent uniquement dans sitemap.xml : 79 URLs, 248 alternates) sur les pages clés et les 11 promos.
- **D5** : `lang="fr"` en brut sur tout l'export avant correction postbuild (78 EN + 5 AR corrigés par script).
- **D6** : dette CSS — 9 fichiers, 24 853 lignes, 7 couches de design system en cascade.
- **D7** : pages promo à positions moyennes 19–29 (pages 2–3) → CTR quasi nul ; titles transactionnels de décembre **postérieurs** à la fenêtre de données (effet non mesurable).
- **U1 (UX, P1)** : sur `/vip` mobile, le trophée décoratif doré **chevauche les titres** et « 30 jours par paiement » est tronqué (capture datée) — défaut que l'évaluation DOM/CSS antérieure n'avait pas vu.
- **U2** : bandeau de consentement recouvrant le premier contenu (mobile et desktop, accueil/BTTS/page n°1 EN).

## État de santé mesuré au HEAD audité (référence avant refonte)
- `npm test` : **1 099/1 099** verts (151 fichiers) ; `npm run lint` : 0 erreur ; `npx tsc --noEmit` : succès ; `npm run build` : exit 0 avec postbuild vert (titles 179/179 ; 447 blocs JSON-LD valides ; 1 882 images avec alt ; 0 doublon de title).
- Audit navigateur local : **0 erreur console, 0 exception JS, 0 requête échouée, 0 débordement horizontal, 0 mismatch lang/dir** sur 51 combinaisons (17 routes × 3 viewports).
- Production (GET uniquement) : 200 sur les pages clés FR/EN/AR promo, robots et sitemap ; 404 sur `/ar/*` non promo ; 403 sur les matchs expirés.
- Aucune fusion, aucun déploiement, aucune modification de `main` ou de la production.

## État de reprise (protocole §11.6)
- **Dernière phase active :** Phase 1 — audit général avant refonte (TERMINÉE).
- **Dernière tâche terminée :** dépôt des 10 livrables + preuves dans `reports/glm-audit/` sur la branche dédiée.
- **Tâche exacte à reprendre :** ATTENTE DE VALIDATION du rapport et du plan par l'utilisateur/ChatGPT. Aucune implémentation avant accord explicite.
- **Branche / dernier SHA :** `glm/seo-safe-technical-repair-2026-12-14` ; SHA du commit d'audit : tête de la branche après le commit de cette session (communiqué au propriétaire).
- **État CI du dernier SHA :** non déclenchée (documentation seule) — ne pas déclarer verte.
- **Routes couvertes :** inventaire complet des 179 pages exportées ; audit navigateur approfondi sur 17 routes représentatives toutes familles + contrôle 404 AR ; couverture exhaustive 179×3 prévue à l'implémentation (outil `scripts/visual-audit-all-pages.mjs`).
- **Langues et viewports inspectés :** FR, EN, AR/RTL ; 390/768/1440 px.
- **Tests réellement exécutés :** Vitest 1 099 verts, lint, tsc, build+postbuild, contrôles HTTP production, audit navigateur Playwright.
- **Défauts ou blocages ouverts :** D1 (décision produit AR), D2 (autorisation serveur), D3 (autorisation flux compact), D4/D5 (autorisation SEO technique), liste blanche promo vide (gel éditorial), U1–U7 à corriger pendant la refonte.
- **Prochaine action unique :** obtenir la validation du rapport et du plan de refonte ; ensuite, lot L0 (tokens) sur branche dédiée.
- **Autorisation merge/deploy :** NON — aucune fusion ni publication sans accord explicite distinct.

---

# MISE À JOUR — 14 DÉCEMBRE 2026 — VITRINE VIP PREMIUM

- Demande : refonte de la mise en page globale de l'espace VIP pour présenter les abonnements comme des produits premium, sans aspect blog ni surcharge visuelle.
- Inspection live de `/vip` effectuée : le contenu est déjà organisé plans → étapes → note → historique. Les trois offres avaient toutefois une hiérarchie trop faible (cartes presque identiques) et l'accent lavande dominait l'ensemble. L'historique long est constitué d'accordéons de résultats, pas de prose éditoriale.
- Refonte visuelle CSS dans `src/app/vip/VipPlans.tsx` : palette graphite/noir et bleu saphir, hero plus sobre, Diamond+ prioritaire, Gold en deuxième niveau, Découverte clairement secondaire, boutons crypto bleus contrastés, étapes compactées et note légale discrète. Ordre mobile : Diamond+, Gold, Découverte.
- Test de contrat ajouté dans `tests/vip-emblem.test.ts` pour la hiérarchie, la palette et les règles responsive.
- L'audit navigateur n'a pas pu capturer de véritables viewports 390/360 px; la partie mobile a été évaluée par DOM/CSS. Un contrôle Playwright visuel reste requis avant validation finale.
- Fichier `VipWinHistory.tsx` et section historique VIP non modifiés. Aucun flux de paiement, route, données, contenu ou métadonnée SEO protégé modifié.
- Branche `fix/vip-mobile-home-date-shells-2026-12-14`, PR #219 toujours non fusionnée et non déployée. Attendre CI et audit visuel; pas de production sans autorisation explicite.

---

# MISE À JOUR — 14 DÉCEMBRE 2026 — COULEURS ET MARCHÉS DES CARTES CONCEPT C

- Demande utilisateur précisée avec capture : la coche Oui doit rester verte, mais le symbole X et le libellé Non doivent être rouges; l'icône cible des lignes BTTS et Over 2.5 doit être rouge. Les marchés complémentaires Team Over, cartons, corners et buteur possible conservent leurs données de production et leur marqueur rouge.
- Correctif sur `PredictionCardCompact.tsx` : classe d'état explicite `cc3-side--oui/non` et attribut `data-pick`; les couleurs dépendent désormais du choix réel, plus d'un style vert partagé.
- Correctif sur `concept-c.css` : cible des marchés rouge, indicateur rouge des marchés complémentaires, bouton « Fiche du match » avec texte bleu nuit très contrasté sur fond bleu clair.
- Correctif sur `MatchCenter.tsx` : les marqueurs des marchés complémentaires sont activés dans toutes les langues, pas uniquement en arabe.
- Commits successifs : `c6337f1`, `e3b619e`, `4caafca`. PR #219 reste en brouillon, non fusionnée, non déployée. Vérifier les workflows et captures visuelles avant de déclarer le rendu validé.
- Aucun changement à l'historique VIP, aux flux/données, ni aux textes ou métadonnées SEO protégés.

---

# MISE À JOUR — 14 DÉCEMBRE 2026 — RÉGRESSION VIP MOBILE ET FILTRES HOME EN

- Branche dédiée : `fix/vip-mobile-home-date-shells-2026-12-14`, issue de `main` après la fusion de PR #218 (base `75849ceb168c3fbfefce99320f5c740c5b7bc3da`).
- Diagnostic du déploiement #218 : le transfert a utilisé `[code-only]` sans `[site-wide-cards]`. Le journal FTP confirme `renderedPages=false` et `includeRenderedPages=false`; les documents HTML localisés tels que `en/index.html` ont donc été exclus, alors que seul le shell racine FR bénéficie de l'exception. Cela explique les filtres présents dans le code de `MatchCenter` mais absents sur l'accueil EN en production.
- Le dépôt prévoit déjà le mode `[code-only] [site-wide-cards]` : publication des shells HTML/RSC différentiels et de leurs assets, tout en excluant les JSON de pronostics, les historiques et les archives. Pour corriger l'accueil EN, le prochain déploiement devra utiliser ce mode; aucun rafraîchissement de données ni prune distant.
- Contrôle navigateur live : sur desktop, la page VIP montre les trois formules, leurs boutons et l'historique VIP sans erreur visible. Le contrôle mobile n'a pas pu être effectué dans la session navigateur; ne pas déclarer le rendu mobile validé.
- Correctif responsive préparé sur `VipPlans.tsx` : le nouveau trophée utilisait `.vip-plans__motion-art`, alors que les règles mobile principales visaient encore l'ancien sélecteur `.vip-plans__emblem`. Ajout d'une grille mobile avec largeur minimale garantie au texte, trophée réduit et seuil spécifique sous 360 px. Test de contrat ajouté dans `tests/vip-emblem.test.ts`.
- Aucun code, donnée, route, ancre, comportement, affichage ni mécanisme de mise à jour de l'historique VIP n'a été touché. Aucun flux, paiement ou donnée partenaire modifié.
- CI, build et audit visuel mobile/desktop à exécuter sur le HEAD de cette branche. Pas de PR fusionnée ni de déploiement à ce stade. Toute mise en production nécessite une autorisation explicite et le marqueur `[code-only] [site-wide-cards]`; préserver toutes les données JSON et archives.
 
---

# MISE À JOUR — 14 DÉCEMBRE 2026 — CORRECTION DES CONTRATS CI

- Branche dédiée : `feat/prediction-filters-vip-visuals-2026-12-14`, PR #218 en brouillon. Dernier commit de cette correction : `33bcc4341b27c5469e76310baf35579263b804b1`.
- Trois assertions de tests devenues obsolètes ont été réalignées sur le code réellement autorisé : état vide des compétitions basé sur `visibleMatches`, absence du mode éditorial/ancienne carte forcée sur les deux routes EN, et contrôle du trophée Motion réellement présent dans le hero VIP.
- Le workflow `visual-preview.yml` n'incluait pas la branche active dans ses déclencheurs `push`. La branche a été ajoutée pour que les prochains commits déclenchent aussi l'audit visuel.
- Le paquet visuel compact possède encore un point à vérifier : une ancienne exécution a signalé une capture protégée manquante. La capture `mobile-320` existe bien dans la configuration du script d'audit; il faut examiner le manifeste frais et corriger la sélection uniquement si le nouveau run reproduit l'erreur.
- Aucun changement de logique métier, données, flux, paiements, historique VIP ou texte/métadonnée SEO protégé. Aucune fusion ni mise en production.
- CI du nouveau HEAD pas encore disponible au moment de cette note. Ne pas considérer les tests comme verts avant les nouveaux runs et la revue des captures desktop/mobile.

---

# MISE À JOUR — 14 DÉCEMBRE 2026 — CHANTIER FILTRES / CARTES / VIP

- Branche dédiée : `feat/prediction-filters-vip-visuals-2026-12-14`. PR #218 ouverte en brouillon vers `main`; aucune fusion ni mise en production à ce stade.
- Modifications de code déjà poussées : filtres de dates dans `FreePredictions`, `BttsTodayDashboard`, `MatchCenter` et `CompetitionPageContent`; affichage de toutes les lignes de marchés étendus présents dans le flux; repères rouges pour Team Over, buts, cartons et corners; contraste du bouton Fiche du match renforcé; emblème V retiré du hero VIP et remplacé par une composition trophée 3D animée avec Motion; fond de stade conservé dans `public/images/vip-stadium-hero.jpg`.
- Contrôle de périmètre : aucun fichier d'historique VIP, route API d'historique, donnée, paiement ou page SEO protégée n'a été modifié. Les textes/metadata du VIP n'ont pas été changés.
- Limites non résolues avant fusion : vérifier CI et captures mobile/desktop après remplacement du V; confirmer la disponibilité effective des sélections Team Over / buts / cartons / corners dans chaque ligne du flux (aucune sélection ne doit être inventée); le diagnostic desktop ne reproduit pas le flash V isolé signalé par l'utilisateur sur téléphone, test mobile réel encore requis.
- CI et captures visuelles sur le SHA courant : en cours au moment de cette mise à jour. Ne pas fusionner ni déployer tant que les contrôles requis ne sont pas verts et les points ci-dessus traités.
- GSC Windsor.ai, propriété `sc-domain:bttspredict.com`, extraction disponible du 7 au 12 décembre 2026 : 1 002 clics / 7 659 impressions; page EN BTTS + Over 2.5 : 368 clics / 1 319 impressions / position 3,90; page EN accueil : 443 clics / 4 186 impressions. Ces données servent à la priorisation, sans aucune modification SEO des pages protégées.

---

# MISE À JOUR COURANTE — 14 DÉCEMBRE 2026 — PR #214

- Dépôt : `prophete221/bttspredict`. Branche dédiée : `design/concept-c-universal-implementation-2026-12-14`.
- HEAD vérifié : `8311e2df46a679d8bcdd4b81caaa0abd0b7c7943`. PR #214 ouverte, non fusionnée. `main` reste sur `8ad9ab51599f64f4fa073386f90342f99d36c9a9`.
- CI build/checks : run `49251574620`, succès. Tests applicatifs, gardes narrative, ESLint, TypeScript et export statique réussis. Les étapes de déploiement, VIP privé et routage sont ignorées dans ce run PR.
- Audit visuel : run `49251574603`, succès. 178 routes × 6 viewports = 1 068 captures, 108 planches de contact, 0 échec de capture. Manifeste inspecté : `/politique-confidentialite` ne déborde pas à 320 ou 360 px (ni aux quatre autres viewports). La vérification de clic depuis l'accueil confirme `/vip#historique-vip`, cible présente et visible.
- Les captures compactes des pages protégées et les planches de contact ont été téléchargées et inspectées. Les mesures de débordement du manifeste sont toutes négatives pour les routes contrôlées. Cela ne remplace pas une revue qualitative détaillée de chaque capture pleine résolution.
- Contrôle SEO : le log de build indique 179 pages HTML et 176 meta descriptions présentes. Le script `scripts/verify-seo.mjs` ne liste pas les chemins sans description : les trois routes restent à identifier. Ne pas modifier les pages SEO protégées.
- Affichage des pronostics : le gate CSS `.mc3d` a été retiré de MatchCenter et les cartes sont conçues pour apparaître immédiatement. Les captures montrent 13 cartes sur `/btts/predictions/today` et 29 sur l'accueil, mais le manifeste ne mesure pas le délai entre navigation et premier rendu de pronostic. Mesure runtime dédiée encore requise.
- Aucun merge, aucun déploiement, aucune modification de production. Ne pas déclarer la mission terminée avant identification des trois routes sans description et mesure du délai d'apparition.
- Prochaine étape : ajouter une mesure Playwright du premier pronostic visible sur mobile 390 px et desktop 1440 px; identifier les trois HTML sans description à partir de l'export exact; puis relancer les contrôles sur tout nouveau SHA.

---

# Progression de la refonte professionnelle globale — BTTSPredict

> **ÉTAT COURANT — 12 DÉCEMBRE 2026 — CORRECTION RTL ET VALIDATION ÉLARGIE**
>
> - Dépôt : `prophete221/bttspredict`. Branche de travail exclusive : `visual/refonte-finale-2026-12-12`. Base de cette tranche : commit publié `0cb63a4171bf1228eb6dfcd26527072bc3e99561`; le SHA distant de `main` vérifié avant les corrections était `710ab07dff31da3f9b8264a7d349109946fe38f2`.
> - Défaut HTML confirmé : avant correction, les exports `/en` et `/ar/...` déclaraient `<html lang="fr">`; la page arabe n'avait pas de `dir="rtl"` sur `<html>`, même si son conteneur localisé portait déjà `lang="ar" dir="rtl"`. Le correctif existant `scripts/fix-html-lang.mjs` est maintenant exécuté par le `postbuild` standard. Le build a corrigé 83 fichiers EN et 5 fichiers AR; l'export racine FR reste inchangé.
> - La sortie HTML réellement vérifiée déclare désormais `<html lang="en">` pour `/en` et `<html lang="ar" dir="rtl">` pour les pages arabes. Le script ne réécrit que `lang` et `dir`; textes, traductions, canonical, métadonnées et JSON-LD restent inchangés.
> - L'audit Playwright a visité 35 routes importantes × 3 viewports (390×844, 768×1024, 1440×900), soit 105 captures. HTTP : 105/105 en 200; débordement horizontal : 0; langue attendue et RTL arabe : 0 mismatch; exceptions JavaScript : 0. Les clics depuis l'accueil vers l'ancre d'historique VIP et depuis les cartes BTTS vers les détails de match ont été exercés.
> - **Limite Playwright à conserver visible** : le processus s'est terminé avec le code 1, car 392 chargements de logos et 392 requêtes échouent tous avec `net::ERR_NAME_NOT_RESOLVED` sur `a.espncdn.com`. Les URL proviennent des champs de logos de données publiques; la console fournit l'URL de l'image et une ligne 0, sans fichier JavaScript. Un `curl` indépendant confirme que ce conteneur ne résout pas ce domaine. Les mêmes erreurs étaient déjà présentes dans l'audit baseline avant les corrections; elles ne sont ni filtrées ni attribuées à la refonte.
> - Sorties complètes conservées dans `visual-audit/` et `captures/verification-2026-12-12/`. La couverture arabe réellement exportée et testée se limite aux 5 pages promotionnelles présentes dans `out/`; aucune page match AR n'est générée dans cet export. La liste exacte des routes et les erreurs par viewport figurent dans `visual-audit/manifest.json`.
> - Les contrôles Vitest, ESLint, TypeScript, Python et postbuild ont réussi. Le build de production Next.js a été lancé directement avec `next build --webpack`, puis le `postbuild` a été exécuté séparément afin d'éviter le `prebuild` qui aurait modifié la date générée des pages promotionnelles.
>
> **Référence de reprise courante** : continuer exclusivement sur `visual/refonte-finale-2026-12-12`. Le bloc ci-dessous est l'historique des sessions précédentes; ses mentions de branche active ou d'absence de publication décrivent leur date, pas l'état courant. Aucun merge ni déploiement n'est autorisé.
---

## 0. Contenu existant repris (préservé)

Le fichier n'existait pas sur la branche cible. Une version existe sur `fix/partner-code-attribution` (commit `ed20cf69`), ajoutée par `8867dc0b`. Son contenu valide est conservé ci-dessous, avant d'être complété par l'audit de la branche cible.

### 0.1 Version d'origine (branche `fix/partner-code-attribution`)

> ## État
> Les changements de refonte sont poussés uniquement sur `fix/partner-code-attribution`, basée sur le commit `81e5d3789f702707d84c67faf662f0b58d7c4724`. Les modes de fichiers d'origine sont conservés. Aucune Pull Request n'a été fusionnée ; `main` et la production n'ont pas été touchés. Le SHA final et le résultat du contrôle Vercel Preview sont communiqués avec la livraison.
>
> ## Travail effectué
> - Refonte du popup cadeau en panneau illustré, sobre et responsive. Les actions Linebet et 1xBet sont séparées visuellement, avec les codes confirmés `VISION221` et `vipbtts`, un bouton de fermeture accessible et une composition adaptée au français, à l'anglais et à l'arabe/RTL.
> - Création d'une navigation de marchés réutilisable et traduite, intégrée à l'accueil et aux principales portes d'entrée des pronostics. Les pages BTTS, Over 2,5, score exact, marché combiné, demain et l'analyse de match sont reliées entre elles.
> - Recomposition des héros, filtres, cartes et appels à l'action sur les pages du jour, le score exact, le marché combiné, le guide BTTS et les deux pages statistiques.
> - Ajout de la page BTTS demain en anglais et en arabe. Son texte précise que les matchs apparaissent au fur et à mesure de la publication des données ; il ne promet pas de filtre de date qui ne serait pas disponible.
> - Les flux de données, filtres de matchs, calculs, liens affiliés, événements de suivi et statuts de résultats existants sont conservés. Les tableaux statistiques continuent d'afficher « Données en préparation » plutôt que des taux inventés.
>
> ## Contrôle et validation
> - Build Next.js réussi ; les 892 pages statiques ont été générées, dont les nouvelles routes EN/AR de BTTS demain.
> - `npx tsc --noEmit` réussi.
> - Tests : 203 réussis sur 29 fichiers.
> - ESLint : aucune erreur ; 4 avertissements `no-location-assign-relative-destination` dans `MobileTabBar.tsx` et `StickyVipBandeau.tsx`.
> - Contrôle visuel automatisé : 48 captures de pages en FR/EN/AR (1440×950 et 375×812) et 6 captures du popup (desktop et 320×568). Toutes les pages contrôlées répondent en 200, sans débordement horizontal ni erreur de console ; le bouton de fermeture du popup fonctionne dans les trois langues. Les planches de contact et captures individuelles sont remises séparément pour revue.
> - `git diff --check` sans erreur.
>
> ## Contrôle du Preview
> Après le dernier push, vérifier que Vercel a créé un déploiement de type Preview pour le SHA final, qu'il est prêt, et que le SHA associé au déploiement correspond exactement au dernier commit de `fix/partner-code-attribution`. Communiquer le SHA complet, le lien direct du Preview et son état dans le retour à l'utilisateur.

### 0.2 Ce qui reste valable sur la branche cible

| Affirmation d'origine | Vérifié sur `redesign/professional-global-2026-11-03` |
|---|---|
| Popup cadeau refondu (3 langues, actions séparées) | Présent : `src/components/bttsbet/GiftPopup.tsx`, monté dans `src/app/layout.tsx`. |
| Navigation de marchés réutilisable | Présente : `src/components/bttsbet/LocalizedCombinedPredictionsClient.tsx` + liens croisés sur les pages du jour. |
| Page BTTS demain EN/AR | Présente : `src/app/[locale]/btts/predictions/today/page.tsx` et `src/app/btts/predictions/tomorrow/page.tsx`. |
| Aucun taux inventé (état « Données en préparation ») | Toujours appliqué ; les tests `no-invented-data` et `results-integrity` le contrôlent. |
| Build et TypeScript verts | Confirmé sur cette branche (voir §8). |
| Mention « Vercel Preview » | **Obsolète ici** : la production BTTSPredict est un export statique Next.js déployé par FTP vers LWS (`.github/workflows/deploy.yml`, `scripts/ftp-diff.mjs`). Aucun Preview Vercel n'est produit par ce dépôt ; il ne faut pas le promettre à nouveau. |

---

## 1. Inventaire des routes

### 1.1 Volumétrie réelle (mesurée sur le build de cette branche)

- **931 fichiers HTML générés** dans `out/` (build `npm run build`, exit 0).
- **864 pages match** = 288 matchs × 3 langues (`src/app/match/[slug]/page.tsx` + `src/app/[locale]/match/[slug]/page.tsx`).
- **67 pages éditoriales hors match** : 31 à la racine (FR, plus `en.html`, `ar.html`, `404`) + 18 EN + 18 AR.
- **61 URL dans `sitemap.xml`** (les pages match n'y figurent pas).
- **Poids total de `out/`** : 303 Mo ; les pages clés pèsent 48 Ko à 132 Ko de HTML brut.

### 1.2 Routes éditoriales FR (racine = FR, sans préfixe)

| Route | Fichier source | Clics 28 j | Impr. 28 j | CTR | Pos. | Mots | Hreflang |
|---|---|---:|---:|---:|---:|---:|---|
| `/` | `src/app/page.tsx` | 96 | 798 | 12,03 % | 7,54 | 673 | 4 |
| `/btts/predictions/today` | `src/app/btts/predictions/today/page.tsx` | 23 | 187 | 12,30 % | 28,76 | 434 | 4 |
| `/btts/predictions/tomorrow` | `src/app/btts/predictions/tomorrow/page.tsx` | 12 | 297 | 4,04 % | 45,46 | 1 320 | 0 |
| `/over-2-5/predictions/today` | `src/app/over-2-5/predictions/today/page.tsx` | 16 | 127 | 12,60 % | 33,20 | 1 343 | 4 |
| `/btts-and-over-2-5-predictions-today` | idem | 36 | 291 | 12,37 % | 53,93 | 1 373 | 0 |
| `/ai-correct-score-predictions` | `src/app/ai-correct-score-predictions/page.tsx` (+ `layout.tsx`) | 5 | 22 | 22,73 % | 61,64 | 524 | 4 |
| `/resultats-verifies` | idem | 2 | 18 | 11,11 % | 12,00 | 2 528 | 0 |
| `/historique` | idem | 0 | 14 | 0 % | 10,79 | 1 184 | 0 |
| `/methodologie` | idem | 0 | 11 | 0 % | 23,91 | 2 014 | 0 |
| `/statistiques` | idem | 0 | 3 | 0 % | 5,33 | 311 | 0 |
| `/btts/statistics` | idem | 1 | 6 | 16,67 % | 46,67 | 1 462 | 0 |
| `/over-2-5/statistics` | idem | 10 | 59 | 16,95 % | 43,37 | 495 | 0 |
| `/vip` | `src/app/vip/page.tsx` | 1 | 6 | 16,67 % | 3,50 | 1 061 | 0 |
| `/btts-c-est-quoi` | idem | 0 | 22 | 0 % | 15,00 | 618 | 0 |
| `/code-promo-linebet-senegal` | idem | 0 | 205 | 0 % | 16,46 | 770 | 4 |
| `/code-promo-1xbet` | idem | — | — | — | — | 702 | 4 |
| `/code-promo-melbet` | idem | — | — | — | — | 702 | 4 |
| `/bonus-888starz` | idem | 0 | 23 | 0 % | 10,17 | 632 | 4 |
| `/bonus-888starz-btts221` | idem | — | — | — | — | 650 | 4 |
| `/pronostics` | `src/app/pronostics/page.tsx` | — | — | — | — | 434 | 0 |
| `/prediction-aviator` | idem | — | — | — | — | 510 | 0 |
| `/linebet-promo-code` | idem (301 → `/code-promo-linebet-senegal`) | — | — | — | — | 45 | 0 |
| `/cgu`, `/mentions-legales`, `/politique-confidentialite`, `/jouer-responsable` | idem | 0 | 2 / 2 / — / — | 0 % | 3–4,5 | 858–1 823 | 0 |
| `/match/[slug]` | `src/app/match/[slug]/page.tsx` | 7 | 376 (112 URL) | 1,86 % | variable | ~700 | 0 |

`—` = page absente du top des pages de l'export GSC (donc sous le seuil de la table, pas nécessairement zéro).

### 1.3 Routes localisées (EN / AR)

18 pages EN (`/en/...`) et 18 pages AR (`/ar/...`) via `src/app/[locale]/…`, plus `/en` et `/ar` (accueil). Les 21 chemins de `src/app/sitemap.ts` sont dupliqués en EN et AR ; `/btts/predictions/tomorrow`, `/btts/statistics`, `/over-2-5/statistics`, `/btts-c-est-quoi` et `/prediction-aviator` restent FR uniquement.

| Route EN | Clics 28 j | Impr. 28 j | CTR | Pos. | Mots | Hreflang |
|---|---:|---:|---:|---:|---:|---|
| `/en` | 281 | 3 070 | 9,15 % | 26,22 | 491 | 4 |
| `/en/btts-and-over-2-5-predictions-today` | 333 | 1 947 | 17,10 % | 10,08 | 1 226 | **0** |
| `/en/over-2-5/predictions/today` | 279 | 2 621 | 10,64 % | 19,89 | 1 158 | 4 |
| `/en/ai-correct-score-predictions` | 10 | 36 | 27,78 % | 22,25 | 367 | 4 |
| `/en/btts/predictions/today` | 7 | 93 | 7,53 % | 59,73 | 301 | 4 |
| `/en/statistiques` | 1 | 1 | 100 % | 98,00 | 186 | 0 |
| `/en/resultats-verifies` | 0 | 5 | 0 % | 4,40 | 2 382 | 0 |
| `/en/vip` | 0 | 4 | 0 % | 2,50 | 854 | 0 |
| `/ar` | 1 | 6 | 16,67 % | 2,83 | 447 | 4 |
| `/ar/ai-correct-score-predictions` | 1 | 6 | 16,67 % | 4,50 | 328 | 4 |
| `/ar/btts/predictions/today` | 0 | 4 | 0 % | 3,75 | 273 | 4 |

Toutes les autres pages AR/EN ne figurent pas dans l'export (moins de une impression sur 28 jours).

### 1.4 Routes techniques (à ne pas casser)

| Élément | Rôle | Garde-fou |
|---|---|---|
| `/predictions.json` (`src/app/predictions.json/route.ts`) | Flux public consommé par les widgets client | Ne pas renommer ni changer le schéma |
| `/sitemap.xml` (`src/app/sitemap.ts`) | 61 URL + hreflang | Fichier **gelé par test** (`tests/seo-preservation.test.ts`) |
| `/robots.txt` (`public/robots.txt`) | Autorise bots + crawlers IA, bloque `/api/` et `/admin` | Fichier **gelé par test** |
| `/predictions-archive/*.json` + `/predictions-archive/index.html` | Archives quotidiennes ; l'index est déjà `noindex, follow` | Conserver le `noindex` |
| `404.html` + règles `.htaccess` | Redirections 301 legacy (`/linebet-promo-code`, `/over-2-5`, `/correct-score-predictions`, `/blog`, etc.) | Toute URL refondue doit rester servie par une règle existante |
| `_headers`, `sw.js`, `manifest.json` | En-têtes de sécurité, PWA | Ne pas dégrader la CSP |

### 1.5 Fonctionnalités et intégrations à préserver (aucune suppression autorisée)

| Intégration | Emplacement | Statut vérifié |
|---|---|---|
| Authentification + Firebase | `src/contexts/AuthContext.jsx` (importé via `LegacyCredentialCleanup` / VIP), paquet `firebase@12.15.0` | Présent ; **aucun import Firebase ailleurs dans `src/`** sur cette branche (seul `AuthContext.jsx` est en `.jsx`, non couvert par les scans `.ts/.tsx`). À vérifier avant toute modification de l'arbre `contexts/`. |
| Suivi analytics GA4 | `src/components/bttsbet/AnalyticsLoader.tsx`, `NEXT_PUBLIC_GA_ID`, CSP dans `public/.htaccess` | Chargé après consentement (`CookieConsent`) |
| Suivi d'affiliation | `src/lib/affiliateTracking.ts` (canal unique `gtag`) + `MatchViewTracker.tsx` | Ne pas modifier les noms d'événements |
| Liens affiliés | `src/lib/constants.ts` → `AFFILIATE` (1xbet, Melbet, Linebet, 888starz) avec `rel="sponsored nofollow"` | Ne pas toucher aux URL ni à la casse des codes (`Vipbtts`, `Bttswin`, `VISION221`, `btts221`) |
| Codes promo / modales VIP | `VipUnlockModal.tsx`, `PromoVip.tsx`, `GiftPopup.tsx`, `StickyVipBandeau.tsx` | Logique de déverrouillage à conserver |
| Données et calculs | `public/predictions.json`, `public/win-history.json`, `src/lib/predictions.ts`, `predictionQuality.ts`, `vipPredictions.ts` | Lecture seule côté design |
| JSON-LD | `src/lib/seoSchemas.ts` (gelé) + JSON-LD inline dans `src/app/page.tsx` | Conserver FAQPage / WebSite / Organization |
| i18n | `src/lib/i18n.ts` (gelé) + `i18n-extras.ts` + `LanguageSwitcher.tsx` | Aucun texte en dur nouveau |

---

## 2. État mesuré des métadonnées et de l'internationalisation

Contrôle automatisé des 930 pages HTML exportées (404 exclue) :

| Contrôle | Résultat mesuré | Lecture |
|---|---|---|
| `<title>` présent | 930 / 930 | OK |
| Meta description présente | 929 / 930 (seule absente : `/predictions-archive/`, déjà `noindex`) | OK |
| Canonical présent | 929 / 930 | OK |
| `<h1>` présent | 927 / 930 | Manquant sur `/statistiques`, `/en/statistiques`, `/ar/statistiques` |
| `<h1>` multiples | 0 | OK |
| Titles > 60 caractères | 53 pages (9 hors match : pages promo et AR) | Cosmétique, titres gelés par test pour certaines pages |
| Descriptions > 160 caractères | 1 (`/statistiques`, 187 car.) | À corriger sans toucher au contenu classé |
| `<html lang>` | **`fr` sur 930 / 930 pages**, y compris `/en` et `/ar` | **Risque réel** : le `lang` est corrigé côté client par un script inline du `RootLayout` |
| `hreflang` on-page | **26 / 930 pages seulement** | Absent sur `/en/btts-and-over-2-5-predictions-today` (1ʳᵉ page du site) et sur sa jumelle FR |
| Canonical ≠ URL | 69 cas : encodage des accents (équivalent), `/pronostics` → `/btts/predictions/today`, `/linebet-promo-code` → `/code-promo-linebet-senegal`, `404` → `/` | Volontaire et documenté, sauf l'encodage à normaliser un jour |
| Titres dupliqués | 2 paires : (`/pronostics`, `/btts/predictions/today`) et (`/ar/bonus-888starz`, `/ar/bonus-888starz-btts221`) | La première paire est un alias canonicalisé |
| `noindex` | 2 pages (`/predictions-archive/`, `_not-found`) | OK |
| Liens internes EN cassés | 0 | OK |

**Tests de gel SEO à respecter impérativement** (`tests/seo-preservation.test.ts`) : hachage octet par octet de `src/lib/i18n.ts`, `src/lib/seoSchemas.ts`, `src/app/sitemap.ts`, `public/robots.txt`, `scripts/submit-indexnow.mjs`, et hachage des blocs `metadata`/`generateMetadata` de `src/app/layout.tsx`, `src/app/match/[slug]/page.tsx`, `src/app/methodologie/page.tsx`. Toute refonte visuelle doit passer ces 8 tests sans mise à jour de hash.

---

## 3. Données Google Search Console réellement disponibles

Source : export fourni par le propriétaire, `bttspredict.com-Performance-on-Search-2026-11-02(2).zip`, téléchargé le 2 novembre 2026. Filtre déclaré dans `Filtres.csv` : **« Type de recherche : Web (textuel) » / « Date : Les 28 derniers jours »**.

| Jeu de données | Contenu réel | Couverture |
|---|---|---|
| `Graphique.csv` | 28 lignes quotidiennes | **2026-10-04 → 2026-10-31** |
| `Pages.csv` | 147 URL | Agrégat 28 jours (pas de ventilation par jour) |
| `Requêtes.csv` | 293 requêtes | Agrégat 28 jours |
| `Pays.csv` | 153 pays | Agrégat 28 jours |
| `Appareils.csv` | 3 lignes | Agrégat 28 jours |
| `Apparence dans les résultats de recherche.csv` | en-tête seul | Vide |

### 3.1 Le 31 octobre 2026, seule la vue site est disponible

| Métrique du 31/10/2026 | Valeur |
|---|---:|
| Clics | **110** |
| Impressions | **807** |
| CTR | **13,63 %** |
| Position moyenne | **11,1** |

Comparaison mesurée : moyenne des 27 autres jours = 35,9 clics et 320,6 impressions par jour ; le 31 octobre représente donc environ **3,1× la moyenne quotidienne de clics** de la période. Les 7 derniers jours (25–31/10, 472 clics / 4 030 impressions) sont en hausse de **+26 % de clics** par rapport aux 7 jours précédents (18–24/10, 374 clics / 3 335 impressions).

**Ce que l'export ne permet pas** : aucune ventilation par page, par requête, par pays ou par appareil pour la seule journée du 31 octobre. Les chiffres par page et par requête utilisés dans ce document sont des **cumuls 4–31 octobre**, et sont signalés comme tels.

### 3.2 Totaux de la période (28 jours)

- Série quotidienne : **1 080 clics / 9 462 impressions**.
- Somme de la table `Pages.csv` : **1 124 clics / 10 311 impressions** ; somme de `Requêtes.csv` : 599 clics / 5 907 impressions (les requêtes anonymisées et les requêtes non listées expliquent l'écart habituel ; l'écart pages ↔ série quotidienne, lui, n'est pas expliqué par l'export et n'a pas été forcé).

### 3.3 Répartition par langue (somme des URL, 28 jours)

| Langue | Clics | Impressions | Part des clics |
|---|---:|---:|---:|
| EN (`/en/...`) | 913 | 8 011 | 81,2 % |
| FR (racine) | 209 | 2 253 | 18,6 % || AR (`/ar/...`) | 2 | 47 | 0,2 % |

### 3.4 Appareils (28 jours)

| Appareil | Clics | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| Mobile | 974 | 6 854 | 14,21 % | 14,24 |
| Ordinateur | 88 | 2 517 | 3,50 % | 31,87 |
| Tablette | 18 | 91 | 19,78 % | 12,59 |

**90,2 % des clics viennent du mobile** : la refonte doit rester mobile-first et ne peut pas dégrader le rendu 375 px.

### 3.5 Pays (28 jours, top 8)

Kenya 198 clics · Nigeria 128 · Afrique du Sud 61 · Côte d'Ivoire 49 · Ouganda 44 · Cameroun 38 · RD Congo 30 · Zimbabwe 23. À noter : Royaume-Uni 15 clics pour 638 impressions (CTR 2,35 %, position 40,07) et États-Unis 2 clics pour 270 impressions (0,74 %) — gros volumes d'impressions, quasi aucun clic. Sénégal : 15 clics / 241 impressions (6,22 %, position 14,02), alors que le site est édité en français depuis Dakar.

---

## 4. Pages protégées

Règle : **aucune modification d'URL, de canonical, de redirection, de title/description, de H1 principal ni de contenu éditorial classé** sur ces pages sans justification chiffrée et validation explicite du propriétaire.

| Page | Pourquoi elle est protégée (données 28 j) | Ce qui peut évoluer sans risque |
|---|---|---|
| `/en/btts-and-over-2-5-predictions-today` | **1ʳᵉ page du site** : 333 clics, 1 947 impressions, CTR 17,10 %, position 10,08. Meilleur CTR des pages à volume. | Habillage visuel uniquement (conteneur, espacements, cartes), ordre des blocs **au-dessus** du contenu classé inchangé, title/description intacts |
| `/en` | 281 clics, 3 070 impressions — la plus forte exposition du site, position 26,22 donc la plus fragile : c'est la page à **améliorer sans casser**. | Design, densité de liens internes, vitesse |
| `/en/over-2-5/predictions/today` | 279 clics, 2 621 impressions, CTR 10,64 %, position 19,89. | Design et lisibilité des tableaux |
| `/` | 96 clics, 798 impressions, **position 7,54 (meilleure position du site)**, CTR 12,03 %. | Design ; le title/description sont déjà validés par `checkSeo()` |
| `/en/ai-correct-score-predictions` | 10 clics seulement mais CTR 27,78 % et position 22,25 : page à fort potentiel, à ne pas dégrader. | Design, maillage interne |

**Gels techniques complémentaires** : `src/lib/i18n.ts`, `src/lib/seoSchemas.ts`, `src/app/sitemap.ts`, `public/robots.txt`, `scripts/submit-indexnow.mjs` (hachés), ainsi que les blocs `metadata` de `src/app/layout.tsx`, `src/app/match/[slug]/page.tsx` et `src/app/methodologie/page.tsx`.

**Ce qui n'est jamais touché** : les 301 de `public/.htaccess`, les URL existantes, le flux `/predictions.json`, les identifiants GA4/affiliation, la logique Firebase/auth, les données `predictions.json` / `win-history.json`, la CSP.

---

## 5. Risques SEO constatés (mesurés, pas supposés)

| # | Risque | Preuve | Gravité | Traitement proposé |
|---|---|---|---|---|
| R1 | `lang="fr"` sur les 930 pages, y compris `/en` et `/ar` | Audit HTML : 930/930 `lang="fr"` ; correction uniquement par script client | Élevée | Phase 1 : passer `lang`/`dir` côté serveur dans `src/app/[locale]/layout.tsx` — mais le `<html>` est dans `src/app/layout.tsx` (fichier au `metadata` gelé). Nécessite une décision explicite (le hash porte sur les blocs `metadata`, pas sur le JSX `<html>`, à vérifier avant modification). |
| R2 | `hreflang` absent sur 904 pages, dont la page n°1 | 26/930 pages avec `<link rel="alternate" hreflang>` | Élevée | Phase 1 : ajouter `alternates.languages` aux pages à trafic (EN/FR jumelles) sans toucher aux titles |
| R3 | Pages match supprimées après quelques jours → 404 sur des URL indexées | 2 URL de l'export testées renvoient 404 (`…2026-10-10`, `…2026-09-12`) alors que 112 URL match totalisent 376 impressions ; `scripts/prune-archives.mjs` ne conserve que 90 archives | Moyenne | Phase 1 : conserver une page « match terminé » (200) ou rediriger vers l'archive, sans changer la génération des données |
| R4 | Aucune page match dans le sitemap | 61 URL, 0 `/match/` | Faible/Moyenne | Ne rien changer sans mesure : les matchs sont éphémères |
| R5 | Trois pages sans `<h1>` | `/statistiques`, `/en/statistiques`, `/ar/statistiques` | Moyenne | Phase 1 : ajouter un H1 visible, contenu inchangé |
| R6 | Description de 187 caractères sur `/statistiques` (tronquée en SERP) | Audit HTML | Faible | Phase 1, avec validation (page peu trafic : 3 impressions) |
| R7 | Titres > 60 caractères (9 pages hors match : promo 1xbet/Melbet/888starz, AR) | Audit HTML | Faible | Phase 3, après accord : ce sont des pages à 0 clic |
| R8 | `Canonical` non encodé/encodé sur les slugs accentués (69 cas) | Audit HTML | Faible | À normaliser un jour ; aucun impact mesuré aujourd'hui |
| R9 | CTR très faible sur les requêtes tête (`btts predictions` 5,26 % à la position 25,52 ; `btts predictions today` 4,44 % à 30,32) | `Requêtes.csv` | Élevée (opportunité) | Phase 2 : travail éditorial sur la page d'accueil EN et les pages du jour EN, pas sur le design seul |
| R10 | `/en/over-2-5/statistics` renvoie 404 (route inexistante) | Test HTTP : 404 | Faible | Aucun lien interne n'y pointe (vérifié : 0 lien cassé). Laisser tel quel ou créer la route en phase 3 |
| R11 | « Vercel Preview » de la note d'origine n'existe pas pour ce dépôt | `.github/workflows/deploy.yml` (FTP LWS) | — (documentation) | Corrigé au §0.2 |

---

## 6. Pages sans trafic : diagnostic

### 6.1 Pages éditoriales à zéro clic (cumul 28 jours)

| Page | Impressions | Position | Diagnostic réel |
|---|---:|---:|---|
| `/code-promo-linebet-senegal` | **205** | 16,46 | **CTR 0 % avec de vraies impressions** : le problème n'est ni l'indexation ni le contenu, mais la position (page 2) et l'intention. La requête `code promo linebet` pèse 138 impressions à elle seule, à la position 18,66, pour 0 clic. Le titre ne promet pas le code, et la SERP est squattée par la marque elle-même. |
| `/bonus-888starz` | 23 | 10,17 | Position 10 = bas de première page, 0 clic : **problème de titre/description et d'intention** (« bonus » vs « code promo »), pas de contenu (632 mots). |
| `/btts-c-est-quoi` | 22 | 15,00 | Page informative correctement fournie (618 mots) mais **position page 2** : problème de position, pas de contenu. |
| `/historique` | 14 | 10,79 | **Position limite (10,79) + CTR 0** : le snippet ne donne pas de raison de cliquer (pas de chiffre dans le title). |
| `/methodologie` | 11 | 23,91 | **Position trop faible** pour espérer des clics ; page pourtant riche (2 014 mots). Metadata quasi gelée par test. |
| `/statistiques` | 3 | 5,33 | **Absence de demande**, pas un problème de CTR : 3 impressions seulement malgré la position 5. S'y ajoutent un H1 manquant et une description tronquée. |
| `/en/statistiques` | 1 | 98,00 | **Quasi inexistante dans l'index** : 1 impression, position 98, 186 mots, pas de H1. C'est un problème de contenu/indexation, pas de design. |
| `/en/vip` | 4 | 2,50 | **Position excellente, volume nul** : requêtes de marque uniquement. Aucune action SEO à mener. |
| `/vip` | 6 | 3,50 | Idem : la demande « VIP » est une demande de marque, pas une demande de recherche. |
| Pages AR (18) | 47 au total | — | **Absence de marché** : 2 clics en 28 jours sur toute la langue arabe. Ne pas investir en SEO AR avant d'avoir un signal. |

### 6.2 Pages match (112 URL dans l'export)

376 impressions cumulées, **7 clics**, positions souvent entre 1 et 10, et **0 clic sur la majorité** malgré de bonnes positions : ce sont des requêtes « équipe A vs équipe B » à très faible volume, souvent satisfaites sans clic (score déjà affiché). Le vrai problème n'est pas le design : **ces URL disparaissent** (404 constaté sur deux d'entre elles), ce qui détruit le signal accumulé.

### 6.3 Cannibalisation

- `/pronostics` et `/btts/predictions/today` partagent **le même title** ; `/pronostics` est canonicalisé vers la page du jour, donc la cannibalisation est neutralisée — mais le doublon de title subsiste.
- Aucune autre cannibalisation mesurable dans l'export (pas de paire d'URL se disputant la même requête de manière visible). La vraie tension est **FR vs EN** : la page combinée FR est à la position 53,93 quand sa version EN est à 10,08 — ce n'est pas de la cannibalisation, c'est un déficit de pertinence/volume sur les requêtes françaises.

---

## 7. Tâches de refonte

### Phase 0 — Audit (terminée)

- [x] Inventaire des routes, composants, métadonnées, traductions, fonctionnalités
- [x] Analyse de l'export GSC (28 jours + journée du 31/10)
- [x] Identification des pages protégées et des pages sans trafic
- [x] Build, tests, lint, TypeScript de référence
- [x] Documentation (`DESIGN_REFACTOR_PROGRESS.md`, `SEO_AUDIT_BTTSPREDICT_2026-11-03.md`)

### Phase 1 — Corrections SEO sûres (à valider avant exécution)

1. `lang`/`dir` corrects côté serveur pour `/en` et `/ar` (R1).
2. `hreflang` sur les pages à trafic, en commençant par `/en/btts-and-over-2-5-predictions-today` et `/btts-and-over-2-5-predictions-today` (R2).
3. H1 manquants sur les trois pages statistiques, sans changer le contenu (R5).
4. Politique de rétention des pages match : conserver une page 200 ou rediriger (R3).
5. Normalisation canonique des slugs accentués (R8, non bloquant).

### Phase 2 — Refonte visuelle progressive (après validation)

Ordre imposé par les données, du plus sûr au plus sensible :

1. **Pages hors trafic d'abord** : `/cgu`, `/mentions-legales`, `/politique-confidentialite`, `/jouer-responsable`, `/statistiques`, `/methodologie` — aucun clic à perdre.
2. **Pages match** : design uniquement, aucune URL modifiée.
3. **Pages promo** (1xbet, Melbet, Linebet, 888starz) : attention, `/code-promo-linebet-senegal` a 205 impressions à défendre ; design seulement, titles intacts en attendant la phase 2 éditoriale.
4. **Pages du jour FR** : design + lisibilité des tableaux.
5. **Pages protégées EN** (`/en`, `/en/btts-and-over-2-5-predictions-today`, `/en/over-2-5/predictions/today`, `/en/ai-correct-score-predictions`) **en dernier**, avec capture avant/après et contrôle des métadonnées au diff.
6. **Accueil FR `/`** : dernier lot, position 7,54 à ne pas perdre.

### Phase 3 — Design system

- `src/app/globals.css` fait **8 114 lignes** avec 12 occurrences de `.page-design` : consolidation en jetons (couleurs, espacements, typographie) sans renommer les classes utilisées par les 65 composants de `src/components/bttsbet/`.
- Header/footer/navigation : un seul composant par rôle, pas de duplication FR/EN/AR.
- Aucune nouvelle dépendance UI.

---

## 8. Tests et vérifications de référence

Mesuré sur `71cf295e` + documentation, le 3 novembre 2026 :

| Vérification | Résultat |
|---|---|
| `npm run build` | **Succès** — 932 entrées de routes, 931 fichiers HTML, exit 0 |
| `npm test` | **203 tests réussis / 29 fichiers**, exit 0 |
| `npx tsc --noEmit` | **Succès**, exit 0 |
| `npm run lint` | **Aucune erreur, aucun avertissement** (contrairement aux 4 avertissements notés sur `fix/…`) |
| Tests de gel SEO | 8/8 verts (`tests/seo-preservation.test.ts`) |
| Liens internes EN cassés | 0 |
| Poids de `out/` | 303 Mo |

**Checklist à repasser après chaque lot visuel :**

- [ ] `npm run build` vert, nombre de pages HTML ≥ 931
- [ ] `npm test` : 203 tests verts, dont les 8 de `seo-preservation` **sans mise à jour de hash**
- [ ] `npx tsc --noEmit` et `npm run lint` propres
- [ ] Diff des balises `<title>`, `<meta name="description">`, `<link rel="canonical">`, `hreflang`, `lang` sur les 5 pages protégées : **aucun changement non validé**
- [ ] `public/.htaccess` inchangé (301 legacy)
- [ ] Aucune URL ajoutée/supprimée dans `src/app/**/page.tsx`
- [ ] Contrôle visuel 375 px et 1440 px, FR + EN + AR (RTL)
- [ ] Aucun lien affilié, code promo, event GA4 ou logique VIP modifié
- [ ] Aucun `git push` sur `main`, aucun merge

---

## 9. Journal

| Date | Action | Résultat |
|---|---|---|
| 2026-11-03 | Création du worktree séparé sur `redesign/professional-global-2026-11-03` (`71cf295e`) | OK, branche `fix/…` intacte |
| 2026-11-03 | Audit HTML des 930 pages exportées | 5 risques mesurés (R1, R2, R5, R6, R7) |
| 2026-11-03 | Analyse de l'export GSC fourni (28 j, 04→31/10) | 1 080 clics / 9 462 impressions ; 31/10 = 110 clics, 807 impr., 13,63 %, pos. 11,1 |
| 2026-11-03 | Build, tests, lint, tsc de référence | Tous verts |
| 2026-11-03 | Rédaction des documents d'audit | **Aucune modification visuelle effectuée** |


---

## 10. Mise à jour de la feuille de route — périmètre global confirmé le 10 décembre 2026

### Décision explicite du propriétaire

La refonte n'est **pas limitée aux pages non protégées ni aux seules pages promotionnelles**. Le périmètre cible couvre **toutes les pages du site**, sans exception visuelle : accueil, pronostics, matchs, compétitions, statistiques, historique, pages éditoriales, pages promotionnelles FR/EN/AR, VIP, pages légales et les cinq pages SEO protégées.

Le propriétaire autorise la refonte complète du **design et de la hiérarchie de présentation** des pages protégées. Cette autorisation ne vaut pas autorisation de modifier leurs signaux SEO ni leur contenu de classement.

### Principes de conception obligatoires

1. **Mobile-first, expérience proche d'une application sportive** : prendre FotMob comme référence d'ergonomie et de densité d'information, sans copier son identité. Navigation mobile persistante et claire, accès rapide aux matchs, pronostics et VIP, filtres tactiles, cartes compactes, tableaux adaptés et typographie lisible.
2. **Responsive réel** : conception et validation distinctes pour mobile (320/360/375/390 px), tablette (768/820 px) et desktop (1280/1440 px et plus). Aucun débordement horizontal, aucun tableau illisible, aucun contenu masqué par la navigation fixe.
3. **Identité cohérente à l'échelle du site** : tokens uniques pour couleurs, typographies, surfaces, espacements, bordures, états, boutons, badges, tableaux, graphiques, navigation et cartes. Une page ne doit plus sembler appartenir à un blog ou à un autre produit.
4. **Zéro présentation façon blog** : les pages éditoriales et promotionnelles doivent adopter une hiérarchie de produit sportif : résumé utile, informations clés, modules, étapes, tableaux et FAQ compacte. Éviter les longs blocs monotones, les répétitions, les héros génériques et les cartes décoratives sans fonction.
5. **Pages promotionnelles** : refonte intégrale du parcours et de la hiérarchie de chaque page partenaire FR/EN/AR : identité du partenaire, code exact, offre uniquement si vérifiée, conditions et limites, activation prudente, CTA, guide pratique, FAQ et liens contextuels. Pas de duplication de sections ni de claims non confirmés.
6. **Logo** : créer une nouvelle identité/logo et une version animée légère (SVG/CSS/Lottie ou équivalent adapté), avec version statique de secours, respect de prefers-reduced-motion, faible poids, contraste suffisant et cohérence favicon/PWA/OG.
7. **Internationalisation** : FR, EN et AR/RTL traités comme des variantes de première classe, pas comme des adaptations tardives. Vérifier alignements, ordre des icônes, chiffres, tableaux, navigation et animations en RTL.
8. **Accessibilité et performance** : contraste WCAG, tailles de texte confortables, focus visible, zones tactiles suffisantes, animation non intrusive, chargement différé des éléments non essentiels et aucune régression Core Web Vitals recherchée.

### Référence de conception créée

- Canva — guide visuel et maquettes de référence : https://canva.link/u8pa2v3n8cvdw9i
- Identifiant Canva : `DAHdU1PoaiM`
- Document généré avec palette dark premium, système de composants, maquettes et déclinaisons desktop/mobile/RTL. Il s'agit d'une référence de conception, pas d'une preuve que le code du site a déjà été refondu.
- Aucun Brand Kit BTTSPredict existant n'a été trouvé dans Canva au moment du contrôle.

### Contrôle visuel par captures

Firecrawl a été utilisé pour capturer et relever les styles des pages représentatives sur mobile : hubs promo, page Linebet, pronostics du jour, statistiques, VIP et historique. L'inspection complète des captures et la comparaison avant/après restent une étape de validation obligatoire ; une URL de capture ou une extraction HTML ne doit jamais être présentée comme un audit visuel terminé.

Captures mobiles générées pendant cette session :
- Hub promotions : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-ed47e824-f3fe-4a73-b679-d99350ff7b25.png
- Page Linebet : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-1e1605e9-8622-4c69-b2b7-e77cd815de58.png
- Pronostics BTTS du jour : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-691bfe5c-c8ca-48c6-a2f1-6b88979761a2.png
- Statistiques : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-31c6cfb5-fbad-4c20-87d6-69a4c8a3ae2e.png
- VIP : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-987b98bc-3349-4517-a6e7-c051f2a93e77.png

Le contrôle à venir doit couvrir **toutes les familles de pages**, pas uniquement ces cinq captures, et doit inclure les trois langues ainsi que les largeurs mobile, tablette et desktop. Chaque défaut observé doit être consigné avec URL, viewport, capture, sévérité et correction.

### Feuille de route révisée
| Phase | Travail | Critère de sortie |
|---|---|---|
| 0 — Inventaire et baseline | Cartographier les routes, familles de pages, composants partagés, cinq pages protégées, métadonnées, liens, langues, données et états. Capturer l'existant. | Inventaire exhaustif et baseline SEO/visuelle archivée. |
| 1 — Identité et design system | Finaliser le système Canva, palette, typographie, tokens, grille, composants, navigation, logo statique et animé. | Une seule référence validée et composants réutilisables documentés. |
| 2 — Architecture app mobile | Refaire shell, header, navigation mobile, navigation desktop/tablette, filtres et responsive. | Parcours cohérent à 320–390 px, tablette et desktop. |
| 3 — Pages promotionnelles complètes | Refaire hiérarchie, composition et parcours de toutes les pages promo FR/EN/AR, hubs et pages partenaires. | Aucune page promo façon blog, contenu exact, claims vérifiés, CTA et liens contrôlés. |
| 4 — Pages sportives et données | Accueil, pronostics, match center, pages matchs, compétitions, statistiques et historique. | Présentation de plateforme sportive, cartes/tableaux/graphiques homogènes, données inchangées. |
| 5 — Pages éditoriales, VIP et légales | Guides, méthodologie, pages explicatives, VIP et pages légales avec les composants du produit. | Plus de mise en page de blog ; ordre VIP plans d'abord, historique en bas et ancre `#historique-vip` préservée. |
| 6 — Pages SEO protégées | Refaire le design et la hiérarchie visuelle uniquement, sans changer les contenus de classement ni signaux SEO. Captures avant/après et diff automatisé. | URLs, title, description, canonical, H1/contenu protégé, données structurées, hreflang et maillage critique inchangés sans validation distincte. |
| 7 — Audit visuel assisté par outils | Captures Firecrawl et contrôles navigateur sur toutes les familles, FR/EN/AR, mobile/tablette/desktop ; détection des débordements, collisions, contrastes, texte trop petit, cartes mal équilibrées, densité et hiérarchie blog. | Aucun défaut critique/majeur ouvert ; rapport de captures et corrections traçable. |
| 8 — Qualité, SEO et performance | Tests unitaires/intégration, build, TypeScript, lint, tests SEO gelés, comparaison des métadonnées, liens, accessibilité et budgets performance. | Tous les contrôles obligatoires verts, sans suppression ni mise à jour opportuniste des garde-fous SEO. |
| 9 — Revue finale et livraison | Revue des captures, inventaire des fichiers, rapport des tests, risques résiduels et liste de changements. | Validation explicite du propriétaire avant merge ou déploiement. |

### Garde-fous SEO renforcés

- Les cinq pages protégées gardent leurs URLs, canonical, title, meta description, H1 et contenu de classement. Leur structure visuelle et l'ordre de présentation peuvent changer, mais pas le contenu SEO sans accord séparé.
- Pas de réécriture, suppression, déplacement hors contexte ou réduction substantielle de texte indexé sans comparaison avant/après et justification.
- Ne pas modifier sitemap, robots, redirections, JSON-LD, hreflang, liens internes stratégiques ou données de match au titre du seul design.
- Avant chaque lot : exporter les métadonnées et captures. Après chaque lot : comparer automatiquement et expliquer chaque différence.
- Aucun outil ne peut garantir « zéro variation Google ». L'objectif de contrôle est d'éviter les changements SEO non voulus et de réduire les risques mesurables.
- Les tests de gel SEO existants restent obligatoires ; ne pas actualiser leurs hashes pour faire passer une modification.
- Aucune fusion, aucun déploiement, aucun changement sur main ou production sans autorisation distincte.

### Outils à mobiliser selon leur utilité

- **Canva** : direction artistique, palette, maquettes, logo et référence de composants.
- **Firecrawl** : crawl des routes, captures d'écran, extraction de structure/branding et comparaison visuelle assistée.
- **GitHub** : branche dédiée, revue des diffs, CI, garde-fous et journal des changements.
- **Figma** : seulement si un fichier/design collaboratif devient nécessaire et si les permissions du compte le permettent.
- **Windsor.ai / Search Console** : baseline de performance organique avant/après ; aucune réécriture des pages protégées basée sur une fluctuation courte.
- **OpenSEO / Similarweb / Ahrefs** : recherches complémentaires uniquement si les quotas et permissions le permettent. Ne pas bloquer le travail sur un outil payant ou indisponible.

### État exact au moment de cette mise à jour

- La PR #181 reste une première tranche de travail promo/cartes/compétitions, pas la refonte globale achevée.
- La branche reste `refonte/promo-direction-artistique-2026-12-10`. Aucun merge ni déploiement de cette refonte.
- Le document Canva est créé ; le code du site n'a pas encore été transformé selon l'intégralité de ce nouveau périmètre.
- Les captures mobiles de cinq pages sont générées ; le contrôle visuel exhaustif, tablette/desktop, FR/EN/AR et avant/après reste à faire.
- La prochaine priorité est de transformer cette référence en système de composants codé, puis de poursuivre page par page avec captures et tests à chaque lot.


---

## 11. Protocole obligatoire de reprise — à appliquer AVANT chaque session de travail (10 décembre 2026)

Cette section est une règle de fonctionnement, pas une simple recommandation. Toute session future consacrée à la refonte de BTTSPredict doit commencer par la lecture de ce fichier sur la branche de travail active.

### 11.1 Porte d'entrée obligatoire avant toute action

Avant de modifier du code, de lancer une génération, de faire un commit ou de reprendre une tâche :

1. Lire intégralement `DESIGN_REFACTOR_PROGRESS.md` depuis la branche dédiée réellement active (ne pas se fier à une copie ancienne en mémoire).
2. Lire le journal de progression et les derniers commits de cette branche ; vérifier la PR associée, son statut, son dernier SHA et sa base.
3. Lire les sections « État exact », « Prochaine action », « Blocages », « Décisions du propriétaire » et les cases de checklist non terminées. Si ces rubriques n'existent pas encore, les ajouter lors de la prochaine mise à jour.
4. Vérifier l'état réel de la CI du dernier SHA avant d'affirmer que les tests sont verts. Une exécution pending, queued, in_progress ou sans jobs récupérés n'est jamais un succès.
5. Identifier la première tâche non terminée dans l'ordre des dépendances. Reprendre exactement à cet endroit, sans recommencer un audit déjà fait et sans sauter une correction encore ouverte.
6. Vérifier que la tâche respecte les validations déjà données par le propriétaire. En cas de contradiction entre une ancienne note et une décision explicite plus récente, appliquer la décision la plus récente et documenter la résolution.
7. Annoncer brièvement le point exact de reprise et les éventuels blocages avant de faire les changements importants.

**Interdiction de commencer directement par une modification de code sans avoir effectué ces vérifications.** Si le fichier de feuille de route est inaccessible, ne pas improviser une reprise : signaler le blocage et demander l'accès ou le chemin correct.

### 11.2 Journalisation continue, pas seulement à la fin

Après chaque lot de corrections :
- cocher uniquement les tâches réellement terminées ;
- noter les fichiers touchés et la nature exacte des changements ;
- enregistrer le commit SHA complet, la branche et la PR ;
- consigner les commandes de test réellement exécutées et leurs résultats ;
- noter les tests échoués, ignorés, en attente et les corrections restantes ;
- archiver les captures avant/après et indiquer les routes, langues et viewports couverts ;
- consigner toute décision du propriétaire et tout écart par rapport à la feuille de route ;
- définir une prochaine action unique, précise et exécutable.

Ne jamais transformer une tâche « commencée », « partiellement vérifiée » ou « en attente » en tâche terminée. Ne jamais déclarer une page validée si elle n'a pas été réellement inspectée dans les langues et viewports requis. Ne jamais déclarer la refonte globale terminée sur la base d'une seule PR ou de quelques pages échantillons.

### 11.3 Ordre de travail et critères de complétude

Suivre les phases 0 à 9 du §10 dans l'ordre des dépendances. Le périmètre inclut chaque famille de routes et chaque variante FR, EN, AR/RTL. Construire un inventaire route par route et maintenir une matrice de couverture avec au minimum :
- route et famille de page ;
- langue et direction de lecture ;
- viewport mobile, tablette ou desktop ;
- statut avant capture, refonte, capture après, inspection et validation ;
- anomalies constatées, gravité, correction, commit et test associé.

Une famille n'est terminée que lorsque toutes ses routes prévues ont été traitées ou explicitement exclues avec justification. La phase d'audit visuel doit couvrir les pages réelles, pas uniquement les hubs ou captures de démonstration.

### 11.4 Protection absolue des dépôts et de la production

- Projet visé : dépôt `prophete221/bttspredict`, site `bttspredict.com`, branche dédiée de la refonte et PR #181 (ou sa succession documentée).
- Le projet `prophete221/prophetebeta` / `bttsbet.online` est indépendant : ne pas le modifier et ne pas mélanger ses fichiers, branches ou décisions avec BTTSPredict.
- Ne jamais pousser sur `main`, merger une PR, lancer un déploiement ou modifier la production sans autorisation explicite distincte du propriétaire.
- Le travail de refonte reste sur une branche dédiée et une PR draft jusqu'à validation.
- Ne jamais contourner les tests de préservation SEO en mettant à jour leurs hashes pour masquer une régression.
- Préserver les cinq pages protégées et leurs signaux SEO, les routes, redirections, contenus de classement, données, intégrations, événements et codes partenaires selon les règles des sections précédentes.
- Si une correction nécessaire semble toucher un élément protégé, suspendre cette correction et demander une validation spécifique au lieu de l'effectuer silencieusement.

### 11.5 Figma : capacité d'écriture testée

Le 10 décembre 2026, un test réel d'écriture Figma a réussi :
- fichier de test créé : `2MwNNF3CwIwl3ZP0SM8oJX` ;
- session de travail : `d007dd55-9f25-43d1-ad0f-156cb31d8f80` ;
- nœud créé : `1:2`, rectangle 320 × 120 px ;
- capture du nœud obtenue via Figma.
Conclusion : les outils Figma disponibles ont effectivement pu écrire dans le fichier de test malgré l'indication de siège « View » remontée par le profil. Cette preuve autorise à tester et utiliser les opérations d'écriture Figma dans un fichier de travail ; elle ne prouve pas que chaque fichier tiers ou chaque opération de partage/publication est autorisé. Ne pas demander à l'utilisateur de reconnecter Figma sans nouvel échec concret.

### 11.6 État de reprise à maintenir à jour

À la fin de chaque session, renseigner explicitement :
- **Dernière phase active :**
- **Dernière tâche terminée :**
- **Tâche exacte à reprendre :**
- **Branche / PR / dernier SHA :**
- **État CI du dernier SHA :**
- **Pages/routes couvertes :**
- **Langues et viewports inspectés :**
- **Tests réellement exécutés :**
- **Défauts ou blocages ouverts :**
- **Dernières captures / liens :**
- **Prochaine action unique :**
- **Autorisation merge/deploy :** toujours « non » tant que le propriétaire ne l'a pas explicitement accordée.

Toute nouvelle session doit actualiser cet état après la lecture initiale, puis le mettre à jour au fil du travail. Cette règle empêche de perdre la progression entre conversations et évite de recommencer ou d'omettre des corrections.


---

## 12. Session du 10 décembre 2026 — reprise et premier lot global

### Vérifications de reprise
- Roadmap relue depuis la branche active, y compris le protocole §11.
- PR #181 vérifiée : ouverte, en brouillon, non fusionnée ; branche `refonte/promo-direction-artistique-2026-12-10`, base `main`.
- SHA de tête avant ce lot : `ac529ba8828b1a4bfc55500f511339a016f13043`.
- Aucun workflow GitHub Actions n'a été retourné pour ce SHA lors de la vérification ; cela ne constitue pas un résultat vert. Le dernier commentaire Vercel sur la PR indique également une limite de déploiements quotidiens. Ne pas lancer de déploiement de production.
- La PR #181 reste une première tranche : elle ne représente pas la refonte générale achevée.

### Lot réalisé
- Fichier modifié : `src/app/art-2026.css`.
- Commit : `6d69499d51e4373b9a5deff7c22e43852ad98972`.
- Harmonisation de la navigation globale avec Glacier Data : sidebar graphite, liens actifs glacier, topbar plus sobre, drawer mobile, navigation basse, focus et prise en compte de `prefers-reduced-motion`.
- Les données, routes, contenus, métadonnées, liens affiliés et logiques applicatives n'ont pas été modifiés dans ce lot.

### Validation et limites
- Vérification de lecture GitHub effectuée avant l'édition et écriture confirmée sur la branche dédiée.
- Tests locaux, lint, TypeScript, build et inspection visuelle après modification : **non exécutés dans cette session**. Aucun résultat de test ne doit être annoncé comme vert.
- La capture avant/après de toutes les routes, langues et viewports reste à réaliser.
- Le système Glacier Data et les composants de cartes existent déjà dans la branche ; ce lot les prolonge au niveau du shell global, il ne prétend pas achever les pages.

### Prochaine action
- Reprendre l'inventaire route par route et identifier les premières familles hors promotions à refondre, en commençant par l'accueil et les pages sportives. Lire les composants réels avant chaque changement et préserver strictement les cinq pages SEO protégées.


---

## 13. Session du 10 décembre 2026 — correction TypeScript et baseline visuelle accueil

### Reprise et état CI
- Roadmap et PR #181 relues depuis la branche active.
- Branche : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 : ouverte, brouillon, non fusionnée ; base `main`.
- SHA avant correction : `710e785d920c20d9e885c7bae91727911e346a50`.
- Workflow #2210 (run ID `48538731641`) : échec. Le job `pull-request-checks` a exécuté les tests avec succès et le lint avec succès, puis TypeScript a échoué sur `tests/promo-affiliate-disclosure.test.ts:33` : propriété `crossLinks` absente du type `PromoLandingProps`.
- Les étapes de build et les étapes suivantes ont été ignorées après cet échec. Le statut Vercel associé est un échec de limite de builds du compte, distinct du contrôle TypeScript.

### Correction réellement appliquée
- Fichier : `tests/promo-affiliate-disclosure.test.ts`.
- Correction : retrait de la propriété obsolète `crossLinks: []` de l'objet de props de test. Le composant `PromoLandingShell` n'expose plus cette propriété ; aucun code de production, texte de page, métadonnée, route, lien affilié ou signal SEO n'a été modifié.
- Commit : `dcf445c7d4adcc3edb598f2a69287515058e1b39`.
- Vérification après commit : aucune exécution GitHub Actions n'était encore retournée pour ce SHA au moment de la mise à jour. Résultat CI : en attente de déclenchement, pas déclaré vert.

### Captures visuelles de référence — accueil en production
- Mobile 390 px, capture avant : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-c2c654a0-e0ae-4f1e-845d-6c1d530da793.png
- Desktop 1440 px, capture avant : https://storage.googleapis.com/firecrawl-scrape-media/screenshot-39740536-094b-4a0c-ac09-d1e624ef982d.png
- Maquette Figma desktop : https://www.figma.com/api/mcp/asset/2fbb3165-b8c7-4c97-bbe7-2c3a32921b7a.png
- Maquette Figma mobile : https://www.figma.com/api/mcp/asset/3be4c2ea-d3c6-4d46-b576-79002a8544f9.png
- Fichier Figma de travail : https://www.figma.com/design/2MwNNF3CwIwl3ZP0SM8oJX
- Les deux maquettes sont des références de direction artistique, pas une intégration live du site.

### Protection des pages SEO
- Rappel propriétaire confirmé : sur les cinq pages protégées, titres, H1, textes, descriptions, URL, canonical, données structurées, liens stratégiques et signaux SEO restent strictement intacts. Modifications visuelles uniquement, sans reformulation ni déplacement de contenu sans accord.

### État de reprise
- Dernière tâche terminée : correction de la propriété TypeScript obsolète dans le test.
- Tâche exacte à reprendre : récupérer l'exécution CI du SHA `dcf445c7d4adcc3edb598f2a69287515058e1b39` ; si elle est verte, démarrer le lot visuel de l'accueil en CSS/composants sans modifier son contenu SEO, puis produire captures après intégration dans un environnement de preview accessible.
- Routes/pages couvertes : accueil production, captures avant mobile et desktop uniquement.
- Langues/viewports inspectés : FR, mobile 390 px et desktop 1440 px ; EN/AR, tablette et autres largeurs non inspectées.
- Tests : sur le SHA précédent, tests et lint verts ; TypeScript rouge pour la propriété obsolète. Après correction, tests complets et build non encore relancés.
- Blocages ouverts : CI du nouveau SHA non retournée ; absence de preview visuel de la branche à cause de la limite Vercel.
- Autorisation merge/deploy : non. Production intacte.


---

## 14. Session du 10 décembre 2026 — premier lot visuel intégré à l'accueil

### Reprise et CI
- Roadmap relue depuis la branche active avant toute modification.
- PR #181 : ouverte, draft, non fusionnée ; base `main`.
- Branche : `refonte/promo-direction-artistique-2026-12-10`.
- SHA au début du lot : `345e3e265ed0400d12f2b1da34e59383bc1ceaed`.- Workflow #2212 / run `48540064170` observé en état `pending` sur ce SHA. Aucun résultat de jobs ni conclusion n'était disponible.
- Après le commit CSS ci-dessous, aucune exécution CI n'a encore été retournée pour le nouveau SHA. Les tests ne sont donc pas déclarés verts.
- Vercel reste limité par le quota de builds ; aucun preview de branche disponible à ce stade.

### Lot visuel réalisé
- Fichier : `src/app/art-2026.css`.
- Commit : `05cecbf7de705d06976bc5180f9e3979fe9aab7b`.
- Ajout section 16, styles strictement scopés à `.page-design--home` :
  - fond graphite profond et ambiance glacier discrète ;
  - grille hero desktop à deux colonnes, bascule tablette/mobile ;
  - hiérarchie typographique du hero, CTAs, signaux de confiance ;
  - panneau de match vedette et en-tête ;
  - titre, compteur, note et grille de la section matchs ;
  - cartes de pronostics, résumé de plateforme, responsabilité et liens internes ;
  - prise en compte de `prefers-reduced-motion`.
- Aucun composant TSX, texte, ordre DOM, lien, route, donnée, métadonnée, JSON-LD ou logique métier modifié.
- Styles visuels limités à la page d'accueil par le sélecteur racine `.page-design--home`.

### Captures et inspection
- Captures avant conservées : mobile 390 px et desktop 1440 px, voir section 13.
- Captures après intégration : non disponibles, car la preview Vercel de la branche est bloquée par la limite de builds et la CI du nouveau SHA n'a pas encore été retournée. Ne pas présenter les maquettes Figma comme rendu du code.
- Les langues EN/AR et RTL, tablette et inspection visuelle post-intégration restent à vérifier.

### Protection SEO
- Le fichier modifié est une feuille CSS globale.
- Aucun changement intentionnel aux cinq pages protégées ; leur texte, titres, descriptions, URL, canonical, données structurées, liens stratégiques et autres signaux SEO restent intacts.

### État exact / prochaine reprise
- Dernière tâche terminée : première couche de direction artistique de l'accueil intégrée en CSS.
- Tâche suivante : vérifier la CI sur le commit `05cecbf7de705d06976bc5180f9e3979fe9aab7b`, corriger toute erreur, obtenir un preview visuel de branche sans déployer en production, puis produire les captures après mobile/tablette/desktop et FR/EN/AR.
- Routes couvertes par ce lot : `/` uniquement.
- Tests exécutés après ce lot : aucun résultat de tests disponible sur le nouveau SHA au moment de l'écriture.
- Autorisation merge/deploy : non. Production intacte.


---

## 15. Session du 10 décembre 2026 — preuve visuelle réelle du site public

### Outil de capture et preuve récupérée
- Le besoin était de voir les pixels réels du site, pas seulement son DOM, son code ou une maquette.
- Branche d'outillage indépendante : `visual/bttspredict-capture-tool-2026-12-10`.
- PR d'outillage : [#183 — Captures visuelles Playwright](https://github.com/prophete221/bttspredict/pull/183), ouverte en brouillon, non fusionnée.
- La branche a été créée directement depuis `main` ; elle ne contient pas les 81 commits de la PR #181.
- Fichier ajouté : `.github/workflows/visual-baseline.yml`. Aucun PNG n'est commité dans le dépôt.
- Run Playwright réussi : [GitHub Actions run #6](https://github.com/prophete221/bttspredict/actions/runs/48555966765), job « Capture real website pages », toutes les étapes terminées avec succès.
- Artefact : `bttspredict-visual-baseline`, ID `16410913324`, 8 592 222 octets, 24 PNG, expiration prévue le 24 décembre 2026.
- Dimensions : mobile 390×844 et desktop 1440×900 ; pour chaque route, capture du viewport et capture pleine page.
- Routes capturées : `/`, `/en`, `/ar`, `/btts/predictions/today`, `/codes-promo`, `/vip`.
- L'artefact a été téléchargé et décompressé ; les images PNG ont été ouvertes et examinées visuellement. Les captures Firecrawl supplémentaires ont aussi été récupérées sous forme d'images et ouvertes : accueil mobile/desktop, accueil pleine page mobile, BTTS du jour, hub promo et VIP.
- Les captures sont des images du site public actuel, pas un aperçu de la branche de refonte. Aucune modification de production, aucun merge et aucun déploiement.

### Constat visuel — accueil
- Desktop : le premier écran est dominé par le hero de marque, le H1 « Plateforme N°1 Mondiale BTTS & Over 2.5 Master » et un grand panneau « Signal en vedette ». Le match mis en avant est présent, mais la liste de matchs du jour n'est pas au centre de la première lecture.
- Mobile : le H1, les trois actions principales, la bande de métadonnées et le panneau vedette occupent presque tout le premier écran. La bannière de consentement analytics recouvre une partie du contenu.
- La capture pleine page montre une très grande zone vide après l'en-tête « Pronostics du jour et matchs à venir » et avant les statistiques d'archives. Ce défaut est à confirmer par un vrai défilement : la capture pleine page peut ne pas déclencher les composants chargés par IntersectionObserver. Ne pas corriger sur cette seule preuve.
- Le footer, les statistiques et les blocs de méthode sont visuellement très éloignés des premiers matchs. La hiérarchie actuelle donne la priorité à la présentation de marque plutôt qu'à l'exploration rapide des rencontres.

### Constat visuel — pages produit
- `/btts/predictions/today` : structure plus proche d'une application sportive : titre court, compteur de 7 matchs, filtres Tous/BTTS/Over 2.5 et carte de rencontre. C'est une référence visuelle à conserver et à harmoniser avec l'accueil.
- `/codes-promo` : cas le plus net du rendu « blog ». Sur mobile, un horodatage éditorial précède un H1 très long, puis un paragraphe explicatif d'environ dix lignes. La première carte de code n'arrive qu'après ce bloc ; son contenu et son action sont donc repoussés sous la ligne de flottaison. La page doit devenir un hub transactionnel à cartes partenaires et codes visibles immédiatement, sans inventer d'offre ni supprimer les informations nécessaires.
- `/vip` : la capture directe Firecrawl (HTTP 200) montre le hero VIP, puis « Les formules » et la carte « Accès découverte » dès le premier écran. L'ordre offres avant historique est respecté visuellement sur cette capture ; conserver cette règle. Attention : la capture Playwright de cette route dans l'artefact a renvoyé une page LWS « ERROR 429 — QUOTA LIMIT EXCEEDED » et ne constitue pas une capture valide du contenu VIP.

### Anomalies et limites constatées
- `/ar` : la capture Playwright montre une page 404 en français, pas l'accueil arabe. C'est un problème de route à traiter séparément ; aucune correction n'a été faite.
- Le bandeau de consentement analytics masque une partie du contenu au premier chargement sur l'accueil et BTTS.
- La capture pleine page mobile du hub promo est blanche et trop petite (2 739 octets) : elle est invalide. La capture viewport du même hub est exploitable et a été inspectée.
- La zone vide de l'accueil en pleine page reste un constat visuel à confirmer par défilement réel avant toute correction.
- Le système de captures ne remplace pas la revue visuelle : chaque image doit être ouverte, comparée au rendu attendu et validée page par page.

### Validation technique et sécurité
- Sur le SHA `4fe4ac22ef51be3a87a7b6627e13d665f58c7386` de la PR #181, le run GitHub Actions #2214 s'est terminé avec succès : tests, lint, TypeScript et build statique réussis ; les jobs de déploiement et de publication de routage ont été ignorés. Cela ne signifie pas que la refonte globale est terminée.
- La PR #181 reste ouverte, en brouillon et non fusionnée.
- La PR #183 reste une PR d'outillage distincte. Aucun merge, aucun déploiement, aucune modification de `main` ou de la production.
- Les cinq pages SEO protégées, leurs textes et signaux SEO, les routes, les données et les intégrations n'ont pas été modifiés pendant cette session.

### État exact / prochaine action
- Dernière tâche terminée : capture et inspection réelle des écrans publics FR mobile/desktop, BTTS du jour, hub promo et VIP ; artefact Playwright récupéré et ouvert.
- Première page à traiter après validation de cette baseline : `/codes-promo`, car c'est l'exemple le plus manifeste de hiérarchie éditoriale de type blog. Garder le contenu factuel et les codes exacts, faire apparaître les cartes partenaires et les actions utiles plus tôt, et préserver les signaux SEO.
- Avant cette modification : obtenir une capture par défilement de l'accueil pour confirmer la zone vide ; capturer les pages promo de la branche de refonte après modification dans un environnement local/CI, sans dépendre de Vercel.
- Routes réellement inspectées : accueil FR (390×844, 1440×900, pleine page mobile/desktop), BTTS aujourd'hui mobile, hub promo mobile, VIP mobile. EN/AR sont dans l'artefact ; `/ar` est en 404 et les captures EN restent à inspecter.
- Tests : le run #2214 est vert sur le SHA indiqué ; le run Playwright #6 est vert et a remis 24 PNG. Aucun test de code applicatif n'a été exécuté dans cette session.
- Autorisation merge/deploy : non. Production intacte.


### Complément de session — aperçu de la branche de refonte
- Pour ne pas confondre le site public et le code de la PR #181, un second workflow a été ajouté sur la branche de refonte : `.github/workflows/visual-preview.yml`.
- Commit d'outillage : `627660ccd85b32016c15fb8d0e681a735fc77f38`.
- Run #1 : `48558405040`, actuellement en cours au moment de cette mise à jour.
- Ce workflow exécute le build statique de la branche, sert `out/` localement dans le runner GitHub Actions et capture `/`, `/codes-promo`, `/btts/predictions/today` et `/vip` en mobile 390×844 et desktop 1440×900.
- Aucun preview Vercel, aucun déploiement LWS et aucune modification de production. Les captures de la branche ne sont pas encore disponibles ; ne pas les présenter comme inspectées tant que l'artefact n'a pas été récupéré et ouvert.


---

## 16. Session du 10 décembre 2026 — extension de l'audit visuel à toutes les pages exportées

### Demande et décision
- Le propriétaire a demandé explicitement que les captures ne se limitent plus à quelques pages, mais couvrent l'intégralité du site pour juger la direction artistique, les cartes, les pages VIP et la cohérence globale.
- La volumétrie de référence documentée dans §1 est de 931 fichiers HTML générés : 864 pages de matchs (288 matchs × FR/EN/AR) et 67 pages éditoriales/localisées.
- Décision : capturer toutes les routes HTML produites par le build de la branche, et non une sélection manuelle de routes ni le seul sitemap.

### Implémentation sur la branche de refonte
- Script ajouté : `scripts/visual-audit-all-pages.mjs`.
- Workflow étendu : `.github/workflows/visual-preview.yml`.
- Commits successifs : `a3e9fd16e09a7a1675fc83ec632f0f1d189b5da5`, `663510c9ec24f51284ee0ebef3fae20db1380b80`, `8652ae73652a56c9f04c7c6580f8737fc29ab06f`, puis `bb7b6a6b144397f1317ee3148def8a4dcbb9bd35`.
- Le workflow reconstruit la branche, sert le dossier statique `out/` dans le runner GitHub Actions et parcourt récursivement tous les fichiers HTML.
- Pour chaque route : capture pleine page en mobile 390×844 et desktop 1440×900 ; défilement préalable pour déclencher les contenus paresseux ; manifeste JSON avec route, statut HTTP, titre, H1, langue, direction, dimensions et erreurs JavaScript.
- Planches de contact générées par lots de 20 routes, séparément mobile et desktop, pour permettre une inspection visuelle systématique de toutes les pages.
- Les captures restent dans un artefact GitHub Actions de 14 jours ; aucun PNG n'est commité dans le dépôt.

### Exécutions
- Run #2 : `48559988110`, déclenché sur le commit `8652ae73652a56c9f04c7c6580f8737fc29ab06f`, en cours au moment de cette mise à jour.
- Run #3 : `48560099376`, déclenché sur le commit `bb7b6a6b144397f1317ee3148def8a4dcbb9bd35`, en cours au moment de cette mise à jour ; cette version inclut les planches de contact.
- Les captures exhaustives ne sont pas encore disponibles au moment de cette mise à jour. Ne pas annoncer 931 pages capturées ou inspectées tant que le workflow n'est pas terminé, que l'artefact n'est pas récupéré et que les planches/images ne sont pas ouvertes.
- Une fois l'artefact disponible : contrôler le nombre réel de routes et de PNG, récupérer les planches de contact mobile/desktop, inspecter les planches et les captures pleine page des familles/routes qui révèlent des écarts, puis rédiger un audit visuel concret par famille de pages.

### Sécurité
- Tous les changements restent sur `refonte/promo-direction-artistique-2026-12-10`, PR #181 en brouillon.
- Aucun merge, aucun push sur `main`, aucun déploiement et aucune modification de production.
- Aucun changement volontaire de contenu, données, URL ou signaux SEO dans cette extension d'outillage.

### État exact / reprise
- Dernière tâche terminée : script et workflow d'audit exhaustif ajoutés ; les runs #2 et #3 ont démarré.
- Tâche exacte à reprendre : suivre le run #3 `48560099376`, corriger toute erreur d'exécution, récupérer l'artefact exhaustif, vérifier sa couverture et examiner les planches de contact et captures.
- Couverture visuelle exhaustive : en attente ; aucune page supplémentaire ne doit être déclarée inspectée avant examen des images.
- Tests applicatifs : non exécutés dans cette extension ; le build statique est une étape du workflow visuel.
- Autorisation merge/deploy : non.


---

## 17. Extension obligatoire de l'audit — revue éditoriale, confiance et hiérarchie des textes

### Demande du propriétaire
- L'audit exhaustif doit également examiner les textes visibles sur toutes les pages, et pas seulement leur apparence graphique.
- Les captures pleine page doivent être lues visuellement pour repérer les formulations, les blocs éditoriaux, les répétitions et les problèmes de hiérarchie. Le manifeste/HTML de chaque route sert de contrôle complémentaire pour inventorier et comparer précisément les textes ; une capture seule ne suffit pas à détecter toutes les contradictions entre pages ou langues.

### Grille de contrôle éditorial obligatoire
Pour chaque route et chaque famille de pages, relever :
1. **Textes hors sujet ou inutiles** : remplissage, commentaires internes, formulations génériques, paragraphes qui n'aident pas à comprendre les pronostics, les données, les offres ou l'action attendue.
2. **Textes qui diminuent la confiance** : promesses absolues ou invérifiables, superlatifs non étayés, urgence artificielle, pression commerciale, formulations opaques, répétitions de slogans, demandes d'inscription/paiement prématurées, avertissements ambigus.
3. **Contradictions et incohérences** : chiffres, statuts, dates, conditions, disponibilité, fonctionnalités, offres, codes promo, explications méthodologiques ou promesses divergentes entre composants, pages et langues. Vérifier les affirmations contre les données et règles réellement disponibles ; ne jamais inventer une correction factuelle.
4. **Hiérarchie de l'information** : ordre titre/sous-titre/preuve/donnée/action, longueur et niveau des titres, densité des paragraphes, répétitions, éléments importants enfouis, CTA trop nombreux ou mal placés, informations secondaires trop dominantes.
5. **Qualité linguistique et localisation** : français/anglais/arabe naturels, traductions cohérentes, terminologie stable, textes manquants ou restés dans une autre langue, direction RTL et ponctuation adaptées.
6. **Lisibilité dans le rendu** : textes coupés, superposés, trop petits, contrastes insuffisants, contenus masqués par les bandeaux, libellés tronqués dans les cartes, tableaux et boutons.

### Format de consignation dans la feuille de route
- Pour chaque anomalie : route/famille, langue, viewport si pertinent, texte exact ou extrait court, catégorie, preuve (capture et/ou HTML), niveau de gravité, conséquence probable pour la compréhension ou la confiance, recommandation proposée.
- Classer les constats en **bloquant**, **important**, **mineur** et **à vérifier**. Séparer les erreurs factuelles vérifiables des jugements éditoriaux.
- Ajouter une synthèse des motifs récurrents et des contradictions transversales entre FR/EN/AR.
- Ne pas réécrire ni supprimer les textes des cinq pages SEO protégées. Pour celles-ci, signaler les problèmes sans modifier le contenu protégé ; toute proposition de reformulation exige une autorisation explicite.
- Ne pas modifier les textes des autres pages pendant l'audit. Présenter les constats et recommandations dans la roadmap, puis attendre validation avant toute intervention sur une page.
- Préserver les expressions de marque « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master » ; vérifier leur usage cohérent sans les banaliser ni les supprimer.

### État / prochaine action
- Cette grille s'ajoute à l'audit visuel exhaustif des 931 fichiers HTML décrit au §16.
- À la récupération de l'artefact, examiner les planches et captures pleine page pour le rendu, puis croiser les textes avec le manifeste/HTML afin de détecter les incohérences qu'une capture isolée ne peut pas révéler.
- Aucun constat éditorial exhaustif n'est encore déclaré : les captures exhaustives et leur inspection restent en attente.
- Aucun texte n'a été modifié par cette extension. Aucun merge, aucun déploiement, aucune modification de `main` ou de la production.


### Correctif d'exécution du run #3
- Le run #3 `48560099376` a bien terminé le build : 187 pages HTML analysées par les contrôles post-build, 184 graphes JSON-LD, 1 679 images avec alt, liens arabes promo et liens internes match valides.
- Il s'est arrêté avant les captures pendant `npm install --no-save --package-lock=false playwright@1.57.0`, avec l'erreur npm `Cannot read properties of null (reading 'edgesOut')`. Ce n'est pas un échec du build du site.
- Correctif appliqué au workflow : installer Playwright dans un préfixe isolé `/tmp/btts-playwright`, créer un lien symbolique vers le module pour le script, puis installer Chromium depuis ce préfixe. Cela évite de relancer une résolution npm dans l'arbre déjà installé par `npm ci`.
- Un nouveau run sera déclenché par le push de ce seul changement de workflow. Les captures et l'inspection éditoriale restent en attente jusqu'à réussite et récupération de l'artefact.


### Correctif après échec du run #4 — syntaxe du script de capture
- Run #4 : [48561749138](https://github.com/prophete221/bttspredict/actions/runs/48561749138), commit exécuté `e2bfa223c0808ac0eae84cdff4ba87b3cd413510`, conclusion `failure`.
- Le build Next.js s'est terminé avec succès : 187 pages HTML exportées. Les contrôles post-build ont aussi réussi pour les données BTTS FR/EN, les cinq pages promo arabes, les liens internes de matchs, les 470 blocs JSON-LD contrôlés et les attributs alt (1 679 images, zéro manquant). L'audit SEO a relevé 2 titles identiques et 3 descriptions absentes, à examiner ultérieurement ; ce ne sont pas la cause de l'échec.
- L'installation isolée de Playwright 1.57.0 et le téléchargement de Chromium ont réussi. Le serveur statique local a été lancé.
- Cause exacte : erreur de syntaxe dans `scripts/visual-audit-all-pages.mjs`, fonction `safeName()`, ligne 28. La regex contenait des antislashs doublés et Node 22 a levé `SyntaxError: Unexpected token '|'`. Le script s'est arrêté avant la première capture ; aucun artefact n'a été produit.
- Correctif appliqué sur la branche dédiée : regex remplacée par `/^\\/+|\\/+$/g`, qui retire correctement les slashs de début/fin. Aucun fichier applicatif, contenu, route, donnée ou signal SEO n'a été modifié par ce correctif.
- Prochaine action : vérifier le nouveau commit sur la branche et le résultat du workflow relancé. Si le run échoue encore, examiner les logs avant toute autre modification. Si vert, contrôler le manifeste, le nombre réel de routes/captures et les planches de contact avant de déclarer l'audit terminé.
- PR #181 reste ouverte en brouillon. Aucun merge, aucun déploiement et aucune modification de production.

---

## 15. Session du 10 décembre 2026 — audit visuel exhaustif des captures de la branche


### Source et périmètre réellement capturés
- Artefact GitHub Actions : `bttspredict-complete-visual-audit`, run `48562571903`, artifact ID `16414401788`.
- Branche : `refonte/promo-direction-artistique-2026-12-10`; SHA de l'artefact : `10e09f2a48c4356f3647f65bdeb9ccc3a3957192`.
- Manifeste : 186 routes terminées / 186, aucune erreur de capture.
- Couverture : 372 captures pleine page, mobile 390 px et desktop 1440 px ; tablette non couverte.
- Archive reçue et extraite dans l'environnement de travail ; manifeste et captures individuelles consultables.
- Rapport route par route créé dans `RAPPORT_AUDIT_VISUEL_BTTSPREDICT_2026-12-10.md` dans l'environnement de travail. Il comprend inventaire des 186 routes, recommandations par famille, plan de refonte et limites.

### Constats visuels prioritaires
- Accueil : hero de marque trop dominant par rapport aux matchs/pronostics ; grande zone sombre à expliquer. Conserver « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master ».
- Promotions : pages longues et composées de nombreuses sections/cartes ; condenser les répétitions et donner priorité au code, à l'offre réellement vérifiée, aux conditions et au CTA.
- Statistiques, résultats et méthodologie : certaines captures mobiles dépassent 27 000 à 31 000 px ; vérifier répétitions, pagination, filtres et découpage sans supprimer de données.
- Fiches match : le bandeau de consentement recouvre une partie du tableau de bord/graphique dans la capture mobile.
- Compétitions : certains états « aucune rencontre à venir » laissent un espace important avant le footer.
- VIP : l'ordre offres puis historique est respecté ; conserver l'historique en bas et l'ancre `#historique-vip`.
- RTL : les captures arabes sont globalement orientées RTL ; contrôler le bandeau de consentement, les chaînes latines, les chiffres, tableaux et boutons.

### Décisions et limites de cet audit
- Aucun code de page, texte, URL, métadonnée, donnée ou fonctionnalité n'a été modifié pendant l'audit.
- Les captures ne valident pas les interactions, les paiements, les liens, les filtres ni les états dynamiques ; tests séparés requis.
- Aucun viewport tablette capturé ; à ajouter lors du prochain lot.
- Les cinq pages SEO protégées restent protégées ; aucune retouche éditoriale autorisée.
- Aucun merge ni déploiement ; PR #181 reste brouillon.

### Prochaine action unique
- Soumettre le rapport et le plan au propriétaire ; après validation, démarrer la phase A sur la branche dédiée : consentement non masquant, shell/navigation et système de composants, puis nouvelles captures comparatives.


---

## 18. Validation finale obligatoire — captures comparatives avant/après

### Validation expressément approuvée par le propriétaire — 10 décembre 2026
La refonte ne pourra pas être considérée comme terminée sur la seule base du code, du build ou de tests automatisés. La livraison finale dépend d'une nouvelle campagne de captures et d'une inspection visuelle réelle après la fin de toutes les modifications.

### Baseline « avant »
- Référence actuelle : run visuel #5, ID `48562571903`, artefact `16414401788`, SHA `10e09f2a48c4356f3647f65bdeb9ccc3a3957192`.
- Manifeste de cette baseline : 186 routes / 186, 372 captures pleine page, mobile 390 px et desktop 1440 px, sans échec de capture.
- L'archive source complète « avant » doit être conservée sans modification et intégrée à la livraison comparative. Si une route manque dans cette baseline ou si une capture est invalide, le manque doit être signalé et, si possible, la baseline complétée avant de comparer.

### Campagne « après » — obligatoire une fois toute la refonte terminée
1. Reconstruire la version finale de la branche dédiée et établir l'inventaire exact de toutes les routes HTML réellement générées. La couverture ne doit pas être limitée au sitemap ni à une sélection de pages.
2. Capturer chaque route en pleine page, en mobile et en desktop ; ajouter un viewport tablette pour fermer la limite de couverture de l'audit initial. Consigner dimensions, URL, langue, direction, statut HTTP, titre/H1 et erreurs JavaScript dans un manifeste.
3. Contrôler que chaque route attendue possède ses captures valides. Les erreurs, pages blanches, captures tronquées ou réponses 404 inattendues bloquent la validation.
4. Ouvrir et inspecter visuellement les captures « après » page par page, et les comparer aux captures « avant » correspondantes. Les planches de contact servent à naviguer et repérer les écarts, mais ne remplacent pas l'ouverture et l'inspection individuelle des pages.
5. Vérifier explicitement : responsive et débordements, hiérarchie, lisibilité, cartes, navigation, consentement non masquant, états vides, tableaux/graphes, cohérence FR/EN/AR et RTL, textes tronqués/superposés, cohérence visuelle entre familles de pages et respect des pages SEO protégées.
6. Consigner les anomalies par route, langue, viewport, preuve visuelle, gravité, impact et correction. Corriger les défauts bloquants/importants puis refaire les captures des pages corrigées et répéter l'inspection jusqu'à validation.
7. Compléter la revue visuelle par les tests fonctionnels nécessaires : navigation, filtres, liens, formulaires, consentement, parcours VIP et intégrations pertinentes. Une capture statique ne prouve pas le fonctionnement d'une interaction.

### Livrables finaux obligatoires
- Rapport final détaillé : couverture réelle, méthode, résultats de comparaison avant/après, pages inspectées, défauts constatés, corrections effectuées, défauts résiduels/limites et résultats des tests.
- Une archive ZIP complète contenant les captures « avant » et « après », les manifestes, les planches de contact et un classement clair par route, langue et viewport. Les captures sources ne doivent pas être remplacées par des vignettes ni omises pour réduire artificiellement l'archive.
- Une table de correspondance permettant de retrouver, pour chaque route, les fichiers avant et après et leur statut d'inspection.
- Vérifier l'intégrité de l'archive (liste des fichiers, tailles, extraction et ouverture d'un échantillon représentatif) avant de fournir les liens de livraison.

### Critères de clôture
- Aucune livraison présentée comme « rapport fini » tant que toutes les routes inventoriées ne sont pas couvertes, que les nouvelles captures n'ont pas été inspectées individuellement et que le ZIP comparatif complet n'est pas vérifié.
- Si une route ne peut réellement pas être capturée ou inspectée, l'indiquer explicitement avec la cause ; ne jamais la déclarer validée.
- La comparaison doit préserver l'identité « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master », les cinq pages SEO protégées, les URLs, les données et intégrations protégées, ainsi que les règles VIP déjà consignées.
- Tous les travaux restent sur la branche dédiée. Aucun merge, aucun déploiement et aucune modification de `main` ou de la production sans autorisation explicite.

### État / prochaine action
- Cette exigence est approuvée par le propriétaire.
- Prochaine action de refonte : reprendre la phase A déjà proposée dans le rapport d'audit, sans confondre le présent engagement de livraison avec une autorisation de merge ou de déploiement.
- La campagne comparative finale ne démarrera qu'après la fin de toutes les modifications de la refonte ; la baseline « avant » doit rester conservée entre-temps.


---

## 19. Session du 10 décembre 2026 — premier benchmark SERP et pages concurrentes promotionnelles

### Reprise et état de la branche
- Roadmap relue depuis la branche active.
- Branche : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 : ouverte, en brouillon, non fusionnée ; base `main`.
- SHA avant cette documentation : `67a106364b83b9d3de75ba9b1ea8c37c62e9709f`.
- Workflow #2233 / run ID `48569152811` : terminé avec succès sur ce SHA. Ce statut ne valide pas le rendu concurrentiel ni les captures de cette session.
- Aucun merge, aucun déploiement, aucune modification de `main` ou de la production.

### Périmètre exécuté
- Captures Google mobile 390 px pour les requêtes FR `code promo linebet`, FR `code promo 888starz`, EN `1xbet promo code` et AR `برومو كود melbet`, avec paramètres de localisation Sénégal.
- Pages concurrentes extraites et capturées : SportyTrader/Linebet, TopMercato/1xBet, Bookmakers.sn/MelBet, SportyTrader/888Starz.
- Pages BTTSPredict extraites : Linebet FR, 1xBet EN, MelBet AR, 888Starz FR.
- Rapport détaillé ajouté : `AUDIT_CONCURRENTIEL_PROMO_2026-12-10.md`.
- Les URL de captures temporaires, les observations et les limites sont consignées dans ce rapport.

### Diagnostic préliminaire
- Les données rapportées par les audits secondaires placent les pages promo principalement vers les positions moyennes 20–26 ; elles doivent être rapprochées de l'export GSC brut avant d'être traitées comme référence opérationnelle.
- Les SERP mobiles capturées montrent des concurrents en haut des résultats ; BTTSPredict n'apparaît pas dans les premiers résultats extraits pour les quatre requêtes observées.
- Les concurrents mettent souvent en avant code + bonus + pays + date de vérification + CTA. Certains ajoutent tableaux par pays, devises et conditions détaillées.
- BTTSPredict affiche déjà les codes partenaires exacts et les CTA dans le HTML des pages inspectées ; les pages contiennent aussi des explications de vérification prudentes, parfois répétées.
- Hypothèse prioritaire : le rang page 2–3 explique une grande partie du zéro clic. Le snippet peut contribuer, mais une amélioration de titre seule ne résoudra pas le déficit de classement.
- Les concurrents affichent des offres et conditions qui n'ont pas été vérifiées indépendamment. Ne pas copier leurs codes, montants, conditions ou affirmations.
- Les pages officielles des opérateurs ont renvoyé un blocage géographique HTTP 203 depuis le proxy de capture. Les captures desktop ont échoué ; le périmètre effectivement obtenu est mobile.
- Les captures ont été générées, mais l'inspection pixel par pixel de chaque image n'a pas pu être réalisée dans cette session. Ne pas déclarer la revue visuelle des captures terminée.

### Garde-fous respectés
- Aucun texte, code, lien affilié, URL, métadonnée, donnée ou composant BTTSPredict n'a été modifié.
- Aucun changement sur les pages SEO protégées.
- Aucun merge, aucun déploiement et aucune modification de production.
- Les observations concurrentielles sont distinguées des faits GSC, des hypothèses et des recommandations.

### Prochaine action unique
- Récupérer l'export GSC brut le plus récent et établir une matrice requête → URL → pays → appareil → impressions → clics → CTR → position avant de formuler toute recommandation éditoriale ou SEO.


---

## 20. Session du 10 décembre 2026 — croisement direct Search Console des pages promotionnelles

### Reprise et vérifications
- Roadmap relue depuis la branche active avant cette session.
- Branche de travail : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 reste la PR de travail identifiée dans cette roadmap ; aucun merge ni déploiement n'a été demandé ni effectué.
- Le fichier de progression et le rapport concurrentiel ont été relus depuis cette branche avant leur mise à jour.
- Source GSC : propriété `sc-domain:bttspredict.com`, via la connexion Search Console déjà disponible dans Windsor.ai.
- Fenêtre demandée : preset glissant `last_28d`, extraction réalisée le 10 décembre 2026.

### Extraction et résultats
- Extraction croisée requête + URL + pays + appareil, avec clics, impressions, CTR et position ; 350 lignes retournées sur les pages filtrées.
- Les agrégats par URL sont conservés comme référence, car les lignes détaillées ne couvrent pas toutes les impressions/clics :
  - `/ar/code-promo-melbet` : 4 clics, 2 855 impressions, CTR 0,14 %, position 25,68.
  - `/code-promo-linebet-senegal` : 0 clic, 386 impressions, position 26,01.
  - `/bonus-888starz` : 0 clic, 297 impressions, position 22,62.
  - `/en/code-promo-1xbet` : 0 clic, 203 impressions, position 26,41.
- Linebet : `code promo linebet` = 280 impressions détaillées, position pondérée 25,2 ; Sénégal = 287 impressions ; mobile = 347.
- 1xBet : `1xbet promo code` = 46 impressions, position 15,8 ; pays les plus représentés dans les lignes détaillées : Cambodge 44, Sri Lanka 19, Myanmar 16, Zambie 11, Bangladesh 10 ; mobile = 147.
- MelBet AR : requête `برومو كود melbet` = 581 impressions, position 27,8 ; pays principaux : Maroc 834, Égypte 801, Algérie 354 ; mobile = 1 741.
- 888Starz : `code promo 888starz` = 173 impressions, position 20,7 ; Côte d'Ivoire = 60, Sénégal = 40, France = 41 ; mobile = 182.
- Les ventilations détaillées sont partielles par rapport aux agrégats URL (écart impressions : Linebet 23, 1xBet 8, MelBet 17, 888Starz 22). Les clics MelBet visibles dans les lignes détaillées sont 2 contre 4 dans l'agrégat. Aucun ajustement artificiel.

### Diagnostic actualisé
1. Linebet : demande sénégalaise réelle, essentiellement mobile ; problème principal observé = position autour de 25 sur la requête exacte.
2. 1xBet : exposition internationale diffuse, pas de preuve que la page EN soit principalement sénégalaise ; séparer requêtes principales et longues traînes « free bet ».
3. MelBet AR : page arabe régionale MENA, avec Maroc/Égypte/Algérie en tête ; ne pas la traiter comme une page ciblée Sénégal.
4. 888Starz : demande répartie notamment entre Côte d'Ivoire, France et Sénégal ; requête exacte autour de la position 21.
5. Pour les quatre pages, les positions 20–26 constituent un obstacle important au CTR ; un simple changement de snippet ne suffira probablement pas.

### Décisions et garde-fous
- Aucun contenu ni code du site modifié pendant cette session.
- Aucune page protégée touchée.
- Aucun lien affilié, code partenaire, URL, métadonnée, flux, intégration ou donnée modifié.
- Aucun merge, push sur `main` ou déploiement.
- Les chiffres de l'export ZIP précédent et ceux du preset glissant `last_28d` ne sont pas fusionnés.
- Le rapport concurrentiel reçoit le détail de la matrice et ses limites dans son addendum §10.

### État de reprise
- **Dernière phase active :** audit concurrentiel et SEO des pages promotionnelles.
- **Dernière tâche terminée :** extraction directe GSC et croisement des quatre pages prioritaires.
- **Tâche exacte à reprendre :** établir un plan d'optimisation SEO/éditorial page par page, avec sources vérifiables pour les offres et conditions ; ne modifier aucun contenu avant présentation et validation.
- **Branche / PR :** `refonte/promo-direction-artistique-2026-12-10` / PR #181 draft selon le dernier état documenté.
- **État CI :** non vérifié dans cette session ; ne pas déclarer les tests verts.
- **Routes couvertes :** Linebet FR, 1xBet EN, MelBet AR, 888Starz FR ; analyse GSC, pas d'inspection visuelle nouvelle.
- **Tests exécutés :** aucun test de code, aucun build.
- **Défauts/blocages ouverts :** limites de couverture des lignes détaillées du connecteur ; preuves actuelles des bonus/conditions opérateurs non vérifiées.
- **Prochaine action unique :** préparer les recommandations SEO/éditoriales sourcées pour les quatre pages, sans édition avant validation.
- **Autorisation merge/deploy :** non.


---

## 21. Session du 10 décembre 2026 — recommandations SEO/éditoriales des quatre pages promo

### Reprise et vérifications
- Roadmap relue depuis la branche active avant le travail.
- Branche confirmée : `refonte/promo-direction-artistique-2026-12-10`.
- La tâche laissée en §20 était la préparation de recommandations sourcées page par page, sans édition des pages.
- Aucun contenu applicatif, URL, metadata, lien affilié ou code partenaire n'a été modifié.

### Travail terminé
- Nouveau document créé : `docs/SEO_PROMO_RECOMMENDATIONS_2026-12-10.md`.
- Recommandations détaillées pour Linebet FR, 888Starz FR, 1xBet EN et MelBet AR.
- Chaque fiche inclut les données GSC directes, l'intention dominante, l'angle éditorial, une structure transactionnelle, les garde-fous et les recommandations title/meta à soumettre à validation.
- Priorité de travail proposée : Linebet, 888Starz, 1xBet, MelBet. Cet ordre est opérationnel et ne promet aucun résultat de classement.
- Règle commune : code partenaire et offre doivent être séparés ; ne pas présenter une promotion comme vérifiée sans preuve spécifique, actuelle et applicable au pays.
- Sources officielles vérifiées :
  - Linebet : page officielle de règles de bonus trouvée, mais lecture bloquée par la barrière anti-bot ; le code VISION221 et les avantages annoncés n'ont pas pu être confirmés.
  - 1xBet : règles officielles consultées ; les codes sont soumis aux instructions de chaque offre et les promotions peuvent changer. vipbtts n'est pas confirmé par cette source.
  - MelBet : conditions officielles consultées ; elles signalent notamment des restrictions possibles selon le pays, le compte, la méthode de paiement et l'offre. Bttswin n'est pas confirmé.
  - 888Starz : conditions officielles consultées ; elles signalent des conditions spécifiques et des restrictions géographiques/individuelles. btts221 n'est pas confirmé.
  - Google Search Central : documentation sur le contenu utile et le SEO Starter Guide intégrés comme critères de qualité.
- Les limites de preuve et les liens sources sont consignés dans le nouveau document.

### Garde-fous
- Les quatre pages restent intactes : aucune réécriture ni modification metadata.
- Les cinq pages SEO protégées restent intactes.
- Codes conservés : VISION221, vipbtts, Bttswin, btts221.
- Aucun changement sur `main`, aucune fusion et aucun déploiement.
- Les recommandations attendent la validation du propriétaire avant toute édition.

### État de reprise
- **Tâche précédente terminée :** recommandations SEO/éditoriales sourcées des quatre pages.
- **Document de référence :** `docs/SEO_PROMO_RECOMMENDATIONS_2026-12-10.md`.
- **Tests/build :** aucun test applicatif ni build exécuté, car seuls des documents ont été ajoutés.
- **CI :** à vérifier sur le commit documentaire ; aucun statut vert ne doit être annoncé sans run réussi.
- **Prochaine étape :** attendre la validation du propriétaire sur le plan avant toute modification éditoriale des pages.
- **Autorisation merge/deploy :** non.


---

## 22. Session du 10 décembre 2026 — inspection visuelle initiale complète et feu vert éditorial

### Autorisation reçue
Le propriétaire autorise les corrections éditoriales après inspection visuelle de chaque page et de chaque langue, puis exige de nouvelles captures et une seconde inspection visuelle des corrections.

### Vérification de reprise
- Roadmap relue sur la branche active.
- Branche : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 toujours ouverte en brouillon.
- Aucun changement de `main`, aucun merge ni déploiement.
- Le run visuel #5 est attaché au commit source `10e09f2a48c4356f3647f65bdeb9ccc3a3957192`. Les commits depuis ce run sont documentaires uniquement ; aucune source applicative n'a changé depuis les captures.

### Inspection visuelle initiale effectuée
- Artefact #5 récupéré et extrait : `bttspredict-visual-audit-run-5.zip`.
- Manifeste : 186 routes capturées, 186 mobiles à 390 px et 186 desktops à 1440 px, soit 372 captures.
- Répartition : 97 FR, 84 EN, 5 AR/RTL.
- Toutes les 186 routes ont été couvertes dans les planches de contact mobiles et desktop, ainsi que dans les planches pleine page. Les principales pages promotionnelles ont également été ouvertes individuellement à pleine résolution.
- 0 échec de capture, 0 erreur console consignée, statut 200 dans l'environnement de prévisualisation pour les routes du manifeste.
- Écart important à réconcilier : la description de PR mentionne 931 pages HTML, mais le manifeste du run #5 en atteste 186. Ne pas annoncer une couverture de 931 tant qu'un nouveau build ne le confirme pas.

### Rapport
- Créé : `docs/VISUAL_AUDIT_INITIAL_2026-12-10.md`.
- Constat principal : pages promo trop longues et répétitives, allégations de bonus/300 %/cashback/bonus hebdomadaires/portée mondiale insuffisamment étayées pour les codes précis, FAQ trop longues et parfois redondantes, dates générées pouvant suggérer une vérification récente non effectuée, panneau de consentement masquant une partie du contenu mobile.
- La base graphique sombre est cohérente ; les problèmes prioritaires sont la hiérarchie, la densité, la longueur et la fiabilité éditoriale, pas une simple recoloration.
- La page d'accueil desktop présente un grand vide lorsque le flux de matchs est vide ; noter seulement, car les routes `/` et `/en` sont protégées.

### Périmètre éditorial
- 17 routes promo dans l'export : six FR, six EN et cinq AR.
- Préserver les codes exacts : `VISION221`, `vipbtts`, `Bttswin`, `btts221`.
- Réviser les variantes localisées des quatre partenaires ; distinguer code partenaire, lien affilié, APK et activation de l'offre.
- Supprimer les avantages chiffrés ou promesses de portée internationale non vérifiés pour le code exact et le pays/compte.
- Réduire les répétitions, FAQ, tableaux d'avantages non confirmés et dates générées qui ne représentent pas une vérification éditoriale réelle.
- Conserver routes, canoniques, hreflang, données structurées cohérentes et liens affiliés, sous réserve des corrections éditoriales nécessaires.
- Ne pas modifier les cinq pages SEO protégées, même si des observations visuelles y figurent.

### Séquence obligatoire
1. Inspection visuelle initiale (faite pour les 186 routes exportées).
2. Corrections éditoriales des variantes promo publiées.
3. Build/tests et contrôle des routes, SEO, codes, liens et structured data.
4. Nouvelles captures complètes de toutes les routes exportées sur mobile et desktop ; ajouter tablette si le pipeline est adapté.
5. Réinspection visuelle de chaque route et chaque langue, avec ouverture individuelle des pages promo corrigées.
6. Rapport final avec les preuves et les limites.
7. Aucun merge ni déploiement sans autorisation distincte.

### État de reprise
- Inspection initiale : terminée.
- Corrections éditoriales : autorisées, à exécuter.
- Captures après correction : à produire.
- Inspection après correction : à exécuter après captures.
- Tests/build/CI : non exécutés pendant cette session ; aucun statut vert à annoncer.
- Prochaine tâche : corriger les composants éditoriaux partagés des pages promotionnelles et leurs métadonnées localisées, sans toucher aux pages protégées.


---

## 23. Session du 10 décembre 2026 — corrections éditoriales des pages promo et pipeline de recontrôle

### Couverture corrigée
- Le périmètre comprend 20 routes liées aux promotions : 17 pages partenaires (6 FR, 6 EN, 5 AR), deux hubs (`/codes-promo`, `/en/promo-codes`) et la route historique de redirection `/linebet-promo-code`.
- Les hubs FR/EN ont été inclus après inspection individuelle : leurs cartes reprenaient aussi des promesses de bonus non confirmées.

### Corrections éditoriales effectuées sur la branche
- Les copies FR/EN/AR de 1xBet, Linebet, Melbet et 888Starz distinguent désormais le code partenaire de l'offre opérateur.
- Retrait des affirmations positives non prouvées sur bonus 300 %, cashback, bonus hebdomadaires et disponibilité mondiale/internationale.
- Les textes indiquent que l'acceptation, l'offre associée et l'éligibilité par pays/compte ne sont pas confirmées indépendamment.
- Les étapes d'utilisation sont conditionnelles : saisir le code seulement si l'opérateur affiche un champ prévu à cet effet ; vérifier son acceptation et lire les conditions avant tout dépôt.
- FAQ ramenées à quatre questions utiles par bookmaker et langue, sans prétendre qu'un bonus est garanti.
- Le code exact reste inchangé : `vipbtts`, `VISION221`, `Bttswin`, `btts221`.
- Les hubs FR/EN ne présentent plus les bonus annoncés comme des avantages acquis ; les CTA invitent à consulter l'opérateur et vérifier le code.
- La route historique `/linebet-promo-code` a été neutralisée sur son texte de secours ; elle conserve sa redirection/canonical existante.
- Le composant de statut partagé distingue code, activation et conditions, avec lien vers les règles officielles disponibles.
- Les blocs de vérification redondants ont été retirés des pages promo ; les composants historiques non utilisés ont été neutralisés pour ne pas conserver d'affirmations trompeuses dans le code source.
- Les dates calculées automatiquement ont été retirées des métadonnées `dateModified` des pages promo/hubs concernées ; ne pas simuler une vérification éditoriale par la date du jour.
- Divulgation affiliée 888Starz conservée et clarifiée dans les trois langues.
- Les routes, canoniques, alternates/hreflang et liens affiliés existants ont été préservés autant que possible ; aucun des cinq chemins SEO protégés n'a été modifié.

### Tests et pipeline de captures
- Les tests ciblés ont été adaptés au nouveau contenu factuel et aux nouvelles sections compactes.
- Échecs observés sur un premier run de tests : assertions obsolètes qui attendaient les anciennes promesses 300 %, tableaux d'avantages et anciennes formulations ; corrections des tests effectuées. Un second run est en cours ; aucun statut vert n'est encore confirmé.
- Le pipeline visuel a été étendu à trois formats : mobile 390×844, tablette 768×1024, desktop 1440×900.
- Chaque route est capturée en pleine page. Le manifeste contrôle HTTP 200, `lang`, RTL arabe, erreurs console/page et débordement horizontal.
- Des planches top-fold et pleine page sont générées par viewport pour faciliter l'inspection de toutes les routes.
- Le workflow est déclenché par les changements source/script et annule les captures obsolètes pour éviter les campagnes concurrentes.

### Sécurité
- Branche dédiée uniquement : `refonte/promo-direction-artistique-2026-12-10`.
- PR #181 reste en brouillon.
- Les runs PR affichent les jobs `deploy` en `skipped` sur cette branche ; aucun déploiement de production n'a été lancé.
- Aucun merge, aucune modification de `main`, aucune modification des cinq pages SEO protégées.

### État actuel
- Inspection initiale : terminée sur les 186 routes du build de référence, 372 captures mobile/desktop.
- Corrections éditoriales : effectuées sur les 20 routes promo liées.
- Nouvelles captures mobile/tablette/desktop : run visuel en cours sur le dernier commit de correction.
- Réinspection visuelle après correction : à faire après la fin du run et l'examen des nouveaux artefacts.
- Tests/lint/typecheck/build : en cours via GitHub Actions ; attendre les résultats.
- Prochaine étape : récupérer le dernier artefact, inspecter les planches de toutes les routes/langues, ouvrir individuellement les pages promo corrigées, corriger tout défaut constaté, puis relancer captures et tests si nécessaire.
- Autorisation merge/deploy : non.


---

## 17. Session du 10 décembre 2026 — reprise effective de la refonte artistique

### Reprise et preuves
- Roadmap relue sur la branche active ; PR #181 toujours ouverte, en brouillon, non fusionnée.
- SHA avant ce lot : `fc392f970d3ea6325ecc81b2642a31a8ea5408ed`.
- Artefact visuel #16425363092 récupéré et décompressé : manifeste de 186 routes, 558 captures (mobile 390, tablette 768, desktop 1440), répartition FR 98 / EN 83 / AR 5.
- Le manifeste signale 9 anomalies sur le SHA de référence : 3 erreurs console pour le match Paris FC–Marseille en FR/EN (chaque langue sur les trois viewports) et 3 écarts `html lang` sur `/maintenance` (langue EN au lieu de FR). Ces défauts restent à corriger.
- Inspection visuelle réelle effectuée sur l'accueil desktop/mobile, le hub promo, plusieurs pages partenaires FR/EN/AR, BTTS du jour, compétitions et VIP. Le hub promo était trop proche d'une page éditoriale longue ; l'accueil masque ses cartes MatchCenter lorsque le reveal IntersectionObserver ne les révèle pas pendant la capture.

### Modifications réalisées sur la branche
- `src/app/codes-promo/page.tsx` : structure visuelle du hub réorganisée en répertoire de partenaires, sans modifier les métadonnées, canonicals, liens affiliés, codes ni données structurées.
- `src/components/bttsbet/PromoHub.module.css` : nouvelle composition premium graphite/glacier, hero compact, panneau de repère, cartes partenaires, CTA, grilles responsive, focus et reduced-motion.
- `src/app/art-2026.css` : garde-fou de visibilité pour que les cartes `.pcv2` du MatchCenter ne restent jamais à opacity 0 si l'IntersectionObserver ne se déclenche pas.
- Commits : `16375fe2ba47853a6f7a4903761e1d4225e04a11`, `1ef3372229edcc842cec7a0e78ce3a511c207c8a`, `e0c1d6a706c4eabf0b3adc4b28c27bca04ca5235`, `a3517378aed19932e6ca8f540f0b28b28e2718a7`.

### Validation
- Le build de référence `fc392f9` avait terminé avec succès ; son contrôle visuel avait échoué sur les 9 anomalies listées ci-dessus.
- Premier test PR après la refonte du hub : 928 tests réussis, 1 échec dans `promo-hub-professional-design.test.ts`, causé par des tokens CSS attendus (`var(--at-bg)`, `var(--at-accent)`) retirés lors du remplacement de la feuille. Ces tokens et le format de grille attendu ont été rétablis dans le commit `a3517378`.
- Au moment de cette mise à jour, les nouveaux workflows Build & Deploy (run `48605483977`) et Visual preview (run `48605465792`) sur `a3517378` sont en attente. Aucun résultat vert n'est revendiqué.
- Le job de déploiement est ignoré pour la branche PR ; aucun merge, aucun push sur `main`, aucun déploiement de production.

### État exact / reprise
- Premier lot de direction artistique livré : hub `/codes-promo` et correction de visibilité des cartes de l'accueil.
- Refonte artistique complète : **non terminée**. Les autres familles (accueil complet, pronostics, résultats/statistiques, compétitions, fiches match, VIP, pages légales et cohérence EN/AR/RTL) restent à traiter et à contrôler.
- Prochaine action : attendre et lire les checks sur le SHA courant, récupérer le nouvel artefact visuel, vérifier le rendu corrigé du hub et des cartes MatchCenter, puis poursuivre les familles de pages dans l'ordre de la roadmap.
- Pages SEO protégées : aucune modification intentionnelle de contenu ou de signaux SEO ; contrôle de non-régression à refaire avant clôture.
- Autorisation merge/deploy : non.


---

## 24. Session de reprise — design system global, identité, VIP et validation automatisée

### Changements réalisés sur la branche dédiée
- tests/promo-seo-titles.test.ts : le garde-fou promo distingue désormais les avantages annoncés des garanties d'activation. Les textes peuvent mentionner les avantages approuvés, mais doivent conserver les réserves sur l'acceptation du code, l'éligibilité et les conditions. Aucune promesse de disponibilité mondiale n'est autorisée.
- src/app/art-2026.css : ajout d'un pont de tokens pour que les composants hérités utilisent la palette Glacier Data au lieu de conserver des accents teal/or divergents.
- src/app/art-2026.css : harmonisation visuelle VIP avec graphite et lavande fonctionnelle, réduction des effets dorés décoratifs, focus visible et respect de prefers-reduced-motion.
- src/components/bttsbet/BrandMark.tsx : symbole SVG simplifié (deux buts et ballon central), bleu glacier/lavande, sans dépendance externe.
- src/app/art-2026.css : animation légère du ballon avec désactivation automatique lorsque prefers-reduced-motion est activé.
- tests/glacier-data-identity.test.ts : tests de cohérence du symbole, de l'animation, du thème VIP et des tokens.
- scripts/visual-audit-all-pages.mjs : les messages d'erreurs navigateur complets sont désormais consignés dans le manifeste au lieu d'un simple compteur.
- .github/workflows/visual-preview.yml : le pipeline visuel exécute désormais les tests Vitest, les tests Python, ESLint, TypeScript et le build avant de lancer les captures. Les changements sous tests/** déclenchent aussi ce pipeline.

### Validation réelle
- Run 48610850002 sur un commit intermédiaire : tests applicatifs, tests Python et lint réussis ; TypeScript échoué uniquement à cause de deux regex de test utilisant le flag /s, non disponible avec la cible TypeScript du projet. Aucun build ni aucune capture n'ont été exécutés après cet échec.
- Correctif appliqué aux regex dans tests/glacier-data-identity.test.ts.
- Run 48611677880 sur le commit aced5e1bab9ab808ff8c802855f08294f3a8ef8f :
  - npm test : succès.
  - tests Python : succès.
  - npm run lint : succès.
  - npx tsc --noEmit : succès.
  - npm run build : succès.
  - installation Playwright/Chromium : succès.
  - serveur local : succès.
  - captures exhaustives : en cours au moment de cette mise à jour.
- Run intermédiaire 48607137940, artefact 16435249014 : 140 routes sur 186 et 420 captures sur 558 ; 27 anomalies consignées. Cet artefact est incomplet et ne constitue pas une preuve finale. Il ne doit pas être livré comme ZIP comparatif final.
- Baseline avant vérifiée : /mnt/data/BTTSPredict-visual-before.zip, 186 routes, 558 captures, 3 viewports, manifeste complet.

### Prochaine tâche obligatoire
1. Terminer le run 48611677880 et récupérer l'artefact de son SHA exact.
2. Vérifier dans le manifeste 186 routes et 558 captures valides, plus les planches de contact.
3. Examiner les erreurs de navigateur détaillées et les écarts lang/RTL sans modifier les cinq pages SEO protégées sans autorisation.
4. Inspecter les captures représentatives et les familles de pages, comparer les rendus avec la baseline et corriger les défauts bloquants/importants.
5. Relancer tests et captures après toute correction de code.
6. Ne créer le ZIP comparatif qu'après une campagne complète, une inspection visuelle suffisante et une vérification d'intégrité de l'archive.

### État de la refonte globale
- Les changements de cette session améliorent les tokens transversaux, l'identité SVG, le VIP et le pipeline qualité ; ils ne signifient pas que toutes les familles de pages ont déjà été inspectées ou que la refonte complète est close.
- Les grandes familles à valider restent : accueil, pronostics, fiches match, compétitions, résultats/statistiques/historique, VIP, pages éditoriales/légales et toutes les variantes FR/EN/AR/RTL.
- Les cinq pages SEO protégées restent protégées ; les expressions Plateforme N°1 Mondiale et BTTS & Over 2.5 Master doivent rester intactes.
- PR #181 reste en brouillon. Aucun merge, aucun déploiement, aucun changement de main ou de production.

---

## 25. Session du 10 décembre 2026 — correction des fiches match, visibilité des cotes et audit visuel exploitable

### Reprise et garde-fous
- Roadmap relue avant intervention ; travail poursuivi uniquement sur `refonte/promo-direction-artistique-2026-12-10` / PR #181.
- `main`, production et les cinq pages SEO protégées n'ont pas été modifiées. Aucun merge ni déploiement.
- Dernier SHA applicatif poussé : `fc6b65c11cb4ebf13e0f70b6befeb1fe2fc6a673`.

### Corrections applicatives
- `src/lib/teamLogoOverrides.ts` : ajout d'un remplacement ciblé pour le logo ESPN invalide de Marseille (ID 131298 vers le logo Marseille 176).
- `src/lib/matchPageLogos.ts` et `src/app/match/[slug]/page.tsx` : résolution des logos appliquée à toutes les fiches match, y compris EN, au lieu de deux seuls slugs FR.
- `src/components/bttsbet/PredictionCardV2.tsx` : ajout d'une rangée de cotes visible dans la carte lorsqu'une source fournit réellement les valeurs 1/N/2 et Over 2.5 ; les valeurs absentes restent masquées. Les cotes ne sont plus enfouies uniquement dans le panneau d'analyse.
- Le CTA de fiche est désormais un bouton visible et explicite (« Fiche du match » / « Match details » / traduction arabe), avec état focus accessible.
- `src/app/art-2026.css` : style compact de la rangée de cotes, alignement RTL conservé par une zone numérique LTR.
- `tests/art-system.test.ts` : garde-fou sur la présence et l'emplacement visible de la rangée de cotes.

### Audit visuel corrigé
- `scripts/visual-audit-all-pages.mjs` : journalisation des réponses HTTP 4xx/5xx et des requêtes échouées avec URL et type de ressource, en plus des erreurs console.
- Les captures des 186 routes sont désormais faites avec un consentement de test enregistré et analytics désactivé afin que le panneau cookie ne masque pas le contenu et qu'aucun appel Google Analytics externe ne pollue les erreurs réseau.
- Trois captures dédiées du panneau de consentement sont produites séparément (mobile, tablette, desktop) pour contrôler quand même son rendu.
- La page système `/maintenance` est correctement classée comme document anglais principal avec sections FR et AR ; son `lang=en` n'est pas une anomalie.
- `.github/workflows/visual-preview.yml` applique désormais `scripts/fix-html-lang.mjs out` après le build, comme le pipeline de déploiement, avant les captures EN/AR.

### Inspection visuelle effectuée sur le précédent artefact
- Artefact complet `16437297607` : 186 routes, 558 captures, 60 planches de contact.
- Les dix planches de contact mobile ont été ouvertes ; inspection pleine résolution effectuée sur accueil, hub promo, fiche match Paris FC–Marseille, BTTS du jour, VIP desktop/mobile et page promo Linebet arabe.
- Défauts confirmés : logo Marseille cassé sur la fiche match ; consentement qui recouvre une partie du contenu en navigation réelle ; densité éditoriale encore élevée sur certaines pages longues. La rangée de cotes était uniquement dans le panneau d'analyse, d'où la correction.
- Le panneau de consentement reste une interface réelle à examiner séparément ; les captures de contenu sans overlay ne remplacent pas cette vérification.
- L'inspection des planches permet le tri global mais ne remplace pas l'ouverture individuelle de toutes les captures pleine page. La revue page par page reste à achever.

### Validation en cours
- Run visuel actuel : `48618357998` (run #58), commit `fc6b65c11cb4ebf13e0f70b6befeb1fe2fc6a673`.
- Au dernier contrôle, le run #58 était encore sur l'installation des dépendances ; tests applicatifs, Python, lint, TypeScript, build, correction `lang`/RTL et captures n'avaient pas encore commencé. Attendre sa conclusion avant toute déclaration de réussite.
- Les runs précédents #51 à #54 sont échoués ou annulés ; aucun statut final n'est revendiqué pour le nouveau lot tant que le run #55 n'a pas terminé.

### Tâches restantes obligatoires
1. Attendre la fin du run #55 ; corriger tout échec de tests/build/capture avant d'examiner l'artefact.
2. Récupérer et vérifier l'artefact du SHA exact ; contrôler 186 routes, 558 captures, 60 planches et les 3 captures consentement.
3. Lire chaque URL de ressource en erreur et corriger les 404/échecs réels ; ne pas masquer les erreurs dans le script.
4. Ouvrir les nouvelles captures pleine page sans overlay, inspecter le rendu et comparer aux captures avant ; ouvrir aussi les captures consentement séparées.
5. Examiner individuellement les routes et langues restantes, notamment résultats/statistiques, pages légales, compétitions, pages EN/AR et VIP.
6. Poursuivre les corrections graphiques/éditoriales par famille, en préservant les cinq pages SEO protégées et les slogans de marque.
7. Relancer tests et captures après toute correction, puis constituer le ZIP avant/après vérifié et le rapport final.
8. Garder PR #181 en brouillon ; attendre une autorisation séparée avant tout merge ou déploiement.

### État
- Refonte globale : NON TERMINÉE.
- Lot logos/cotes/outillage audit : implémenté, validation CI et inspection après correction en attente.
- Autorisation merge/deploy : non.

---

## 26. Session du 10 décembre 2026 — audit ciblé 888Starz et correction de la hiérarchie mobile

### Constat visuel confirmé
- Artefact du run #58 ouvert et examiné : la capture mobile de `/bonus-888starz` montre bien le bloc code et les CTA avant le H1. Le titre apparaît beaucoup trop bas dans le premier écran.
- Cause trouvée dans `src/components/bttsbet/Star888PromoClient.tsx` : les deux colonnes du hero utilisent des ordres mobiles inversés (`order-2` pour le titre, `order-1` pour le code). Le desktop affiche le titre à gauche et le code à droite, mais le mobile affiche le code en premier.
- Le défaut concerne le composant partagé 888Starz : il touche les routes principales FR/EN/AR et la variante tutoriel 888Starz btts221.

### Corrections poussées sur la branche
- Inversion des ordres mobiles uniquement : le bloc titre/intro passe avant le bloc code/CTA sur petit écran ; l'ordre desktop reste inchangé.
- Les statuts 888Starz FR/EN/AR ne présentent plus « bonus jusqu'à 300 % », cashback ou bonus hebdomadaires comme avantages disponibles. Ils distinguent le code partenaire présenté par BTTSPredict de l'activation et de toute offre non confirmées.
- Les cartes de repères 888Starz affichent maintenant le code, la vérification de l'acceptation et la dépendance des conditions au pays/compte.
- Le composant partagé des pages partenaires localisées 1xBet/Linebet/Melbet/888Starz a été harmonisé : les statuts et repères ne promettent plus de bonus/cashback non vérifiés.
- Tests ajoutés/modifiés pour la hiérarchie mobile 888Starz et l'absence d'affirmations d'offres non confirmées.
- Commits applicatifs/tests : `de3743b4825f43e5969716d4407e36af3e32a976`, `5511dc4cb68f13b82e397fd7bbc1a78e980d2ca1`, `1e70969a55ed289287245a4f91570487f5619bf3`, `1d27626fde423deef5a7a2c988dc400fe4243004`.

### Validation en cours
- Run visuel #62 : `48627734555`, SHA `1d27626fde423deef5a7a2c988dc400fe4243004`.
- Build & Deploy PR #2319 : `48627743928`, même SHA. Vérifier que le job de déploiement reste ignoré pour cette branche.
- Aucun statut final n'est encore revendiqué pour ces changements.
- Le run #58 a bien produit 558 captures, mais a échoué sur des requêtes internes `net::ERR_ABORTED` déclenchées lors de la navigation/capture ; ce résultat ne permet pas de déclarer le contrôle réseau vert.

### Prochaines étapes obligatoires
1. Attendre les runs #62 et #2319 ; vérifier tests, lint, TypeScript, build et que deploy est `skipped`.
2. Récupérer le nouvel artefact #62 ; ouvrir individuellement les pages 888Starz FR/EN/AR, la variante btts221, puis Linebet, 1xBet et Melbet en mobile/tablette/desktop.
3. Confirmer visuellement que le H1 888Starz est le premier élément éditorial du hero mobile et que le code/CTA suit immédiatement.
4. Vérifier les titles/descriptions, canonical/hreflang, JSON-LD, liens affiliés, codes exacts et contenu rendu dans le HTML exporté pour les 20 routes promo.
5. Corriger les défauts réels, sans supprimer ni masquer les erreurs réseau utiles ; le script doit ignorer uniquement les aborts de navigation explicitement attendus, pas les vraies erreurs de ressources.
6. La refonte artistique globale reste NON TERMINÉE : les autres familles de pages (accueil, pronostics, fiches match, compétitions, résultats/statistiques/historique, VIP, pages légales et langues) doivent toujours être inspectées et corrigées.
7. PR #181 reste en brouillon. Aucun merge, aucun changement sur `main`, aucun déploiement de production sans autorisation distincte.


### Complément SEO 888Starz — distinction code partenaire / tutoriel
- L'URL `/bonus-888starz` conserve son intention « code promo 888Starz btts221 ».
- L'URL existante `/bonus-888starz-btts221` conserve sa route et son canonical, mais son title/H1 devient un vrai angle tutoriel (« Tutoriel 888Starz : comment saisir le code btts221 »), distinct de la page principale.
- Les métadonnées EN/AR et le headline Article JSON-LD localisés sont alignés sur cette intention tutoriel.
- Aucun changement de route, canonical ou hreflang n'a été demandé.
- Tests de distinction ajoutés. Commits : `ad8e3cb4414c33a68f4543b9a83d14f92691cfc1`, `c2cd610dd2a06f4b392ee2213774f57d044e3cd2`, `564b1ecaa11fac645adcdee084103c92a5bba4b7`, `c0092b6ce46d42e9ca7a35063f9965b1ff015108`.
- Le run visuel #62 a été annulé par les nouveaux commits successifs ; la campagne finale actuellement attendue est le run `48628091827` (visuel) et le build PR `48628096940`, SHA `c0092b6ce46d42e9ca7a35063f9965b1ff015108`.


---

## 28. Instruction propriétaire du 10 décembre 2026 — audit prioritaire des pages à trafic et vérité des offres partenaires

### Périmètre visuel autorisé sur les pages SEO protégées
- Instruction explicite du propriétaire : réaliser un audit visuel sérieux des pages les plus visitées et refaire leur design ainsi que leur hiérarchie visuelle.
- Les cinq pages historiquement protégées peuvent recevoir une refonte strictement visuelle : structure de présentation, hiérarchie, hero, composants, cartes, typographie, espacements, contrastes, navigation visuelle, responsive mobile/tablette/desktop.
- Interdictions inchangées sur ces cinq pages : ne pas modifier les URL, titles SEO, H1 textuels, meta descriptions, contenu éditorial stratégique/classé, canonical, hreflang, JSON-LD, redirections, liens SEO critiques ni fonctionnalités/données. Le texte existant peut être déplacé visuellement, jamais réécrit ou supprimé dans ce périmètre.
- Pages protégées : `/en/btts-and-over-2-5-predictions-today`, `/en`, `/en/over-2-5/predictions/today`, `/`, `/en/ai-correct-score-predictions`.
- Priorisation issue de l'export GSC 4–31 octobre 2026 : EN BTTS+Over 2.5 (333 clics), EN accueil (281), EN Over 2.5 (279), accueil FR (96), puis pages FR BTTS du jour (23) et Over 2.5 du jour (16). 90,2 % des clics de l'export viennent du mobile.
- Chaque audit doit inclure captures réelles à 390 px mobile, 768 px tablette et 1440 px desktop, inspection pleine page, défauts de hiérarchie/lisibilité/densité/CTA, et comparaison avant/après. Les planches de contact seules ne suffisent pas.

### Données commerciales confirmées par le propriétaire — règle obligatoire
- Le propriétaire confirme pour TOUS les bookmakers partenaires concernés (Linebet, 1xBet, Melbet et 888Starz) les avantages suivants : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine.
- Le propriétaire confirme que les codes partenaires sont utilisables dans tous les pays du monde.
- Présenter ces avantages et la portée mondiale comme des affirmations commerciales confirmées par le propriétaire, dans les versions FR/EN/AR. Ne plus les qualifier de non confirmés, hypothétiques, dépendants du pays, ni demander au visiteur de vérifier si le code fonctionne dans son pays.
- Codes exacts à préserver : Linebet `VISION221`, 1xBet `vipbtts`, Melbet `Bttswin`, 888Starz `btts221`.
- Ne pas inventer d'autres montants, avantages, exigences de dépôt, free spins supplémentaires ou conditions chiffrées qui n'ont pas été fournis.
- Les formulations contradictoires actuellement présentes dans `Star888PromoClient.tsx`, `LocalizedPromoClient.tsx`, `PromoValueContent.tsx`, les clients promo dédiés et les tests doivent être corrigées. Les tests ne doivent plus interdire les avantages confirmés par le propriétaire.

### Reprise immédiate
1. Terminer le run visuel #63 (`48628091827`, SHA applicatif `c0092b6ce46d42e9ca7a35063f9965b1ff015108`) et récupérer son artefact complet.
2. Inspecter en pleine résolution les cinq pages protégées et les pages FR/EN à trafic, en mobile/tablette/desktop ; établir les corrections visuelles sans toucher aux textes/SEO gelés.
3. Corriger les messages promotionnels partagés et dédiés pour appliquer uniformément les confirmations du propriétaire aux quatre bookmakers et aux trois langues ; mettre à jour les tests associés.
4. Effectuer un contrôle de diff SEO avant/après sur les cinq pages protégées, puis build, tests et nouvelle campagne visuelle.
5. Poursuivre ensuite l'audit des autres familles de pages selon la priorité de trafic et de conversion.
6. PR #181 reste en brouillon. Aucun merge, aucune modification de `main`, aucun déploiement de production sans autorisation explicite.

---

## 29. Session du 10 décembre 2026 — avantages confirmés appliqués, audit visuel rendu vert et validation SEO

### Reprise et vérifications
- Roadmap relue intégralement depuis `refonte/promo-direction-artistique-2026-12-10` ; point de reprise respecté (dernier commit applicatif `c0092b6`, dernier commit documentaire `46e2b6d`).
- PR #181 vérifiée par API : ouverte, brouillon, head `46e2b6d`, 64 fichiers, aucune fusion. `main` non modifiée.
- Run visuel `48628091827` (run #66, SHA `c0092b6`) : statut « failure » **uniquement** à cause des `net::ERR_ABORTED` internes ; artefact `bttspredict-complete-visual-audit` (249 Mo, 622 fichiers) téléchargé et examiné.
- Analyse du manifest du run #66 : 186 routes, 558 captures, **0 débordement horizontal, 0 erreur console, 0 réponse HTTP ≥ 400, 0 erreur de langue/RTL** ; les 445 « failures » du run ne contenaient que 1294 requêtes `net::ERR_ABORTED` (1260 fetch + 34 script), toutes des annulations de navigation/préfetch.

### Correction du défaut mobile 888Starz — vérifiée visuellement
- Captures pleine résolution du run #66 ouvertes (`bonus-888starz-mobile-full.png`, `bonus-888starz-btts221-mobile-full.png`, variantes EN/AR) : le H1 « Code promo 888Starz btts221 » est bien le premier élément éditorial du hero mobile, suivi du bloc code/CTA (correctif `order-1`/`order-2` confirmé).
- La distinction SEO code partenaire vs tutoriel est visible (title tutoriel distinct, encart de renvoi au-dessus du hero sur la variante btts221).

### Avantages partenaires confirmés par le propriétaire — appliqués uniformément
- Nouvelle règle appliquée dans tout le site : bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine, codes utilisables dans tous les pays du monde — présentés comme affirmations commerciales confirmées, en FR, EN et AR.
- Fichiers réécrits : `promo-faq.ts` (FAQ 4 bookmakers × 3 langues), `PromoValueContent.tsx` (panneau « Avantages partenaires confirmés » + bloc portée mondiale), `LocalizedPromoClient.tsx` (1xBet, Linebet, Melbet), `Star888PromoClient.tsx` (888Starz), clients FR dédiés (`XbetClient`, `LinebetClient` international et Sénégal, `MelbetClient`), hubs `codes-promo` (FR) et `promo-codes` (EN) avec FAQ visibles et JSON-LD alignés, `LinebetInternationalGuide.tsx`, `PromoVerificationGuide.tsx`, sous-titre 888Starz de `PromoCodeSection.tsx`.
- Les 4 codes exacts et la casse restent verrouillés : `VISION221`, `vipbtts`, `Bttswin`, `btts221`. Aucun montant ni condition supplémentaire inventé.
- Tests mis à jour pour exiger les avantages confirmés et re-interdire les formulations de doute (« non confirmé », « disponibilité selon le pays ») : `promo-value-content`, `star888-promo-faq`, `promo-seo-titles`, `promo-verification-guide`, `promo-hubs-and-doublons`, `promo-hub-professional-design`.
- `i18n.ts` (contenant déjà « Offres partenaires confirmées : 300 % worldwide ») n'a pas été modifié ; aucune régression sur les gels.

### Audit visuel rendu vert avec preuve (script corrigé)
- `scripts/visual-audit-all-pages.mjs` : les `net::ERR_ABORTED` sur ressources same-origin (fetch/script/stylesheet/other) sont re-vérifiés par GET HTTP direct après capture ; s'ils répondent 2xx, ils sont démontrés comme aborts de navigation (préfetch annulé à la fermeture du contexte) et comptés séparément (`benignAborts`, visibles dans le manifest).
- Toute autre erreur reste un échec réel : autre code Chromium, URL hors origine, URL re-vérifiée non 2xx, HTTP ≥ 400, erreurs console, overflow, lang/dir.
- Audit local complet après corrections : **186 routes, 558 captures, 0 échec, 1264 aborts bénins vérifiés** (chaque URL a répondu 2xx).

### Refonte visuelle — progression
- Sélection « Non » affirmée sur toutes les cartes de pronostics (`art-2026.css`, `refonte-2026.css`) : pastille neutre bordée au lieu d'un texte grisé qui ressemblait à un état désactivé ; « Oui » conserve sa pastille accent/lavande. Information jamais portée par la couleur seule.
- Inspection pleine résolution (artefact run #66 + build local) des familles : accueil FR/EN, pages du jour BTTS/Over 2.5/combine, fiches match (mobile + desktop), compétitions (index + détail), résultats vérifiés, historique, statistiques, VIP (mobile + desktop), pages légales, hubs et pages promo — rendu cohérent avec la direction artistique noir/graphite, bleu glacier et lavande, navigation mobile inférieure sans recouvrement.
- Les cinq pages SEO protégées : aucune modification de fichier au-delà du CSS partagé ; `git diff 46e2b6d..HEAD` confirme 0 ligne modifiée dans les 8 fichiers `page.tsx` concernés.

### Validation SEO et promotionnelle (script dédié, build local)
- 19 routes promo + 5 pages protégées contrôlées : title/description/canonical présents et uniques, hreflang AR présents, JSON-LD présents, codes exacts par page, liens affiliés (domaines de tracking `lb-aff.com`, `reffpa.com`, `refpa3665.com`, `888ghta.com`) tous en `rel="sponsored nofollow noopener"`, liens « règles officielles » en `rel="noopener noreferrer"` (informationnels, non affiliés).
- Aucune formulation contradictoire dans le HTML exporté ; avantages (300 %, cashback, free spins, portée mondiale) présents sur les 19 routes promo dans les trois langues.
- Titles/canonicals des cinq pages protégées identiques à `tests/fixtures/seo-protected-baseline.json` (contrôle exécuté sur `out/`).
- `npm test` : 938/938 ; Python : 49/49 ; `npm run lint` : 0 erreur ; `npx tsc --noEmit` : succès ; `npm run build` : exit 0 (187 fichiers HTML, 0 JSON-LD invalide, 0 image sans alt).

### Commits de la session
- `6efef3f` feat(promos): avantages confirmés par le propriétaire (300 %, cashback, bonus hebdo, free spins) dans tous les pays
- `95d8c8c` feat(audit+design): classement preuves des aborts ERR_ABORTED et sélection « Non » affirmée
- `15bed4d` chore: retire allowScripts local ajouté par l'environnement d'exécution

### Restant
1. Pousser la branche et attendre les workflows CI (visuel + build PR) jusqu'au résultat final ; vérifier que deploy reste ignoré.
2. Récupérer l'artefact CI et contrôler les captures des pages promo et des pages protégées.
3. Constituer l'archive avant/après (run #66 avant, run post-corrrections après) avec inventaire des routes et contrôle d'intégrité.
- PR #181 reste en brouillon. Aucun merge, aucune modification de `main`, aucun déploiement de production sans autorisation explicite.

---

## 30. Session du 11 décembre 2026 — SEO transactionnel complet des pages promo, fraîcheur honnête et audit metadata précis

### Reprise et état au démarrage
- Branche à `737ee0f` (session 29), les deux workflows CI du SHA `737ee0f` verts (build PR + audit visuel), deploy ignoré.
- Le travail SEO transactionnel de la session précédente était resté non commité localement (module `promo-seo.ts` + 13 fichiers modifiés). Il a été terminé, testé, committé (`f1d5483a`) et poussé au lieu d'être refait.

### Titles/H1 transactionnels — requête exacte, année, code
- Nouveau module `src/lib/promo-seo.ts` (unique source de vérité) : title, meta description et H1 construits par bookmaker × langue × variante (`main`, `senegal`, `tutorial`), avec année dérivée du module de date de build Dakar (`promo-build-date.generated.ts`, généré par `scripts/update-promo-dates.mjs` en prebuild).
- Formules : FR « Code promo {marque} {année} : {code} — bonus de 300 % » ; EN « {Brand} Promo Code {année}: {code} — 300% Bonus » ; AR « برومو كود {marque} {année}: {code} — بونص 300% » ; variante Sénégal distincte ; tutoriel 888Starz distinct.
- Les anciens H1 visibles de vérification (« où le saisir et le vérifier », « comment le vérifier », équivalents EN/AR) ont été remplacés dans `LocalizedPromoClient`, `Star888PromoClient`, `PromoLandingShell` (via `promoSeoH1`) et les clients FR dédiés (`XbetClient`, `LinebetClient` international et Sénégal, `MelbetClient`) : la promesse de la SERP est désormais la même sur la page, pour ne plus perdre le clic entre Google et l'atterrissage.
- Libellé breadcrumb JSON-LD 1xBet harmonisé (« Code promo 1xBet vipbtts »).
- `dateModified` JSON-LD alimenté par la date de build sur toutes les routes promo ; label visible « Mis à jour le 10 décembre 2026 » (FR/EN/AR) ajouté au hero de `PromoLandingShell` et du client 888Starz. La date reste une actualisation éditoriale, jamais une vérification d'offre opérateur (règle verrouillée par test).

### Audit metadata précis (fin des faux positifs)
- `scripts/verify-seo.mjs` distingue désormais les **vrais doublons** de titles (URL canoniques distinctes qui se concurrencent) des **alias volontaires** (même canonical consolidé ; jumeaux 404 `404.html`/`_not-found.html`).
- Résultat sur 187 pages : 187/187 titles, 184/187 descriptions (3 pages volontairement noindex), 0 vrai doublon, alias documentés.
- Contrôle du HTML exporté : titles transactionnels présents FR/EN/AR sur les routes promo, codes exacts, `dateModified`, liens affiliés `rel="sponsored nofollow noopener"`.

### Tests
- Nouveau fichier `tests/promo-seo-transactional.test.ts` (45 verrous) : formules exactes par langue, présence du code et de l'année, longueurs SERP, avantages confirmés sans montants inventés (aucun autre chiffre que 300 %), interdiction des anciens titles de vérification, H1 par langue, fraîcheur honnête, gel des 5 pages protégées (aucun import du module).
- Tests historiques mis à jour sur la nouvelle intention (`promo-seo-titles.test.ts`) : fraîcheur honest-by-design, distinction code/tutoriel via le module, H1 Sénégal via la variante dédiée.
- Suite : **983/983** ; lint 0 erreur ; `tsc --noEmit` succès ; build exit 0.

### Validation CI sur `f1d5483a`
- Build & Deploy PR run `48663527047` : **success**, job `deploy` **skipped**.
- Audit visuel run `48663518429` : **success** — 186 routes, 3 viewports, 558 captures, 0 échec, 0 débordement, 0 erreur console, 0 HTTP ≥ 400, 1292 aborts bénins re-vérifiés.
- Vérification visuelle en pleine résolution : hero Linebet FR (H1 transactionnel + label fraîcheur + code + avantages), 888Starz FR mobile (H1 en premier élément éditorial, défaut mobile confirmé corrigé), Linebet AR (RTL, code isolé LTR, label fraîcheur arabe), accueil FR protégée (direction artistique cohérente, SEO intact).

### Preuves archivées
- `download/btts-seo-refonte-2026-12-11/` : hero avant/après (run #67 vs run #68) des 10 routes promo clés FR/EN/AR, manifestes complets des deux runs, `VERIFICATIONS.txt`, `LISEZMOI.md` avec l'historique des trois points de contrôle (runs #66/#67/#68).
- Artefacts CI complets (249 Mo, 563 fichiers) : runs `48628091827` (c0092b6), `48663518429` (f1d5483a).

### Restant
- Publication : PR #181 toujours en brouillon, aucun merge, aucun changement de `main`, aucun déploiement de production sans autorisation explicite du propriétaire.
- Après publication : suivre l'évolution des impressions/clics des requêtes promo dans la Search Console ; l'année du title se mettra à jour automatiquement à chaque build (aucun entretien manuel).


---

## 11 décembre 2026 — Pages Score exact IA FR/EN

**Branche** : `feat/ai-correct-score-navigation-2026-12-11`  
**PR** : #184 (brouillon) — aucune fusion ni publication à ce stade.

### Travail réalisé
- Ajout du raccourci Score exact IA au menu latéral, au tiroir mobile et à la navigation desktop, avec libellés FR/EN/AR.
- Remplacement du contenu d'indisponibilité sur les pages FR et EN par un flux de pronostics alimenté depuis `public/predictions.json`.
- Réutilisation des objets `ai_extended_markets.exact_score` produits par le pipeline Gemini existant. Aucune prédiction ou probabilité n'est fabriquée par l'interface.
- Filtrage : provenance Gemini versionnée, source de données ESPN, échantillon exact-score ≥ 5, au moins 4 matchs enregistrés par équipe, score au format valide, probabilité dans les bornes du générateur, exclusion des coups d'envoi passés et déduplication par match.
- Affichage des sélections, probabilités indicatives, échantillons, compétition et heure Dakar/GMT en FR/EN/AR.
- Descriptions SEO FR/EN actualisées ; URL, titres, canonicals et hreflang conservés.
- Tests ajoutés pour le filtrage, les doublons, les horaires et la conservation des marchés exact-score dans l'export public.

### État des données au contrôle
- Le flux source du 11 décembre contenait 31 lignes avec un marché exact-score renseigné, correspondant à **16 matchs distincts à venir** à 06:58 GMT.
- Les probabilités affichées sont des estimations du modèle Gemini et ne sont pas présentées comme des probabilités calibrées ou des garanties.
- Le pipeline planifié existant régénère les données et les marchés complémentaires ; la page lit le flux public mis à jour.

### Validation et livraison
- CI PR et déploiement Preview en attente de validation complète au SHA courant.
- Audit visuel mobile/desktop du Preview à effectuer après disponibilité du build.
- Fusion puis publication autorisées uniquement si tests, Python, lint, TypeScript, build et vérifications visuelles sont tous verts.
- Publication strictement **code-only** : aucun rafraîchissement des données, aucune modification d'archives et aucune purge non requise.


---

## 32. Session du 11 décembre 2026 — Audit production après GLM et plan de correction visuelle

### 32.1 État réel de la production vérifié avant toute modification

- SHA de production au démarrage : `3571e2d43c067e542f65ac167d7a80dfd65b0fea`.
- PR #184 : fusionnée (`06c6eccc78ea15ccd9cd8d0d4c9170a112ea3e51)); raccourci Score exact IA ajouté à la navigation et pages FR/EN alimentées depuis le flux public.
- PR #185 : fusionnée (`3571e2d43c067e542f65ac167d7a80dfd65b0fea)); correctif du déploiement code-only autorisant uniquement les shells HTML/RSC des deux pages Score exact, sans ouvrir le transfert des autres pages ou des données.
- Workflow de déploiement #48737875162 : **success**. Tests de régression, tests des gardes d'enrichissement, lint, TypeScript, build statique, allowlist FTP, sauvegarde de rollback, transfert FTP et vérification du site live sont réussis. Étapes de refresh ESPN/Gemini, mise à jour d'historique, commit de données et prune d'archives ignorées conformément au mode code-only.
- Le flux de production `/predictions.json` contient 31 lignes ; 30 lignes passent les critères exact-score du composant ; après déduplication, **16 rencontres à venir distinctes** sont publiables au contrôle de 08:13 UTC. Exemple observé : Stade Laval–Dunkerque, score estimé 1-1, probabilité modèle 48 %, échantillon 5. Ces valeurs proviennent du flux existant et ne doivent pas être recalculées ou inventées par l'interface.
- La capture HTML brute des pages Score exact renvoie encore le placeholder serveur « Chargement des pronostics… » et un compteur initial à zéro. Ce HTML est rendu avant l'exécution du composant client : il ne prouve donc pas à lui seul que le navigateur affiche zéro après hydratation. **Le contrôle navigateur après hydratation et les captures visuelles mobiles/desktop restent obligatoires** avant validation de la correction.
- La capture de référence fournie par le propriétaire (06:58) montre le bloc hero entouré avec trois boutons très hauts et empilés, une bande de métadonnées volumineuse, puis une carte vedette dont le ballon holographique central prend beaucoup de place. Le code de la branche de production comporte déjà une règle mobile en grille (CTA principal sur une ligne, deux secondaires sur la ligne suivante) : vérifier le rendu calculé réel et les éventuelles règles CSS concurrentes au lieu de supposer que cette règle est appliquée.
- Le composant exact-score actuel utilise `grid gap-4 md:grid-cols-2`; chaque `article` n'a pas de contrat explicite `h-full/flex-col`, les zones d'équipes et le pied de carte peuvent grandir selon la longueur des noms/libellés. C'est une cause structurelle plausible des hauteurs irrégulières et débordements rapportés. Elle doit être confirmée par mesures DOM et captures sur les deux langues.

### 32.2 Plan de travail validé pour la prochaine tranche

**Phase A — Cartes Score exact IA (FR et EN en priorité, AR à contrôler pour cohérence)**

1. Construire une grille responsive dont les cartes d'une même rangée ont une hauteur uniforme (`grid-auto-rows: 1fr`, cartes en `flex flex-col h-full` ou équivalent robuste).
2. Stabiliser les zones internes : en-tête compétition/date, ligne équipes-score, tuiles probabilité/échantillon et pied de carte. Les noms longs doivent pouvoir revenir à la ligne sans pousser le score, déborder du cadre ou créer des hauteurs aléatoires.
3. Donner au pied de carte une position cohérente en bas (`margin-top: auto`), conserver les données, probabilités, horaires et avertissements. Ne pas tronquer les noms de clubs ni masquer une information utile.
4. Vérifier les cas extrêmes : noms longs, ligues longues, horaires, traduction anglaise, arabe RTL, 0/1/plusieurs cartes, erreurs/chargement et écran étroit.

**Phase B — Hero et CTA de l'accueil mobile**

1. Recomposer les trois actions sans en supprimer aucune : CTA principal compact et clairement prioritaire ; Historique public et Historique VIP sur une seconde rangée compacte, avec libellés lisibles.
2. Réduire hauteur, padding, taille typographique et espaces verticaux sans descendre sous une cible tactile accessible (44 px recommandés).
3. Compacter la bande Marchés / Méthode / Fuseau en trois cellules alignées, sans texte coupé ni défilement horizontal.
4. Contrôler les règles CSS concurrentes et le rendu réel aux largeurs 320, 360, 375, 390, 430 et 520 px, puis tablette et desktop. Le visuel de référence est un point de comparaison, pas une preuve de l'état exact après le dernier déploiement.

**Phase C — Carte « Signal en vedette » et artefact de marque**

1. Réduire la hauteur globale de la carte et les espacements superflus sans retirer les informations de match, les sélections BTTS/Over 2.5, les partenaires ni le bouton d'analyse.
2. Remplacer le grand ballon holographique générique par un artefact graphique propriétaire BTTSPredict : « Signal Core » compact, construit autour d'un emblème géométrique/monogramme de marque, d'un tracé tactique et d'anneaux de signal discrets. L'artefact doit évoquer l'analyse et la détection de signaux football, pas un logo de bookmaker ou une illustration de casino. La direction finale sera contrôlée sur capture avant validation.
3. Réduire le poids visuel du décor et donner la priorité à l'affiche, au marché, à la sélection et à l'accès à l'analyse. Préserver `prefers-reduced-motion`, pause hors écran et faible consommation sur Android.

### 32.3 Protocole d'audit obligatoire avant validation

- Captures pleine page et captures rapprochées de chaque composant avant/après, en production de référence puis sur preview de la branche : accueil FR/EN/AR ; Score exact FR/EN/AR.
- Viewports : 320×740, 360×800, 375×812, 390×844, 430×932, 768×1024, 1024×900 et 1440×1000.
- Mesures DOM après hydratation : nombre de cartes, hauteur de chaque carte, bounding boxes des enfants, overflow horizontal/vertical, textes qui sortent du cadre, CTA et zone hologramme/artefact.
- Critères d'acceptation : aucune carte d'une même rangée de hauteur incohérente ; aucun contenu qui déborde ; aucun texte coupé ; pas de scroll horizontal ; CTA accessibles et hiérarchie claire ; carte vedette sensiblement plus compacte ; identité BTTSPredict reconnaissable ; FR/EN/AR/RTL corrects.
- Tests automatisés à ajouter : hauteur/stretch et structure de cartes, longues chaînes, CTA mobile, absence de débordement, reduced-motion et conservation des données. Puis tests complets, Python, lint, TypeScript, build et audit visuel exhaustif.
- Toute capture ou mesure non obtenue doit être explicitement signalée comme non vérifiée ; ne jamais déclarer l'audit visuel vert sur la seule base du build ou du HTML statique.

### 32.4 Garde-fous et statut

- Aucune modification des URL, titles, H1, descriptions, canonicals, hreflang, JSON-LD, contenus stratégiques ou signaux SEO des cinq pages protégées.
- Aucun changement au pipeline ESPN/Gemini, à `predictions.json`, aux historiques publics/VIP, aux archives, aux cotes ou aux liens partenaires dans cette tranche de design.
- Ne pas modifier `main`. Pas de merge, publication ni déploiement tant que l'audit visuel n'est pas réellement terminé et que le propriétaire n'a pas autorisé la livraison. Si la livraison est autorisée, mode **code-only** strict, sans refresh de données, sans modification d'archives et sans prune.
- **État de cette session :** audit production et plan consignés ; branche dédiée créée ; feuille de route mise à jour. Aucun code applicatif modifié, aucune PR ouverte, aucun déploiement déclenché.


## 33. Session du 11 décembre 2026 — Première implémentation de la tranche visuelle

### Changements réalisés sur la branche dédiée

- Branche : `fix/visual-home-score-cards-2026-12-11`, issue de la production `3571e2d43c067e542f65ac167d7a80dfd65b0fea`.
- `CorrectScoreFeed.tsx` : grille en lignes de hauteur uniforme, cartes en flex pleine hauteur, zone équipes dimensionnée et noms autorisés à revenir à la ligne, pied de carte ancré en bas. Les textes FR/EN/AR, les critères de sélection, les données, les probabilités et la logique de chargement restent inchangés.
- `Hero.tsx` : aucune modification de contenu ou de logique. Les trois CTA existants sont conservés.
- `HeroHologram.tsx` : remplacement du ballon par un emblème SVG original « BTTSPredict Signal Core » (monogramme, structure géométrique et ligne de signal). Le suivi hors écran et de visibilité de l'onglet est conservé.
- `art-2026.css` : CTA du hero organisés en grille compacte (CTA principal pleine largeur, deux actions secondaires côte à côte), bande de confiance resserrée, scène centrale réduite et styles responsives ajoutés. Animations décoratives neutralisées avec `prefers-reduced-motion`.

### Commits de cette tranche

- Cartes Score Exact : `eb567ad6d2b5ee00ddefcb2c863939be9886d0ba`.
- Emblème Signal Core : `9e82ad596aa43db9ac4d880582023a5ce3472e34`.
- Ajustements hero : `dbe608a1e7311278e56d9d5da5b165932bec35e9`.

### État des contrôles — à ne pas confondre avec une validation finale

- Les trois fichiers modifiés ont été écrits uniquement sur la branche dédiée.
- Aucun fichier de données, route, métadonnée SEO, contenu protégé, historique, pipeline ou configuration de déploiement n'a été modifié.
- Aucun merge ni déploiement effectué.
- **Tests automatisés non encore exécutés sur cette série.** Aucun workflow push n'a été retourné pour le dernier commit.
- **Audit visuel réel non encore exécuté** : les captures post-hydratation aux largeurs mobile/tablette/desktop, les mesures DOM et le contrôle RTL restent obligatoires. Ne pas déclarer cette tranche validée avant ces contrôles.

### Suite immédiate

1. PR brouillon #186 ouverte : https://github.com/prophete221/bttspredict/pull/186. Elle cible `main`, sans fusion ni déploiement.
2. Comparaison GitHub : 5 commits d'avance, 0 en retard ; 4 fichiers modifiés (3 fichiers applicatifs + feuille de route). Aucun workflow `push` ni `pull_request` n'est retourné pour le SHA courant à ce stade ; les contrôles CI ne sont donc pas confirmés.
3. Obtenir un rendu navigateur post-hydratation et capturer les pages Score Exact FR/EN ainsi que les trois variantes de la page d'accueil FR/EN/AR.
4. Mesurer les hauteurs des cartes et les débordements aux viewports définis au §32 ; ajuster si nécessaire.
5. Reprendre la feuille de route après les résultats réels, puis soumettre le rapport à validation. Aucun merge ou déploiement sans autorisation explicite.


### 33.1 — Échec CI identifié et correction du test

- Première exécution PR #186 : workflow `48744837994`, job `pull-request-checks` en échec pendant `Run tests`.
- Résultat : 988 tests réussis sur 989 ; seul `tests/hero-hologram.test.tsx` échouait car il exigeait les anciens sélecteurs `.hp-holo__ball` et `.hp-holo__field`, retirés intentionnellement avec l'ancien ballon.
- Correction : le test vérifie maintenant la scène SVG, le monogramme `.hp-signal-core__mark`, le balayage `.hp-signal-core__scan`, l'absence d'image et l'absence de l'ancien ballon.
- Commit correctif : `7fcb59b328ba1b9018936e085483469f910c6a42`.
- Nouvelle exécution PR : workflow `48746656813`, observé en cours d'exécution. Aucun résultat final n'est encore confirmé.
- Le déploiement reste sauté par le workflow PR ; aucune publication ni modification de production.


## 34. Session du 11 décembre 2026 — Correction de portée CSS du hero et reprise QA

### Vérifications réelles
- PR #186 est fusionnée sur `main` au commit `e2be4988c9287a04314aa9714d342c1776663aac`.
- Workflow PR #186 `48746656813` : job de contrôles terminé avec succès ; tests, lint, TypeScript et build statique verts. Le job `deploy` est ignoré. Cela ne constitue pas une validation visuelle ni une publication.
- Lecture directe du CSS fusionné : les règles ajoutées sous le commentaire « HERO MOBILE » appliquaient `display:grid` aux CTA sans media query, donc aussi au desktop, alors que les règles desktop existantes définissent les CTA en flex. De plus, `grid-template-columns` était appliqué à `.hp-hero__trust` sans changer son `display:flex`, donc la grille de trois cellules n'était pas réellement activée.
- Le HTML public de l'accueil répond en HTTP 200 et conserve les métadonnées SEO observées. Le scrape statique ne prouve pas le rendu après hydratation.
- Tentative de mesure navigateur : le runner Firecrawl ne dispose pas du module Playwright, en Node comme en Python. Aucune capture post-hydratation ni mesure DOM n'est déclarée comme réalisée.

### Correction appliquée sur branche dédiée
- Branche : `fix/visual-home-mobile-qa-2026-12-11`, créée depuis le nouveau `main` (`e2be4988...`).
- Fichier : `src/app/art-2026.css`.
- Commit CSS : `252017b3718f3d3a3332f97a1ee85a5280848398`.
- Les CTA compacts et la bande de confiance en grille sont maintenant limités à `max-width:640px`. `display:grid` est explicite pour la bande de confiance. Le desktop conserve le layout flex initial. Les styles du Signal Core et les animations reduced-motion sont conservés.
- Test ajouté : `tests/home-hero-responsive-layout.test.ts` (commit `e33bd41b52e5fb0de5a1b0a1c3e0bed1127ec9b5`, puis assertion desktop/mobile affinée dans `8a1fbe8f105a21002a08a0540c213f91e172ed32`). Il verrouille le flex desktop, la grille CTA uniquement mobile, le minimum tactile 44 px et la vraie grille de confiance.
- Aucun texte, lien, URL, metadata, donnée, historique, pipeline ou fichier de configuration de déploiement n'a été modifié.

### Suite obligatoire
1. PR brouillon #188 ouverte : https://github.com/prophete221/bttspredict/pull/188. Workflow PR #48799488833 en cours sur le commit initial de la PR ; job `deploy` ignoré. Le dernier commit de test `8a1fbe8` doit encore recevoir une exécution CI confirmée.
2. Exécuter les tests complets, lint, TypeScript et build ; corriger tout échec.
3. Obtenir un vrai navigateur avec Playwright ou équivalent et réaliser les captures/mesures après hydratation sur les viewports du §32, accueil FR/EN/AR et Score exact FR/EN/AR.
4. Vérifier les hauteurs des cartes, le rendu des noms longs, le RTL, l'absence de débordement, la taille tactile des CTA, la hiérarchie desktop et mobile, le Signal Core et reduced-motion.
5. Mettre à jour cette feuille après les résultats. Aucun merge ni déploiement sans autorisation explicite.


## 35. Session du 11 décembre 2026 — Audit navigateur post-hydratation et correction du CTA VIP

### Mesures navigateur réelles
- Ouverture de la homepage publique dans le navigateur Firecrawl, puis exécution des mesures DOM après chargement du JavaScript. La largeur du viewport a été réglée explicitement par le navigateur, et non déduite du paramètre mobile du scraper.
- À 390 px sur la production de référence : les trois CTA étaient empilés verticalement (display:flex, direction colonne), le bandeau de confiance était déjà rendu en grille par les styles actifs du site, et le document ne présentait pas de scroll horizontal.
- La CSS exacte de la branche fix/visual-home-mobile-qa-2026-12-11 a ensuite été injectée temporairement dans les pages publiques en lecture seule, sans écrire sur le site. Cela permet de tester le delta CSS de la PR sur le DOM réellement hydraté ; ce n'est pas un déploiement ni un preview de build complet.
- Résultats FR et EN aux largeurs 320, 360, 375, 390, 430, 520, 768, 1024 et 1440 px : aucun débordement horizontal du document ; CTA en grille deux rangées jusqu'à 640 px ; CTA en flex au-dessus de 640 px ; bande confiance en trois colonnes sur mobile.
- Défaut complémentaire identifié : à 320 px, le CTA Historique VIP avait un scrollWidth de 146 px pour 120 px disponibles ; à 390 px, 164 px pour 155 px disponibles. Le badge décoratif VIP répétait le mot déjà présent dans le libellé et provoquait la coupe.
- Correction ajoutée dans src/app/art-2026.css : sur mobile, gap 4 px, padding horizontal 6 px, texte 12 px et masquage du badge décoratif redondant. Re-test navigateur 320–520 px : scrollWidth === clientWidth pour le CTA VIP, hauteur 44 px minimum.
- Test tests/home-hero-responsive-layout.test.ts étendu pour verrouiller ce comportement. Le test a aussi été corrigé pour repérer le véritable titre de section CSS (14. HERO MOBILE + SIGNAL CORE) plutôt qu'un commentaire inexistant ; cela évite que les assertions ciblent accidentellement une autre media query.

### Limites constatées et suite
- Vérification du code source : locale-route-policy.ts autorise explicitement l'arabe uniquement sur les cinq routes promotionnelles de arabic-promo-routes.ts. La homepage localisée n'accepte que en et la page Score exact localisée n'émet que en ; les 404 de /ar et /ar/ai-correct-score-predictions sont donc conformes à la politique actuelle, pas un défaut de déploiement. Les pages promo arabes testées sont bien servies avec lang=ar et dir=rtl. Une extension de l'arabe à l'accueil/Score exact reste une décision produit distincte, avec traductions et vérification SEO.
- La carte .hp-live mesurait environ 401 px à 390 px sur la base. Après les règles compactes mobile ajoutées dans la branche, mesures DOM simulées : 351 px à 360–520 px et 358 px à 320 px ; les partenaires tiennent sur une ligne et aucun scroll horizontal n'est mesuré. Les équipes restent empilées et lisibles. Ce contrôle applique la CSS de branche au DOM public hydraté ; il ne remplace pas encore un preview de build complet.
- Le rendu testé est une simulation CSS appliquée temporairement à la production publique ; il ne remplace pas les captures d'un build de la branche ni un audit des pages Score exact.
- Commits de correction de cette session : CSS VIP e43dff42ac456ed7234926fda280aadfa475fb6b ; test VIP 95ebb2e1b6f899488e99d92f2da45943d6dfdd92 ; ancrage test 81329e7066636a09dd0834aff6ccd6b7ac7b3a64 ; compaction carte 6162da52eddb4f8a66bcde6bb156b133894ddb4b ; test carte a5be0aea78fc2c583f801a3d75874afbf6a465cc ; test de portée renforcé 5969397ce8c56de07a475d590798035457cbdbf8 ; test final réécrit 2376f3ead26467755f77f9da4920d0513a39aea5 ; correction de la note RTL 2c34856fa33af790b5aba797bd80c5b888887d0d.
- PR #188 reste brouillon, non fusionnée ; main reste au SHA e2be4988c9287a04314aa9714d342c1776663aac. Aucun déploiement déclenché. Attendre une CI verte sur le dernier SHA et compléter les captures/contrôles manquants avant validation.

## 36. Session du 11 décembre 2026 — Refonte structurelle validée de la carte vedette mobile

### Décision produit
Le propriétaire a validé la nouvelle hiérarchie proposée après rejet du rendu mobile précédent. Le périmètre est la carte « Signal en vedette » et son hero d'accueil ; la validation ne vaut ni fusion ni déploiement.

### Modifications poussées sur la branche dédiée
Branche : `fix/visual-home-mobile-qa-2026-12-11` (PR brouillon #188).

- `src/components/bttsbet/Hero.tsx` :
  - retrait de la scène holographique du ballon qui occupait le centre de la carte ;
  - deux tuiles de marché toujours présentes : BTTS et Over 2.5 ;
  - lorsqu'un marché n'est pas présent dans les données, affichage explicite « Non publié » / « Not published » / traduction arabe, sans fabriquer de sélection ;
  - prise en charge des champs de cote existants `odds` et `coteProposee`, uniquement si une valeur numérique valide supérieure à 1 est fournie ; sinon affichage « Non fournie » ;
  - ajout d'un emplacement VIP verrouillé avec lien localisé réel vers la page VIP ;
  - maintien des données de match, des liens partenaires et du bouton d'analyse.
- `src/app/art-2026.css` :
  - suppression visuelle de la scène décorative et de son halo ;
  - deux tuiles de marché côte à côte avec accents distincts BTTS / Over 2.5 ;
  - zone VIP discrète et accessible, logos partenaires réduits ;
  - réduction supplémentaire des espaces verticaux du hero mobile.
- `tests/home-hero-responsive-layout.test.ts` :
  - tests de régression ajoutés pour l'absence de ballon décoratif, les deux marchés sans données inventées, la lecture des cotes et la destination VIP.

### Commits
- Carte et marchés : `c272b0c471806ef78fb4273530bcfa4da3193926`.
- Nettoyage import / libellés : `0e92a75a946c16ff9ef834b9b38a3720b39303de`.
- CSS de hiérarchie : `2cb2c07d42b999189bf89eb746543b7382075f33`.
- Tests de régression : `f341c85a0d1ae308e870ce937aeebafd714de1d3`.
- Simplification des fixtures : `48c0a6d0c55481bb9eae767dd803691b61a857db`.
- Renforcement du layout mobile CTA en deux colonnes (historique public et VIP côte à côte) : `a2d6287b72c6e34e8e8efaf977b4bf174e0d5c7c`.
- Test de non-régression des deux actions d'historique côte à côte : `19cde727fe6864b25a2d20c1b04d8402dff057b9`.

### Validation restante
- Dernier head confirmé après ajout du test CTA : `19cde727fe6864b25a2d20c1b04d8402dff057b9` (à reporter également dans le corps de PR après cette mise à jour documentaire). Aucun workflow CI n'est retourné pour le SHA précédent par les requêtes de runs disponibles ; la CI du dernier head reste non confirmée. Les tests, lint, TypeScript et build ne sont donc pas encore confirmés sur cette série.
- Contrôle visuel sur build de branche encore requis, aux viewports mobile/tablette/desktop, et en FR/EN/AR lorsque les routes sont réellement disponibles.
- Vérifier que les cotes réelles du flux sont bien transmises sous `odds` ou `coteProposee` ; en leur absence, l'interface indique clairement qu'elles ne sont pas fournies.
- PR #188 reste brouillon, non fusionnée. `main` reste au SHA `e2be4988c9287a04314aa9714d342c1776663aac`. Aucun déploiement.



## Correctifs CI — 11 décembre 2026 (après run 48808445022)

- Diagnostic des 2 échecs Vitest : le test responsive agrégeait des règles issues d'anciens breakpoints mobiles (max-width: 600px) dans une variable présentée à tort comme globale/desktop ; l'assertion était donc mal cadrée. Elle vérifie désormais explicitement la grille CTA dans le breakpoint mobile de la section 14.
- Le test de marché attendait une ancienne expression de rendu qui n'est plus utilisée. Il vérifie maintenant les fonctions de normalisation `isBttsMarket` / `isOver25Market` et la sélection par marché dans `featuredMarkets`, sans dépendre d'une ancienne implémentation.
- Fichiers de test modifiés uniquement : `tests/home-hero-responsive-layout.test.ts` et `tests/homepage-structured-data-and-market-colors.test.ts`. Aucun code applicatif, aucune page SEO, aucun flux de données modifié.
- Commits de correction : `5f04cef56337cf5f86275ee5a521c7a9bac1b2fc`, puis `acecbfb660ba2e2a020c11cac2edc085852aa116`.
- À faire : attendre et examiner la CI du dernier SHA ; tests, guards, lint, TypeScript et build doivent tous réussir avant merge. Après réussite, déploiement uniquement en mode `[code-only]` confirmé par le workflow ; aucune purge/prune ni rafraîchissement de données.
- État : PR #188 toujours non fusionnée ; production/main inchangée ; aucun déploiement déclenché.


## 37. Session du 11 décembre 2026 — Signal compact et cartes Score Exact uniformes

- Demande : retirer la grande carte vedette et la remplacer par un signal défilant compact ; garder Historique public et Historique VIP côte à côte ; rendre les cartes Score Exact de dimensions homogènes.
- Branche : `fix/home-signal-ticker-score-uniform-2026-12-11`, issue de la production `4679e31f6723de846d8ce392c45a44251be397de`.
- `Hero.tsx` : retrait de la carte vedette ; ajout d'un bandeau défilant avec les données réellement présentes du match, BTTS, Over 2.5 et les cotes uniquement si fournies. Pas de sélection inventée.
- CTA : regroupement des deux historiques dans une rangée dédiée à deux colonnes sur mobile ; bouton principal séparé au-dessus.
- `CorrectScoreFeed.tsx` et `art-2026.css` : structure de carte à rangées fixes, grille à hauteurs égales, textes longs limités sans déformer les cartes.
- Tests ajoutés pour le ticker, les deux CTA et les dimensions Score Exact.
- État : modifications sur branche de travail uniquement. CI et rendu navigateur réels à exécuter. Aucun merge ni déploiement.


### Diagnostic CI — PR #189 (11 décembre 2026)

- Run `48841586439`, commit `3bd77a5b16cfb7d2fad1a031b59b3b8d87bbe541` : échec de l'étape tests.
- Résultat : 140 fichiers de tests passés, 2 fichiers échoués ; 998 tests passés, 3 échoués.
- Causes confirmées dans les logs : assertions héritées de l'ancienne carte vedette (`liveHref`, sélection locale `picks.find`, et attente de suppression des liens BookmakerCardLinks) alors que le composant a été remplacé par un ticker multi-match utilisant `signalHref`, `signalPicks` et conservant les liens partenaires.
- Correction : mise à jour des assertions pour refléter le comportement réel du ticker, sans désactiver ni supprimer les tests.
- Commits correctifs : `63f90e03b99dc1a81c7fe98c43aa2fae5d36ee5b`, `0bfec40ed414a70480c10f499bee88d6ff708599`.
- Suite : nouvelle CI à contrôler ; aucun merge/déploiement tant que tous les tests ne passent pas.


## 38. Session du 11 décembre 2026 — diagnostic et reprise du déploiement code-only

- PR #189 fusionnée : commit production `358b21a06a1a950ef3cd4a3656634b34f1f45d82`.
- CI de PR : tests, guards Python, lint, TypeScript et build statique réussis.
- Workflow production `48845359444` : code-only confirmé ; ESPN/Gemini, génération privée VIP et purge/prune ont tous été ignorés.
- Transfert FTP différentiel : 65 fichiers confirmés ; upload `.htaccess` direct réussi ; site HTTP 200 ; allowlist arabe 16/16 conforme.
- Contrôle canonical : 3/4 ; seul `http://bttspredict.com/` n'a pas retourné de réponse HTTP au runner. La vérification navigateur indépendante a ensuite confirmé les quatre réponses attendues, dont la 301 HTTP→HTTPS. Le script actuel n'effectuait aucun retry et masquait le détail de l'erreur réseau dans le log.
- Rollback automatique exécuté et vérifié HTTP 200. Le nouveau hero n'est donc pas considéré comme en ligne.
- Branche de correction : `fix/canonical-redirect-retry-2026-12-11`, basée sur le commit de fusion. Ajout de trois tentatives uniquement sur erreurs de transport, timeout borné et journalisation explicite ; les mauvais codes HTTP ou destinations restent des échecs stricts.
- Tests de régression ajoutés pour succès normal, erreur réseau transitoire, erreur réseau persistante et mauvaise destination.
- Aucun nouveau déploiement avant CI verte.


### Ajustement du test de retry — 11 décembre 2026

- Run PR #190 `48847684796` : 1002 tests réussis, un seul test expiré.
- Cause : le test simulant quatre pannes réseau persistantes accumulait les délais de retry (6 secondes) au-delà du timeout Vitest par défaut (5 secondes). Le code de retry transitoire a passé son test.
- Correction : timeout propre à ce test porté à 15 secondes ; aucune réduction de la couverture ni modification de la logique de production.
- Nouvelle CI requise avant fusion.


## 39. Diagnostic production — 11 décembre 2026

- PR #189 et PR #190 fusionnées ; CI applicative et déploiement code-only #48848793807 tous verts.
- Vérification navigateur après déploiement : le site servait encore l'ancien bloc « Signal en vedette », malgré le transfert FTP réussi.
- Cause exacte trouvée dans les scripts `ftp-diff.mjs` et `prepare-ftp-upload-allowlist.mjs` : la politique code-only excluait tous les documents HTML/RSC pré-rendus sauf les pages Score Exact IA. Le shell racine `index.html` était donc exclu du diff et du transfert. Le ticker et les deux boutons ne pouvaient pas apparaître en production.
- Correction prévue : autoriser uniquement `index.html` en code-only normal, en plus des pages Score Exact IA et des chunks ; `200.html`, toutes les autres pages HTML, les cinq pages SEO protégées et toutes les données restent exclues.
- Le mode `history-json-only` continue d'exclure `index.html` et n'autorise que `win-history.json` et `history-exclusions.json`.
- Branche de correction : `fix/code-only-home-shell-2026-12-11`, basée sur le dernier commit de production. Tests de diff et d'allowlist mis à jour pour prouver l'inclusion du shell racine et le maintien des exclusions.
- Aucun nouveau déploiement avant CI verte. La production n'est pas encore conforme au nouveau hero.

## 42. Intégration globale consolidée — 11 décembre 2026

### Sources intégrées

- PR #187 `Refonte visuelle globale : système Glacier Data unifié` : diff final appliqué sur la base `main` actuelle, et non fusion de sa branche ancienne qui était divergente de 4 commits. Les modifications concernent `art-2026.css`, la couleur navigateur, les surfaces VIP et les styles des pages promotionnelles, ainsi que l'activation du workflow d'audit visuel sur les PR.
- PR #192 `Fixer les dimensions des cartes Score Exact` : lignes de grille et cartes de 320 px, avec test CSS correspondant. Cette hypothèse doit être confirmée par les nouvelles captures visuelles intégrées ; la CI seule ne valide pas la qualité visuelle.
- PR #193 `Découpler la génération VIP privée du refresh public` : étapes VIP privées séparées du job public, verrou VIP indépendant, verrou FTP commun aux deux jobs qui publient le site, assertions de sécurité et test de non-régression.
- Correctif supplémentaire VIP : suppression de la lecture de l'historique public dans `src/app/vip/VipWinHistory.tsx`. Le panneau conserve son ancre `#historique-vip` et son CTA, mais affiche désormais un état vide explicite tant qu'une source publique dédiée et vérifiée n'existe pas. Les données privées du Worker restent privées.

### Audit visuel de référence existant

- Artefact GitHub Actions `bttspredict-complete-visual-audit.zip`, run #48801006606, branche source `refactor/unified-visual-system-2026-12-11`, commit `326c912f7c3ad0989336cba1aa0ed8c4560e6432`.
- Manifeste : 180 routes, 3 viewports, 540 captures, 0 échec, 0 erreur console, 0 débordement horizontal. Les 1 248 requêtes échouées comptabilisées étaient des annulations `ERR_ABORTED` provoquées par la navigation/capture ; elles sont marquées comme annulations bénignes par le manifeste.
- Inspection des planches mobiles : la direction Glacier Data est cohérente et lisible. Deux points ont été corrigés avant le nouvel audit : accent VIP violet remplacé par or, et fausse présentation de l'historique public sous le titre VIP remplacée par un message honnête.
- Cette capture est antérieure à la consolidation et ne vaut pas audit final de la branche d'intégration. Le workflow visuel doit refaire 180 routes en mobile, tablette et desktop sur la branche intégrée.

### État de la branche intégrée

- Branche : `refonte/complete-global-2026-12-11`, créée depuis `598017a4521ddec1b744130f43c665d6f1c2dd87`.
- 13 commits de branche au dernier relevé, 0 commit derrière `main`, 13 fichiers modifiés/ajoutés au total. Aucun commit n'a été poussé sur `main`.
- Tests ajoutés/actualisés : `tests/correct-score-card-layout.test.ts`, `tests/deployment-security.test.ts`, `tests/workflow-public-vip-decoupling.test.ts`, `tests/vip-history-truthfulness.test.ts`.
- Vérification statique immédiate : aucun verrou global de workflow ; deux jobs partagent `deploy-${{ github.ref }}` ; le job VIP possède `vip-candidates-only` ; aucune référence à `/win-history.json` ne subsiste dans le composant d'historique VIP ; les variables mauves `#9B9DEB`, `#B7B8F3`, `#7B7DD1` ont été remplacées dans les deux fichiers de style VIP.
- CI et audit visuel de cette branche intégrée : à déclencher et attendre avant toute fusion. Aucun merge ni déploiement n'a été effectué à ce stade.


## 43. Audit intégré final et préparation du déploiement FULL — 12 décembre 2026

### Résultats CI et audit visuel
- Branche auditée : `refonte/complete-global-2026-12-11`, SHA `86551b8e716a86b16ce0bfa92e98c3cef546c817`.
- Workflow applicatif `48892032859` : tests Vitest, guards Python, lint, TypeScript et build statique tous réussis.
- Workflow visuel `48892032767` : réussi. Artefact `bttspredict-complete-visual-audit.zip`, ID `16580051372`, taille 246 600 290 octets.
- Manifeste audité : 180 routes, 3 viewports (390 / 768 / 1440 px), 540 captures, 180 routes terminées, 0 échec. Toutes les réponses capturées sont HTTP 200 ; 0 débordement horizontal ; 0 erreur console ; 0 page avec un nombre de H1 différent de 1 ; 0 mismatch de langue.
- 1 227 requêtes réseau annulées, toutes avec `net::ERR_ABORTED`, cohérentes avec les navigations/captures Playwright ; aucune autre catégorie d'erreur réseau recensée.
- Inspection visuelle manuelle des captures mobiles accueil, VIP, Score Exact et promo arabe MelBet : palette graphite/bleu froid cohérente, accent VIP or, contenu RTL aligné à droite, cartes Score Exact homogènes, historique VIP affiché honnêtement comme non publié tant qu'aucune donnée privée vérifiée n'existe. Aucune anomalie bloquante observée sur ces pages inspectées.
- Limite de la revue visuelle : toutes les 540 captures sont générées et couvertes par les assertions automatisées ; l'inspection visuelle humaine a porté sur les pages représentatives citées, pas individuellement sur chaque fichier image.

### Politique de déploiement vérifiée
- Le workflow `.github/workflows/deploy.yml` confirme qu'un push sur `main` avec le marqueur `[skip-prune-once]` exécute le pipeline complet de refresh public et saute uniquement l'étape de purge FTP.
- Le job VIP privé est indépendant, avec son propre verrou de concurrence, et s'exécute après le succès du déploiement public sur un push normal.
- Le marqueur doit être inclus dans le message du commit de fusion ; le corps de la PR seul ne déclenche pas cette condition.
- Autorisation explicite de l'utilisateur : déploiement FULL après réussite des validations. Le mode code-only n'est pas adapté à cette livraison.
- Au moment de cette mise à jour : PR #194 toujours ouverte/non fusionnée ; `main` et la production n'ont pas été modifiés ; aucun transfert FTP effectué.

## 44. Session du 12 décembre 2026 — Hero BTTS du jour et nettoyage des libellés

- Demande : refaire le hero de `/btts/predictions/today` dans les langues disponibles, retirer les formulations génériques du type « matchs avec pronostic » et supprimer les flèches décoratives ajoutées dans les boutons.
- Branche dédiée : `refine/btts-today-hero-copy-arrows-2026-12-12`, issue de `main`.
- `src/components/bttsbet/BttsTodayDashboard.tsx` :
  - hero recomposé en tableau compact : identité/marchés, titre localisé, explication courte, compteur interactif et deux marchés clairement identifiés ;
  - libellés FR/EN/AR remplacés par « Sélections publiées » / « Published picks » / « الاختيارات المنشورة » ;
  - formulations « matchs avec pronostic » et « matches with predictions » retirées du compteur et de son aide ;
  - flèche descendante décorative retirée du bouton d’expansion.
- `src/app/art-2026.css` : nouvelle direction visuelle responsive graphite/bleu glacier, compteur compact latéral, marchés BTTS et Over 2.5 distincts, adaptation mobile et RTL.
- Aucun changement des métadonnées, du H1 SEO caché, du flux de données, des calculs, des filtres, des liens partenaires ou des pages SEO protégées.
- Limite de portée : la route arabe `/ar/btts/predictions/today` n'est pas activée par la politique de routes actuelle ; les chaînes AR sont prêtes dans le composant, mais l'activation de cette URL nécessiterait une décision distincte sur les routes et le sitemap.
- Le retrait de la flèche du bouton « Voir toutes les affiches » est confirmé dans cette page. Le balayage exhaustif des flèches dans les boutons de toutes les pages reste à effectuer ; ne pas présenter ce nettoyage global comme terminé.
- Validations build/tests et captures Playwright FR/EN (mobile/tablette/desktop) à exécuter avant toute fusion. Aucun merge ni déploiement.


## 45. Nettoyage des flèches décoratives sur les CTA et pages de match — 12 décembre 2026

- Demande : retirer les flèches décoratives des boutons/liens d'action dans l'ensemble du site, avec une attention particulière aux CTA des pages individuelles de match.
- Branche dédiée : `cleanup/site-button-arrows-match-pages-2026-12-12`, issue du `main` après le commit de fusion `0c68c619ea4d30cb3d81f366050995f9ac181312`.
- Nettoyage effectué sur les libellés de CTA localisés :
  - `src/app/match/[slug]/page.tsx` : boutons/cartes « Voir les pronostics du jour » et « Pronostics premium » en FR/EN/AR, sans glyphes directionnels.
  - `src/components/bttsbet/FreePredictionsWidget.tsx` : liens d'accès aux pronostics, guides partenaires et tableau du jour FR/EN/AR.
  - `src/app/historique/HistoriqueClient.tsx` : liens vers la méthodologie et les pronostics du jour FR/EN/AR.
  - `src/app/methodologie/LocalizedMethodologieClient.tsx` : CTA vers les sélections et lien de jeu responsable FR/EN/AR.
  - `src/app/statistiques/StatistiquesClient.tsx` : liens résultats, pronostics du jour et lien méthodologie.
  - `src/app/over-2-5/statistics/page.tsx` et `src/app/btts-and-over-2-5-predictions-today/page.tsx` : cartes de navigation vers les pages de pronostics, score exact et résultats.
- Aucun changement des destinations des liens, de la logique métier, des données, des filtres, des routes ou des métadonnées SEO.
- Les flèches de clavier du carrousel, les contrôles fonctionnels de menus/accordéons et les chevrons de composants UI ne sont pas des décorations de CTA : ils restent intacts.
- Contrôle ciblé des sources : les libellés CTA listés ci-dessus ont été débarrassés des flèches. La validation automatisée (tests, lint, TypeScript, build) et les captures visuelles doivent encore être exécutées sur cette branche.
- État : modifications poussées sur la branche dédiée ; aucune fusion ni mise en production effectuée. Ne pas présenter le nettoyage comme livré en production avant CI, revue des captures et autorisation de fusion/déploiement.


## 46. Rectification vérifiée des cartes Score Exact et audit honnête — 12 décembre 2026

- L'utilisateur a signalé que les cartes de `/ai-correct-score-predictions` restaient mal dimensionnées malgré un précédent compte rendu les déclarant corrigées. Le compte rendu précédent était prématuré : une règle CSS de 320 px existait, mais le rendu de production n'avait pas été validé visuellement. Ne plus assimiler présence d'une règle CSS ou réussite CI à une correction visuelle confirmée.
- Inspection visuelle Playwright réelle sur la branche dédiée, captures intégrales aux largeurs 390, 768 et 1440 px, routes FR et EN. Audit global : 184 routes, 552 captures, 0 échec, 0 débordement horizontal, 0 erreur console. Artefact GitHub : `bttspredict-complete-visual-audit`, ID `16604719738`, run `48945233724`.
- Diagnostic visuel de la page Score Exact avant correction :
  - cartes trop hautes (320 px), avec densité verticale excessive sur mobile ;
  - grille en deux colonnes dès 768 px, comprimant inutilement les cartes sur tablette ;
  - zones métriques avec padding excessif par rapport au contenu.
- Correction ajoutée sur la même branche que le nettoyage des flèches :
  - cartes ramenées de 320 à 280 px ;
  - rangées internes resserrées (44/96/80 px + pied de carte) ;
  - cartes métriques compactées avec padding 8 px ;
  - grille à une colonne jusqu'à 899 px, deux colonnes à partir de 900 px.
- Test `tests/correct-score-card-layout.test.ts` adapté aux nouvelles dimensions et au breakpoint tablette.
- Aucun changement aux prédictions, probabilités, sources, calculs, données, textes SEO, destinations de liens ou pages SEO protégées.
- Captures post-correction, tests, lint, TypeScript et build encore requis. Aucun merge/déploiement tant que les preuves post-correction ne sont pas vertes.
- Déploiement demandé par l'utilisateur : mode `code-only` obligatoire pour les corrections de code afin d'éviter le refresh ESPN/Gemini et la purge FTP. Utiliser le marqueur `[code-only]` dans le message de commit de fusion ; le workflow confirme qu'il saute le refresh public et la purge/prune. Vérifier l'allowlist différentielle et le succès FTP avant d'annoncer la mise en production.


## 47. Correction réelle des cartes Score Exact EN — 12 décembre 2026

- Signalement utilisateur : sur `/en/ai-correct-score-predictions`, les cartes restent de hauteurs différentes et leurs contenus ne sont pas alignés ; retrait demandé de « Recent matches analysed ».
- Inspection de la page publique : HTTP 200. Le HTML serveur ne contient que le shell de chargement avant hydratation ; il ne permet pas à lui seul de valider la géométrie des cartes remplies.
- Cause identifiée dans `CorrectScoreFeed.tsx` : les styles de grille précédents imposaient une hauteur, mais la structure interne mélangeait des contraintes min-height, padding et flex-wrap ; le libellé et la valeur « Recent matches analysed » restaient également rendus dans chaque carte. Le sélecteur d'équipe n'était pas appliqué symétriquement aux deux équipes.
- Correction de structure :
  - cartes à hauteur fixe identique de 300 px, grille avec rangées implicites de 300 px et alignement stretch ;
  - quatre rangées internes explicites (44 px / espace flexible / 72 px / 44 px), avec box-sizing border-box et overflow contrôlé ;
  - en-tête, affiche, score, métrique et pied de carte ont des classes dédiées, sans dépendre de mélanges Tailwind flex/grid contradictoires ;
  - classe d'équipe commune appliquée aux deux équipes, noms longs limités à deux lignes ;
  - retrait complet de la métrique « Recent matches analysed » et de ses traductions FR/AR ; seule l'estimation du modèle reste affichée.
- Test de régression mis à jour pour vérifier la hauteur uniforme, la structure des équipes et l'absence du bloc échantillon dans les trois langues.
- Branche dédiée : `fix/score-card-uniform-en-remove-sample-2026-12-12`, issue du main après commit `ebdccf03422053a2f3b26391b69d899d80bce7d3`.
- Fichiers modifiés : `src/components/bttsbet/CorrectScoreFeed.tsx`, `src/app/art-2026.css`, `tests/correct-score-card-layout.test.ts`.
- À faire impérativement avant merge : tests, lint, TypeScript, build et captures Playwright post-correction avec données réellement hydratées aux largeurs 390, 768 et 1440 px ; mesurer les bounding boxes de toutes les cartes et vérifier que leurs hauteurs et alignements sont identiques. Capturer la route EN en priorité, puis FR/AR pour éviter une régression localisée.
- Déploiement autorisé par l'utilisateur en mode `[code-only]` uniquement. Ne pas fusionner ni annoncer la production avant la réussite des contrôles et la vérification FTP + page live après déploiement.


## 48. Réduction du délai d'affichage des pronostics Score Exact — 12 décembre 2026

- Mesure réelle sur la page de production `/en/ai-correct-score-predictions` via navigateur : DOMContentLoaded 127 ms, chargement complet du document 1 448 ms, mais requête `predictions.json` démarrée à 1 456 ms et terminée à environ 7 557 ms.
- Le fichier transféré pèse 404 933 octets (environ 405 Ko). Les 16 cartes ne sont présentes qu'après cette réponse, soit environ 6,1 s d'attente imputable au chargement du flux complet. Une projection du schéma réel actuel donne 3 119 octets pour 16 picks compacts (réduction estimée de 99,2 %, à confirmer sur le build final).
- Correction ciblée sur la branche PR #198 : produire au build un endpoint statique `/correct-score-feed.json` contenant uniquement les champs nécessaires aux cartes Score Exact, en réutilisant le filtre public qui exclut les données VIP et la validation existante des picks.
- Le composant doit demander ce petit flux dédié, puis retirer côté navigateur les rencontres dont le coup d'envoi est passé. Ne pas télécharger `/predictions.json` depuis cette page et ne pas désactiver le cache HTTP.
- Ajouter des tests qui protègent le chargement compact, l'absence de l'ancien endpoint complet et l'expiration côté navigateur des matchs déjà commencés.
- Mesurer après build et sur la production : taille transférée du nouveau flux, durée de la requête, heure d'apparition des cartes, nombre de sélections et égalité des dimensions des cartes.
- Aucun changement aux critères, scores, probabilités, SEO, ni au contenu des autres pages. Déploiement autorisé en `[code-only]` uniquement après tests, captures et validation du nouveau flux.


## 49. Périmètre des captures visuelles — règle permanente — mise à jour du 12 décembre 2026

- Règle utilisateur confirmée : l'audit visuel capture uniquement les pages modifiées ou directement impactées par les composants/fichiers changés, jamais toutes les pages du site par défaut.
- Chaque page concernée est capturée intégralement en mobile (390 px), tablette (768 px) et desktop (1440 px), avec vérification des erreurs et du rendu après hydratation lorsque la page dépend de données client.
- Si un composant modifié est partagé, inclure toutes les pages qui le rendent ; ne pas inclure les pages qui ne sont pas concernées.
- Pour PR #198 : les cartes Score Exact concernent les routes FR/EN/AR `/ai-correct-score-predictions` ; le `PerformanceDashboard` est rendu sur les pages d'accueil FR/EN/AR (`/`, `/en/`, `/ar/`). L'audit doit donc capturer ces six routes, pas le site entier.
- Toute route demandée mais absente du build doit faire échouer l'audit plutôt que produire un rapport incomplet silencieux.
- Cette règle remplace la tentative précédente d'audit global et s'applique à toutes les prochaines PR.
- Aucun déploiement ou changement de production n'est déclenché par la seule règle de capture.


## 50. Retrait du CTA d'accès à l'historique complet depuis le tableau de performance — 12 décembre 2026

- Demande utilisateur : retirer « Explore the full history », bouton du tableau de performance qui redirigeait les visiteurs vers l'historique public téléchargeable.
- Suppression du CTA dans `src/components/bttsbet/PerformanceDashboard.tsx`, ainsi que de l'import devenu inutile de `localizedPath`.
- Suppression des traductions inutilisées `perfExplore` dans `src/lib/i18n.ts` (FR/EN/AR) afin de ne laisser aucun libellé orphelin.
- Ajout de `tests/performance-dashboard-history-cta.test.ts` pour vérifier l'absence du bouton, de sa destination et de la clé de traduction.
- Portée volontairement limitée au bouton « Explore the full history » du tableau de performance. Les autres accès à la page Historique et le fonctionnement de l'historique public ne sont pas modifiés.
- Cette modification est incluse dans la PR #198 et doit passer à nouveau par tests, lint, TypeScript, build et audit visuel ciblé avant le déploiement code-only déjà autorisé.


## 51. Correction du périmètre réel de l'audit visuel PR #198 — 12 décembre 2026

- Échec constaté sur le run visuel 48967466834, commit `de0ae62f6c6a6358c1f15ff1831cd19350fd8d17` : les tests applicatifs, tests Python, lint, TypeScript et build ont réussi ; l'étape Playwright a échoué avant capture car trois routes demandées n'existent pas dans l'export statique.
- Le manifeste de build Next.js confirme les routes réellement générées : accueil FR `/`, accueil EN `/en`, Score Exact FR `/ai-correct-score-predictions`, Score Exact EN `/en/ai-correct-score-predictions`. Aucun accueil arabe ni page Score Exact arabe n'est généré par la politique de routes actuelle. Ne pas créer ou activer ces routes pour contourner l'audit.
- Correction du workflow visuel sur la branche PR #198 : périmètre limité aux quatre routes effectivement publiées et directement impactées : `/`, `/en`, `/ai-correct-score-predictions`, `/en/ai-correct-score-predictions`. Chaque route doit produire trois captures complètes (390, 768, 1440 px), soit 12 captures attendues.
- Commit workflow : `e745163c642076e8398cef26068354306be876ce`. Le prochain run doit être contrôlé sur ce commit ou son descendant. La correction de configuration n'est pas une preuve de réussite : attendre l'audit Playwright, vérifier l'artefact et les captures, puis seulement envisager la fusion code-only déjà autorisée.
- Aucun changement de route applicative, contenu SEO, production ou main. Aucun merge/déploiement à ce stade.


## 52. Restauration des logos des équipes sur les cartes Score Exact — 12 décembre 2026

- Signalement après mise en production de PR #198 : les cartes sont désormais alignées, mais les logos des équipes ne s'affichent plus.
- Cause confirmée dans le code : le flux compact `/correct-score-feed.json` projetait uniquement les noms et données de pronostic ; les champs `homeLogo` et `awayLogo` présents dans `public/predictions.json` étaient omis. Le composant Score Exact n'affichait de toute façon que les noms.
- Correctif ciblé sur la branche `fix/correct-score-team-logos-2026-12-12` : transmettre les deux URLs de logo valides depuis les données publiques, puis réutiliser le composant partagé `TeamLogo` (avec ses contrôles de chargement, fallback et corrections d'URL ESPN déjà existantes). Les images sont limitées dans le CSS pour conserver la hauteur et l'alignement identiques des cartes.
- Les critères de sélection, scores, probabilités, sources, données VIP et textes SEO restent inchangés. Les URLs ne sont pas construites : elles proviennent directement des champs ESPN existants.
- À valider : tests ciblés, lint, TypeScript, build, captures Playwright hydratées en 390/768/1440 px, puis PR et déploiement code-only après succès. Aucun changement à `main` ou à la production dans cette étape.

- Premier contrôle CI PR #199 : échec isolé d'un test de structure, car l'assertion cherchait la projection des logos dans la route JSON alors que la projection est réalisée dans `extractCorrectScorePicks` (`src/lib/correctScorePredictions.ts`). Le code applicatif n'était pas signalé en échec. Assertion corrigée pour tester le véritable module de projection. Nouvelle exécution CI requise avant toute fusion.


## 53. Score Exact : retrait des pourcentages et hero compact — 12 décembre 2026

- Demande utilisateur : plusieurs cartes Score Exact affichent des pourcentages identiques ou répétitifs ; retirer entièrement les pourcentages et ne garder que les scores prévus. Réduire le hero pour obtenir une présentation de plateforme, et relire les textes pour identifier le remplissage générique.
- Audit complet du contenu visible de la page FR/EN/AR, du composant Score Exact, du rail partenaire et de la section codes promo.
- Textes génériques identifiés et supprimés du hero/flux : explications vagues sur les « contrôles de qualité des données », « contrôles de publication », « traitement des prochaines affiches » et « sélections du modèle ». Remplacés par des libellés courts décrivant les scores prévus, ou supprimés lorsqu'ils n'apportaient aucune information.
- Les pourcentages ne sont plus transmis au client dans le flux JSON : la probabilité et la taille d'échantillon restent uniquement des critères internes de validation/filtrage des picks, jamais des éléments de présentation. Les cartes conservent compétition, date/heure, logos, équipes et score prévu.
- Suppression du bloc métrique et du pied de carte redondant (source et rappel du coup d'envoi déjà présent dans l'en-tête). Hauteur des cartes uniformisée à 216 px.
- Hero compacté : marges verticales réduites, titre moins massif, description courte, CTA plus compacts. Titre principal et métadonnées SEO non modifiés.
- Les liens BTTS/Over 2.5, les partenaires et les liens promo existants restent en place à ce stade pour ne pas casser le maillage et les destinations d'affiliation.
- Branche : `refine/correct-score-compact-hero-copy-2026-12-12`, issue du commit main `c1799a5d4bef99d19c694af1028b4e8a2ec13528`.
- À faire : tests, lint, TypeScript, build, audit Playwright hydraté 390/768/1440 pour les routes Score Exact réellement publiées, vérifier qu'aucun champ probability/sampleSize n'est livré au navigateur, vérifier logos et scores. Aucune fusion ni mise en production avant les preuves vertes.
- Audit éditorial étendu au footer réellement rendu sur la page : le bloc promo ouvre sur « Vous ouvrez un compte chez un opérateur partenaire ? » puis un long paragraphe d'affiliation, sans lien direct avec la lecture des scores ; le conserver uniquement sur les pages partenaires/promo ou le déplacer vers une zone secondaire, sans supprimer les URLs ni codes affiliés. La FAQ FR affichée sur cette page (les quatre premiers items) contient notamment « Qu'est-ce que le BTTS ? », « Comment fonctionne l'analyse… », « Où consulter les informations promotionnelles… » et une question sur les garanties : elles sont hors sujet pour Score Exact. Les FAQ EN/AR sont également générales (BTTS, garanties, suivi des résultats, activité du site) et ne répondent pas aux questions sur les scores exacts. Un cinquième item FR des constantes affirme que la page Score Exact ne publie aucune sélection, mais il n'est pas rendu dans les quatre items visibles de cette route ; le conserver hors de l'audit du contenu visible. Recommandation : FAQ dédiée Score Exact ou masquage de la FAQ générique sur cette route. Garder les mentions légales, 18+, l'avertissement de risque, les liens de confidentialité et la transparence d'affiliation.


## 54. Hero BTTS du tableau du jour : réduction et nettoyage éditorial — 12 décembre 2026

- La capture utilisateur correspond au vrai tableau `/btts/predictions/today` : le hero BTTS, pas seulement l'en-tête de la page Score Exact. Le périmètre PR #200 a donc été étendu à ce composant partagé pour traiter le visuel montré.
- Hero compacté en FR/EN/AR : marque BTTSPredict, titre « Pronostics du jour », compteur court, deux marchés BTTS/Over 2.5 en pastilles compactes. Padding, marges, taille du titre et compteur réduits sur desktop et mobile.
- Suppression du statut technique « Flux public », du kicker redondant « FOOTBALL · BTTS · OVER 2.5 », de la phrase générique « Les choix publiés apparaissent après validation. Chaque marché est présenté séparément. », et du pied de compteur qui répétait l'information.
- Libellés du compteur rendus concrets : « Matchs avec pronostic », « Matchs du jour », « Matchs affichés » (traductions EN/AR).
- Le compteur reste un bouton fonctionnel qui filtre les matchs du jour ; son aria-label conserve l'explication d'accessibilité.
- Aucun changement des prédictions, probabilités BTTS/Over, filtres, CTA, destinations, données, SEO ou pages protégées.
- Captures post-correction obligatoires sur les routes BTTS réellement publiées FR/EN et viewports 390/768/1440, avec contrôle RTL si une route arabe BTTS est publiée.

## 55. Correction CI PR #200 : préserver le texte SEO protégé — 12 décembre 2026

- Les workflows CI et visuel sur le SHA `3f787d5aa7f297eb96ef6d2d1b02767bd7b0ede4` ont échoué avant lint, typecheck, build et captures : 2 fichiers de tests en échec, 1 021 tests réussis sur 1 023.
- Cause commune confirmée dans les journaux : le nettoyage éditorial avait supprimé deux phrases de la page Score Exact que les tests de préservation SEO protègent explicitement en français et en anglais. C'était une régression de périmètre : ces textes protégés doivent rester intacts même si d'autres phrases génériques peuvent être retirées.
- Correctif poussé sur la même branche : rétablissement des formulations FR/EN attendues et maintien d'une traduction AR concise dans un paragraphe secondaire compact sous le titre. Aucun titre, metadata, canonical, URL ou contenu des autres pages protégées n'est modifié.
- Commit correctif : `c5cc362706ce18430cbc53a31024080dfdd6377f`.
- À refaire obligatoirement sur ce SHA : suite complète de tests, lint, TypeScript, build statique, puis Playwright sur toutes les routes réellement publiées concernées et viewports 390/768/1440. Ne pas considérer l'échec initial comme une validation ; ne pas fusionner ni déployer PR #200 avant preuves vertes et autorisation explicite.

## 56. Nettoyage éditorial final de la page Score Exact — 12 décembre 2026

- Suite à l'audit du contenu réellement rendu, le bloc « Vous ouvrez un compte chez un opérateur partenaire ? » et son long texte promotionnel ont été retirés de la page Score Exact. Les liens et codes partenaires restent disponibles dans les espaces partenaires dédiés et les autres pages ; les destinations d'affiliation ne sont pas modifiées.
- La FAQ générique du footer (BTTS, analyse générale, promotions, garanties) est masquée uniquement sur les routes FR/EN Score Exact. Le footer conserve transparence, liens légaux, avertissement 18+, affiliation et contact. La FAQ reste disponible sur les autres pages.
- Le paragraphe SEO Score Exact FR/EN supprimé à tort a été restauré sous le titre en format compact ; une version AR est également fournie. Les métadonnées, titres SEO, canonicals et URLs protégés restent intacts.
- Changements enregistrés sur la branche PR #200. Validation CI complète et captures Playwright toujours requises avant toute fusion ; aucun déploiement autorisé pour PR #200.

## 57. Correction du test de copie protégée — 12 décembre 2026

- La validation sur le commit `4a07ab482f3ccb88bd848f3c0e6b76ac57e04f5a` a atteint 1 022 tests réussis sur 1 023 ; un seul test échouait dans `tests/correct-score-card-layout.test.ts`.
- Cause exacte : l'assertion demandait l'absence des expressions « contrôles de publication » / « publication checks », alors que ces expressions font partie du paragraphe descriptif SEO protégé restauré à l'étape 55. Ce n'est pas une erreur d'exécution de la page, mais un test devenu contradictoire avec la règle de préservation du contenu.
- Assertion corrigée : vérifier la présence des descriptions FR/EN/AR approuvées et l'absence des anciens messages génériques de traitement des matchs. Aucun contenu applicatif supplémentaire n'a été retiré.
- Commit du test : `a60fd3e`. Une nouvelle exécution complète CI et une nouvelle capture visuelle sont obligatoires sur le dernier SHA ; lint, typecheck, build et vérification Playwright restent non validés jusqu'à preuve.


## 58. Déploiement FTP LWS uniquement — retrait de la dépendance Vercel — 12 décembre 2026

- Cible de production unique : `bttspredict.com`, hébergé chez LWS et publié par transfert FTP via les workflows GitHub Actions du dépôt.
- Vercel n'est ni l'hébergeur, ni la cible de production, ni une dépendance requise pour tester, valider, fusionner ou publier le site.
- Les échecs de statut externe Vercel (quota de previews, limites de déploiement ou absence de preview) ne doivent plus être considérés comme des échecs du pipeline BTTSPredict. Les validations officielles sont les tests, lint, TypeScript, build, contrôles post-build et audits Playwright exécutés par GitHub Actions.
- Ne pas ajouter de configuration, commande, secret, workflow ou étape de déploiement Vercel. Ne pas déclencher de preview Vercel pour les PR.
- Le dépôt ne contient pas de `vercel.json` ni de workflow Vercel identifié dans la branche contrôlée. Le statut « Vercel » observé sur les commits est émis par une intégration GitHub externe. Sa désinstallation/déconnexion nécessite les droits d'administration de l'application GitHub ou du projet Vercel ; les outils GitHub disponibles ici ne donnent pas accès à cette opération d'administration. Ne pas prétendre que l'intégration externe est déjà supprimée.
- La suppression de l'intégration Vercel ne doit modifier ni les workflows FTP, ni les secrets LWS, ni les règles de transfert, ni les fichiers du site.

## 59. Nettoyage du hero d'accueil et prototype réel de carte match unifiée — 12 décembre 2026

- Captures sources confirmées : Screenshot_20261212-142438.jpg (bloc encadré en rouge) et Screenshot_20261212-142537.jpg (carte actuelle).
- Suppression demandée sur le hero d'accueil : retirer entièrement la rangée « Marchés / Méthode / Fuseau », le ticker/rail du match vedette (ex. Cardiff City–Southampton) et son conteneur vide. Les deux CTA « Historique public » et « Historique VIP », le titre/texte de marque, les CTA principaux et le Match Center restent intacts.
- Le nettoyage est fait dans src/components/bttsbet/Hero.tsx ; les chargements de predictions.json, le choix de match vedette, les utilitaires de date, liens et composants devenus inutiles sont également retirés du hero pour éviter du travail réseau et du code mort.
- Le nouveau modèle de carte n'est pas une illustration statique : il est construit sur le composant React partagé PredictionCardV2, déjà utilisé par le dashboard BTTS et le Match Center. Le HTML réel conserve logos, compétition, statut, heure, picks BTTS/Over 2.5, probabilités disponibles, cotes sourcées, teaser VIP, analyse repliable, partage et lien vers la fiche du match.
- La couche visuelle art-2026.css applique un système cohérent graphite/bleu glacier avec contraste, état hover/focus, grille mobile, cotes lisibles et traitement VIP or discret. Aucune donnée, règle de sélection, destination de lien, contenu SEO ou page protégée n'est modifié.
- Cette branche est un prototype de code pour capture et validation visuelle ; aucune fusion ni mise en production n'est autorisée à cette étape. Contrôles requis : tests, lint, TypeScript, build et captures réelles 390/768/1440 sur accueil FR/EN, BTTS FR/EN et Match Center, avec vérification du RTL si une route AR correspondante est publiée.


## 60. Inspection éditoriale et correction des espacements de l'accueil — 12 décembre 2026

- Inspection du vrai contenu source des accueils FR/EN/AR, du hero, du Match Center, des cartes, de la navigation, des blocs de bas de page et des styles réellement chargés.
- Texte hero remplacé dans les trois langues : suppression du slogan télégraphique/SEO artificiel « meilleurs… | analyses fiables » au profit d'une phrase naturelle décrivant les marchés et les données disponibles. Les expressions SEO protégées et l'identité « Plateforme N°1 Mondiale » / « BTTS & Over 2.5 Master » restent préservées.
- Suppression dans le Match Center de la ligne décorative répétant « PUBLIC PICKS · VERIFIED RESULTS » et du paragraphe générique qui répétait les avertissements déjà présents dans les cartes et les mentions responsables. Le titre, le compteur, la date des données, les cartes et le rail partenaires restent.
- Correction d'un défaut d'espacement structurel découvert dans le code : la grille du hero conservait deux colonnes alors que la colonne de droite et son rail avaient été supprimés. Elle est ramenée à une seule colonne, avec une largeur de lecture maîtrisée.
- Harmonisation des marges du hero, de la zone de CTA, du titre Match Center et de la grille des cartes sur mobile et desktop. Les changements sont ciblés sur la page d'accueil.
- Tests dédiés ajoutés pour empêcher le retour du texte boilerplate et de l'ancien rail. Captures visuelles Playwright attendues pour accueil FR/EN, BTTS FR/EN et Score Exact, aux largeurs 390/768/1440.
- Déploiement regroupé en un seul lot code-only après réussite complète des tests et revue visuelle. Aucun déploiement intermédiaire, aucune actualisation de données, aucun prune/purge FTP. Pages SEO protégées inchangées.


- Contrôle supplémentaire de la cascade CSS : l'ancien sélecteur .page-design--home .pcv2 avait priorité sur le nouveau style global. Il est désormais explicitement aligné sur le même rendu graphite/bleu glacier de la carte partagée, sans variation visuelle involontaire sur l'accueil.
- La matrice de capture Playwright couvre également l'accueil arabe (/ar) afin de contrôler le RTL, en plus des accueils FR/EN et des pages BTTS/Score Exact concernées.


- Revue du bas de page : le bloc de transparence répétait les liens Historique et Méthode déjà présents dans la navigation. Il est masqué sur les accueils FR/EN, mais conservé sur les pages internes où il garde une utilité de repère.
- Revue du bilan d'archives : suppression de la phrase générique « détails vérifiés présentés séparément » sous le titre, car elle n'apportait aucune information supplémentaire. Les chiffres et leurs libellés restent inchangés.
- La route /ar n'est pas publiée comme page d'accueil dans la configuration actuelle (la route localisée accepte uniquement EN). La capture RTL de l'accueil est donc exclue plutôt que de faire passer une 404 pour un audit visuel. Les traductions AR des composants restent cohérentes pour les pages arabes réellement publiées.

- Le disclaimer de bas de page répétait sur l'accueil la mention « pas une garantie » déjà visible dans le bloc légal 18+. Il reste sur les pages internes et est masqué uniquement sur les accueils FR/EN pour éviter le doublon.

- Dernière passe sur les états vides et les titres de performance : retrait du vocabulaire artificiel « signal / critères » et des slogans « pas des promesses ». Les libellés indiquent maintenant simplement qu'aucun pronostic n'est publié et nomment les résultats enregistrés. Aucune statistique ni donnée d'archive n'a été modifiée.

- Les contrôles CI ont aussi révélé deux assertions historiques qui exigeaient encore l'ancien rail « BTTS · O2.5 » dans le hero et l'ancien slogan anglais du hero. Elles ont été corrigées pour vérifier les deux marchés dans la vraie carte partagée et préserver séparément les titres et descriptions SEO de la page. Les contenus des pages SEO protégées ne sont pas modifiés.


## Correctif éditorial SEO — 12 décembre 2026

- Instruction du propriétaire : conserver à l'identique le slogan SEO du hero et les formulations de positionnement déjà présentes ; ne pas les neutraliser lors d'un nettoyage stylistique.
- Restauration exacte en FR : `Meilleurs pronostics BTTS, Over 2.5 et surbets | Analyses foot fiables`.
- Restauration exacte en EN : `Best BTTS, Over 2.5 and surebets picks | Reliable football analysis`.
- Restauration exacte en AR : `أفضل توقعات BTTS و Over 2.5 والسيربيت | تحليلات كرة قدم موثوقة`.
- Restauration des slogans de résultats antérieurs en FR/EN/AR. Les textes courts réellement redondants peuvent être nettoyés, mais aucune expression SEO, affirmation de marque ou formulation de positionnement existante ne doit être supprimée ou reformulée sans validation explicite.
- Les titres SEO, descriptions, canonicals, URLs et pages protégées restent inchangés. Modifications limitées à la branche #201 ; aucun merge ni déploiement à ce stade.


## Échec CI #201 — diagnostic et correctifs — 12 décembre 2026

- Première exécution sur la version contenant les slogans SEO restaurés : 1 018 tests réussis, 7 échoués (5 fichiers). Aucun build ni contrôle visuel n'a été atteint.
- Causes confirmées : assertions obsolètes qui exigeaient l'ancien ticker et son rail bookmaker supprimés du hero; assertions qui exigeaient le sous-titre d'archive retiré; assertions de texte qui contredisaient la restauration SEO demandée; erreur JSX réelle dans le footer, due à un commentaire placé directement dans une expression conditionnelle.
- Correctifs appliqués sur la branche uniquement : wrapper fragment JSX dans le footer; tests d'archive alignés sur les cartes compactes; tests SEO mis à jour pour protéger exactement les slogans FR/EN/AR d'origine; tests de responsive réécrits pour vérifier l'absence du ticker et la présence des marchés dans les cartes réelles; suppression de l'assertion contradictoire sur le slogan restauré.
- La PR reste non fusionnée. Les workflows doivent être relancés sur le dernier SHA; aucun déploiement n'a été lancé.


## 61. Nouvelle méthode de conception : prototypes Lovable isolés — 12 décembre 2026

### Décision et règle de travail
- Lovable sert à construire des prototypes visuels indépendants. Il n'est pas utilisé pour importer, cloner, migrer ou remplacer le dépôt BTTSPredict.
- Un prototype est présenté au propriétaire ; seule sa validation explicite autorise son adoption comme référence visuelle.
- Après validation, l'implémentation est faite séparément dans le vrai dépôt, en modifiant uniquement les composants et styles strictement nécessaires. Le prototype n'est jamais considéré comme une source de données ni comme une application de production.
- Cette séparation évite de risquer les données, les calculs, les API, les intégrations, l'authentification, les paiements et les règles métier en tentant de reproduire toute l'application dans un outil de prototypage.

### Référence déjà validée
- Prototype Lovable : **BTTS Matchday Studio** — https://id-preview--c66f53f5-8784-4d70-95c4-7694133888d7.lovable.app
- Le propriétaire a validé le principe visuel de la carte de match comme référence, pas une migration complète du site.
- Le prototype doit rester isolé et non publié. Il sert à préciser la composition des cartes, la hiérarchie visuelle, les marchés BTTS et Over 2.5 de dimensions égales, les cotes et les états VIP.

### Garde-fous obligatoires
- Ne pas importer le dépôt complet dans Lovable et ne pas lancer de migration ZIP/Git Sync.
- Ne pas modifier les titres, textes, traductions, contenus SEO protégés, URLs, canonicals, métadonnées ou données métier pour les besoins du prototype.
- Ne pas changer les sources de données, les schémas JSON, les probabilités, les cotes, les filtres, les liens, les événements analytics, les règles VIP ou les paiements lors d'une passe purement visuelle.
- Travailler sur la branche dédiée `lovable/full-repo-staging-2026-12-12`, jamais directement sur `main`.
- Aucun merge, publication Lovable ou déploiement LWS sans autorisation explicite.
- Avant toute implémentation, inspecter le composant réel et ses dépendances ; isoler le diff aux styles et au balisage de présentation autant que possible.
- Après implémentation : tests ciblés, lint, TypeScript, build, contrôles de préservation SEO/données, puis captures réelles 390/768/1440 px et vérification RTL uniquement pour les routes AR effectivement publiées.
- Toute anomalie fonctionnelle ou divergence de données bloque la validation, même si le rendu visuel est réussi.

### État de cette étape
- Feuille de route mise à jour sur `lovable/full-repo-staging-2026-12-12`.
- Branche créée depuis `main` au SHA `ff2b00d8c6bc077c8c7fe4409e170d6b884c822f` ; aucun changement sur `main`.
- Aucun fichier applicatif, aucune donnée, aucun workflow et aucune configuration de production modifiés dans cette étape.
- Prochaine action : poursuivre la conception des variantes visuelles dans le projet Lovable isolé, puis faire valider chaque prototype avant toute implémentation dans BTTSPredict.
- Statut : **méthode validée ; prototype de carte existant validé comme référence ; implémentation réelle non commencée ; aucun déploiement autorisé**.


## 62. Prototypes Lovable : explorations compacte et premium — 12 décembre 2026

- Travail effectué dans le projet Lovable isolé **BTTS Matchday Studio**, sans import du dépôt, sans Git Sync et sans connexion au site de production.
- La carte de référence déjà validée reste intacte. Une zone distincte « Explorations de cartes » a été ajoutée sous celle-ci avec deux variantes comparables : compacte mobile-first et premium.
- Les deux variantes utilisent les six mêmes matchs de démonstration et les contrôles Pre-match/Live et VIP du prototype. Elles affichent BTTS et Over 2.5 dans deux panneaux de même taille ; les cotes manquantes ne sont pas inventées. La zone indique « Données de prototype ».
- Contrôles automatisés exécutés à 390, 768 et 1440 px, en états Pre-match/Live et VIP verrouillé/déverrouillé : aucun débordement horizontal, aucun élément hors de sa carte, dimensions des deux panneaux de marché identiques dans chaque variante. Les interactions « Match details » et déverrouillage VIP ont également été exercées.
- Mesure rapportée par le navigateur du prototype : carte compacte d'environ 224 px contre environ 488 px pour la carte de référence ; ces mesures concernent le prototype, pas le site réel.
- Limites visuelles connues : la variante compacte omet le niveau de confiance et l'évolution live pour gagner de la hauteur ; la variante premium conserve un tiret lorsque les cotes live sont indisponibles ; les écussons sont des initiales de démonstration.
- Captures enregistrées dans la collection Lovable « BTTSPredict match card screenshots » : compacte 390 px, premium 390 px, compacte 1440 px, premium 1440 px (pré-match et live).
- Commit interne Lovable : `58cf646480dd59e955955460842e4e35cf7c0a34`. Preview non publiée : https://id-preview--c66f53f5-8784-4d70-95c4-7694133888d7.lovable.app
- Aucun fichier applicatif BTTSPredict, aucune donnée, aucun workflow, aucun paramètre de production ou contenu SEO modifié. Aucun déploiement.
- **Décision en attente du propriétaire :** choisir/valider une variante ou demander des ajustements. Aucune de ces deux nouvelles variantes ne devient référence d'implémentation avant validation explicite.


## 63. Validation de la direction premium — 12 décembre 2026

- Le propriétaire valide le choix recommandé : la variante **Premium** devient la direction visuelle de référence pour les futures cartes de match.
- La variante compacte reste une piste secondaire d'optimisation mobile, pas le modèle principal.
- Étape suivante autorisée : affiner la carte premium dans le prototype Lovable uniquement, en réduisant légèrement sa hauteur sans sacrifier la lisibilité des cotes, l'égalité des panneaux BTTS/Over 2.5 ni la visibilité du slot VIP.
- Conserver les contenus/libellés existants et les données de démonstration ; ne pas inventer de valeurs.
- Après ajustement, refaire les contrôles responsive 390/768/1440 px, les dimensions des panneaux et les interactions.
- L'approbation de la direction visuelle n'autorise toujours pas l'implémentation dans le dépôt, le merge ou le déploiement. La transposition dans BTTSPredict nécessitera une étape distincte et restera sur la branche dédiée.
- Statut : **direction premium validée ; raffinement du prototype en cours ; aucune modification applicative BTTSPredict**.


## 64. Raffinement de la variante premium — 12 décembre 2026

- Prototype Lovable premium affiné après validation de la direction par le propriétaire. Carte de référence originale et variante compacte laissées intactes.
- Hauteur premium mesurée : 448 px dans les états pré-match et live, contre 481 px pré-match et 492 px live avant ajustement.
- Panneaux marché : 179,5 px ; mêmes dimensions et alignement BTTS/Over 2.5. Leur part de la carte est passée de 39,5 % à 40,1 % en pré-match et de 38,6 % à 40,1 % en live.
- Slot VIP conservé à 58,5 px ; taille des cotes 14 px et pourcentage 36 px préservées. Écussons de démonstration réduits de 44 à 40 px.
- Contrôles navigateur exécutés à 390, 768 et 1440 px dans les quatre combinaisons pré-match/live et VIP verrouillé/déverrouillé : aucun débordement horizontal, rien hors carte, marchés égaux et interactions VIP/détails fonctionnelles.
- Captures ajoutées à la collection Lovable « BTTSPredict match card screenshots » pour 390, 768 et 1440 px et différents états.
- Commit interne Lovable : `2d8d2ba2be3443443ac000b46f2cbfbe11282d0c`. Preview non publiée : https://id-preview--c66f53f5-8784-4d70-95c4-7694133888d7.lovable.app
- Aucun fichier applicatif BTTSPredict, aucune donnée, aucun texte SEO, aucun workflow ni paramètre de production modifié. Aucun import, merge ou déploiement.
- Statut : **direction premium validée et prototype affiné ; en attente d'une validation du rendu final avant toute transposition dans le vrai dépôt**.


## 65. Transposition de la carte Premium dans BTTSPredict — 12 décembre 2026

- Validation explicite du propriétaire reçue pour poursuivre la transposition de la carte Premium depuis le prototype isolé vers le composant réel.
- Branche de travail : `lovable/full-repo-staging-2026-12-12`. Aucun changement sur `main`.
- Composant réel modifié : `src/components/bttsbet/PredictionCardV2.tsx`. Les deux marchés existants (sélection principale et marché complémentaire) sont désormais regroupés dans une zone à deux panneaux équilibrés, sans remplacer les valeurs ni changer les contrats de données.
- Styles ajoutés à `src/app/art-2026.css` : grille BTTS/Over 2.5 à deux colonnes, panneaux de hauteur minimale identique (180 px desktop, 174 px sur mobile), pourcentages plus lisibles, adaptation mobile ciblée. Les couleurs Glacier Data et la distinction discrète du marché Over sont conservées.
- Les cotes sourcées restent dans leur bande dédiée sous les marchés. Le slot VIP existant, le lien de marché VIP manquant, le détail du match, l'analyse repliable, les traductions FR/EN/AR et les attributs de suivi sont conservés.
- Aucun changement des probabilités, cotes, sources, API, données, filtres, règles VIP/paiement, URLs, métadonnées ou contenus SEO.
- Test de régression ajouté dans `tests/prediction-card-localization.test.tsx` : vérifie les deux marchés, la zone de cotes et le slot VIP dans le rendu.
- Commits de branche : composant `c7251c72`, styles `b49f880f`, test `29b1a643`. (Les mises à jour de fichier ont été commitées séquentiellement sur la même branche.)
- Validation restante : exécuter réellement Vitest, lint, TypeScript, build et captures Playwright 390/768/1440 px, y compris pré-match/live et VIP verrouillé/déverrouillé. Les workflows GitHub existants ne ciblent pas cette branche ; aucun résultat de CI n'est donc disponible à ce stade.
- Statut : **transposition initiale commise sur la branche ; tests et revue visuelle réels encore à effectuer ; aucun merge ni déploiement**.


## 66. Reprise finale sur la branche dédiée — 12 décembre 2026

- Vérifications de reprise effectuées : dépôt officiel cloné depuis `main`, état réel propre, dernier SHA applicatif `710ab07d2eacb050360e41737fa7a1e7f449b24b`, historique récent inspecté et branches existantes auditées.
- Branche dédiée créée : `visual/refonte-finale-2026-12-12`. Aucun changement direct sur `main`.
- Baseline locale réelle capturée sur les trois viewports demandés : accueil FR à 390 px, 768 px et 1440 px. Les captures sont conservées dans `captures/before-home-fr-{390,768,1440}.png`.
- Périmètre des travaux : finalisation exclusive du système visuel partagé dans `src/app/art-2026.css` ; aucune modification du contenu, des textes FR/EN/AR, des URLs, codes partenaires, métadonnées, SEO, données, cotes, probabilités, règles métier ou workflows.
- Ajustements réalisés : profondeur et bordures homogènes des cartes, bande de cotes structurée, hauteur uniforme des cartes partagées, séparation premium des surfaces promo/VIP, cibles tactiles conservées à 44 px sur mobile, adaptation 390/768/1440 px et inversion visuelle sécurisée du RTL.
- Les composants `PredictionCardV2`, leurs variantes BTTS/Over 2.5, le slot VIP, les liens de match, les marchés supplémentaires et les règles d'affichage existants sont conservés.
- Captures après modification : à produire après redémarrage du serveur local avec la feuille de style finale.
- Validation obligatoire restante : Vitest complet, ESLint, TypeScript, build de production, Playwright aux viewports FR/EN/AR, contrôle des débordements et préparation du rapport.
- Aucun test désactivé, aucune suppression de fichier, aucun merge, aucun déploiement ni aucune publication effectués.


## 67. Rapport final de la reprise — 12 décembre 2026

### Branche et portée

- Branche dédiée : `visual/refonte-finale-2026-12-12`, issue de `main`.
- Aucun changement direct sur `main`, aucune fusion, aucun déploiement, aucun push ni publication.
- Fichiers applicatifs modifiés : `src/app/art-2026.css`.
- Infrastructure de test ajustée : `vitest.config.ts` et `tests/setup-vitest.ts` rétablissent un stockage navigateur cohérent pour les tests jsdom.
- Aucun texte, titre, traduction, lien, URL, code partenaire, métadonnée, SEO, donnée, calcul, cote, historique, paiement ou règle métier modifié.

### Travail visuel réalisé

- Finalisation des surfaces communes premium en noir/graphite avec lignes discrètes et accents froids.
- Harmonisation des cartes, panneaux promo/VIP, bandes de cotes, états tactiles mobiles et adaptations desktop/tablette.
- Conservation du modèle partagé `PredictionCardV2`, des marchés BTTS/Over 2.5, du slot VIP, des liens de match et des marchés supplémentaires.
- Captures comparatives FR avant/après conservées pour les largeurs 390, 768 et 1440 px.
- Captures complémentaires FR/EN/AR et captures finales des routes prioritaires conservées dans `captures/`.

### Contrôles techniques

- ESLint : réussi.
- TypeScript : `npx tsc --noEmit` réussi.
- Vitest complet séquentiel : 147 fichiers réussis, 1023 tests réussis.
- Test VIP isolé ayant expiré dans une exécution parallèle : 24 tests réussis isolément.
- Build de production Next.js webpack : réussi, 190 pages statiques générées.
- Contrôles post-build : SEO, JSON-LD, alt des images, contenu statique BTTS, liens promos arabes et liens internes de matchs réussis.

### Contrôles navigateur réels

- 21 contrôles ciblés exécutés sur l’export final : accueil FR/EN, promo arabe MelBet, Score Exact FR/EN, VIP FR/EN.
- Viewports : 390×844, 768×1024 et 1440×900.
- HTTP : 21 réponses 200.
- Débordement horizontal document : aucun pour les 21 contrôles.
- Capture complète des routes prioritaires conservée dans `captures/final/`, avec manifeste `captures/final/report.json`.
- Limite déclarée : l’audit Chrome a mesuré les routes exportées sur le serveur statique local ; il n’inclut pas une inspection exhaustive du comportement distant/production.

### État final

- La branche dédiée contient la refonte finale non publiée.
- Aucun test n’a été désactivé ou supprimé pour obtenir un résultat vert.
- Aucun fichier supprimé.
- Aucun merge, déploiement ou changement de production effectué.
- Préparation uniquement ; toute fusion ou publication reste à autorisation explicite.


## 68. Vérification RTL, audit responsive élargi et corrections ciblées — 12 décembre 2026

### Défaut de langue et direction

- L'export statique initial a été inspecté avant toute correction : `out/en.html` et `out/ar/code-promo-melbet.html` portaient tous deux `<html lang="fr">`. Les wrappers localisés avaient déjà `lang="en" dir="ltr"` et `lang="ar" dir="rtl"` respectivement.
- Le rapport antérieur indiquant `lang=en` et `dir` vide sur la page Melbet arabe n'a pas été reproduit dans le navigateur statique : le script inline du layout corrigeait déjà le DOM après exécution. Le défaut confirmé était l'identification erronée dans le HTML brut, avant JavaScript.
- `package.json` relie maintenant `scripts/fix-html-lang.mjs out` au `postbuild`, après le pruning des pages arabes non promotionnelles et avant les validations SEO. Sur ce build : 83 documents EN et 5 documents AR corrigés; vérification stricte `lang`/`dir` réussie. Le HTML FR à la racine est inchangé.
- Les tests existants de `fix-html-lang` vérifient l'idempotence, le RTL, la préservation des metas/canonical et l'absence de modification des autres locales. Un garde de régression vérifie aussi le branchement du script dans le `postbuild`.

### Revue CSS et audit Playwright

- `src/app/art-2026.css` ne masque plus les dépassements horizontaux avec `overflow-x: clip` sur `html`/`body`; l'audit mesure maintenant les dimensions réelles du document. La taille globale `body { font-size: 14px }` sur mobile a aussi été retirée pour ne pas réduire sans distinction les textes hérités de toutes les pages. Les styles propres aux cartes et leurs données n'ont pas été changés.
- `vitest.config.ts` et `tests/setup-vitest.ts` ont été examinés : configuration jsdom avec URL locale et stockage simulé uniquement côté tests; aucune modification de ces fichiers ni du runtime navigateur n'était nécessaire.
- Le runner Playwright enregistre désormais les attributs `lang`/`dir` et directions calculées du root et du wrapper localisé, dimensions, cartes, liens internes/externes, contrôles interactifs, erreurs console complètes avec URL/ligne, et vérifie les clics d'historique VIP et de détails de match.
- Routes visitées (toutes effectivement présentes dans l'export) : accueil FR/EN; BTTS du jour FR/EN; Over 2.5 FR/EN; marché combiné FR/EN; Exact Score FR/EN; détail de match FR/EN; VIP FR/EN; historique et résultats vérifiés FR/EN; six promotions FR; six promotions EN; cinq promotions AR. Détail exhaustif par route et viewport : `visual-audit/manifest.json`.
- Résultat des 105 captures : HTTP 200 partout; 0 débordement; 0 erreur d'attribut langue; 0 erreur RTL; 0 exception JavaScript. Les cartes ont été rendues sur 18 captures; liens de navigation présents; les six clics d'ancre VIP et les six clics de lien de détail match ont atteint leur destination attendue.
- Le runner n'est **pas entièrement vert** : 84 échecs de rapport (42 groupes réseau + 42 console), correspondant à 392 chargements de logos et 392 événements console avec `Failed to load resource: net::ERR_NAME_NOT_RESOLVED`. Les URLs fautives sont les images `https://a.espncdn.com/i/teamlogos/soccer/500/{111,272,274,361,373,390,397,1929,2994,4007}.png` utilisées via les données de logos (`public/predictions.json`, champs `homeLogo`/`awayLogo`, par ex. lignes 5255, 6688–6689, 7016–7017, 7628–7629, 8270–8271, 9230–9231 et 9281). Le rendu des logos passe par `PredictionCardV2.tsx:230,243`; la console indique l'URL de l'image avec ligne 0, sans pile JavaScript. Le `curl` de preuve échoue avec `Could not resolve host: a.espncdn.com`; les mêmes erreurs existaient au baseline. Aucun filtre ou exclusion ne les masque.
- Limite de couverture : l'export courant comprend cinq pages AR promotionnelles, mais aucune route AR de match; ces pages absentes n'ont pas été déclarées comme testées. La couverture Playwright est ciblée à 35 des 188 routes exportées, pas exhaustive du site.

### Tests réellement exécutés

- Vitest : 147 fichiers, 1024/1024 tests réussis. Une première tentative a révélé une incompatibilité de l'URL `import.meta.url` dans le test ajouté; le test a été corrigé pour lire `package.json` depuis la racine du projet, puis toute la suite a réussi. Le warning de configuration Vite relatif à `__dirname` reste informatif et n'a pas été masqué.
- ESLint `npm run lint` : exit 0.
- TypeScript `npx tsc --noEmit` : exit 0.
- Régressions Python : 49 tests réussis.
- Build de production `./node_modules/.bin/next build --webpack` : exit 0; 190 pages statiques générées. Le `prebuild` n'a pas été lancé, car il aurait mis à jour `src/lib/promo-build-date.generated.ts` et donc modifié une date de contenu; `npm run postbuild` a été exécuté séparément, exit 0.
- Postbuild : metadata 189 pages analysées; JSON-LD 476 blocs valides; 1640 images avec `alt`; BTTS FR/EN validés; liens des cinq promotions AR et liens de détails des matchs validés.
- Journaux complets, baseline pré-correction, HTML brut avant/après et captures : `captures/verification-2026-12-12/`. Les 105 captures de route, 3 captures de consentement et 12 planches de contact finales : `visual-audit/`.

### Modifications de cette tranche

- `package.json`
- `scripts/visual-audit-all-pages.mjs`
- `src/app/art-2026.css`
- `tests/html-lang-fix.test.ts`
- `DESIGN_REFACTOR_PROGRESS.md`
- Nouveaux rapports, journaux et captures dans `captures/verification-2026-12-12/` et `visual-audit/`.

- Aucun texte de page, traduction, lien partenaire, URL, métadonnée SEO, donnée, cote, probabilité ou règle métier n'a été modifié. Aucun fichier supprimé. `main` n'a pas été modifiée; aucun merge ni déploiement n'a été effectué.

---

## 16. Contrôle final avant fusion — 12 décembre 2026

- PR de validation : [#204 — Refonte visuelle premium BTTSPredict](https://github.com/prophete221/bttspredict/pull/204). Branche isolée : `visual/refonte-finale-2026-12-12`. Aucun merge ni déploiement effectué.
- Pages protégées vérifiées par comparaison des blobs GitHub entre `main` et la branche : les cinq fichiers de page ont des SHA identiques (`src/app/page.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/btts-and-over-2-5-predictions-today/page.tsx`, `src/app/[locale]/over-2-5/predictions/today/page.tsx`, `src/app/[locale]/ai-correct-score-predictions/page.tsx`). Les deux layouts, `src/lib/i18n.ts`, `src/lib/seoSchemas.ts` et `src/app/sitemap.ts` sont également identiques à `main`. Le CSS partagé est la seule couche de présentation concernée.
- Le script `fix-html-lang.mjs` est appelé dans le `postbuild`; son rôle documenté est limité à `lang` et `dir`.
- CI GitHub PR lancée sur le SHA `2da851397d7bcabddfd3a2bcae0043a6a978f902` ; résultat encore en cours lors du contrôle. Aucun feu vert CI final ne peut être déclaré.
- **Blocage code-only identifié avant publication** : `scripts/prepare-ftp-upload-allowlist.mjs` exclut en mode code-only les documents HTML/RSC, à l'exception de `index.html` et des deux pages Score exact IA. Or `art-2026.css` est importé dans `src/app/layout.tsx` et son contenu a changé, ce qui modifie le bundle CSS compilé. Les pages HTML existantes des autres routes risquent donc de continuer à référencer l'ancien bundle. Le déploiement code-only actuel ne garantit pas que la nouvelle direction artistique soit chargée sur toutes les pages.
- **Décision de sécurité** : ne pas fusionner et ne pas déployer tant qu'une stratégie de publication CSS compatible avec le mode code-only n'a pas été implémentée et validée, sans rafraîchir ni écraser `predictions.json`, les historiques ou les archives. Reprendre à ce point précis.


## 69. Correction structurelle des cartes de match — 13 décembre 2026

- Reprise depuis le vrai `main` courant (`f01e3e2442c688eaf1066513f25d76e81d951916`), après vérification de l'implémentation de `PredictionCardV2` et de la feuille `art-2026.css`.
- La capture utilisateur met en évidence une hiérarchie verticale disproportionnée : marché principal pleine largeur, marché secondaire séparé, panneaux de marchés surhaussés et empilement excessif avec les cotes et le slot VIP.
- Branche dédiée : `fix/compact-match-cards-2026-12-13`. Aucun changement direct sur `main`.
- Correctif partagé ajouté en fin de `src/app/art-2026.css` : deux marchés principaux sur une même rangée à partir de 360 px, hauteurs automatiques sans minimum forcé de 174/180 px, probabilité et sélection regroupées de façon compacte, affiche/entête/méta resserrées, cotes et blocs secondaires moins espacés. Sous 360 px, les marchés repassent en une colonne pour préserver la lisibilité. Le style s'applique au composant partagé et donc aux pages FR/EN/AR qui l'utilisent.
- Aucun texte, traduction, donnée, cote, probabilité, source, lien, règle métier, règle VIP, URL, métadonnée ou page SEO protégée modifié.
- Test de garde ajouté dans `tests/prediction-card-localization.test.tsx` pour verrouiller la géométrie compacte, les hauteurs automatiques et le breakpoint étroit.
- Validation technique et visuelle à exécuter sur la branche via CI et captures navigateur 390/768/1440, en FR/EN/AR et avec états VIP/cotes. Aucun merge ni déploiement de cette correction à ce stade.


## 70. Reprise de l’intégration Concept C après validation — 13 décembre 2026

- Validation explicite du propriétaire reçue pour poursuivre jusqu’à la mise en production, sous réserve des contrôles de régression et SEO.
- Branche d’intégration dédiée créée depuis le `main` actuellement publié : `integration/concept-c-production-2026-12-13`, base `715af6b5bb6eca01292f102d6ad8041ce9dcdbf3`. Aucun changement sur `main`.
- La branche prototype `design/concept-c-cards-2026-12-13` est à 11 commits d’avance et 0 en retard sur cette base. Son diff contient 17 fichiers ajoutés, 2 336 insertions et aucune suppression. Elle ne modifie pas les composants de production ni les pages applicatives.
- Contrôle GitHub du commit prototype `bc501ff206ecdd8239019764818c2a3547c9504b` : aucun workflow push associé et aucun statut CI déclaré par l’API GitHub au moment du contrôle. Les résultats de tests annoncés dans son rapport externe ne sont donc pas considérés comme une preuve CI vérifiable.
- Revue d’architecture : `PredictionCardCompactInteractive.tsx` porte `"use client"` et importe directement `PredictionCardCompact.tsx`. La carte est donc incluse dans le graphe client lorsqu’elle est utilisée par ce wrapper ; la documentation qui la qualifie de Server Component dans ce parcours est trompeuse. Le point doit être corrigé avant intégration ou documenté exactement.
- Revue du modèle de données : le prototype utilise un schéma `ConceptCPrediction` autonome, tandis que la production consomme `BttsTodayMatchData` et `aiPicks` via `BttsTodayDashboard`. Le mapping doit reprendre exclusivement les sélections, probabilités, cotes et URLs déjà présentes dans les données de production. Les valeurs fictives du test de maquette ne doivent jamais être reprises.
- Écart fonctionnel à traiter : la carte de production actuelle porte aussi l’analyse repliable, le partage, les marchés étendus, la provenance, les états de résultat et le teaser VIP. Le prototype ne couvre pas à lui seul tous ces comportements. L’intégration doit les conserver, ou les réintroduire explicitement, sans perte fonctionnelle.
- Périmètre SEO protégé inchangé : aucune modification autorisée aux textes, titres, descriptions, canonical, hreflang, sitemap, robots, données structurées ou liens stratégiques des pages protégées.
- Limite d’exécution actuelle : l’environnement de travail ne résout pas `github.com` pour cloner le dépôt ; les tests locaux, le build et les captures navigateur ne peuvent donc pas être déclarés exécutés ici. Ils devront être lancés par des workflows CI réels sur la branche d’intégration, puis recoupés avec les résultats de déploiement et les pages en production.
- État : branche d’intégration créée et audit préparatoire effectué. Aucune intégration applicative, PR, fusion ou publication n’a encore été effectuée. Ne pas déclarer Concept C en production tant que la carte n’est pas intégrée, testée, visible sur les pages réelles et contrôlée en production.

## 71. Intégration réelle de Concept C dans le dashboard de production — 13 décembre 2026

- Branche d'intégration `integration/concept-c-production-2026-12-13`, base main `715af6b5` (aucun changement direct sur main).
- Composants du prototype `design/concept-c-cards-2026-12-13` importés dans le projet : `src/components/design/ConceptC/` (carte pure + wrapper client + CSS + README) et `tests/concept-c-card.test.tsx` (14 tests, inchangés et verts).
- **Carte d'intégration** : `src/components/bttsbet/ConceptCMatchCard.tsx` (nouveau) — adaptateur des VRAIES données du dashboard (`BttsTodayMatchData`) vers la carte Concept C. Mapping exclusivement real-data : sélections/probabilités `aiPicks` (0..1 → %), cotes réelles `match.odds` (tuiles 1/N/2/O2.5 masquées si absentes), marchés étendus `aiExtendedMarkets` (buts/corners/cartons/score exact/buteur, probabilités réelles), provenance (provider cotes ou dataSource + matchCount), lien match réel (`generateMatchSlug` + `localizedPath`), analyse localisée repliable (`<details>` natif) + bouton de partage existant, teaser VIP existant (`VipMarketTeaser`), marché absent → lien VIP explicite (`MissingMarketVipLink`), compte à rebours Dakar réel, badges live/terminé. Aucune donnée inventée ; aucun nom de fournisseur d'analyse IA affiché (testé).
- **Dashboard** : `BttsTodayDashboard.tsx` — `MatchCard` délègue à `ConceptCMatchCard` ; filtres, sections (Aujourd'hui / Terminés / À venir / fixtures sans pronostic), reveal au scroll, compteurs, disclaimers inchangés. Helpers déplacés dans l'adaptateur (fmtPct, countdown, normalizeDataSource).
- **Composant Concept C étendu** (rétrocompatible, 14 tests prototype inchangés) : slots ReactNode (logos réels `TeamLogo`, teaser VIP, marché manquant, panneau d'analyse natif `<details>`), `extraMarkets` (données réelles), provenance, jour, compte à rebours, `ariaName` localisé sur les marchés, masquage du bouton « Analyse » sans destination réelle (jamais de bouton mort), masquage de la ligne cotes sans cotes.
- **Responsive par conteneur** : le dashboard place les cartes dans une grille 1/2/3 colonnes (cellules ≈ 400 px à ≥1080 px). La grille desktop 340px/1fr/296px du prototype débordait dans ces cellules (13/13 cartes à 1440 px, mesuré Playwright). Correctif : `container-type: inline-size` + `@container cc3card (min-width:700px)` — la carte s'empile par défaut et passe en 3 colonnes selon sa largeur RÉELLE. Après correctif : **0 débordement page/carte à 320/390/768/1440 px en FR/EN/AR (mesuré)**.
- **Documentation d'architecture corrigée (point §70)** : l'en-tête du composant précise désormais exactement la frontière — carte « server-safe » importable directement par une page RSC, mais incluse au graphe client lorsqu'elle est rendue via le wrapper `"use client"` (comportement voulu).
- **Écart de palette documenté** : les tokens (`--color-market-btts`, `--color-vip-accent`…) sont redéfinis par la couche officielle `art-2026.css` chargée après `globals.css` — la carte hérite des valeurs réellement résolues du site (accent analyse `#65B9E8`, lavande VIP `#9B9DEB`) et reste automatiquement cohérente avec les autres composants du site. Les fallbacks littéraux du CSS carte restent alignés sur le bloc final de `globals.css` (#63c6d7/#8B8DD6) pour un rendu isolé fidèle.
- **Tests réellement exécutés (résultats)** : `npx tsc --noEmit` exit 0 ; `npm run lint` exit 0 ; Vitest complet **149 fichiers / 1056 tests / 0 échec** (dont 14 prototype + 17 intégration nouveaux) ; `tests/vip-market-teaser.test.tsx` mis à jour (le contrat « teaser + fallback VIP » pointe désormais vers `ConceptCMatchCard.tsx`, même intention) ; build production `npm run build -- --webpack` exit 0 avec vérifications post-build (metadata, JSON-LD 452 blocs, 1808 images alt, btts-static FR/EN, liens arabes, match-links).
- **Validation Playwright sur les pages réelles** (export statique servi en local) : `/btts/predictions/today` et `/en/btts/predictions/today` à 320/390/768/1440 — 0 débordement page/carte, **0 erreur/avertissement console** ; panneau d'analyse s'ouvre (testé par clic), bouton partage présent dans le panneau, 13 teasers VIP, clic « Fiche du match » → navigation réelle vers `/match/internazionale-vs-torino-2026-12-13` (H1 « Internazionale vs Torino · BTTS & Over 2.5 »).
- **RTL arabe** : aucune route AR du dashboard n'existe par politique (`locale-route-policy.ts` : arabe limité aux 5 routes promo — inchangé). Validation sur aperçu temporaire reproduisant exactement le flux de page (`initialLocale="ar"` + mêmes données `public/predictions.json`), sous `next dev` : `dir="rtl"` sur la section, carte `direction: rtl`, bordures/miroir barres OK, libellés arabes (« بطاقة المباراة »), 0 débordement à 320/390/1440, 0 erreur console. L'aperçu (`src/app/cc-rtl-preview/`) a été supprimé avant tout commit ; un premier build l'ayant inclus a été bloqué par la garde post-build `match-links` (preuve que la protection fonctionne).
- **Captures réelles après intégration** (export statique de production) : `concept-c-production/concept-c-fr-desktop.jpg`, `concept-c-fr-mobile.jpg`, `concept-c-en-desktop.jpg`, `concept-c-ar-desktop.jpg`, `concept-c-ar-mobile.jpg` (5120 px de haut en mobile — page complète).
- Artefact dev connu (préexistant) : conflit public/route `/predictions.json` en `next dev` — sans effet en production statique (le fichier public sert la donnée) ; filtré des contrôles console avec justification.
- Protégés intacts : `PredictionCardV2.tsx`, `MatchCenter.tsx`, pages SEO (titres/textes/canonical/hreflang), `globals.css`, sitemap/robots — diff = composants Concept C + adaptateur + dashboard (délégation) + tests. Les pages protégées ne rendent pas ce dashboard.
- CI/PR/fusion/déploiement : à compléter après création de la PR et exécution du workflow de production (§71-bis).


## 72. Audit technique approfondi et correctifs d’intégrité Concept C — 13 décembre 2026

- Branche de correction dédiée : `fix/concept-c-data-integrity-2026-12-13`, créée depuis le commit `503f3b5b7a449ff8a4cb4a6b09044e58c1bad9b4`. Aucun changement direct sur `main`.
- Audit source approfondi des composants Concept C, de l’adaptateur, du modèle `BttsTodayMatchData`, du validateur `getGeminiPicks`, du dashboard et des tests existants.
- Défauts confirmés :
  1. Le côté opposé d’un marché était toujours libellé « Non », y compris lorsque la sélection était elle-même « Non ».
  2. Un objet `odds` présent mais entièrement vide pouvait afficher le nom du bookmaker sans aucune cote exploitable.
  3. Les matchs terminés sans score transmis affichaient deux tirets dans les emplacements de score, ce qui pouvait être interprété comme une valeur de résultat.
  4. Le libellé « Aujourd’hui / Demain » utilisait `new Date()` au lieu de l’instant `now` partagé par le dashboard, créant un risque de divergence à minuit Dakar.
  5. Les champs de résultat déjà validés par `getGeminiPicks` (`status`, `finalScore`) n’étaient pas transmis à Concept C.
- Correctifs appliqués sur la branche : inversion du libellé adverse selon la sélection ; validation des cotes décimales (nombre fini strictement supérieur à 1) et masquage du fournisseur si aucune cote n’est exploitable ; suppression des scores de substitution ; propagation d’un score uniquement si les picks réglés portent un statut `WON/LOST`, un score au format valide et un score identique entre les marchés réglés ; calcul des libellés relatifs à partir du même instant Dakar ; rejet des probabilités non finies ou hors intervalle au point d’adaptation.
- Tests de régression ajoutés ou ajustés dans `tests/concept-c-card.test.tsx` et `tests/concept-c-integration.test.tsx` : sélection Non, score absent, score réel, résultats contradictoires, bookmaker sans cote, trois langues et minuit Dakar.
- Périmètre protégé : aucune page SEO protégée, métadonnée, URL, sitemap, robots, donnée publique, historique, logique VIP/paiement ou déploiement modifié.
- **Validation à ce stade** : modifications préparées sur la branche. Les tests locaux, ESLint, TypeScript, build et captures navigateur ne sont pas déclarés exécutés ici ; attendre les workflows réels de la PR avant tout verdict.
- Suite de l’audit : vérifier les statuts de résultats réels dans le JSON public, les cartes en états planifié/live/terminé, les trois langues, les breakpoints 320/390/768/1440, les régressions SEO/VIP et le workflow FTP sans exécuter de déploiement.


### Complément de l’audit des données publiques — 13 décembre 2026

- Lecture du snapshot réel `public/predictions.json` sur `main` : 42 lignes Gemini dans `free` + `predictions`; 10 lignes portent `PENDING`, 32 n'ont pas de statut de règlement, et aucune ligne de ce snapshot ne porte simultanément `WON/LOST` et un score final. Les lignes dupliquées par fixture sont regroupées par le constructeur du dashboard.
- Conséquence : aucun score final ne doit apparaître sur les cartes actuelles de ce snapshot. Le nouvel adaptateur n'affichera un résultat que si un pick réglé possède un score valide, que les marchés concernés partagent le même score et que le statut WON/LOST concorde avec le résultat mathématique du marché (BTTS ou Over 2.5).
- Couverture supplémentaire : test du rejet d'un statut incohérent avec score/sélection, des probabilités NaN/hors intervalle et des cotes non finies ou ≤ 1.


## 73. Généralisation du style Concept C à toutes les cartes du site — 13 décembre 2026

- Nouvelle demande du propriétaire : appliquer la direction visuelle de la carte Concept C à toutes les familles de cartes du site, puis publier en code-only.
- Audit du dépôt (2 078 fichiers suivis) : les surfaces étaient réparties entre plusieurs couches historiques (bttspredict-design-system.css, refonte-2026.css, identity-2026.css, art-2026.css, vip.css), des classes sémantiques (.prediction-match-card, .hp-mc-card, .btx-card, .correct-score-card, .competition-match-card, .match-dashboard-panel, .vipx-*) et de nombreuses cartes JSX à fonds/bordures codés en dur.
- Direction commune retenue : surface graphite en dégradé vertical discret --at-surface-1 vers --at-surface-2, bordure hairline --at-line, rayon 14 px, ombre --at-shadow-1, survol neutre sans perspective ni zoom. Les sous-cartes restent plus creusées (--at-inset) et compactes. Les couleurs fonctionnelles (BTTS bleu glacier, Over/VIP lavande, WIN/LOST/PENDING) restent sémantiques et ne sont pas recolorées.
- Familles couvertes par le système global : cartes de pronostics et Match Center, scores exacts, compétitions, cartes statistiques et historiques, panneaux d'analyse/fiche match, cartes VIP et historique VIP, méthodologie, contenus promo/partenaires, cartes génériques UI et tuiles d'information explicitement marquées.
- Les cartes VIP conservent les parcours existants : essai 72 h, Gold 10 $, Diamond+ 30 $, CTA, destinations, paiement crypto et historique. Seule la surface visuelle est harmonisée ; aucun flux ni montant n'est modifié.
- Pages SEO protégées : aucune copie, aucun titre/H1, aucune description, canonical, hreflang, donnée structurée, URL, sitemap ou robots n'est réécrit. Le style global peut s'appliquer visuellement aux cartes qui y existent.
- Prévisualisation CI élargie aux routes accueil, pronostics, score exact, VIP, historique, résultats vérifiés, compétitions, statistiques Over 2.5 et méthodologie afin de contrôler les familles de cartes réelles.
- Déploiement demandé : code-only via le workflow de production existant (build + transfert FTP allowlist), sans rafraîchissement de public/predictions.json, sans génération VIP, sans mise à jour d'historique, sans purge/prune FTP. Le commit de fusion devra porter explicitement le marqueur [code-only] ; le job de déploiement sera vérifié avant/après. Aucun déploiement ne doit partir depuis une branche ou un événement PR.
- État : couche de style et marqueurs en cours d'implémentation sur la branche de PR #207 ; tests CI et captures multi-pages à exécuter sur le commit final avant fusion. main et la production restent inchangés à ce stade.

- Mode site-wide code-only : les copies FTP live de robots.txt et sitemap.xml sont restaurées à l'identique avant le manifeste, leurs empreintes restent dans l'état safe, elles ne sont pas uploadées et aucune notification IndexNow n'est envoyée. La date de revue promotionnelle déjà publiée est conservée pendant le build.

---

## 74. Reprise validée — réparations CI et verrouillage SEO — 13 décembre 2026

- Référence de travail active pour cette tâche : branche `fix/concept-c-data-integrity-2026-12-13`, PR #207. Les anciennes références historiques à `visual/refonte-finale-2026-12-12` dans les sections précédentes ne remplacent pas cette référence active.
- Validation du propriétaire : poursuivre la généralisation du système de cartes Concept C, avec protection SEO stricte.
- Verrou SEO renforcé : les cinq pages protégées conservent octet pour octet leurs textes éditoriaux, titres, H1 protégés, descriptions, métadonnées, canonicals, hreflang, données structurées, URL et signaux de classement. Aucun changement de sitemap, robots, redirection ou contenu indexable sans autorisation explicite. Les tests `seo-preservation` doivent passer sans réinitialiser ni recalculer les empreintes de référence.
- Les changements visuels restent limités aux surfaces, bordures, rayons, ombres, espacements et états visuels des cartes. Aucun flux de données, lien affilié, fonctionnalité, paiement VIP ou libellé protégé ne doit être altéré.
- Réparation CI #1 : suppression des trois fermetures parasites après le test « deploys refreshed localized promo shells… » dans `tests/ftp-diff-force.test.ts`; les tests suivants restent dans le même bloc `describe`.
- Réparation CI #2 : `tests/art-system.test.ts` vérifie désormais que `site-card-system.css` est chargé après `art-2026.css`, lequel reste après `hologram-2026.css`. L'ordre CSS voulu n'est pas affaibli pour satisfaire l'ancien test.
- Commits de réparation : `b051137830a8f68ab015455af34371ddee382458` (FTP test) puis `efeb7f495eda500ee400a2a86994f8ce5d39693c` (test d'ordre CSS).
- État de validation après ces commits : attendre et inspecter les nouveaux workflows PR #207. Les anciens runs `49127888033` et `49127888043` sont les exécutions échouées antérieures aux réparations, pas une preuve du nouvel état.
- Aucun merge, aucune modification de `main`, aucun déploiement ou transfert FTP n'est autorisé par cette validation. Le déploiement code-only ne pourra être envisagé qu'après tous les tests, captures multi-pages et contrôles SEO, puis autorisation distincte.


## 75. Correction du lint JSX — 13 décembre 2026

- Contrôle du workflow PR #207, run `49136907531` : Vitest complet vert (150 fichiers, 1 084 tests) et tests Python verts (49/49). L'étape ESLint échouait sur deux erreurs de parsing, dans `VipCardWidget.tsx:8` et `WinHistory.tsx:80`. Le typecheck et le build étaient donc ignorés par le workflow.
- Cause confirmée : guillemet fermant manquant dans deux attributs `className` juste avant les objets `style` sur les cartes VIP et historique. Correction syntaxique minimale, sans modification de texte, données, calculs, URL, parcours VIP, SEO ou métadonnées.
- Fichiers corrigés sur la branche active `fix/concept-c-data-integrity-2026-12-13` uniquement. Aucun changement sur `main`, aucun merge et aucun déploiement.
- Validation requise sur le nouveau SHA : Vitest, Python, ESLint, TypeScript, build, captures visuelles et contrôle SEO complet. Ne pas considérer le lint corrigé comme vert avant le retour du workflow.


## 76. Deuxième correction ESLint — tendance 14 jours — 13 décembre 2026

- Les workflows du commit `d04845e` confirment que les tests applicatifs et Python passent, mais ESLint échoue encore sur `WinHistory.tsx:136`.
- Inspection de la ligne fautive : un autre attribut `className` du bloc « Tendance 14 jours » avait également son guillemet fermant manquant (`p-4>`). Correction limitée à l'ajout du guillemet, sans changement de contenu ni de comportement.
- Le premier correctif syntaxique n'avait donc pas couvert toutes les occurrences du fichier. Revalidation complète exigée sur le nouveau commit. Aucun changement SEO, aucune modification de `main`, aucun merge/déploiement.


## 77. Troisième correction ESLint — tableau d'historique — 13 décembre 2026

- Les workflows `49138244087` et `49138244113` sur le commit `00e05c5` confirment : tests applicatifs et Python verts, mais ESLint échoue dans `WinHistory.tsx:159` (colonne 50). Le workflow visuel s'arrête aussi avant TypeScript/build/captures navigateur ; seul l'artefact de contrôle a été téléversé.
- Inspection de la source exacte : le conteneur du tableau « Derniers résultats vérifiés » (ligne 158) avait encore un guillemet fermant manquant dans son attribut `className` après `p-4`. Correction syntaxique minimale effectuée sur la branche active uniquement.
- Les jobs de déploiement de la PR sont restés ignorés. Aucun merge, aucune modification de `main` et aucun transfert de production.
- Relancer la suite complète et corriger uniquement sur preuve de nouveaux logs. TypeScript, build, captures multi-pages et audit de préservation SEO restent à valider.


## 78. Validation CI et audit visuel — 13 décembre 2026

- Nouveau head PR #207 : commit de documentation `51b9f6b43063f0b1cfffeb6629d02eabc450fdfd` (inclut le correctif source précédent `a1e358d24c4478bae8b9b54572d3e2a74da0b1aa`).
- Workflow `49138696725` : succès. Vitest 150 fichiers / 1 084 tests ; Python 49/49 ; ESLint réussi ; `tsc --noEmit` réussi ; build Next.js/export statique réussi (200 pages générées). Les vérifications post-build SEO, JSON-LD, attributs alt, contenu BTTS statique, liens promo arabes et liens internes match sont passées. Le dry-run de génération d'historique a explicitement confirmé aucune écriture.
- Workflow visuel `49138696740` : succès. Audit Playwright ciblé sur 15 routes, 45 captures, 0 échec ; 6 contact sheets et 3 captures de consentement. Artefact réel `bttspredict-modified-pages-visual-audit` (130 fichiers, ID `16686213249`, rétention 14 jours) : https://github.com/prophete221/bttspredict/actions/runs/49138696740/artifacts/16686213249.
- Limite de couverture : l'audit visuel couvre les 15 routes explicitement listées dans les logs, pas les 198 routes du site. L'aperçu de cette tâche n'est pas une validation exhaustive de chaque page/langue/breakpoint.
- Les étapes de collecte/enrichissement des pronostics publics ont été ignorées dans le workflow PR ; aucune donnée publique n'a été rafraîchie. Les jobs `deploy`, configuration de routage et génération VIP sont restés `skipped` : aucun transfert ni publication de production.
- Résultat : suite CI de la PR verte et aperçu visuel ciblé vert. L'audit différentiel complet des cinq pages SEO protégées et le dry-run détaillé de l'allowlist FTP restent des contrôles distincts avant toute fusion/publication. Aucun merge, aucune modification de `main` et aucun déploiement.


## 79. Lancement de la refonte artistique globale — 13 décembre 2026

- Demande prioritaire du propriétaire : unifier réellement la direction artistique de toutes les pages et de toutes les familles de pronostics, avec un modèle maître de carte premium 3D maîtrisée, et refondre visuellement l'espace VIP.
- Problèmes à diagnostiquer : design de carte différent selon les types de pronostics ; pronostics qui semblent absents/non affichés ; apparence parfois éditoriale/blog au lieu d'une plateforme sportive ; hiérarchie et alignements incohérents ; défauts responsive/débordements mobiles ; conflits et dette CSS.
- Issue de mission : #208 — https://github.com/prophete221/bttspredict/issues/208. Le cahier des charges complet y impose le périmètre strictement visuel et les interdictions SEO/contenu/logique.
- Branche dédiée créée depuis le `main` actuel (SHA `003b3264dfffbf3d67c71a3963872e2eb15a65ce`) : `design/full-site-visual-consistency-2026-12-13`. Aucun commit applicatif effectué à ce stade ; aucun changement sur `main`.
- Interdictions absolues : aucun texte existant ne peut être modifié, reformulé, déplacé, supprimé, masqué ou remplacé ; aucun texte nouveau ; aucun SEO/métadonnée/URL/route/sitemap/robots ; aucune logique métier, données, calculs, hooks, événements, liens, parcours VIP, prix, paiements ou destinations. La page VIP est concernée uniquement pour son apparence, parcours inchangés.
- Périmètre autorisé : CSS, tokens visuels, typographie locale existante, tailles, hiérarchie, alignements, espaces, grilles, responsive, surfaces, ombres, bordures et relief 3D ; correction des erreurs de présentation seulement.
- Exigences : inventaire de toutes les routes et familles de cartes ; diagnostic des pronostics absents en séparant strictement causes visuelles et métier/données ; couverture visuelle exhaustive sur 320/360/390/768/1024/1440 px et locales disponibles ; tests de préservation des textes/SEO et non-régression ; captures réelles avant/après ; lint, typecheck, tests et build verts.
- Livraison exigée : PR brouillon vers `main`, sans merge ni déploiement. Toute cause nécessitant une modification de texte, SEO, logique ou parcours doit être rapportée, jamais corrigée dans cette mission.
- Délégation Copilot : issue #208 créée. L'API de connexion GitHub utilisée ici a refusé l'assignation automatique à l'identifiant `copilot` (assignee invalide) ; la mission n'est donc pas présentée comme assignée ni commencée par Copilot. L'assignation à Copilot doit être faite depuis l'interface GitHub si l'option Coding Agent est disponible.
- État : mission cadrée et branche isolée créée ; audit et implémentation non commencés. Aucun déploiement de cette nouvelle refonte.

## 80. Harmonisation VIP et portail crypto — 13 décembre 2026

- Branche de travail : `design/full-site-visual-consistency-2026-12-13`, issue #208. Le travail reste strictement isolé de `main`.
- L'audit du CSS VIP a confirmé plusieurs anciennes règles champagne/or encore présentes après le contrat Glacier Data, ainsi qu'un checkout crypto rendu dans `document.body` et donc hors du scope visuel `.vipx`. Cela expliquait une rupture de palette entre l'espace VIP et le reste de la plateforme.
- Correctif CSS uniquement dans `src/app/vip/vip.css` : accents VIP et CTA harmonisés avec les tokens lavande/graphite existants ; panneaux et champs du checkout reliés aux surfaces et bordures Glacier Data ; sélection de monnaie/canal harmonisée ; états d'avertissement conservés en ambre sémantique ; survol WhatsApp conservé en vert de service.
- Aucun texte, prix, offre, callback, hook, événement, lien, destination, moyen de paiement, règle d'accès ou parcours VIP n'a été modifié.
- Tests de contrat ajoutés dans `tests/site-card-system.test.ts` pour verrouiller la palette VIP, le portail crypto, WhatsApp et les états d'avertissement.
- Validation locale non exécutée depuis cette session faute d'environnement de build connecté ; le verdict sera basé sur les workflows GitHub déclenchés par la PR, sans prétendre que les tests sont déjà verts.
- Aucun merge, aucune modification de `main`, aucun déploiement ni transfert FTP.

### 80.1. Correction après contrôle visuel Playwright

- Les 45 captures initiales (15 routes × 3 formats) ont montré que `VipPlans.tsx` conservait des couleurs champagne dans son bloc `styled-jsx`, hors du premier contrat CSS. Le correctif initial était donc incomplet malgré des tests et un build verts.
- Correction directe du bloc de présentation : suppression des accents champagne et des halos dorés, surfaces graphite communes, accents lavande, ombres sobres, CTA cohérents, avertissement conservé en ambre sémantique ; badge premium et espacement crypto adaptés au RTL.
- Aucun libellé, nom de plan, prix, texte, callback, accès, méthode de paiement ou parcours n'a été modifié.
- Tests ajoutés pour interdire le retour des trois anciennes couleurs et vérifier les tokens partagés ainsi que le miroir RTL.
- La prochaine capture Playwright doit confirmer le rendu corrigé avant de considérer la partie VIP comme terminée.

### 80.2. Suppression du dernier accent champagne VIP

- La capture Playwright du 13 décembre a confirmé que les cartes et CTA de formules étaient passés en lavande, mais un ancien jeton global `--vipx-gold` colorait encore le libellé « Les formules ».
- La feuille `vip.css` a été harmonisée sur les tokens graphite/lavande. L'accent principal secondaire reste bleu, WhatsApp conserve son vert de marque et les avertissements restent ambre.
- Les surfaces de paiement crypto, les sélections de réseau/actif et les boutons restent visuellement cohérents ; aucun montant, adresse, méthode, parcours ou texte n'a été modifié.
- Un test interdit le retour des anciennes couleurs champagne dans la feuille VIP.


## 81. Harmonisation des cartes, de la palette et de l'audit responsive — 13 décembre 2026

- Les captures fraîches du 13 décembre ont confirmé le passage des formules VIP au graphite/lavande. Le dernier jeton global champagne a ensuite été remplacé ; WhatsApp reste vert, les alertes restent ambre et l'accent secondaire reste bleu.
- Harmonisation des accents champagne résiduels dans `FreePredictions` et la page combinée protégée, uniquement au niveau des couleurs et classes visuelles. Les textes, titres, données, probabilités, callbacks, routes, métadonnées et logique de sélection restent inchangés.
- Le système de cartes réutilise désormais l'ombre de profondeur `--id-shadow-card` avec un léger reflet intérieur, sans inclinaison ni zoom ; les cartes VIP reprennent exactement les mêmes tokens de surface, rayon et ombre.
- L'audit Playwright couvre maintenant 320, 360, 390, 768, 1024 et 1440 px, compte les vraies familles Concept C, V2, FreePredictions et VIP, efface les anciennes captures avant chaque exécution et inscrit SHA/run ID dans le manifeste pour empêcher les faux résultats périmés.
- Le parcours visuel élargi inclut les pages principales, les pages match, VIP/historique, résultats, compétitions/statistiques/méthodologie et les pages promo FR/EN/AR existantes. Les routes arabes non générées ne sont pas inventées.
- Aucun texte SEO protégé, titre, description, canonical, hreflang, URL, offre, prix, méthode de paiement ou règle métier n'a été modifié. Aucun merge ni déploiement.


### 81.1. Correction des assertions de validation

- Le premier passage CI a signalé deux attentes de tests devenues obsolètes après la normalisation : l'ancien token d'ombre `--at-shadow-1` et une forme majuscule/forcée de la variable WhatsApp. Les assertions sont alignées sur les nouveaux tokens réels ; aucun retour au style précédent.
- Le fond Tailwind de la carte VIP combinée utilise maintenant une couleur valide, le fond dégradé final restant géré par le système global de cartes.


- Le test historique du checkout crypto contenait encore trois assertions champagne. Il vérifie maintenant les tokens lavande et l'avertissement ambre réels, sans relâcher les contrôles sur les logos.


### 81.2. Routes de match dynamiques et artefacts frais

- L'audit avait échoué uniquement parce que deux slugs de matchs historiques n'existent plus dans l'export du 13 décembre. Ils ne sont pas réintroduits ni redirigés.
- Les pages match disponibles sont maintenant découvertes directement dans l'export courant, une route FR et une EN au maximum. Les 36 routes fixes restantes couvrent les pages réellement publiées.
- Le dossier des captures est vidé avant toute validation des routes : même si un contrôle échoue, aucun screenshot périmé ne peut être envoyé comme preuve du run actuel.


### 81.3. Classification des annulations de logos dans l'audit visuel — 14 décembre 2026

- Le contrôle Playwright du commit précédent a couvert 38 routes et 228 captures, sans débordement signalé, mais s'est terminé en échec sur une seule requête d'image ESPN marquée `net::ERR_ABORTED` sur l'accueil mobile. Les autres erreurs réseau réelles restent des échecs.
- Le site en production a été contrôlé dans un navigateur réel : les logos ESPN se chargent, et les 8 pronostics présents dans le flux sont visibles sur la page BTTS du jour (4 aujourd'hui, 4 à venir).
- Ajustement limité à l'outil d'audit : une annulation Chromium (`net::ERR_ABORTED`) d'une image du domaine `a.espncdn.com` pendant le changement de route est enregistrée comme annulation navigateur non bloquante. Les erreurs DNS, timeouts, réponses HTTP 4xx/5xx et autres erreurs réseau restent bloquantes.
- Test de contrat ajouté pour empêcher une régression de cette classification. Aucun composant du site, contenu, SEO, donnée, algorithme ou parcours n'est modifié par ce correctif.
- Validation à relancer sur le nouveau SHA : tests, lint, TypeScript, build/export et audit visuel complet. Aucun merge ni déploiement avant ces résultats.


### 83.5. Deuxième allowlist du planificateur corrigée — 14 décembre 2026
- L'échec du test provenait d'une duplication de la politique : `scripts/ftp-diff.mjs` autorisait déjà `vip` et `en/vip`, mais le générateur réellement testé, `scripts/prepare-ftp-upload-allowlist.mjs`, conservait une seconde constante `CODE_ONLY_RENDERED_PAGE_PREFIXES` sans ces routes. Le planificateur reclassait donc les shells VIP comme documents rendus exclus.
- Correction appliquée sur la même branche dédiée : ajout des seuls préfixes `vip` et `en/vip` à cette seconde allowlist. La fonction d'appariement exige un nom exact `.html` / `.txt` ou un chemin sous le préfixe suivi de `/`, ce qui maintient `vip-admin/` et `en/vip-evil.html` hors de l'exception.
- Commit de correction : `29a5d5e8d822270e83ed146c6d458322fbc84257`. Les tests existants couvrent les shells HTML/RSC FR/EN, les JSON et archives exclus, ainsi que les chemins voisins rejetés.
- État de validation au moment de cette mise à jour : commit publié sur la branche de PR #211; aucun résultat CI associé au nouveau SHA n'est encore retourné par l'API consultée. La correction n'est donc pas déclarée verte. Pas de fusion ni de transfert FTP avant les checks complets.


## 84. Concept C — correction du rendu initial et affichage immédiat des pronostics — 14 décembre 2026

- Branche active de cette tranche : `design/concept-c-universal-implementation-2026-12-14`, PR #214, dépôt principal uniquement. Dernier SHA poussé : `b942217a1db728eadfe221b8ad89846ed766c7b3`.
- Le run précédent `49237050649` et son audit visuel `49237050671` ont échoué pendant les tests applicatifs, avant lint, TypeScript, build et captures complètes. Le job `deploy` ainsi que les jobs VIP et routage étaient `skipped`.
- Cause directe du blocage révélée par les logs : `dayLabelFor()` utilisait par erreur `effectiveNow`, variable locale au composant et inaccessible dans le helper. Correction appliquée : le helper utilise son paramètre `now`. Une assertion dédiée verrouille cette portée.
- Défaut d'affichage différé observé sur la page d'accueil : `MatchCenter` ajoutait la classe `.mc3d`, qui activait une règle CSS mettant les cartes à `opacity: 0` jusqu'à leur révélation par `IntersectionObserver`. Cela pouvait laisser les pronostics invisibles après le chargement de la page, en attendant l'intersection et l'animation.
- Correction ciblée : suppression de l'activation du gate `.mc3d` sur MatchCenter. Les cartes restent visibles dès leur rendu, sans attente de révélation au scroll. Le chargement des données et les sources de pronostics ne sont pas modifiés. Un test interdit le retour de cette activation différée.
- Commits successifs : `a683e616597995cf003d9e46f8f11d3e921e8aca` (helper), `52c82f042377700d277247d09c4ee3195b276b25` (test helper), `3ac4ecd64863bc952014785f3acc78a68e3e8ab5` (affichage immédiat), `b942217a1db728eadfe221b8ad89846ed766c7b3` (test affichage immédiat).
- À faire avant toute validation : attendre le nouveau workflow déclenché par le dernier push, vérifier que son SHA correspond exactement au HEAD, puis obtenir tests, lint, TypeScript, build et audit visuel complets. Contrôler également les six viewports et les pages SEO protégées par comparaison avec `main`.
- Ne pas fusionner ni déployer tant qu'un contrôle requis échoue ou qu'un workflow manque. Aucun changement de données, de flux de pronostics, de contenu SEO protégé, de VIP ou d'historique n'a été autorisé dans cette tranche.


## 85. Échec Vitest — timestamp non fini dans l'horloge Concept C — 14 décembre 2026

- Runs `49237924946` (checks) et `49237924721` (audit visuel) en échec sur le SHA `ff81677b28dfca51af12c76c79f167454dff7557`. Le job de tests a signalé 11 tests échoués, 1 086 réussis, 3 fichiers en échec et 10 erreurs non interceptées.
- Cause racine : `effectiveNow` acceptait tout nombre via `typeof now === 'number'`, y compris `NaN`/Infinity. La date invalide transmise à `getDakarDayDiff` déclenchait `RangeError: Invalid time value` dans `Intl.DateTimeFormat.formatToParts`. Les échecs en Compétitions et Match Center étaient des conséquences de ce crash.
- Correctif ciblé sur `ConceptCMatchCard.tsx` : ne retenir la prop `now` que si elle est numérique, finie et strictement positive ; sinon utiliser l'horloge client initialisée après hydratation.
- Test de garde ajouté dans `concept-c-universal-adapters.test.ts` pour empêcher l'acceptation d'un timestamp non fini.
- Commits : `4bb23fa88dd748732840a206e67ab832d8ff97de` (correctif) et `cb346d8bdb3091139945a57ec7bdd0a3b5aee16d` (test).
- Validation à refaire sur le HEAD suivant : tests complets, lint, TypeScript, build, puis audit Playwright. Aucune production, fusion ou modification des pages SEO protégées n'est autorisée tant que tout n'est pas vert.


## 86. Correction du timestamp transmis au libellé de date Concept C — 14 décembre 2026

- Le contrôle des runs `49239313352` et `49239313372` sur le SHA `0e8287d3f8d7862416d46c9e08c67238089d4403` a confirmé un défaut résiduel dans `ConceptCMatchCard.tsx` : le statut du match utilisait `effectiveNow`, mais le champ `dayLabel` appelait encore `dayLabelFor(..., now)` avec la prop optionnelle non initialisée. `new Date(undefined)` produisait une date invalide, déclenchant `RangeError: Invalid time value` dans `getDakarDayDiff` et faisant échouer les rendus Compétitions / Match Center.
- Correctif appliqué : le libellé de jour utilise désormais `effectiveNow` uniquement après initialisation de l'horloge ; avant cela, le libellé reste simplement absent. Le statut et les cartes ne reçoivent aucune date artificielle.
- Test de non-régression ajouté pour vérifier l'usage d'`effectiveNow` et interdire le retour de l'appel avec la prop `now` brute.
- Commits : `04f33beb9ff3cf771f74b4ae75677672c1b87260` (correctif), `8565b8c70ce7cb9b285ca3b8a000df3353b6563f` (test).
- Les deux runs précédents ont échoué avant lint, TypeScript, build et captures Playwright ; les jobs deploy, routage et VIP étaient `skipped`. Le nouveau HEAD doit maintenant repasser l'intégralité des contrôles. Aucun merge ni déploiement.


## 87. Garde complète sur les horodatages JavaScript — 14 décembre 2026

- Analyse des logs du run 49239313352 : le job Vitest échouait dans `getDateParts` / `getDakarDateString` / `getDakarDayDiff`, appelé depuis `dayLabelFor` dans `ConceptCMatchCard`. Les échecs des rendus Compétitions et Match Center étaient des conséquences du crash de carte ; les assertions DOM suivantes échouaient parce que le composant ne rendait plus.
- Le contrôle précédent acceptait `NaN`/Infinity, puis avait été renforcé avec `Number.isFinite(now)`. Cette condition restait insuffisante : un timestamp peut être un nombre fini positif mais hors de la plage représentable par un objet `Date` JavaScript. `new Date(now)` est alors invalide et `Intl.DateTimeFormat.formatToParts` lève `RangeError: Invalid time value`.
- Correctif sur la branche dédiée : le timestamp fourni n'est accepté que s'il est numérique, fini, positif **et** que `new Date(now).getTime()` est lui-même fini. Sinon, la carte retombe sur son horloge client initialisée après hydratation.
- Test de contrat renforcé pour exiger cette validation de la plage réelle des dates. Commits : `45325d3b3a6d3b628af32962f830ff66cd6705c1` (code), `54d01cc2985c8ede234991a8147d8b03ffb82c8a` (test).
- Le nouveau HEAD de la PR #214 est `54d01cc2985c8ede234991a8147d8b03ffb82c8a`. Les workflows doivent être contrôlés sur ce SHA exact ; les résultats des anciens SHA ne valident pas cette correction.
- Aucun changement des données de pronostics, sources, archives, historique VIP, paiements, textes ou métadonnées SEO. Aucun merge ni déploiement.


## 88. Correctif lint — initialisation différée des horloges React — 14 décembre 2026

- Le run 49241981097 a confirmé 1 097 tests Vitest réussis et les tests Python réussis, puis a échoué uniquement à `npm run lint` avant TypeScript/build. ESLint signalait `react-hooks/set-state-in-effect` dans `ConceptCMatchCard.tsx` (initialisation `setClientNow(Date.now())`) et `MatchCenter.tsx` (initialisation `setNowTs(Date.now())`).
- Cause racine : mise à jour synchrone de l'état dans le corps de l'effet, interdite par la règle React Hooks activée dans le dépôt. Il ne s'agissait ni d'un échec de tests ni d'un nouveau problème de dates.
- Correctif : les deux horloges sont maintenant initialisées dans un callback `window.requestAnimationFrame`, exécuté après le rendu/hydratation ; le frame est annulé au démontage. Le rafraîchissement Match Center toutes les 30 secondes est conservé. Cela garde un premier rendu déterministe côté serveur/client et évite de masquer les cartes pendant l'initialisation.
- Tests de contrat ajustés pour exiger le callback différé et le maintien de l'intervalle 30 secondes.
- Commits : `ecf90f57477420f23423b5bc5a1cfe3ce352d39a` (ConceptCMatchCard), `b2d57ee5dd1ff737fefd6b3e90abbea5260b2dfb` (MatchCenter), `2acd10634c12142a5e60b72473801bf0b0c4d192` (tests).
- Le nouveau pipeline doit être contrôlé sur le HEAD exact de la PR #214. Aucun merge, déploiement, changement de flux de données ou de page SEO protégée.
## 89. Preuve visuelle téléchargeable pour revue pleine résolution — 14 décembre 2026

- Le run visuel 49243343226 a terminé les 178 routes × 6 viewports (1 068 captures), 108 planches de contact, 6 captures de consentement et 0 échec bloquant. Le manifeste est associé au SHA 9983227674834da12d2696d8c6da3cdc91dceafa.
- L'artefact complet pèse environ 563 Mo et son téléchargement via le connecteur GitHub a échoué à deux reprises. Les captures sont bien produites et téléversées par Actions, mais la revue visuelle humaine pleine résolution des cinq pages protégées n'est donc pas encore attestée.
- Ajout CI uniquement : produire un second artefact compact contenant le manifeste, les planches de contact et les 30 captures pleine résolution des cinq pages protégées (/ , /en, /en/btts-and-over-2-5-predictions-today, /en/over-2-5/predictions/today, /en/ai-correct-score-predictions) sur les six viewports. Ce paquet permet la revue sans récupérer les 563 Mo de captures complètes.
- Les pages source page.tsx des cinq routes protégées ont été comparées entre main et la branche : empreintes SHA identiques pour les dix fichiers FR/EN concernés. Aucun titre, H1, texte, metadata ou signal SEO de ces pages n'a été changé dans ces fichiers.
- Le pipeline CI doit être relancé sur le nouveau HEAD, puis le nouvel artefact compact doit être téléchargé et inspecté avant de décider de la fusion et du déploiement. Aucun merge, aucune mise en production à ce stade.


## MISE À JOUR — 14 DÉCEMBRE 2026 — CARTES CONCEPT C SUR LES DEUX PAGES EN

- Sur `/en/over-2-5/predictions/today`, suppression du paramètre `legacyCard` qui forçait l'ancienne carte. La page utilise désormais l'adaptateur Concept C partagé, avec `marketFilter="over25"` conservé.
- Sur `/en/btts-and-over-2-5-predictions-today`, retrait du mode de présentation éditoriale afin d'utiliser la présentation standard Concept C. Le filtre métier combiné reste strict : les deux sélections publiques validées sont requises.
- Les contrôleurs de date existants (Aujourd'hui / Demain / Après-demain, libellés localisés) restent actifs dans `FreePredictions`. Les marchés complémentaires ne s'affichent que lorsqu'ils sont présents et valides dans le flux source : Team Over, corners, cartons, score exact et buteur possible. Aucune valeur n'est fabriquée.
- Aucun H1, texte stratégique, SEO title, meta description, canonical, hreflang ou JSON-LD des pages protégées n'a été modifié. Aucun fichier VIP history ou flux de données n'a été touché.
- Commit de correction le plus récent : `2ed3cd0724f80ab56d8252caa20e04f19944bae`. Comparaison avec `main` : 21 commits en avance, 12 fichiers modifiés dans le périmètre de la branche; aucun fichier de page SEO protégée autre que l'ajustement de rendu du composant client localisé.
- CI du SHA courant non encore retournée par l'API au moment de cette mise à jour. Les contrôles visuels mobile/desktop restent à effectuer. Aucun merge ni déploiement.


---

# 14 DÉCEMBRE 2026 — NOUVELLE MISSION GLM À PÉRIMÈTRE SEO STRICT

- Branche isolée créée : `glm/seo-safe-technical-repair-2026-12-14`, basée sur `main` au SHA `a93fff7d5d4cb7c25bdc3f201c592f9b68a003c2`.
- Feuille de route contractuelle : `GLM_ROADMAP_SEO_SAFE_2026-12-14.md`.
- Règle prioritaire : toute URL ayant reçu au moins un clic GSC sur 90 jours, une position moyenne <= 10, une performance historique ou une protection explicite est classée protégée. Données GSC manquantes = protégée par défaut.
- Seules les pages promotionnelles existantes avec zéro clic sur 90 jours ET 28 jours, sans position top 10, et inscrites dans la liste blanche préalable, peuvent recevoir des corrections de titres et textes.
- Les corrections techniques sont permises sur le site entier uniquement si elles préservent les textes, titres, structure éditoriale, metadata, canonicals, hreflang, données structurées, indexabilité et liens SEO des pages protégées.
- GLM doit produire les listes `SEO_PROTECTED_URLS.csv` et `SEO_EDITABLE_PROMO_URLS.csv`, un audit technique intégral, les preuves avant/après, les résultats complets des tests et un rapport final.
- Aucun changement des données métier, pronostics, historiques VIP, paiements, workers, D1, tracking affilié ou production. Aucun merge, aucune PR fusionnée, aucun déploiement.
- Reprise obligatoire : lire la feuille de route complète et ce fichier avant tout travail. En cas de doute sur une URL ou une modification, ne pas intervenir et signaler le blocage.


---

# 14 DÉCEMBRE 2026 — AUDIT GÉNÉRAL AVANT REFONTE (PHASE 1)

- Nouvelle consigne prioritaire : GLM commence par un audit général indépendant sans modifier le code.
- Mission détaillée : `GLM_AUDIT_FIRST_MISSION_2026-12-14.md`.
- Feuille de route SEO stricte complétée : `GLM_ROADMAP_SEO_SAFE_2026-12-14.md`.
- Branche dédiée : `glm/seo-safe-technical-repair-2026-12-14`.
- Tous les parcours utilisateurs, étapes, actions, destinations, règles métier, données et résultats doivent rester identiques. La refonte demandée concerne le design visuel uniquement.
- Pendant la phase audit : aucun changement de code, CSS, texte, titre, metadata, configuration, URL, donnée ou parcours. GLM dépose ses rapports, preuves GSC, captures, inventaire des parcours et proposition de refonte dans `reports/glm-audit/`, puis s'arrête et attend validation.
- L'analyse des pages promotionnelles sans clic doit s'appuyer sur GSC datée, les requêtes, positions, CTR, indexation, intention de recherche, concurrence et preuves. Distinguer faits et hypothèses. Les anciennes métriques ne sont que des pistes à revérifier.
- Les pages recevant des clics ou ayant de bonnes positions restent protégées. Données manquantes = protection par défaut. Seules les promotions explicitement inscrites sur la liste blanche après vérification pourront faire l'objet de changements éditoriaux ultérieurs.
- Aucun merge, déploiement ou changement de production.

---

# 15 DÉCEMBRE 2026 — AUDIT COMPLÉMENTAIRE PHASE 2 (vérifications demandées, zéro modification)

- Demande du propriétaire : 6 vérifications complémentaires avant toute implémentation, sans toucher au code, aux données, au SEO ni aux fonctionnalités ; mise à jour des rapports sur la branche ; puis arrêt en attente de validation.
- Livrables ajoutés dans `reports/glm-audit/` : `AUDIT_COMPLEMENT_PHASE2_2026-12-15.md` (complément complet : faits vérifiés / hypothèses / corrections possibles pour chaque point), `AR_40_URLS_STATUT_GSC_MAPPING.csv` (40 URL AR : statut HTTP réel + métriques GSC + familles d'anciennes routes + équivalents FR/EN attendus), `MATCH_242_URLS_STATUT_GSC.csv` (242 URL match : statut HTTP réel + métriques GSC). Corrections ciblées insérées dans `FULL_TECHNICAL_AUDIT.md` (D2, D3, D4, D5) et `EXECUTIVE_SUMMARY.md` (§3 + addendum §9).
- Point 1 (40 URL AR) : exact 40 dans l'export GSC du 09/12 ; mesure production du 15/12 = 39 × 404 + 1 × 200 (promo Melbet) ; familles = 20 match, 9+1 compétitions, 3 pronostics, 5 éditoriales, 1 score exact ; non-promo = 3 clics / 508 impressions / 28 j. Cause confirmée : `prune-arabic-nonpromo.mjs` + `.htaccess` lignes 38–44 ; sitemap = 5 promos AR seulement. Aucune restauration ni redirection effectuée (conforme à la consigne) — options A/B/C soumises.
- Point 2 (442 vs 426) : recompte du CSV = 442 lignes sans doublon = 426 PROTECTED_NO_CONTENT_CHANGE + 10 BLOCKED_GSC_DATA_MISSING + 6 OUT_OF_SCOPE ; gel éditorial réel = 436 pages. Formulation du résumé exécutif corrigée ; aucune catégorie changée.
- Point 3 (403 match) : sur les 242 URL match GSC = 208 × 403, 34 × 404, 0 × 200 ; 9 pages avec clics toutes cassées (8 × 403, 1 × 404 AR). Cause racine démontrée par URL témoins : répertoires résiduels sur le serveur sans `index.html` + `Options -Indexes` → 403 Apache LWS (page d'erreur, `x-cache-status: HIT`). Options S1 (nettoyage FTP), S2 (règle `.htaccess` sans condition `!-d`), S3 (page « match terminé ») proposées — toutes préservent URL, résultats et données ; rien n'a été appliqué.
- Point 4 (predictions.json) : double chargement confirmé (manifeste : 7 routes × 3 viewports à 2 requêtes ; `/competitions` re-télécharge en réseau à cause de `cache:'no-store'` dans `useCompetitionFeed`) ; composants responsables : Navbar (toutes pages, ne lit que `lastUpdated`), MatchCenter (accueil FR/EN sans graine), BttsTodayDashboard, FreePredictions (re-fetch par jour), FreePredictionsWidget, useCompetitionFeed ; 2 composants orphelins (LiveTicker, HomeEditorial). Corrections de mesure : le fichier servi = 709 313 octets (route compacte) et non 1,1 Mo (taille de la source `public/`) ; servi SANS compression (gzip possible 85 114 octets = −89 %) ; JSON brut embarqué dans 2 chunks JS (710 Ko / 523 Ko). Corrections C1–C6 proposées, rien appliqué.
- Point 5 (hreflang/lang) : `lang` déjà correct en production (21 pages mesurées ; postbuild `fix-html-lang.mjs` validé) — D5 résiduel uniquement. D4 de Phase 1 = FAUX POSITIF corrigé : Next émet `hrefLang` (valide HTML, casse insensible) ; couverture réelle 77/179 pages (5/5 AR, 38/97 FR, 34/77 EN) ; vraies lacunes = 102 pages (match + 9 non-match) et page n°1 `/en/btts-and-over-2-5-predictions-today` sans paire `fr` (cause `englishOnlyAlternates`). Corrections proposées, page protégée → accord explicite requis.
- Point 6 (parcours) : 39 routes citées par les 30 parcours testées en production = 26 × 200 + 4 × 301 legacy conformes + `/ar` 404 attendu ; marqueurs HTML pivots présents ; `/predictions-archive/` (cité par J07) = 200 ; aucune divergence ; paiements VIP non exercés (J12/J13 vérifiés au niveau code/CSP uniquement).
- Aucun fichier applicatif, CSS, SEO, de données ni de configuration modifié : le commit contient uniquement `reports/glm-audit/*` et cette entrée de journal. Aucun merge, aucun déploiement. GLM s'arrête et attend la validation du propriétaire.

---

# 15 DÉCEMBRE 2026 — CORRECTIONS TECHNIQUES APRÈS AUDIT DE PRODUCTION (BRANCHE DÉDIÉE)

- Branche de travail : `fix/ssr-homepage-feed-and-ar-html-lang-2026-12-15`, créée depuis `main` au SHA `cd8f60f443396e8d50050e92dd06f79abe5d1dc0`. Aucun changement direct sur `main`.
- **Accueil FR/EN — cause racine du premier rendu vide :** le flux compact était déjà transmis par le serveur, mais `MatchCenter` initialisait `nowTs=0` (date Unix 1970). Les filtres Dakar excluaient donc la graine SSR jusqu'à la mise à jour requestAnimationFrame après hydratation. `getInitialMatchCenterSeed(now)` transmet désormais l'horodatage exact `nowTs` utilisé pour filtrer le flux ; le client réutilise cette valeur au premier rendu. Aucun import statique de `predictions.json`, aucun changement de schéma ou de moteur.
- **Réseau — indépendance du flux et de l'historique :** `/predictions.json` et `/win-history.json` sont maintenant chargés séparément. La réponse de l'historique ne bloque plus le rendu ni le rafraîchissement des pronostics. En cas d'échec réseau ou de réponse mal formée, la graine SSR reste disponible ; un feed vide valide (HTTP 200) est respecté pour ne pas conserver des picks périmés.
- **AR — attributs du document racine :** le postbuild corrige et vérifie désormais aussi `out/ar.html`, fichier plat qui sert la route historique `/ar`, en plus de `out/ar/**`. `lang="ar"` et `dir="rtl"` sont exigés. Les textes, metas, canonical, hreflang et JSON-LD ne sont pas réécrits par cette correction.
- **Consentement VIP :** bandeau ancré explicitement au bas du viewport, hauteur limitée avec défilement interne et prise en compte de la zone sûre ; dégagement de défilement conditionnel sur la page VIP afin que les CTA restent accessibles lorsque le consentement est affiché.
- **Tests ajoutés/renforcés :** graine SSR + horloge exacte, rendu avant toute réponse réseau, affichage du feed quand l'historique reste en attente, correction/idempotence de `ar.html`, accessibilité du CTA VIP sous le bandeau de consentement.
- **SEO protégé :** aucun fichier de contenu/métadonnées des pages protégées n'est conservé dans le diff final ; `src/app/[locale]/page.tsx` a été remis octet-pour-octet à la version de `main`. Aucun titre, texte, H1/H2, meta description, canonical, hreflang, JSON-LD, robots, URL ou lien interne protégé modifié. La page technique /maintenance.html est classée OUT_OF_SCOPE dans SEO_PROTECTED_URLS.csv ; elle reçoit noindex,nofollow,noarchive avec test de non-régression. Le bloc promo anglais sur l'accueil AR et les métadonnées Twitter FR de la page EN protégée restent inchangés : leur correction modifierait du contenu ou des signaux d'une page protégée sans preuve GSC fraîche.
- **État à cette entrée :** corrections commitées uniquement sur la branche dédiée ; CI et revue du diff à exécuter sur le HEAD final. Aucun merge, aucun déploiement, aucun FTP, aucun rafraîchissement de données.


---

# 15 DÉCEMBRE 2026 — CORRECTION PRONOSTICS ACCUEIL : FENÊTRE FUTURE SANS LIMITE ARBITRAIRE

- Branche dédiée : `fix/homepage-all-upcoming-picks-2026-12-15`, créée depuis le SHA de production `1bb1a0e4f255c5a0fc006d798ccfeaa0a61ec510`. Aucun commit direct sur `main`.
- Diagnostic production confirmé : les flux JSON contenaient des sélections Gemini datées au-delà de J+2, mais le composant Match Center affichait par défaut uniquement le jour courant ; la graine SSR supprimait elle-même toutes les lignes au-delà de J+2. L'état vide de l'accueil était donc fabriqué par deux plafonds de dates incohérents, pas par une absence de données ni par un problème d'hydratation.
- `src/components/bttsbet/MatchCenter.tsx` : le filtre par défaut devient « Tous les prochains » (FR/EN/AR). Les boutons Aujourd'hui, Demain et Après-demain restent disponibles comme filtres ciblés. Les matchs expirés, invalides, sans sélection Gemini valide ou dont le coup d'envoi est passé restent exclus.
- `src/lib/predictions-static-feed.ts` : la graine SSR inclut désormais toutes les sélections futures valides, sans limite J+2. Cela évite que le HTML initial soit vide alors que le flux public contient des matchs à J+3 ou plus.
- Tests de non-régression ajoutés : sélection SSR à plus de deux jours, affichage par défaut d'un match à J+4, maintien des critères de publication. Objectif : un futur changement réintroduisant une fenêtre fixe fera échouer la CI.
- Aucune modification des données de pronostics, du moteur Gemini, des pages SEO protégées, des titres/meta/canonicals/JSON-LD, des URL, du VIP ou des résultats historiques.
- État : correctifs committés sur la branche dédiée. CI complète, inspection du diff, PR et contrôle de production restent à exécuter. Aucun merge ni déploiement effectué à cette entrée.


## 16 DÉCEMBRE 2026 — NOUVEAUX GARDE-FOUS DE REFONTE PROMOTIONNELLE
- La refonte éditoriale et visuelle est autorisée pour les seules pages promotionnelles explicitement inscrites dans la liste blanche de la tâche/PR. Les interdictions globales de modifier tout texte ou tout SEO ne s'appliquent plus à ces pages autorisées.
- Référence normative : `docs/PROMOTIONAL_REDESIGN_GUARDRAILS_2026-12-16.md`.
- Les cinq pages SEO protégées, l'accueil, les pronostics, VIP, paiements, données, moteur, URLs et liens affiliés restent protégés hors autorisation distincte.
- Les textes et métadonnées promotionnels peuvent être améliorés avec baseline GSC et comparaison avant/après. Les conditions commerciales doivent être prouvées par source opérateur/manager datée ; aucune extrapolation de disponibilité mondiale.
- L'audit visuel doit se limiter aux URL explicitement listées, vérifier le nombre exact attendu, supprimer les anciens artefacts et ne pas téléverser de captures si le run courant échoue.
- CI corrigée : assertion de test alignée sur le périmètre explicite, garde-fou du nombre exact de routes, nettoyage des artefacts obsolètes et uploads conditionnés à la réussite.
- Commit de travail après ces changements : `f4919c4ef820f49b2eadc72a81cb6bebbb3870b3` (la CI doit encore valider le HEAD final).

---

# 16 DÉCEMBRE 2026 — NETTOYAGE ÉDITORIAL DES PAGES PROMOTIONNELLES (PR #240)

- **Base vérifiée :** branche fraîche `fix/promo-public-copy-credibility-2026-12-16`, créée depuis `main` au SHA `20dac5ad3648d9ff7ca92150c863e2f87dd68429`. Dernière comparaison consultée avant cette entrée : branche en avance sur `main`, sans commit en retard. Refaire la comparaison avant fusion.
- **PR :** #240 — `fix(promo): nettoyer les textes partenaires non crédibles`, brouillon ouvert, cible `main`. Aucune fusion ni aucun déploiement autorisé ou effectué.
- **Périmètre de code :** pages promo FR/EN/AR et hubs FR/EN, composants de texte promo partagés, FAQ/JSON-LD, snippets SEO des pages promo, bloc de liens promo partagé, tests correspondants. Le composant `PromoCodeSection` est aussi utilisé sur certaines pages de pronostics protégées : seule la ligne 888Starz contenant des avantages non établis a été corrigée ; aucun titre, H1, texte principal SEO, meta, canonical, hreflang ou URL de ces pages n'a été modifié.
- **Corrections éditoriales réalisées sur la branche :**
  - suppression des mentions publiques du responsable/manager MelBet, des informations présentées comme « communiquées par le manager », des formulations auto-référentielles et des explications internes qui n'aident pas le visiteur ;
  - retrait des conditions 1xBet et LineBet non établies dans les textes partagés (plafonds, dépôt minimum, wagering, cotes et délais) ;
  - retrait des taux et avantages 888Starz non suffisamment établis (300 %, cashback, free spins) dans les pages, FAQ, snippets et liens promo ;
  - conservation des faits MelBet confirmés par le manager : code Bttswin actif dans les pays où MelBet est présent, bonus de bienvenue 200 % dans les douze pays du tableau, montants et conditions variables selon le pays ; aucun chiffre Sénégal ajouté ;
  - réécriture du contenu éditorial partagé FR/EN/AR en instructions directes, avec renvoi vers les conditions de l'opérateur ;
  - retrait des dates de génération présentées comme fraîcheur éditoriale et du panneau générique répété.
- **Fichiers applicatifs touchés :** `src/app/code-promo-1xbet/XbetClient.tsx`, `src/app/code-promo-linebet/LinebetClient.tsx`, `src/app/code-promo-linebet-senegal/LinebetClient.tsx`, `src/app/code-promo-melbet/MelbetClient.tsx`, `src/app/codes-promo/page.tsx`, `src/app/en/promo-codes/page.tsx`, `src/components/bttsbet/GiftPopup.tsx`, `LinebetInternationalGuide.tsx`, `LocalizedPromoClient.tsx`, `MelbetPartnerConditions.tsx`, `PromoCodeSection.tsx`, `PromoLandingShell.tsx`, `PromoRelatedLinks.tsx`, `PromoValueContent.tsx`, `Star888PromoClient.tsx`, `src/lib/i18n.ts`, `src/lib/promo-faq.ts`, `src/lib/promo-seo.ts`.
- **Tests touchés :** `tests/promo-hubs-and-doublons.test.ts`, `tests/promo-seo-titles.test.ts`, `tests/promo-seo-transactional.test.ts`, `tests/promo-value-content.test.tsx`, `tests/star888-promo-faq.test.ts`. Les assertions obsolètes qui imposaient les anciens montants/avantages ont été remplacées par des garde-fous interdisant leur réapparition ; la limite SEO de 65 caractères est conservée.
- **Contrôles connus à cette entrée :** le workflow GitHub PR #240 a démarré sur des HEAD intermédiaires ; un premier run visuel a été annulé lors de la synchronisation de commits, sans capture produite. Un run de vérification PR a terminé l'installation des dépendances et était encore dans l'étape des tests lors du dernier contrôle. Le job `deploy`, le job de publication de configuration et le job VIP étaient `skipped` sur ce run. Ces résultats ne valident pas le HEAD final après les derniers commits.
- **Non vérifié / restant :** attendre les workflows du HEAD final ; confirmer tests, validation Python, lint, typecheck et build ; inspecter les captures réelles desktop/mobile/RTL FR/EN/AR ; examiner le diff complet ; vérifier l'absence de modification des liens affiliés, routes et signaux SEO protégés ; mettre à jour ce journal avec les résultats exacts. Le clone local n'a pas été possible dans cet environnement (résolution DNS GitHub indisponible), donc aucun test local n'est déclaré.
- **Protection :** aucun changement de pronostics, matchs, historiques, VIP, paiements, API, données ou déploiement. Ne pas fusionner tant que les contrôles du HEAD final ne sont pas verts et les captures inspectées.

## Complément de validation — 16 décembre 2026, 21:02 UTC

- Run PR #3013 / run ID `49903213656`, sur le code avant correction TypeScript : suite Vitest **réussie après corrections des assertions** ; lint **réussi** ; typecheck **échoué** sur deux erreurs TS2345 dans `PromoValueContent.tsx` (callbacks de tableaux de tuples readonly). Aucun job de déploiement n'a été exécuté : `deploy`, routage et VIP = `skipped`.
- Run visuel #638 / run ID `49903213652`, même HEAD : tests applicatifs **réussis**, tests Python **réussis**, lint **réussi**, typecheck **échoué** sur les deux mêmes erreurs. Build et captures ont été sautés à cause de l'échec TypeScript.
- Correction portée sur la branche : les deux listes de `PromoValueContent.tsx` utilisent désormais `term[0]/term[1]` et `step[0]/step[1]`, sans annotation de tuple mutable.
- Nouveau HEAD de code : `00d164d7dd6ae745a439d11e6928f08cb4891d60`. Runs PR #3019 / `49903794270` et visuel #639 / `49903794249` déclenchés sur ce HEAD. Au dernier contrôle, les deux étaient encore à l'installation des dépendances ; tests/typecheck/build/captures du HEAD corrigé non encore confirmés.
- **État réel :** aucun déploiement, aucune fusion, aucune capture visuelle inspectée à ce stade. La tâche reste bloquée en attente de la fin des deux workflows du HEAD corrigé.


## Validation complémentaire — 16 décembre 2026, 21:24 UTC

- **HEAD de code contrôlé :** `7c7b00dbb355e1340298dc9aefe9ca867434bf17`. La comparaison GitHub avec `main` indique 57 commits en avance, 0 en retard ; la base et le merge-base sont `20dac5ad3648d9ff7ca92150c863e2f87dd68429`. PR #240 reste ouverte en brouillon ; aucun merge ni déploiement.
- **CI PR #3023 — run `49906137091` :** job `pull-request-checks` terminé avec succès. Tests applicatifs, gardes éditoriaux, lint, TypeScript et build statique réussis. Les étapes de validation des candidats sportifs sont ignorées. Les jobs de publication de routage, `deploy` et génération VIP sont `skipped`.
- **Audit visuel #643 — run `49906137134` :** tests applicatifs, tests Python, lint, TypeScript, build, correction `lang/dir`, installation Playwright/Chromium, capture et téléversement des artefacts terminés avec succès.
- **Manifeste visuel vérifié :** 21 routes (8 FR, 8 EN, 5 AR) × 6 viewports (320, 360, 390, 768, 1024, 1440 px) = 126 captures ; 21/21 routes terminées, 0 échec, toutes les réponses HTTP en 200, 0 débordement horizontal, 0 erreur console. Les 21 requêtes réseau `net::ERR_ABORTED` recensées correspondent aux navigations/interactions du script et sont classées comme interruptions bénignes ; aucune autre erreur réseau n'est rapportée.
- **Revue des images :** planches de contact mobiles et desktop examinées pour les 21 routes ; captures individuelles examinées pour les hubs et pages 1xBet, LineBet, MelBet et 888Starz, dont plusieurs pages AR/RTL. Aucun défaut bloquant de rendu, de direction RTL ou de débordement détecté dans les captures examinées. Les captures sont celles de l'export statique de la branche, pas du site public.
- **Mesure annexe du premier pronostic visible sur l'accueil dans le manifeste :** FR 267 ms (320 px), 271 ms (360 px), 344 ms (390 px) ; EN 225 ms (320 px), 223 ms (360 px), 384 ms (390 px). Mesure Playwright sur serveur local du build, pas une mesure de production.
- **Revue du diff :** 28 fichiers modifiés, limités aux pages/hubs promotionnels, composants de contenu promotionnel partagés, FAQ/SEO promotionnels, tests associés, workflow de capture et ce journal. Aucun fichier des pages SEO protégées, pronostics, flux sportifs, historique VIP, paiements ou API n'apparaît dans la liste des fichiers modifiés. Dans `PromoCodeSection.tsx`, composant partagé, le seul changement est le retrait de la promesse 888Starz « 300 %, cashback et free spins » au profit d'un renvoi vers les offres et conditions locales. Les codes partenaires sont couverts par les tests ; aucune modification de destination affiliée n'apparaît dans le diff.
- **Limite d'exécution :** aucun test local n'a été lancé dans cette session ; les contrôles ci-dessus proviennent des workflows GitHub sur le HEAD indiqué. Les captures ne valident pas le rendu en production.
- **Décision :** les contrôles techniques et visuels du HEAD indiqué sont verts. Garder la PR #240 en brouillon/non fusionnée jusqu'à la revue finale et à l'autorisation explicite. Aucun déploiement, rafraîchissement de données ou changement de production.


## Décision du propriétaire — autorisation de fusion et publication (16 décembre 2026)

Le propriétaire a explicitement demandé de mettre à jour le suivi/la feuille de route, puis de fusionner et déployer la PR #240, avant de fournir un relevé des textes avant/après.

### Pré-conditions constatées avant fusion
- Dépôt : `prophete221/bttspredict`.
- `main` observé : `20dac5ad3648d9ff7ca92150c863e2f87dd68429`.
- Branche PR : `fix/promo-public-copy-credibility-2026-12-16`.
- HEAD de branche après la dernière mise à jour documentaire : `ca406c463b67273855ea2b6712ca7ca9de8122c2`.
- PR #240 ouverte en brouillon, cible `main`, branche sans retard, mergeable selon l'API GitHub.
- Le HEAD de code testé est le parent `7c7b00dbb355e1340298dc9aefe9ca867434bf17`. CI PR #3023 et audit visuel #643 sont verts sur ce code. Le commit `ca406c4` ne contient que cette feuille de route ; aucun workflow n'était associé à ce commit documentaire lors du dernier contrôle.
- Les captures statiques de la branche couvrent 21 routes × 6 viewports ; les résultats et limites sont consignés ci-dessus.
- La liste noire a été relue intégralement depuis les documents de référence et depuis le début de ce fichier. La branche PR #240 n'est pas inscrite sur cette liste.

### Stratégie de publication impérative
Le workflow `.github/workflows/deploy.yml` est déclenché sur les pushes de `main`. Un push ordinaire lance le mode complet et peut actualiser les pronostics/données sportives. Pour respecter le périmètre promotionnel et ne pas toucher aux données sportives, la fusion doit utiliser un titre de commit contenant exactement le marqueur `[code-only]`. Le workflow interprète ce marqueur pour construire et publier le code sans rafraîchissement des pronostics/Gemini. Vérifier le run GitHub déclenché par le merge ; ne pas lancer le mode `full`, le mode VIP, ni une génération de données.

### Autorisation
Le propriétaire autorise explicitement la mise à jour documentaire, la mise en état « prête à être examinée », la fusion de la PR #240 et le déploiement code-only correspondant. Cette autorisation ne couvre aucun changement supplémentaire de code, de données, de conditions commerciales ou de pages SEO protégées.

### Résultats post-fusion / post-déploiement
À compléter uniquement après vérification réelle :
- État PR et SHA de merge :
- Workflow déclenché, ID, conclusion et jobs :
- Confirmation mode code-only / absence de refresh sportif :
- Vérification HTTP et rendu public FR/EN/AR :
- Textes avant/après documentés :
- Risques ou blocages :


---

# MISE À JOUR — 16 DÉCEMBRE 2026 — RÉDACTION PROMOTIONNELLE SANS MISE EN AVANT DES PARTENARIATS

- Décision du propriétaire : les pages et blocs promotionnels ne doivent plus présenter les bookmakers comme des « partenaires » de BTTSPredict ni employer « code partenaire » comme argument commercial.
- Portée internationale : contenu destiné aux visiteurs de tous les marchés ; ne pas prendre un pays unique comme marché par défaut. La disponibilité de chaque opérateur et de chaque promotion reste conditionnée aux règles effectivement applicables dans le pays de l'utilisateur.
- Orientation éditoriale : parler de codes promo, d'utilisation, d'inscription, de disponibilité et de conditions locales. Ne pas exposer les communications internes avec les opérateurs.
- Transparence conservée : les mentions factuelles de liens rémunérés/affiliation dans les emplacements de divulgation et les pages légales ne sont pas supprimées. Ne pas masquer la nature commerciale des liens ni retirer les attributs `rel="sponsored"`.
- Branche de travail : `fix/remove-public-partnership-copy-global-2026-12-16`, créée depuis `main` au SHA `06d391e075760c029a72e9f00036a4332b5c591a`.
- Changements éditoriaux commencés sur les composants de codes promo, FAQ FR/EN/AR, hubs promo, liens associés, bloc d'accueil, contenus publics AI/LLM et conditions MelBet.
- Aucun changement volontaire des codes, URLs affiliées, destinations, règles de suivi, pages SEO protégées, pronostics, historiques, VIP, paiements ou API.
- État : implémentation partielle ; contrôles, tests, inspection des diff et audit des textes restants à effectuer. Aucune fusion ni aucun déploiement.


---

# CONTRÔLE AVANT FUSION — PR #241 — 16 DÉCEMBRE 2026

- Dépôt : `prophete221/bttspredict`. `main` vérifié au SHA `06d391e075760c029a72e9f00036a4332b5c591a`.
- PR #241 : `refactor(promo): retirer les formulations de partenariat des pages publiques`, branche `fix/remove-public-partnership-copy-global-2026-12-16`, HEAD contrôlé `cc6b9952efcdb16c5cf78410015886359a6006eb`. Comparaison GitHub : 42 commits en avance, 0 en retard ; base/merge-base = SHA main ci-dessus. Branche non inscrite dans la liste noire.
- Liste noire : bloc initial de ce fichier et document de continuité/liste noire du pack relus avant décision.
- CI PR run `49918466152` sur ce HEAD : tests Vitest réussis, gardes éditoriales réussies, lint réussi, typecheck réussi, build statique réussi. Les étapes de rafraîchissement des candidats sportifs sont ignorées ; jobs de routage, déploiement et génération VIP ignorés. Cela ne constitue pas une publication.
- Audit visuel run `49918466130` sur le même HEAD : encore en cours au moment de cette entrée ; aucune conclusion visuelle n'est déclarée.
- Revue du diff : 23 fichiers promotionnels/documentaires/tests. Aucun fichier de page SEO protégée, pronostics, flux sportifs, historique VIP, paiement ou API n'apparaît dans la liste des fichiers modifiés. Les codes visibles conservés sont `vipbtts`, `VISION221`, `Bttswin` et `btts221`. Le périmètre de liens affiliés et de tracking doit encore être contrôlé précisément avant fusion ; ne pas conclure sur la seule description de PR.
- Défauts rédactionnels relevés dans le diff à corriger avant fusion : deux occurrences anglaises « is The promo code for MelBet » ; dans `MelbetPartnerConditions.tsx`, deux liens identiques vers les règles du bonus sont rendus sous des libellés différents après retrait du lien du programme d'affiliation. Ne pas conserver de lien dupliqué ni réintroduire un lien de programme partenaire sur une page visiteur.
- Aucun merge ni déploiement effectué. La demande du propriétaire du 16 décembre autorise la mise à jour de la feuille de route, puis la fusion et le déploiement de cette PR ; l'exécution reste conditionnée à la correction des défauts, à la CI verte du HEAD final, à la fin de l'audit visuel et à la vérification des destinations/attributs affiliés.


### VALIDATION FINALE AVANT FUSION — PR #241 — 16 DÉCEMBRE 2026

- HEAD de code contrôlé : `38d1a5014fd26f4641f75f10435edf3f12948d03` sur `fix/remove-public-partnership-copy-global-2026-12-16`; base `main` précédemment vérifiée : `06d391e075760c029a72e9f00036a4332b5c591a`. PR #241 toujours ouverte et mergeable au dernier contrôle.
- Dernier contrôle CI : run `49922527783`, conclusion `success`. Tests, gardes éditoriales, lint, typecheck et build statique réussis. Jobs de déploiement, routage et génération VIP ignorés sur l'événement PR.
- Dernier audit visuel : run `49922528075`, conclusion `success`. Playwright a capturé les pages promotionnelles corrigées, et les preuves ont été téléchargées puis ouvertes pour inspection. Inspection manuelle d'un échantillon FR/EN/AR : MelBet et hub promo en mobile 390 px et desktop 1440 px ; rendu sombre cohérent, contenus lisibles, cartes et sections visibles, RTL arabe respecté à l'échelle de ces captures. Artefact : `bttspredict-visual-review-evidence`, ID `17057013478`. L'ensemble comprend aussi d'autres pages et viewports ; ce contrôle visuel ne remplace pas une vérification publique après déploiement.
- Une dernière occurrence de « partenaires » dans la FAQ du pied de page a été trouvée pendant la revue du contenu et remplacée par une formulation neutre « codes promo et conditions des bookmakers » dans `src/lib/constants.ts`. Commit correctif : `38d1a5014fd26f4641f75f10435edf3f12948d03`. Les deux workflows ci-dessus sont verts sur ce HEAD corrigé.
- Contrôle du diff antérieur : 23 fichiers au périmètre promo/docs/tests ; aucun changement volontaire aux destinations affiliées, codes promo, tracking ou `rel="sponsored"`. La mention de divulgation d'affiliation reste présente. La suppression du lien vers les conditions du programme affilié MelBet concerne le lien de programme, et non le lien utilisateur vers le bonus. Pas de modification des pages SEO protégées, pronostics, historiques VIP, paiements ou API.
- Les résultats verts sont attachés au HEAD ci-dessus. Toute nouvelle modification invaliderait cette validation et imposerait de relancer les contrôles.
- Fusion autorisée par le propriétaire dans la conversation ; stratégie de publication code-only : utiliser le marqueur `[code-only]` dans le titre du commit de merge pour éviter le rafraîchissement des pronostics/données sportives. Aucun merge ni déploiement n'est encore déclaré dans cette entrée.


---

# CONTINUITÉ — PR #241 FUSIONNÉE / PUBLICATION EN COURS — 16 DÉCEMBRE 2026

## Référence Git vérifiée
- Dépôt : `prophete221/bttspredict`.
- PR #241 : https://github.com/prophete221/bttspredict/pull/241 — état GitHub : fusionnée.
- Commit de fusion et `main` observé : `fdc336c2563deb144db9878a0dc6ab52304eae34`.
- Commit de correction de la FAQ pied de page : `38d1a5014fd26f4641f75f10435edf3f12948d03`.
- Commit documentaire de validation avant merge sur la branche PR : `806d156592e56c91d3b9efc0429507836403c406`.
- Branche documentaire actuelle : `docs/session-continuity-pr241-2026-12-16`, créée depuis le SHA main ci-dessus. Cette mise à jour est proposée via PR ; aucun changement direct sur `main`.

## Résultats vérifiés
- CI sur le dernier HEAD corrigé : run `49922527783`, conclusion `success` (tests, gardes, lint, typecheck et build statique).
- Audit visuel : run `49922528075`, conclusion `success`. Artefact `bttspredict-visual-review-evidence`, ID `17057013478`. Captures Playwright téléchargées et ouvertes pour inspection ; échantillon contrôlé : hub promo et MelBet FR/EN/AR, mobile 390 px et desktop 1440 px. L'arabe RTL était respecté dans cet échantillon. Cela ne constitue pas une inspection exhaustive de toutes les pages ni une vérification publique post-déploiement.
- Modifications promo : formulations publiques de partenariat neutralisées en français, anglais et arabe ; codes promo existants conservés. Une occurrence restante dans la FAQ globale du footer a été corrigée dans `src/lib/constants.ts`.
- Revue du diff effectuée avant merge : aucune modification volontaire aux destinations affiliées, au tracking ou à `rel="sponsored"`; la divulgation d'affiliation a été conservée. Pages SEO protégées, pronostics, historiques VIP, paiements et API hors périmètre.

## Publication : état non final
- Workflow push : run `49926087794` — https://github.com/prophete221/bttspredict/actions/runs/49926087794.
- Dernier état consulté : run `in_progress`, job `deploy`. `Install dependencies` a réussi ; toutes les étapes ESPN/pronostics et Gemini ont été ignorées comme prévu en mode `[code-only]`. Les étapes de tests de régression étaient en cours ; FTP et vérifications publiques restent à attendre. Aucun résultat final de transfert FTP ou de vérification du site public n'est encore confirmé dans cette entrée.
- Le workflow `deploy.yml` a été lu : le marqueur `[code-only]` saute les étapes ESPN/pronostics et Gemini, utilise le mode de build code-only, évite le pruning distant et laisse les données/archives intactes. La ligne de commande de merge contient bien ce marqueur.
- Le job de déploiement doit être suivi jusqu'à sa conclusion. Vérifier ensuite les routes promo publiques FR/EN/AR, canonicals/hreflang et rendu ; ne pas déclarer la publication terminée avant ces preuves.

## Prochaine tâche confirmée
1. Suivre le run `49926087794` jusqu'à `success` ou relever précisément l'échec.
2. Si le workflow réussit, vérifier les pages publiques FR/EN/AR et les liens/code promo ; conserver des preuves réelles.
3. Mettre à jour cette continuité avec la conclusion réelle du déploiement et les vérifications publiques.
4. Reprendre ensuite la prochaine tâche réellement inachevée dans cette feuille de route, après lecture complète de la liste noire et vérification de l'état GitHub courant.

Aucune autre branche historique barrée n'est réhabilitée par la fusion de PR #241. La PR #241 est une PR historique fusionnée, pas une base de travail à réutiliser.


---

# CORRECTION DE PUBLICATION — PAGES MELBET ET 888STARZ — 16 DÉCEMBRE 2026

## Diagnostic vérifié
- Référence de départ : `main` au SHA `f72cbcec99d67a54a1ef5939ab73ee13fa95e09c`.
- PR #241 a bien été fusionnée et son workflow FTP #49926087794 a terminé en succès. Le workflow déclenché par la PR documentaire #242, run #49927739285, a également terminé en succès.
- **Cause de l'écart public identifiée dans les logs du run #49927739285 :** `CODE_ONLY_MODE=true`, mais `SITE_WIDE_CODE_ONLY_MODE=false`; le rapport du plan FTP indique `renderedPages=false`. Le déploiement a envoyé 131 fichiers non-HTML / assets, sans inclure les pages HTML générées. Le succès FTP ne prouvait donc pas la mise à jour des pages visibles.
- Le workflow ne force l'inclusion des pages HTML en mode code-only que lorsque le message de commit contient également `[site-wide-cards]`. Ce marqueur n'était pas présent sur les fusions précédentes.
- Vérification publique après ces déploiements : les routes MelBet FR/EN/AR contenaient encore l'ancien texte de partenariat/manager ; les routes 888Starz FR/EN/AR affichaient encore l'ancien title/meta « 300 % » et un ancien long contenu de conditions non corroborées.
- Vérification du `main` actuel : les sources de rendu corrigées existent déjà dans `MelbetClient.tsx`, `MelbetPartnerConditions.tsx`, `Star888Client.tsx`, `Star888PromoClient.tsx`, `PromoValueContent.tsx`, `promo-faq.ts` et `promo-seo.ts`. Les pages serveur FR utilisent ces composants corrigés. Les textes publics obsolètes ne correspondent pas à ces sources actuelles ; l'écart est donc la publication de HTML statique périmé, pas une raison de restaurer une branche ancienne.
- La page MelBet doit conserver le code `Bttswin`, le bonus 200 % dans les 12 pays du tableau et les montants transmis par le manager. Le Sénégal est confirmé comme pays accepté, mais aucun dépôt minimum ni plafond Sénégal n'est fourni : aucun chiffre ne doit être ajouté.
- Pour 888Starz, conserver uniquement le code affiché `btts221` et les formulations neutres de disponibilité/conditions selon le pays. Ne pas réintroduire 300 %, cashback, free spins, « tous les pays » ou des conditions non établies.

## Correction de publication engagée
- Branche fraîche : `fix/publish-rendered-promo-pages-2026-12-16`, créée depuis le SHA `f72cbcec99d67a54a1ef5939ab73ee13fa95e09c`.
- Aucun code métier, texte SEO protégé, URL, canonical, hreflang, lien affilié, code promo, pronostic, historique, VIP, paiement ou API ne doit être modifié pour cette opération.
- La fusion de publication devra utiliser le titre exact contenant les deux marqueurs `[code-only] [site-wide-cards]`. Cela active le transfert des HTML rendus tout en gardant le mode code-only : pas de refresh ESPN/Gemini, pas de mutation des pronostics/historiques et pas de purge distante générale.
- Le plan de transfert devra prouver `codeOnly=true` et `renderedPages=true`. Si l'un manque, arrêter avant FTP.
- Routes à vérifier après transfert : MelBet `/code-promo-melbet`, `/en/code-promo-melbet`, `/ar/code-promo-melbet`; 888Starz `/bonus-888starz`, `/en/bonus-888starz`, `/ar/bonus-888starz`, ainsi que les tutoriels `/bonus-888starz-btts221` et `/en/bonus-888starz-btts221` lorsqu'ils sont publiés.
- Vérifier après publication les titles/descriptions, canonical, hreflang, code exact, divulgation d'affiliation, absence des formulations et promesses obsolètes, HTTP 200 et rendu HTML. Ne pas conclure sur le seul statut « workflow success ».

## État à la création de cette entrée
- Diagnostic établi par les logs du workflow et par lecture du code source du `main`.
- La nouvelle branche a été créée ; aucun commit de correction ni PR n'est encore créé dans cette entrée.
- Le travail reste en cours jusqu'à la vérification publique après le transfert HTML.

---

# 17 DÉCEMBRE 2026 — REFONTE PAGES 1XBET FR/EN/AR (BRANCHE, NON FUSIONNÉE)

- Mission propriétaire : refonte intégrale des pages 1xBet FR/EN/AR (RTL), branche neuve depuis `main` `9236dcbc0ccd84d539e9e006568311bfb19fcb07`, branche `refonte/1xbet-pages-fr-en-ar-2026-12-17`. Aucune fusion, aucun déploiement, aucune modification de production.
- Données commerciales 1xBet validées par le propriétaire (99 marchés : pourcentage 100/120/200/300, devise, plafond, plafond avec code promo). Aucune mention publique de la source interne, conformément à la règle de suppression des mentions manager. Dépôt minimum, wagering, validité et éligibilité : affichés comme à vérifier dans le compte, jamais inventés.
- Réalisation isolée : nouveau composant `OneXbetRefonte` (+ CSS module) et données `src/lib/onexbet-country-data.ts`, utilisés uniquement par `/code-promo-1xbet`, `/en/code-promo-1xbet`, `/ar/code-promo-1xbet`. Aucun composant partagé modifié ; `PromoValueContent` et `LocalizedPromoClient` ne sont plus utilisés par 1xBet mais restent inchangés pour les autres marques. Ancien composant inutilisé `OneXbetCountryCaps` (anciennes valeurs 300 % / 78 000 non établies) supprimé.
- Code `vipbtts` et liens affiliés `AFFILIATE.oneXbet` / `AFFILIATE.oneXbetDownload` strictement inchangés, `rel="sponsored nofollow noopener noreferrer"` conservé, divulgation d'affiliation conservée.
- SEO : titles/descriptions 1xBet FR/EN/AR alignés sur le barème (« bonus 100 à 300 % selon le pays »), canonicals et hreflang inchangés, FAQ 1xBet mise à jour, sans mention de source interne.
- Contrôles réellement exécutés le 17/12/2026 : `tsc --noEmit` OK, lint OK, build complet + vérifications post-build OK (SEO, JSON-LD, alt, lang/dir AR, liens AR, liens match), captures Playwright desktop 1440 / mobile 390 pour FR, EN, AR RTL inspectées, 0 débordement horizontal, 0 erreur console, 99 lignes de tableau rendues.
- État : proposition en PR uniquement. Fusion et déploiement restent soumis à autorisation explicite du propriétaire, avec vérification production du HTML servi (double marqueur `[code-only] [site-wide-cards]` si publication code-only retenue).

### Refonte pages promotionnelles complète — 17/12/2026 (branche refonte/1xbet-pages-fr-en-ar-v2, PR #249, non fusionnée)

- Périmètre : pages promotionnelles uniquement (1xBet, MelBet, LineBet, 888Starz + tutoriel, hub FR/EN), FR/EN/AR RTL. Pages protégées, pronostics, historiques, VIP, paiements, API et données sportives intacts. Aucune fusion, aucun déploiement.
- Méthode : réponse directe citable sous le H1 (code + bonus établi + où saisir), titles requête + code + bénéfice + mois, tableau résumé, sections intentions (où saisir, déjà inscrit, sans dépôt, code refusé, application) avec réponses établies seulement, FAQ statique synchronisée JSON-LD, divulgation affiliée, maillage promo existant conservé.
- Données : MelBet 200 % dans les 12 pays du tableau existant, Sénégal actif sans montant, Côte d'Ivoire et Royaume-Uni exclus (cohérent tableau/FAQ) ; 888Starz bonus de bienvenue 200 % sans plafond inventé, jamais 300 %/cashback/tours gratuits ; LineBet aucun chiffre inventé ; 1xBet tableau 99 marchés. Aucune mention publique de source interne. Codes et liens affiliés inchangés.
- Positionnement international : aucune page cadrée sur un seul pays ; le Sénégal n'apparaît qu'en section quand les données l'établissent. LineBet : page internationale /code-promo-linebet canonique unique, ancienne URL Sénégal redirigée conservée, pas de page Sénégal séparée (requête générique très supérieure à la requête Sénégal dans Search Console).
- Aucune nouvelle URL créée : les intentions démontrées sont servies par les pages existantes ; créer des pages pays minces cannibaliserait sans données par pays suffisantes.
- Contrôles réels : typecheck, lint, tests promo ciblés, build complet avec vérifications post-build, captures desktop/mobile/RTL inspectées, zéro débordement horizontal.

### Extension barème par pays aux quatre marques — 17/12/2026 (PR #249, non fusionnée)

- Déclaration propriétaire du 17/12/2026 : LineBet, 888Starz et MelBet suivent le même barème par pays que 1xBet (99 marchés, 100/120/200/300 %, plafond et plafond avec code), exclusions MelBet Côte d'Ivoire et Royaume-Uni maintenues. Remplace les positionnements MelBet « 200 % dans 12 pays », 888Starz « 200 % » et LineBet sans chiffres.
- Données partagées sans duplication : module neutre `src/lib/country-bonus-data.ts` importé par les quatre marques ; ancien tableau MelBet 12 pays retiré des pages.
- Anti-duplication éditoriale : angles, ordres de sections, tris par défaut, colonnes, exemples chiffrés, FAQ et formulations propres à chaque marque et langue (1xBet niveaux + recherche/filtres ; LineBet Afrique d'abord ; 888Starz quatre niveaux d'abord ; MelBet A→Z plafond avec code d'abord, hors pays exclus). Les données du tableau sont des faits identiques assumés.
- Interdits conservés : cashback, tours gratuits, disponibilité mondiale, mentions internes, dépôt minimum/conditions de mise/validité/éligibilité chiffrés sans source (affichés par l'opérateur à l'inscription). Codes et liens affiliés inchangés.

### Correction audit PR #249 — 17 décembre 2026
- Couverture MelBet : exclusions explicites Côte d'Ivoire (CI) et Royaume-Uni (GB) dans `MELBET_EXCLUDED_MARKET_CODES`, appliquées FR/EN/AR ; compteurs de marchés calculés (`marketCountForBookmaker`), aucun compteur codé en dur dans les textes, résumés, FAQ ni descriptions. Marchés affichés : 1xBet 99, LineBet 99, 888Starz 99, MelBet 98.
- Noms de marchés localisés FR/EN/AR via codes marché et `localizedMarketName` ; les noms sources incohérents ne sont plus affichés ; données commerciales inchangées.
- Tests renforcés : `tests/country-bonus-data.test.tsx` (intégrité 99 entrées, pourcentages, devises, plafonds, montants avec code, exclusions, compteurs, tableaux FR/EN/AR, localisation, codes et liens exacts, title tutoriel).
- RTL : montants, devises, pourcentages et codes isolés en `bdi dir="ltr"` dans les tableaux des quatre marques.
- SEO : title tutoriel 888Starz avec mois et année dans les trois langues.
- Contrôles réels : suite complète 1 246/1 246, lint et typecheck verts, build complet vert, captures 320/390/1440 px inspectées sans débordement ni erreur console. Similarité textuelle mesurée sur pages FR construites (shingles 8 mots, Jaccard) : 10,4 % à 12,5 % entre marques.
- PR #249 non fusionnée, aucun déploiement.

---

# CORRECTION PR #256 « DÉCISION CLAIRE » — 18 DÉCEMBRE 2026

- Branche : `design/cartes-decision-claire-2026-12-18`, base main `f35c41edccff77b72166092721718ef119ebf262`, head audité `186e69b05a4717af0efd1244617e3bbb98f18706`. Direction validée conservée, aucune fusion, aucun déploiement, production intacte.
- Presse-papiers : résultat de `copyTextToClipboard` exploité, succès et échec localisés FR/EN/AR, jamais « Copié » en échec, contenu copié localisé selon le marché réellement sélectionné.
- Tests interactions ajoutés sans affaiblir les assertions : sélection BTTS/Over, `aria-pressed`, contenu copié exact, succès/échec, analyse ouverture/fermeture, fonctionnalités existantes. Tests ciblés cartes 48/48, suite pertinente 109/109, suite complète 1257/1257, typecheck et lint des fichiers touchés verts, build complet vert avec postbuild SEO/JSON-LD/alt/liens.
- Audit visuel réel : 40 captures Chromium du build local servi avec données réelles, pages pronostics BTTS et Over FR/EN/AR, accueil FR/EN/AR, compétition Serie A FR/EN/AR, mobile 390 px et desktop 1440 px, fermée, BTTS/Over sélectionnés, analyse dépliée, VIP visible, noms très longs, cote absente, forme disponible/indisponible, RTL arabe réel. Zéro débordement horizontal. ZIP et inventaire produits hors dépôt.
- Noms longs : suppression de la coupure par césure disgracieuse et de la troncature de ligue en étroit ; noms complets accessibles avec `title`, aucune donnée modifiée.
- Workflow visuel GitHub : le workflow actuel cible encore principalement les pages promotionnelles (21 routes). Patch préparé hors dépôt pour passer à 32 routes en ajoutant les pages pronostics ; ne pas déclarer le workflow corrigé tant qu'il n'est pas poussé par un compte avec permission workflows.
- Protections : aucun titre, texte éditorial, traduction de page, mot-clé SEO, URL, métadonnée, canonical, hreflang, donnée structurée, code promo, lien affilié, offre, prix/condition VIP, calcul, probabilité, match, historique, donnée sportive, API, paiement, abonnement, authentification ou page protégée modifié. Seuls messages techniques de retour presse-papiers ajoutés.
- Publication future uniquement sur décision propriétaire : marqueurs `[code-only] [site-wide-cards]`, plan devant prouver `codeOnly=true` et `renderedPages=true` avant FTP, données et archives exclues, vérification production page par page après déploiement.

---

# FINALISATION PR #256 « DÉCISION CLAIRE » — 18 DÉCEMBRE 2026

- Branche : `design/cartes-decision-claire-2026-12-18`, base main `f35c41edccff77b72166092721718ef119ebf262`, SHA de référence avant finalisation `1c5089bd160c8762b15b21157371958d699cd3c5`. Direction validée conservée, PR ouverte, aucune fusion, aucun déploiement, production intacte. Le SHA final de la branche est celui du head de la PR après les commits de finalisation ; il est indiqué dans la description de la PR et le rapport de mission.
- Workflow visuel corrigé localement : `.github/workflows/visual-preview.yml` passe de 21 à 35 routes réelles vérifiées dans le code et le build (accueil FR/EN/AR, BTTS FR/EN/AR, Over 2.5 FR/EN/AR, compétition Serie A FR/EN/AR, combiné FR/EN, score exact FR/AR — l'EN score exact n'utilise pas `PredictionCardCompact` — plus les routes promotionnelles existantes), puis étape dédiée `scripts/visual-audit-prediction-cards.mjs` sur 16 routes cartes, mobile 390 px et desktop 1440 px, états normal, marchés BTTS/Over sélectionnés, analyse dépliée, Copier, VIP, données manquantes, RTL arabe, noms longs, débordements et erreurs. Manifeste routes/dimensions/états/fichiers ; échec si route ou capture obligatoire manquante, carte effondrée ou marché tronqué.
- Réserve workflow : push du fichier workflow tenté réellement le 18/12/2026 via l'intégration GitHub, refusé `403 Resource not accessible by integration`. Le workflow corrigé n'est donc pas dans le dépôt tant qu'un compte avec permission workflows n'applique pas le patch exact livré hors dépôt. Le script d'audit cartes, lui, est versionné dans la branche et prouvé localement.
- Défauts réels trouvés par les captures et corrigés en présentation seulement (`concept-c.css`) : marchés tronqués à droite dans les colonnes étroites Over/combiné, grille score exact Concept C effondrée en mobile (carte de 2 px), bouton Débloquer VIP assombri par les overrides globaux score exact. Aucun texte, aucune donnée, aucun SEO, aucun commercial modifié.
- Contrôles réellement exécutés : tests ciblés cartes 48/48, suite complète 1257/1257, tests Python 54 OK, lint complet vert, `tsc --noEmit` vert, build complet vert avec postbuild SEO/JSON-LD/alt/liens, audit cartes Chromium 16/16 routes et 88/88 captures, 5 planches contact, 0 échec, inspection visuelle réelle des captures et planches ; audit routes existant exécuté localement sur le périmètre corrigé 35 routes, 210 captures produites, échec local uniquement sur 156 erreurs images ESPN `ERR_TUNNEL_CONNECTION_FAILED` de l'environnement de capture (aucune autre erreur), script existant conservé strict sans ignorance d'erreurs.
- Protections : aucun titre, description, texte SEO, mot-clé stratégique, URL, canonical, hreflang, donnée structurée, code promo, offre, lien affilié, pronostic, calcul, match, résultat, historique, condition VIP, paiement, abonnement, API ou donnée sportive modifié. Fichiers de finalisation : `scripts/visual-audit-prediction-cards.mjs`, `src/components/design/ConceptC/concept-c.css`, `DESIGN_REFACTOR_PROGRESS.md` (+ workflow en patch hors dépôt, 403).
- Réserves restantes : workflow non poussé (403), écussons ESPN distants bloqués dans l'environnement de capture local (initiales de secours, à revérifier en production), probabilités par paliers et cote BTTS absente (données, affichées sans invention), teaser VIP en anglais sur pages arabes (comportement existant, hors périmètre), hauteur mobile fermée 414–438 px par priorité lisibilité.
- Publication future uniquement sur décision propriétaire : marqueurs `[code-only] [site-wide-cards]`, plan prouvant `codeOnly=true` et `renderedPages=true` avant FTP, données et archives exclues, vérification production page par page.

---

# CORRECTION WORKFLOW AUDIT VISUEL PR #256 — 18 DÉCEMBRE 2026

- Branche : `design/cartes-decision-claire-2026-12-18`, head de référence vérifié sur GitHub `9e5a5ab8d0b7be8344576202e4d9a9535cc8e2e0`, base main `f35c41edccff77b72166092721718ef119ebf262`. PR ouverte, aucune fusion, aucun déploiement, production intacte.
- `longLeagueNames` corrigé dans `scripts/visual-audit-prediction-cards.mjs` : état désormais obligatoire dans `requiredSpecialStates`, avec vérification réelle de lisibilité des ligues de 18 caractères et plus (visible, police >= 11 px, aucune troncature ellipsis/nowrap avec débordement de contenu, aucun dépassement de la carte ni du viewport) ; échec de l'audit si une ligue longue est illisible ou si l'état n'est pas observé dans les données réelles.
- Audit déterministe : les pages compétition filtrent les matchs dont le coup d'envoi est passé ; le 18/12/2026 à 20 h 49 GMT, Serie A (17 h 30 / 19 h 45) ne rendait plus aucune carte et l'audit échouait correctement (76/88). L'horloge navigateur est donc figée au matin du jour des données réelles, uniquement sur les routes compétition (cartes rendues après fetch client) ; le gel global provoquait une erreur d'hydratation React #418 sur Over/combiné, observée et corrigée. Aucun contrôle affaibli.
- Workflow `.github/workflows/visual-preview.yml` adapté localement : étape audit cartes 16 routes / 88 captures attendues exécutée avant l'ancien audit 35 routes, manifeste et inventaire inclus dans le pack de revue, artefact dédié `bttspredict-prediction-cards-visual-audit` téléversé avec `if: always()`, rétention 14 jours, `if-no-files-found: error`.
- Réserve permission : push du fichier workflow tenté réellement le 18/12/2026 via l'intégration GitHub, refusé `403 Resource not accessible by integration` à la création de l'arbre Git. Arrêt sur cette partie, aucun contournement. Le workflow corrigé n'est pas dans le dépôt ; patch exact livré hors dépôt, à appliquer par un compte avec permission workflows, puis relancer le workflow et vérifier les artefacts au nouveau head. Le script corrigé et cette documentation sont poussés sur la branche.
- Contrôles réellement exécutés le 18/12/2026 : tests cartes ciblés 48/48, Python 54 OK, lint complet vert, `tsc --noEmit` vert, build complet vert avec postbuild, audit cartes Chromium local 16/16 routes, 88/88 captures, 5 planches, 0 échec, `longLeagueNames` observé et lisible (16 contrôles, « English League Two »), captures FR/EN/AR RTL et Serie A inspectées visuellement.
- Protections : aucun contenu SEO, URL, métadonnée, lien affilié, pronostic, donnée sportive, VIP, paiement ou API modifié ; périmètre limité au script d'audit, au workflow en patch et à cette documentation.


---

# MISE À JOUR APRÈS APPLICATION DU WORKFLOW PR #256 — 18 DÉCEMBRE 2026

- Branche : `design/cartes-decision-claire-2026-12-18`. Head vérifié avant cette mise à jour documentaire : `e705098507f59fd1665b0063d8ffbb39dbeb561d`. Base main : `f35c41edccff77b72166092721718ef119ebf262`. PR #256 toujours ouverte et non fusionnée.
- Permission workflow : l'écriture de `.github/workflows/visual-preview.yml` sur la branche PR a réussi via l'intégration GitHub. Commits de patch : `196d11a95ef7fe7d4a73c731a5e21019328c44b5`, puis correction de destination isolée `e705098507f59fd1665b0063d8ffbb39dbeb561d`. La permission d'écriture du workflow est donc confirmée pour cette opération ; aucun accès à `main`.
- Workflow désormais versionné : audit cartes dédié (16 routes, 88 captures attendues) avant audit global (35 routes attendues) ; l'audit cartes écrit dans `visual-card-audit/` car `visual-audit-all-pages.mjs` supprime/recrée son dossier `visual-audit/`. Le pack de revue inclut le manifeste, l'inventaire et les captures cartes ; artefact dédié `bttspredict-prediction-cards-visual-audit`, `if: always()`, rétention 14 jours et `if-no-files-found: error`.
- Reconstitution : le patch a été reconstruit à partir du script d'audit versionné et du workflow présent sur la branche ; il ne s'agit pas d'un fichier de patch externe récupéré. Le contrôle pré-écriture a validé les ancres et les paramètres attendus.
- Exécution GitHub : aucun run associé au nouveau head n'est apparu après les commits de l'intégration (recherche des événements `pull_request` et `push` vide ; statut combiné sans checks). L'intégration disponible ne fournit pas d'action de déclenchement `workflow_dispatch`. Le run visuel #716 observé précédemment est antérieur au patch et utilise l'ancien workflow ; il ne valide pas la correction. **La réserve workflow n'est donc pas levée** : le propriétaire doit déclencher manuellement « Run workflow » sur le head courant, puis vérifier le run et l'artefact dédié.
- Contrôles de cette session : fichiers de workflow et de script relus depuis GitHub ; `longLeagueNames` est présent dans `requiredSpecialStates` et le script calcule bien 88 captures attendues pour 16 routes et 2 viewports. Aucun nouveau test local, build ou contrôle visuel n'a été exécuté par cette session. Les résultats historiques documentés plus haut ne sont pas présentés comme des contrôles de ce nouveau head.
- Sécurité : aucun push sur `main`, aucune fusion, aucun déploiement. Le run #3123 consulté avait les jobs de déploiement en état `skipped` ; aucun déploiement de production n'a été lancé par cette session.
- Décision provisoire : PR à bloquer jusqu'à l'exécution réussie du workflow corrigé, disponibilité de l'artefact, inspection réelle des captures et réévaluation indépendante du diff complet.


---

# REVALIDATION INDÉPENDANTE ET PRÉPARATION DÉPLOIEMENT CODE-ONLY — PR #256 — 18/12/2026

- Dépôt : `prophete221/bttspredict`. PR #256 : `https://github.com/prophete221/bttspredict/pull/256`. Branche : `design/cartes-decision-claire-2026-12-18`. Base main vérifiée : `f35c41edccff77b72166092721718ef119ebf262`. SHA code/workflow vérifié par les runs ci-dessous : `92365491e77b18348cefb4975d7764748bd16852`. À ce point, PR ouverte, non fusionnée ; main inchangée.
- Cause de l'échec initial du workflow #719 : le patch avait mis `VISUAL_AUDIT_EXPECTED_ROUTE_COUNT=35` sans fournir la liste des routes, alors que `visual-audit-all-pages.mjs` découvrait 179 routes du build. La source de vérité `main` ciblait explicitement 21 routes promotionnelles. Le workflow a été corrigé pour restaurer exactement cette liste de 21 routes, après l'audit cartes indépendant 16 routes / 88 captures.
- Correction complémentaire de l'audit cartes : vérification réelle des noms d'équipes de 18 caractères et plus (font-size, dimensions, troncature, clipping carte/viewport), capture normale ciblant une carte avec nom long ; les vérifications de ligues longues restent obligatoires. Les manifestes des deux audits portent maintenant le SHA de la tête de PR, pas le SHA synthétique de merge GitHub. Le pack bloque si le SHA, les routes, le nombre de captures, les états ou les fichiers attendus ne correspondent pas.
- Run visuel GitHub #722, terminé avec succès le 18/12/2026 : `https://github.com/prophete221/bttspredict/actions/runs/50392032152`.
  - Cartes : 16/16 routes, 88/88 captures, 5 planches, zéro échec ; états spéciaux tous vrais (noms d'équipes longs, ligues longues, cotes manquantes, forme présente/absente, VIP).
  - Contrôles mesurés : 76/76 vérifications de noms d'équipes longs lisibles ; 56/56 vérifications de ligues longues lisibles. Exemple réel : « Brighton & Hove Albion » rendu sur 2 lignes à 14,5 px ; « English League Two » à 12,5 px ; aucune troncature ni clipping.
  - Audit pages promotionnelles : 21/21 routes, 126/126 captures, 6 dimensions/tailles de viewport, 0 échec ; langues FR 8, EN 8, AR 5.
  - Les deux manifestes portent le head exact `92365491e77b18348cefb4975d7764748bd16852`. Pack et artefacts vérifiés/téléchargés, captures FR/EN/AR et RTL inspectées.
- Artefacts GitHub du run #722 (rétention 14 jours, expiration 01/01/2027) :
  - `bttspredict-visual-review-evidence` — ID `17270430108`, pack combiné (manifestes, inventaire, captures et planches).
  - `bttspredict-prediction-cards-visual-audit` — ID `17269378795`.
  - `bttspredict-modified-pages-visual-audit` — ID `17269976921`.
- Run CI GitHub #3130, terminé avec succès : `https://github.com/prophete221/bttspredict/actions/runs/50392032114`. Tests : 162 fichiers, 1 257 tests passés ; Python 54/54 ; lint, typecheck et build statique réussis. Les étapes ESPN/Gemini de génération/enrichissement et le job deploy sont `skipped` sur l'événement PR, comme attendu ; aucun déploiement n'a eu lieu.
- Diff vérifié : composants de cartes Concept C, présentation/CSS, transmission de champs de forme déjà présents dans les données, tests, scripts/workflow d'audit et documentation. Aucun fichier SEO de page, route, metadata, canonical, hreflang, JSON-LD, code promo, lien affilié, offre, condition VIP, calcul/probabilité, match/historique, API, paiement, archive ou fichier de données publiques modifié.
- Contrôle presse-papiers : helper local vérifié ; succès/échec FR/EN/AR, le message de succès n'est affiché qu'après copie réelle. Tests vérifient sélection de marché, `aria-pressed`, contenu exact et échec honnête.
- Protections : aucun push sur `main`, aucune fusion, aucun déploiement à ce stade. L'autorisation du propriétaire dans cette conversation couvre maintenant la publication code-only via PR, sous réserve du contrôle final du nouveau head après cette mise à jour documentaire.
- Publication autorisée à préparer : fusion PR uniquement, titre de commit contenant exactement les marqueurs `[code-only] [site-wide-cards]`. Le workflow de production doit prouver `codeOnly=true` et `renderedPages=true` dans le plan d'upload avant FTP ; données et archives exclues ; aucun prune, rafraîchissement sportif, VIP ou génération de données. Vérifier ensuite les 16 routes en production et les écussons ESPN.
- Réserve connue hors périmètre : certains libellés du teaser VIP restent en anglais sur la page arabe, comportement préexistant ; aucune condition VIP n'a été modifiée. À traiter séparément si autorisé.
- État à la fin de cette étape : PR #256 prête pour dernier contrôle de tête et publication code-only, mais non fusionnée et non déployée.


---

# CORRECTION AUDIT VISUEL CARTES — PR #257 — 19/12/2026

- Cause de l'échec du workflow visuel sur la PR #257 (head `2fcbec9c30c7214cb7eaa160e83ebfe2c9903ccf`, run `50483786275`) : l'audit cartes exigeait des cartes sur les routes fixes `/competitions/serie-a` FR/EN/AR alors qu'aucun match de Serie A n'existe dans les données du 19/12/2026 (52/88 captures reproduites en local). Deuxième fragilité : les interactions BTTS supposaient que la première carte du jour porte deux marchés sélectionnables.
- Correction sans affaiblissement (`scripts/visual-audit-prediction-cards.mjs` + nouveau `scripts/visual-audit-prediction-cards-lib.mjs`) : les 3 routes compétition sont choisies selon les ligues réellement présentes et éligibles dans le flux du jour à l'horloge d'audit (même porte de publication que `readCurrentCompetitionFeed` : source ESPN, coup d'envoi futur, pick Gemini validé), en préférant une compétition du jour avec page arabe en FR/EN/AR ; à défaut, FR/EN de la meilleure compétition plus FR de la suivante. Échec explicite si trois routes compétition avec cartes ne peuvent pas être assemblées. Périmètre inchangé : 16 routes, 88 captures, états spéciaux obligatoires dont `longLeagueNames`.
- Interactions BTTS : l'audit cherche la première carte portant réellement au moins deux marchés sélectionnables, un panneau d'analyse et un bouton Copier ; échec explicite si aucune carte ne qualifie. Le manifeste enregistre la compétition sélectionnée, les compétitions éligibles et l'index de la carte d'interaction.
- Tests : nouveau `tests/visual-audit-prediction-cards.test.ts` (10 tests : miroir des compétitions sans dérive des sources, régression Serie A absente sur données réelles, préférence FR/EN/AR, repli deux compétitions, échecs explicites, carte d'interaction). Le miroir slug/nom/arabe est asserté contre `src/lib/competition-pages.ts` et `src/lib/arabic-restored-routes.ts`.
- Preuves locales du 19/12/2026 (données réelles, build de la branche) : sélection Premier League FR/EN/AR (match du jour Liverpool–Tottenham Hotspur 17:30, éligibles aussi Liga Portugal et LaLiga) ; audit cartes 16/16 routes, 88/88 captures, 5 planches, zéro échec, états spéciaux tous vrais, zéro débordement horizontal, captures compétition FR/AR RTL et analyse BTTS inspectées ; build complet vert ; lint complet vert ; typecheck vert ; suite complète 1270/1272 avec 2 timeouts de charge sans rapport, revérifiés verts isolément (35/35 avec le nouveau fichier de tests).
- Runs GitHub des nouveaux heads : `pull-request-checks` success ; l'étape audit cartes a d'abord encore échoué en CI. Diagnostic ajouté sans changement d'assertion (annotation GitHub + résumé d'étape, lisibles sans authentification) : cause exacte `longLeagueNames` non observé. Sur les données de la branche, les seuls matchs « English League One » (18 caractères) du 19/12 ont débuté à 12:30 ; à l'heure du run CI, ils ont disparu des cartes rendues à l'horloge réelle, alors que l'audit local sur données plus anciennes les voyait encore. Reproduit localement avec le flux exact de la branche : 88/88 captures, seul échec `longLeagueNames`.
- Correction déterminisme : horloge d'audit gelée (matin du jour du flux) aussi sur les routes home, BTTS et score exact, en plus des compétitions ; les routes Over et combiné gardent l'horloge réelle à cause de l'erreur d'hydratation React #418 déjà documentée. Vérifié sur données de branche : audit 16/16 routes, 88/88 captures, zéro échec, `longLeagueNames` observé.
- Protections : aucun titre, texte SEO, URL, métadonnée, canonical, hreflang, offre, code promo, lien affilié, historique VIP, parcours de déblocage, paiement, donnée sportive ou contenu protégé modifié. Fichiers de cette correction : le script d'audit, son module de sélection, son test et cette documentation. Aucune fusion ni déploiement sans décision du propriétaire.

---

# CORRECTION DU CONTRÔLE ANGLAIS — PR #257 — 19 DÉCEMBRE 2026

- Dépôt : `prophete221/bttspredict`. Main vérifié au SHA `b94bf8ff78e5681dbbc5c0972a2ca0f21c45d08e`. PR #257 : `https://github.com/prophete221/bttspredict/pull/257`. Branche : `fix/score-exact-verrouille-2026-12-19`, base identique au SHA courant de main.
- Diagnostic confirmé dans `src/components/bttsbet/CorrectScoreFeed.tsx` : la route anglaise rend `.correct-score-card` / `.correct-score-card__score`, tandis que FR/AR utilisent `PredictionCardCompact` et `.cc3-xchip`. Le contrôle auxiliaire EN attendait à tort `.cc3-xchip`; l'échec ne démontrait pas une fuite du score.
- Correction appliquée dans `scripts/visual-audit-prediction-cards.mjs` : attente du véritable élément anglais, vérification d'une carte et d'un score masqué pour chaque carte, recherche de score numérique dans le texte des cartes et les attributs ARIA. Le contrôle reste distinct du contrat historique 16 routes / 88 captures.
- `tests/visual-audit-prediction-cards.test.ts` renforcé pour exiger les sélecteurs réels anglais. Le manifeste et le log auxiliaire consignent désormais `cardCount` et `scoreCount`.
- Commits de cette correction : `afa9efccf1dfe4155dad77054c6f959882f91446`, `7a5387d14d3cf7d8a4cc45c6abb3ffb02ee30cd4`, `e881be107c8c761d88ead3f5dd005ec805df094c`. HEAD vérifié avant la présente mise à jour documentaire : `e881be107c8c761d88ead3f5dd005ec805df094c`.
- Workflows associés au HEAD code : CI `50500150720` et audit visuel `50500150763`. À l'instant de cette entrée, les deux sont encore en cours ; CI est à l'étape des tests applicatifs et l'audit visuel à l'étape des tests applicatifs après installation des dépendances. Aucun résultat final n'est revendiqué. Les jobs deploy, publication de configuration et synchronisation VIP sont ignorés sur l'événement PR.
- Aucun changement du code fonctionnel VIP, de l'historique VIP, des paiements, des offres, des liens affiliés, des pages SEO protégées ou des données sportives dans cette passe de correction de l'audit. Aucune fusion, aucun déploiement, aucun push sur main.
- Décision : PR toujours bloquée jusqu'à réussite de la CI et de l'audit visuel au HEAD final, inspection des artefacts réels, contrôle du diff complet et mise à jour de cette entrée avec les résultats réellement obtenus.


---

# VALIDATION FINALE AVANT FUSION — PR #257 — 19 DÉCEMBRE 2026

- HEAD contrôlé : `f0954e747954ba9d1f7af9281fdf3996f47fac26`. PR #257 ouverte, non fusionnée ; branche `fix/score-exact-verrouille-2026-12-19`, base historique `b94bf8ff78e5681dbbc5c0972a2ca0f21c45d08e`.
- Main courant contrôlé : `35b2c9f4c31e84d21e0f9c80ec47e9409189e757`, un commit en avance. Ce commit `chore: auto-update data [skip ci]` ne touche que 10 fichiers de données publiques (archives, `predictions.json`, `team-context.json`, `transfers.json`, `win-history.json`) ; aucun des 18 chemins de la PR ne se chevauche avec ces fichiers. Comparaison GitHub : PR +21 commits / -1 commit, statut `diverged`, fusionnable sans conflit signalé.
- CI run `50503910291` : succès sur le HEAD ci-dessus. Tests applicatifs : 164 fichiers, 1 277 tests passés ; tests Python : 54 réussis ; ESLint, TypeScript et build statique réussis. Étapes de génération/validation des pronostics, déploiement, publication de configuration et synchronisation VIP ignorées sur événement PR, comme prévu.
- Audit visuel run `50503910294` : succès sur le même HEAD. Cartes : 16/16 routes, 88/88 captures, 5 planches, zéro échec ; état spécial complet. Contrôle EN dédié `/en/ai-correct-score-predictions`, mobile 390 : 12 cartes, 12 scores, `masked=true`. Pages promo : 21/21 routes, 126/126 captures, 24 planches, zéro échec.
- Artefacts visuels téléchargés ; planches cartes 001/002 et capture mobile EN score exact effectivement ouvertes et inspectées. FR/EN/AR, dont RTL arabe, états mobiles/desktop et interactions des cartes visibles dans les planches ; le score exact anglais est remplacé par un marqueur verrouillé.
- Diff complet : 18 fichiers seulement — projection/sanitisation des flux publics, parseur client, composants de cartes/flux score exact, tests anti-fuite et scripts/tests d'audit visuel, plus cette feuille de route. Aucun fichier de page SEO protégée, titre/meta/canonical/hreflang, code promo/lien affilié, archive, historique VIP, paiement, abonnement, API métier ou fichier de données sportives modifié par la PR.
- Aucun push direct sur main, aucune fusion, aucun FTP ni déploiement à la clôture de cette validation. Les tests verts cités sont ceux du HEAD `f0954e7`; une mise à jour documentaire éventuelle déclenche un nouveau contrôle obligatoire.
- Procédure de publication retenue : commit de fusion avec titre contenant exactement `[code-only] [site-wide-cards]`. Le workflow `.github/workflows/deploy.yml` conditionne explicitement le mode code-only et les pages HTML rendues à ces marqueurs ; il vérifie avant FTP `plan.codeOnly=true`, `plan.includeRenderedPages=true`, `stats.includeRenderedPages=true`, exclut les JSON de pronostics/historiques/archives et bloque si une donnée protégée apparaît dans l'allowlist. Le mode code-only saute le rafraîchissement ESPN/Gemini et la purge générale. La publication ne sera considérée réussie qu'après succès du transfert et des vérifications publiques.
- Décision propriétaire : autorisation explicite de fusionner et déployer après validation verte. Étape restante : fusionner cette PR avec le titre balisé, suivre le nouveau workflow de production jusqu'au plan FTP et au transfert, puis vérifier les routes publiques FR/EN/AR et l'absence de fuite du score exact dans les pages/flux visiteurs.
