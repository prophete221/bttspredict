# Journal du projet BTTSPredict

**Règle de tenue :** ajouter une nouvelle entrée après chaque mission ; ne jamais remplacer un ancien rapport ou effacer une entrée. Distinguer faits vérifiés, hypothèses, recommandations et décisions en attente. Ne déclarer un document à jour qu’après écriture et vérification réelle.

## 2026-11-03 — Phase 0 : audit technique, SEO et inventaire

- **Commit de référence de l’audit :** code examiné à `71cf295e9d07794ea04b88710d474561cf128b35`; rapport centralisé présent sur la branche au commit `325526d93c63fc52143741a5b739cf68f7ba0809`.
- **Branche :** `redesign/professional-global-2026-11-03`.
- **Fichiers concernés :** `docs/project/BTTSPREDICT_AUDIT_COMPLET.md` et le dépôt audité (routes `src/app/**`, composants, bibliothèques, tests, `public/**`, scripts et workflow de déploiement).
- **Faits vérifiés consignés dans le rapport :** inventaire des routes éditoriales et match, valeurs HTML de métadonnées, export statique, tests de base rapportés et extrait GSC; cinq pages SEO prioritaires identifiées comme protégées. Rapport indique un build réussi, 203 tests réussis, TypeScript et lint réussis avant la centralisation du rapport.
- **Hypothèses :** les limites de l’export GSC ne permettent pas d’attribuer automatiquement les faibles volumes à un défaut de contenu ou de snippet.
- **Résultat :** audit de référence disponible. Son fichier n’a pas été remplacé dans la mission de diagnostic Phase 1.

## 2026-11-03 — Phase 1 : diagnostic technique et matrice SEO, lecture seule

- **Commit exact de travail/source :** `325526d93c63fc52143741a5b739cf68f7ba0809` sur `redesign/professional-global-2026-11-03`.
- **Fichiers concernés par l’inspection :** `src/lib/matches.ts`; `src/app/match/[slug]/page.tsx`; `src/app/[locale]/match/[slug]/page.tsx`; `src/app/layout.tsx`; `src/app/[locale]/layout.tsx`; `src/app/not-found.tsx`; `src/app/sitemap.ts`; `public/.htaccess`; `public/404.html`; `public/robots.txt`; `public/predictions-archive/index.html`; `scripts/prune-archives.mjs`; export local `out/**`; rapport `docs/project/BTTSPREDICT_AUDIT_COMPLET.md`.
- **Faits vérifiés :** 10 URL match en 404, chacune retrouvée dans des snapshots locaux mais hors de la fenêtre des 14 archives chargées par la génération SSG; aucune page HTML locale produite pour ces slugs. L’URL San Diego AR répond 403 en public alors que l’HTML FR/EN/AR est généré localement, que les variantes FR/EN publiques répondent 200 et qu’une autre page AR répond 200. Les deux HTML d’erreur contiennent `noindex` et `index, follow`; la directive globale `index, follow` vient de `src/app/layout.tsx`. L’index d’archive est `noindex, follow`, est crawlable et absent du sitemap; cette directive ne s’étend pas aux JSON. `/en/over-2-5/statistics` n’est pas une route déclarée et son 404 est attendu. La matrice recense les 64 routes éditoriales, leurs champs HTML, hreflang et sitemap; la racine HTML initiale porte `lang=fr` et `dir` absent sur les routes localisées également.
- **Hypothèses / limites :** cause serveur fine du 403 non déterminée faute d’accès aux journaux et permissions de l’hébergement. Le `noindex` observé sur les HTML d’erreur est émis dans le rendu généré, sans métadonnée correspondante dans `src/app/not-found.tsx`; l’origine de framework/build est retenue, distincte de l’héritage racine `index, follow`. L’absence de réponse publique du JSON d’archive du 3 novembre malgré sa présence locale est observée, mais son origine reste inconnue.
- **Recommandations soumises, non exécutées :** examiner la politique des pages de match historiques, diagnostiquer l’accès du fichier AR côté hébergement, décider d’une directive unique pour les pages d’erreur, décider de l’indexation des JSON et valider toute correction de langue/hreflang/sitemap.
- **Contrôles effectués :** inspection de l’export local et requêtes HTTP GET publiques sans écriture. Aucun build ou suite `npm test`/TypeScript/lint n’a été relancé ; aucune modification de code ou de métadonnée, aucune règle de purge/redirection, aucun push ou déploiement.
- **Résultat / validation :** diagnostic remis ; corrections non commencées. Toutes les actions correctives attendent l’analyse et une décision explicite du chef de projet.

## 2026-11-03 — Centralisation documentaire des rapports

- **Commit de base exact sur lequel les documents ont été préparés :** `325526d93c63fc52143741a5b739cf68f7ba0809`.
- **Branche :** `redesign/professional-global-2026-11-03`.
- **Fichiers créés par cette mission :** `docs/project/reports/RAPPORT_DIAGNOSTIC_PHASE1.md`, `docs/project/reports/JOURNAL_PROJET.md`, `docs/project/reports/ETAT_PROJET.md`.
- **Fichiers applicatifs touchés :** aucun. Rapport d’audit central initial conservé sans modification.
- **Preuves, contrôles et résultat :** commit local de création des trois documents `97fa668e18dd758a774b022541dd546d870e6c06`; présence et lecture des trois fichiers confirmées, `git diff --check` réussi et commit ne contenant que ces trois chemins. Au contrôle de ce commit, la branche locale était en avance d’un commit sur `origin/redesign/professional-global-2026-11-03`; aucun push n’a été effectué. La mise à jour suivante de l’état et du journal est limitée à ces deux fichiers et reste locale.
- **Décision en attente :** attendre l’analyse du chef de projet avant toute correction de code, de contenu, de métadonnées, de redirection ou de règle serveur.

## Protocole obligatoire pour les prochaines missions

1. Avant d’agir, relever branche, commit et état du dépôt.
2. Après chaque mission, ajouter une nouvelle entrée datée dans ce journal et mettre à jour `ETAT_PROJET.md`; créer un nouveau rapport daté plutôt que remplacer un ancien.
3. Pour chaque mission, inscrire le commit source exact, les fichiers concernés, les faits et hypothèses distinctement, les preuves, les tests réellement exécutés et le résultat.
4. Indiquer explicitement les tâches en attente d’une décision du chef de projet.
5. Vérifier réellement les fichiers écrits et le commit avant de déclarer les documents à jour.
6. Ne pas pousser sur GitHub et ne pas toucher à `main` ou à la production sans autorisation explicite.

## 2026-11-03 — Mise à jour des preuves de validation documentaire

- **Commit exact de base de cette mise à jour :** `97fa668e18dd758a774b022541dd546d870e6c06`, branche `redesign/professional-global-2026-11-03`.
- **Fichiers modifiés :** `docs/project/reports/ETAT_PROJET.md` et `docs/project/reports/JOURNAL_PROJET.md` uniquement. `RAPPORT_DIAGNOSTIC_PHASE1.md` et tous les fichiers applicatifs sont inchangés.
- **Faits et validation consignés :** présence et lecture des trois rapports confirmées ; `git diff --check` a réussi sur le commit initial ; `97fa668e18dd758a774b022541dd546d870e6c06` contient exactement les trois fichiers de rapports. Au contrôle de ce commit, le dépôt local était en avance d’un commit sur l’upstream et aucun push n’avait été effectué.
- **Résultat de cette mission :** les deux mises à jour sont enregistrées dans un nouveau commit local limité à ces deux chemins. Aucun push GitHub, changement de branche, intervention sur `main` ou production. Le SHA de ce nouveau commit et l’état local/distant exacts sont communiqués dans la réponse de remise.
- **Décisions en attente :** toutes les corrections Phase 1 restent suspendues jusqu’à l’analyse et aux instructions du chef de projet.


## 2026-11-03 — Vérification intégrale des rapports et traçabilité

- **Commit source exact de l’instantané contrôlé :** `bdc0544cf97a30a87d06a70312f1f37ced2de91c`, branche `redesign/professional-global-2026-11-03`. La branche amont locale `origin/redesign/professional-global-2026-11-03` pointait sur `325526d93c63fc52143741a5b739cf68f7ba0809`. Les commits locaux observés dans l’ordre étaient `97fa668e18dd758a774b022541dd546d870e6c06`, puis `bdc0544cf97a30a87d06a70312f1f37ced2de91c` : avance de deux commits. L’arbre était propre à cet instant et aucun push n’avait été effectué. Cet instantané décrit le HEAD avant le commit de cette mission.
- **Fichiers lus intégralement :** `docs/project/reports/RAPPORT_DIAGNOSTIC_PHASE1.md` (244 lignes), `docs/project/reports/JOURNAL_PROJET.md` et `docs/project/reports/ETAT_PROJET.md`.
- **Faits vérifiés dans le rapport :** section 1 (lignes 21–48), tableau des dix URL 404 aux lignes 29–38, snapshots locaux cités et absence de pages HTML exportées ; section 2 (lignes 50–62), URL San Diego AR 403, variantes FR/EN à 200, HTML local présent et cause sous-jacente non établie. Les sections 3–10 incluent les constats robots/archives, la route EN, la matrice des 64 routes, les hreflang, les pages protégées, le gabarit des 864 pages de match, les recommandations et les contrôles rapportés. Le total contrôlé est de 11 URL concernées : dix 404 et une 403.
- **Faits vérifiés dans le journal et l’état :** les entrées Phase 1 et validation documentaire distinguent explicitement faits, hypothèses/limites, recommandations, contrôles, décisions en attente et actions à soumettre. Les tâches restant au chef de projet sont récapitulées dans `ETAT_PROJET.md`, section « Décisions et actions en attente du chef de projet ».
- **Hypothèses et limites de cette vérification :** les statuts HTTP et les preuves techniques du diagnostic antérieur ont été contrôlés dans les documents ; ils n’ont pas été rejoués pendant cette mission. Le contrôle Git porte sur les références locales présentes au moment de l’instantané et ne réinterroge pas le serveur distant.
- **Décisions et tâches en attente :** aucune correction applicative autorisée ou entreprise. Les décisions listées dans le rapport, section 10, restent en attente : devenir des dix pages match historiques, investigation hébergement du 403 AR, politique robots des pages d’erreur, indexation éventuelle des JSON, attributs de langue/hreflang et changements éventuels du sitemap. Attendre l’analyse et les instructions explicites du chef de projet.
- **Contrôles réellement effectués dans cette mission :** lecture complète des trois fichiers ; inspection de HEAD, référence amont, chaîne des commits, fichiers inclus dans les deux commits précédents et propreté de l’arbre. Aucun build, test, contrôle TypeScript/lint, appel HTTP ou changement applicatif effectué. Seuls `ETAT_PROJET.md` et `JOURNAL_PROJET.md` sont mis à jour ; `RAPPORT_DIAGNOSTIC_PHASE1.md` est conservé inchangé. Les mises à jour restent locales, sans push ; le SHA du commit de cette mission est communiqué avec le compte rendu.


## 2026-11-03 — Phase 2A : conception technique, sans modification applicative

- **Commit source exact de cette phase :** `d6fa1b4ac547a553086536428ee62d350dd4b435`, branche `redesign/professional-global-2026-11-03`; référence amont observée `325526d93c63fc52143741a5b739cf68f7ba0809`, trois commits documentaires locaux d’avance au début de la mission. L’arbre de travail était propre avant rédaction; aucun push n’a été effectué.
- **Fichiers documentaires mis à jour/créés :** `docs/project/reports/ETAT_PROJET.md`, `docs/project/reports/JOURNAL_PROJET.md` et `docs/project/reports/PLAN_CORRECTIONS_PHASE2.md`. Aucun fichier applicatif, donnée, affiliation, configuration Firebase, branche `main` ou production n’a été modifié.
- **Faits et mesures consignés :** les 91 snapshots locaux contiennent 651 slugs match distincts; la fenêtre des 14 archives contient 288 slugs et produit 864 HTML FR/EN/AR. Une génération de tous les slugs produirait 1 953 pages, soit 1 089 supplémentaires et environ 133 Mo de HTML brut estimé. Les dix URL FR 404 documentées ont ensemble 35 impressions et 0 clic dans l’export GSC du 4 au 31 octobre 2026. Les estimations de taille et build sont explicitement distinguées d’un benchmark réel.
- **Recommandation soumise, non exécutée :** option B avec critères d’éligibilité et de fidélité historique; lot initial mesurable de dix pages FR (+30 si les variantes EN/AR sont décidées), indexation distincte de la génération; diagnostic hébergement pour le 403; politique robots différenciée par statut/type; `lang`/`dir` initiaux, H1 serveur des trois statistiques, hreflang réciproques et sitemap aligné sous réserve du gel des cinq URL SEO protégées.
- **Hypothèses / limites :** les métriques GSC sont agrégées sur la période et ne démontrent pas la demande actuelle. Les fichiers et modes locaux ne permettent pas de déterminer la cause du 403 en production ni de confirmer que `.htaccess` ou `_headers` est appliqué par l’hébergeur. La taille future et la durée d’un build sont estimées; elles n’ont pas été mesurées par un build.
- **Contrôles réellement effectués :** lecture des rapports Phase 1/audit et inspection en lecture seule des sources de génération, layouts, métadonnées, sitemap, règles versionnées, tests de préservation et workflow de déploiement; calcul local en lecture seule des slugs et tailles de l’export existant; consultation de documentation officielle Next.js et Google Search Central. Aucun build, test, TypeScript, lint, appel HTTP ou changement d’hébergement n’a été exécuté.
- **Décisions en attente :** validation de l’option et du nombre de locales; critères d’indexation et de conservation; investigation du 403 par l’hébergeur; choix robots pour les JSON; validation de l’architecture des attributs racine, des H1 statistiques et de la politique hreflang/sitemap; autorisation explicite d’une Phase 2B distincte. Les cinq pages SEO protégées demeurent gelées.
- **Validation documentaire après rédaction :** `git diff --check` a réussi; les trois fichiers autorisés existent, sont UTF-8, se terminent par une nouvelle ligne et n’ont pas d’espaces terminaux. `git status` confirme uniquement ces deux documents modifiés et le nouveau plan non suivi; aucun fichier applicatif n’est touché.


## 2026-11-03 — Dossier de sélection des pages de matchs, Phase 2A

- **Base Git au début de la mission :** branche `redesign/professional-global-2026-11-03`, HEAD local `149733160d0c9e7796dc36d3f86f80a2284eecf8`; amont `325526d93c63fc52143741a5b739cf68f7ba0809`, branche en avance de quatre commits. Arbre initial propre. Aucun commit ou push demandé.
- **Fichiers documentaires modifiés/créés :** `docs/project/reports/ETAT_PROJET.md`, `docs/project/reports/JOURNAL_PROJET.md`, `docs/project/reports/PLAN_CORRECTIONS_PHASE2.md`, `docs/project/reports/SELECTION_MATCHES.md`. Aucun fichier applicatif, donnée, configuration, branche `main` ou production modifié.
- **Faits locaux vérifiés :** les dix snapshots ont un score final, un statut et un horodatage; une seule entrée correspondante dans `public/win-history.json` (West Ham–QPR, score 1-1, `source: ESPN public`). Le rendu du score dit vérifié dépend de ce registre; `verifiedAt` seul ne fournit pas la provenance. Les échantillons historiques vont de 4 à 8 matchs par équipe; deux rencontres sont sous le seuil proposé de cinq. West Ham–QPR réunit `HIGH`, 8+8 et la preuve de résultat interne; sélection proposée d’une seule URL FR. Les neuf autres sont non retenues à ce stade.
- **Faits publics vérifiés :** les 20 variantes EN/AR correspondant aux dix slugs ont été demandées par GET public en lecture seule le 3 novembre; toutes renvoient 404. Le HTML local de ces 30 routes candidates n’est pas présent. Les dix anciennes URL FR avaient été constatées 404 dans le rapport Phase 1. Aucun essai de navigateur, aucun changement d’hébergement et aucun déploiement.
- **Limites / incertitudes :** le GSC des dix URL est agrégé du 4 au 31 octobre 2026 (35 impressions, 0 clic), pas une mesure du seul 31 octobre. Pour Nashville–Toronto, le snapshot porte 2026-09-27 à 00:30 alors que la source sportive indique la date locale du 26; fuseau non explicité, donc date à clarifier. Des sources sportives externes permettent de recouper les autres scores, mais elles ne sont pas enregistrées dans le registre interne du rendu. Les sources de match, les métriques et la justification détaillée sont liées URL par URL dans `SELECTION_MATCHES.md`.
- **Règle proposée :** identité/date/compétition sourcées et fuseau explicite; qualité au moins `MEDIUM`; au moins cinq matchs historiques par équipe; résultat terminé enregistré avec source et date de vérification dans le registre de l’application; au moins deux éléments propres au match au-delà du gabarit; slug unique/stable; locale publiée uniquement si URL 200 et contenu fidèle; indexation et sitemap examinés séparément. Le dossier fixe les conditions complètes et le traitement des exceptions.
- **Impact recensé sans exécution :** 1 page FR proposée, 0 EN/AR; moyenne mesurée de 121 481 octets pour un HTML FR. Sans filtre par locale, le générateur actuel produirait FR+EN+AR, environ 367 076 octets bruts pour les trois pages. Les snapshots de West Ham sont hors de la fenêtre de 14 fichiers de `src/lib/matches.ts`; une source/manifeste durable et une sélection par locale seront à prévoir après approbation. Aucun changement n’a été préparé dans ces fichiers applicatifs.
- **403 arabe :** le dossier distingue les vérifications locales possibles (artefact `out/`, règles suivies, chemin, comparaisons, build jetable après autorisation) des contrôles nécessitant le serveur (DocumentRoot/transfert, permissions et ACL distantes, règles réellement actives, logs Apache/WAF/CDN). Cause toujours inconnue; aucun accès serveur ni journal disponible.
- **Contrôles réellement exécutés :** lecture des rapports existants, inspection en lecture seule des snapshots, du registre, du chargeur et des routes, sources sportives, calculs GSC consignés, GET publics de 20 variantes; `git diff --check` réussi après les premières modifications. Aucun build, test, lint ou TypeScript exécuté. Refaire le contrôle final des fichiers, des quatre seuls chemins touchés et de `git diff --check` avant remise.
- **Décision en attente :** présenter la sélection URL par URL au chef de projet et attendre sa validation ou ses corrections. Le principe B est validé, mais aucune implémentation n’est autorisée; ne pas committer, pousser, agir sur `main` ni toucher à la production.

- **Contrôle final du 3 novembre, après rédaction :** les quatre documents existent, sont UTF-8, non vides, terminés par une nouvelle ligne et sans espaces terminaux; couverture des dix fiches et des 20 statuts EN/AR vérifiée; tailles HTML recalculées depuis les fichiers exportés; `git diff --check` réussi. `git status` montre exactement trois documents modifiés et `SELECTION_MATCHES.md` nouveau/non suivi, aucun fichier staged. HEAD inchangé à `149733160d0c9e7796dc36d3f86f80a2284eecf8`; amont `325526d93c63fc52143741a5b739cf68f7ba0809`; aucun commit, push ou build/test. Cette entrée confirme que le contrôle final demandé au point précédent est maintenant effectué.

## 2026-11-03 — Vérifications préalables finales, sans implémentation

- **Base Git au début de cette mise à jour :** branche `redesign/professional-global-2026-11-03`, HEAD `149733160d0c9e7796dc36d3f86f80a2284eecf8`, amont observé `325526d93c63fc52143741a5b739cf68f7ba0809`, quatre commits locaux d’avance. Les documents de la mission précédente étaient déjà modifiés localement et `SELECTION_MATCHES.md` non suivi; ces changements ont été préservés. Aucun commit ou push demandé.
- **Fichiers de rapports mis à jour :** `docs/project/reports/SELECTION_MATCHES.md`, `PLAN_CORRECTIONS_PHASE2.md`, `ETAT_PROJET.md`, `JOURNAL_PROJET.md` seulement. Pas de modification applicative, donnée, registre, snapshot, archive, route, sitemap, canonical, `robots.txt`, configuration, `main` ou production.
- **Heure et date vérifiées :** la [source officielle de West Ham](https://www.whufc.com/en/news/match-report-or-qpr-draw-a-tale-of-two-penalties) donne le vendredi 9 octobre 2026 à 20:00 BST. Le 9 octobre, `Europe/London` est UTC+1; 20:00 BST = 19:00 UTC = 19:00 `Africa/Dakar` (UTC+0). Les six snapshots du 3 au 8 octobre portent `date: 2026-10-09` et `time: 19:00`, sans fuseau. `src/lib/dakar-date.ts` confirme que l’application interprète les heures sans fuseau comme des heures calendrier de Dakar. **Le fuseau réellement utilisé à la création du snapshot reste inconnu**; le calcul ne prouve pas que son producteur enregistre l’heure en UTC.
- **Registre de résultat vérifié :** `history[246]` de `public/win-history.json` indique `date: 2026-10-09`, `match: West Ham United vs Queens Park Rangers`, `league: Championship`, `market: btts`, `prediction: Oui`, `status: WON`, `finalScore: 1-1`, `source: ESPN public` et `verifiedAt: 2026-10-23T05:42:15.167Z`. La page [ESPN gameId 401880233](https://www.espn.com/soccer/match/_/gameId/401880233/queens-park-rangers-west-ham-united) correspond à West Ham–QPR du 9 octobre 2026, score final 1–1; la source officielle de West Ham confirme indépendamment le résultat. Limite : `win-history.json` ne stocke pas l’URL précise, seulement le libellé ESPN.
- **Conceptions consignées, pas exécutées :** conserver le contenu du seul match retenu dans un fichier dédié versionné hors de `public/predictions-archive/` et le charger explicitement, sans modifier les autres archives ni `scripts/prune-archives.mjs`; maintenir les pages actuelles et filtrer le seul slug historique des paramètres EN/AR pour obtenir FR seul; présenter séparément indexable (200, index, sitemap après validation) et `noindex, follow` (200, hors sitemap), sans choisir; spécifier les champs du futur registre (identifiant unique, source et URL, résultat, horodatage de vérification, date du match, fuseau, statut).
- **Contrôles réellement effectués :** inspection ciblée des six copies snapshot, de l’entrée exacte du registre, de `src/lib/dakar-date.ts`, des deux générateurs de paramètres statiques et des rapports locaux; calcul des décalages à l’aide des fuseaux IANA; consultation de la page ESPN et du compte rendu officiel West Ham. Aucun build, test, lint, TypeScript, nouveau GET applicatif, changement de donnée, commit ou push. Le contrôle final des fichiers documentaires et `git diff --check` reste à effectuer avant remise.
- **Limites / décision en attente :** la date locale est confirmée, mais pas le fuseau d’origine du snapshot; l’indexabilité n’est pas décidée; la sélection finale, l’emplacement de conservation, le générateur FR-only et le futur registre attendent la validation du chef de projet. Aucune implémentation ne doit commencer avant cette validation.
- **Contrôle final après rédaction :** les quatre rapports existent, sont UTF-8, non vides, terminés par une nouvelle ligne et sans espaces terminaux; les marqueurs requis concernant l’heure, la source, la conservation, le filtre FR, les choix d’indexation et le schéma du registre sont présents. `git diff --check` a réussi; `git status` ne montre que les trois rapports suivis modifiés et `SELECTION_MATCHES.md` non suivi, aucun fichier staged. HEAD reste `149733160d0c9e7796dc36d3f86f80a2284eecf8`, amont `325526d93c63fc52143741a5b739cf68f7ba0809`. Aucun build, test, commit ou push n’a été exécuté.

## 2026-11-03 — Phase 2C : proposition finale en attente de validation

- **Base vérifiée :** branche `redesign/professional-global-2026-11-03`, HEAD `149733160d0c9e7796dc36d3f86f80a2284eecf8`, amont local `325526d93c63fc52143741a5b739cf68f7ba0809`. Les modifications documentaires non commitées déjà présentes ont été conservées.
- **Livrable documentaire :** `docs/project/reports/PHASE2C_PROPOSITION_DIFF_WEST_HAM_QPR.md`, avec proposition de conservation dédiée hors des archives roulantes, de route littérale FR, de registre de vérification typé, de protection anti-doublon SSG, de test des cinq pages SEO et deux alternatives robots mutuellement exclusives. `SELECTION_MATCHES.md`, `PLAN_CORRECTIONS_PHASE2.md`, `ETAT_PROJET.md` et le présent journal ont reçu un nouvel addendum; aucune section antérieure n’a été remplacée. Le rapport Phase 1 est inchangé.
- **Faits contrôlés :** six copies identiques de l’enregistrement pré-match dans les archives du 3 au 8 octobre; `history[246]` porte le résultat `1-1`, `WON`, `ESPN public` et l’horodatage `2026-10-23T05:42:15.167Z`, mais le registre actuel ne garde pas l’URL ESPN. L’heure du snapshot est `19:00` sans fuseau; son origine demeure inconnue. Le code actuel lit une fenêtre de 14 archives.
- **Tests prévus, non exécutés :** unicité des paramètres SSG, exactitude FR-only pour ce slug, absence EN/AR, invariance de tous les autres slugs présents et empreintes source des cinq routes protégées. Un build export statique en environnement isolé est à faire après validation pour vérifier l’absence de conflit entre la route littérale et `[slug]`.
- **Non-exécution :** aucun code/donnée/snapshot/registre/archive/route/sitemap/canonical existant/robots modifié; aucun test, build, lint, TypeScript, commit, push, changement `main` ou production. Le diff est une proposition consultable seulement. Le choix de l’URL et du mode robots reste à la décision du chef de projet.

## 2026-11-03 — Vérification complémentaire de la proposition Phase 2C

- **Routage isolé :** un mini-projet temporaire Next.js 16.1.3 avec `output: 'export'` et webpack a compilé avec succès; le manifeste sépare la route littérale West Ham de `/match/[slug]` qui pré-génère un autre slug. Cette vérification n’est pas un build de l’application. La première tentative sous `/tmp` s’est arrêtée avant compilation à cause d’une restriction Turbopack sur le lien symbolique `node_modules`; le test déplacé sous `/workspace` a réussi. Les artefacts temporaires ont été supprimés.
- **Tests et préservation :** `npm test -- tests/seo-preservation.test.ts` : 8 tests réussis. Les cinq empreintes des sources protégées sont toujours égales aux valeurs relevées. Le nouveau test de rétention reste seulement dans le document de proposition et n’a pas été exécuté.
- **Exactitude du diff :** extraction du bloc unified diff et `git apply --check` réussis; le patch n’a pas été appliqué. Aucun fichier sous `src/`, `tests/` ou `public/` n’est modifié. Aucun build complet, TypeScript, lint, commit ou push.
- **Conclusions limitées :** le filtrage proposé compare un slug exact et conserve l’ordre des autres clés de `Map`; le registre fournirait le score/source affichés, le snapshot retenu les prédictions historiques; le chemin dédié est hors du répertoire de purge des archives. L’implémentation et le choix entre indexable et `noindex, follow` attendent toujours validation.


## 2026-11-03 — Phase 2C : implémentation approuvée, contrôles locaux

- **Base et limites :** branche `redesign/professional-global-2026-11-03`; HEAD source `149733160d0c9e7796dc36d3f86f80a2284eecf8`; référence amont locale observée `325526d93c63fc52143741a5b739cf68f7ba0809` (quatre commits locaux d’avance au départ). Les modifications documentaires préexistantes ont été conservées. Aucun commit, push, merge, changement sur `main` ou action de production.
- **Décisions exécutées :** route dédiée uniquement en français; slug exclu des générateurs SSG FR/EN/AR; conservation de l’enregistrement dans `src/data/retained-match-pages/`, hors des archives glissantes; canonical auto-référent uniquement sur la page ajoutée; robots `noindex, follow`; aucune entrée au sitemap.
- **Fichiers applicatifs :** ajout de `src/lib/match-page-ssg.ts`, `src/lib/match-verification-registry.ts`, des deux JSON dans `src/data/`, de `src/app/match/west-ham-united-vs-queens-park-rangers-2026-10-09/page.tsx` et de `tests/retained-match-page.test.ts`; modifications limitées aux fonctions de génération dans `src/app/match/[slug]/page.tsx` et `src/app/[locale]/match/[slug]/page.tsx`. Aucun fichier des cinq pages SEO protégées, du sitemap, de `public/robots.txt`, des affiliations, de Firebase ou des autres routes n’a été modifié.
- **Défauts trouvés et corrections :** la hunk de page dans la proposition annonçait `+1,61` au lieu de ses 71 lignes réelles; le premier patch a ainsi produit un JSX incomplet, détecté par le test (210/211) et TypeScript. La page dédiée a été complétée; un premier contrôle TypeScript a ensuite signalé que le résultat de `find()` restait possiblement indéfini dans le composant. Le lookup a été encapsulé dans une garde typée. Les contrôles finaux ci-dessous ont ensuite passé.
- **Tests/statique :** `npm test` final — 30 fichiers, 211/211 tests réussis. `tests/retained-match-page.test.ts` (8 contrôles, dont les cinq empreintes source des pages protégées) et `tests/seo-preservation.test.ts` (8/8) sont actifs et réussis. `./node_modules/.bin/tsc --noEmit` et `npm run lint` ont terminé sans erreur.
- **Build et export :** `npm run build` réussi sous Next.js 16.1.3; compilation, TypeScript du build et génération statique 933/933 réussis; les hooks `prebuild` et `postbuild` ont chacun nettoyé zéro fichier. Dans l’export frais, `out/match/west-ham-united-vs-queens-park-rangers-2026-10-09.html` était présent, avec H1/résultat 1–1, source `ESPN public`, lien direct vers ESPN gameId 401880233, `lang="fr"`, canonical `https://bttspredict.com/match/west-ham-united-vs-queens-park-rangers-2026-10-09` et métadonnées robots `noindex, follow`. Les chemins EN et AR pour ce slug étaient absents; le `sitemap.xml` exporté ne contenait pas le slug. Il s’agit du résultat local du build, pas d’un test HTTP public.
- **Données et artefacts :** `sha256sum -c` a confirmé inchangés les 93 JSON publics comparés, dont `public/predictions.json`, les archives et `public/vip-combos.json`; aucun fichier public suivi n’a changé. `src/app/sitemap.ts` et `public/robots.txt` sont inchangés. Les dossiers `out/` (303 Mo) et `.next/` (314 Mo) préexistants ont été sauvegardés par déplacement, puis restaurés après vérification de l’export frais; l’arbre Git ne montre aucun changement sur ces chemins.
- **Rapports :** `ETAT_PROJET.md`, le présent journal et `PLAN_CORRECTIONS_PHASE2.md` actualisés sans remplacer leurs entrées antérieures; le dossier de sélection et le rapport Phase 1 sont conservés.
- **En attente :** revue locale du diff. Aucun push ne sera effectué sans autorisation explicite distincte. La branche locale reste non commitée; aucune conclusion sur le statut public de la route n’est tirée, car aucun déploiement n’a eu lieu.

- **Vérification finale après rédaction des rapports :** `npm test -- tests/retained-match-page.test.ts tests/seo-preservation.test.ts` — 2 fichiers, 16/16 tests réussis; `git diff --check` réussi; les empreintes source des cinq pages protégées sont identiques aux références; aucun changement sur `src/app/sitemap.ts`, `public/robots.txt` ou les JSON publics, aucun fichier staged. Les quatre rapports mis à jour sont UTF-8, non vides, terminés par une nouvelle ligne et sans espaces terminaux.

## 2026-11-05 — Correctif du préflight FTP Gemini/UI et déploiement

- **Base et commits :** mission exécutée sur `main`, base `8c98d95bf7ef1dff16070700848f339087d1f2b1`. Correctif ciblé `cc08038617a2bfd9d1659ee37f12fc7301c687d2`; le workflow a produit le commit de données `9d809114e60c4e83777665871146525664d53394`.
- **Cause établie :** l’assertion globale du planificateur refusait un export courant contenant une page Match terminée, même si la page était présente dans le manifeste et sur le FTP. Le run précédent s’était arrêté au préflight; aucun transfert n’avait alors eu lieu.
- **Correction :** retrait du veto global et garde explicite de conservation des chemins présents dans le manifeste avant la logique de suppression. Le périmètre des suppressions, les protections et l’allowlist générale restent en place. Régression ajoutée pour la page AR terminée présente dans l’export et l’inventaire; tests de sécurité mis à jour.
- **Contrôles :** run [#42125234994](https://github.com/prophete221/bttspredict/actions/runs/42125234994) réussi. 50 fichiers Vitest, 25 tests Python, lint, TypeScript, validation des données et build statique réussis; préflight, allowlist, FTP, `.htaccess`, preuves et IndexNow réussis. Test comportemental isolé et `git diff --check` réussis localement. `npm ci` local n’a pas pu s’installer car les inodes étaient saturés; aucun autre worktree n’a été modifié.
- **Gemini/public :** 22/24 candidats ont reçu une décision Gemini vérifiée; les deux non vérifiés sont exclus. Le flux public contient 22/22 sélections attribuées à `gemini-stats-v1` / `gemini-3.5-flash-lite`; aucun fallback empirique n’est publié. Les taux empiriques restent des champs de contexte, pas des sélections.
- **FTP/public :** état distant conservé 635/635; 1 756 fichiers et 54 031 411 octets dans l’allowlist; 0 suppression. L’artefact confirme FTP code 0 et la page `ar/match/agf-vs-braga-2026-11-05.html` parmi les 1 759 chemins confirmés. La page publique répond HTTP 200 et son empreinte correspond au manifeste déployé; `predictions.json` répond HTTP 200.
- **Décision en attente :** aucune pour le périmètre autorisé. Aucun changement d’URL, de canonical ou des autres protections.


## 2026-12-14 — Fusion PR #214 et synchronisation documentaire

- PR #214 fusionnée sur `main`, commit `34be2430e9e7bf9d8d14e56f845b8a04bc65f6e6`.
- Run de production #2731 / 49279389588 démarré. Au contrôle documentaire, les tests, narrative guards, lint et typecheck sont verts; le build statique est encore en cours. Aucun FTP/publication n'est confirmé.
- Mode code-only + site-wide-cards : rafraîchissements de données et tâches VIP ignorés.
- README, feuille de route, rapport de refonte et état projet actualisés sur une branche documentaire dédiée.
- Les anciennes instructions contradictoires sont conservées comme historique et explicitement supplantées par les checkpoints datés.
- La revue visuelle de production et la mesure runtime du premier pronostic restent ouvertes.


## 2026-12-14 — Avancement du run de production #2731

- Tests de régression, narrative guards, lint et typecheck réussis.
- Build statique, copie du routage, correction des attributs `lang`, vérification de conservation des archives, génération du manifeste et installation de `lftp` réussis.
- Préflight FTP sécurisé encore en cours; allowlist, sauvegarde distante et transfert FTP en attente.
- Conclusion à cet instant : contrôles pré-FTP réussis; **site non déclaré en production**. Publication à valider uniquement après transfert FTP réussi et vérification publique.


## 2026-12-14 — Progression FTP et ordre de reprise

- Run #2731 / `49279389588` : tests, narrative guards, lint, typecheck, build statique, copie routage, correction lang, conservation archives, manifeste, allowlist et sauvegarde HTML distante réussis.
- L'étape FTP ciblée reste en cours; .htaccess et contrôles live non démarrés. Aucun succès de production ne peut être annoncé.
- Le pruning est exclu par le marqueur `[code-only]`; les étapes de suppression AR sont désactivées. Aucune suppression distante ne doit être déclenchée manuellement.
- Feuille de route réordonnée dans la branche documentaire : finir run/FTP, vérifier production, audit visuel, mesurer latence, SEO, VIP/historiques, promotions, inventaire technique, puis synchronisation documentaire finale.
- PR #215 reste ouverte en brouillon; pas de fusion sans autorisation.


## 2026-12-14 — Vérification réelle de la publication #2731

- Run `49279389588` terminé avec succès; FTP 1 675 chemins confirmés, exit 0, `.htaccess` publié par STOR direct, aucune suppression générale.
- Contrôles workflow : allowlist AR 16/16; canonical 4/4; sitemap HTTP 200, 79 URL, 15/15 promos, 0 erreur; artefact de preuve ID `16748914207`.
- Routes publiques principales FR/EN et promos AR échantillonnées en HTTP 200. `/ar/` est hors sitemap et n'est pas une homepage arabe publiée; les promos AR sont présentes.
- Les flux de données publics sont frais au 14-12-2026 (predictions 02:15Z, historique 02:24Z).
- Audit runtime homepage : 29 cartes sont injectées après le shell, dans une fenêtre observée de 0 à 5 s. Cause identifiée dans MatchCenter : attente conjointe de predictions.json et win-history.json. Correctif et test dans PR #216, sans merge ni déploiement.
- Anomalie SEO live : `maintenance.html` est HTTP 200, robots `noarchive` seulement et sans meta description, alors que robots.txt autorise le crawl. Correction dédiée requise.
- Pages techniques archives et admin : noindex confirmé.


## 2026-12-14 — Clarification des méthodes d'archives et QA

- Vérification du workflow : aucune exécution de `prune-archives.mjs`; inventaire complet des archives contrôlé, suppression bloquée.
- Le script `prune-archives.mjs` est un shim non destructif; test confirme 125 fichiers conservés byte-identiques. Les instructions historiques « 90 archives » sont obsolètes.
- Scripts de nettoyage AR/FTP et audit visuel courant identifiés comme actifs. Les scripts de capture lot 2 avec chemins/ports locaux codés en dur sont historiques.
- README corrigé dans la branche PR #215. Aucun code ou archive supprimé.


## 2026-12-14 — Audits SEO, promotionnel, VIP et visuel

- Cinq pages SEO protégées vérifiées en HTTP 200 avec title, description, canonical, hreflang, robots et H1; aucun signal protégé modifié.
- 18 routes promotionnelles du sitemap vérifiées : 200, index/follow, codes et liens affiliés corrects, `rel=sponsored nofollow`. Les pages LineBet Sénégal/général et 888Starz bonus/tutoriel restent distinctes.
- Search Console/GA4 non connectés dans OpenSEO; aucun export GSC brut récent retrouvé. Pas de refonte éditoriale SEO spéculative.
- VIP : ancre #historique-vip et ordre des plans validés; historique entièrement chargé; aucune transaction réelle.
- QA homepage à ~970 px : pas de défaut structurel; 390 px et 1440 px non inspectés visuellement par le navigateur interactif. Les captures Playwright PR #216 sont en cours.
- Données odds nulles sur plusieurs rencontres confirmées dans predictions.json; ne pas inventer les cotes.
- PR #216 (latence) et #217 (maintenance noindex) : tests/lint/typecheck/build réussis; captures visuelles en cours; aucun merge/deploy.


## 2026-12-14 — Contrôle de la source d'historique VIP

- `VipWinHistory.tsx` lit `/win-history.json` et sélectionne les victoires de l'historique principal, sans filtre VIP.
- Le Worker contient une table privée `vip_publications`, mais aucune route publique de lecture n'a été trouvée; ne pas exposer les enregistrements privés.
- Anomalie ouverte : le panneau nommé « Historique VIP » n'est pas une archive indépendante des publications VIP. Décision produit nécessaire avant changement; aucune donnée modifiée.


## 2026-12-14 — Export GSC et statut des pages partenaires

- Retrouvé et extrait `bttspredict.com-Performance-on-Search-2026-12-09.xlsx` (période 10 nov.–7 déc.). `/ar/code-promo-melbet` : 4 clics, 3 024 impressions, CTR 0,13 %, position 25,25; LineBet Sénégal 0/388; 888Starz bonus 0/299; 1xBet EN 0/202.
- Les pages partenaires actuellement live contiennent déjà les codes, bénéfices confirmés, étapes, FAQ et liens officiels; 18 routes vérifiées HTTP 200, index/follow, liens affiliés sponsorisés.
- Le contenu courant date du 10 décembre, après la fin de la fenêtre GSC. La refonte est considérée publiée; attendre une fenêtre GSC postérieure au 10 décembre avant de réécrire.
- Conserver l'écart entre l'export page-level (4 clics/11 pages) et l'ancien rapport (6 clics/3 744 impressions), sans mélanger les périmètres.


- Précision QA : la fenêtre 1xBet est déclenchée après un scroll de plus de 30 %, non au premier chargement; exclue des pages VIP/promo et fermeture mémorisée. Pas d'anomalie auto-popup.


## 2026-12-14 — Mesure précise de la latence des pronostics

- Production mobile 390×844 : DCL 161–223 ms, Load 1 432 ms, zéro carte au DCL, première carte à 11 721–11 794 ms.
- Production desktop 1440×900 : DCL 165 ms, Load 1 517 ms, zéro carte au DCL, première carte à 11 851 ms.
- Les feeds répondent en 53–99 ms. La lenteur provient du rendu client différé/hydratation avec état initial vide, pas du serveur de données. Pas d'erreur console, pas d'overflow horizontal.
- PR #216 ajoute les picks du build dans le premier rendu SSR et charge l'historique séparément; mesure post-correctif à attendre du manifeste Playwright.


- QA responsive : accueil 390×844 en une colonne et 1440×900 en deux colonnes, aucun overflow; promos AR (1xBet, Melbet, 888Starz) correctes en RTL aux deux largeurs; VIP sans overflow. Le clic hamburger reste à valider.
