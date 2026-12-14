# Rapport d'état documentaire et méthodes — 14 décembre 2026

## Périmètre et source de vérité

- Dépôt : `prophete221/bttspredict`.
- Révision de base : fusion PR #214, commit `34be2430e9e7bf9d8d14e56f845b8a04bc65f6e6`.
- Branche documentaire : `docs/refresh-roadmap-readme-reports-2026-12-14`.
- Production : run GitHub Actions [49279389588](https://github.com/prophete221/bttspredict/actions/runs/49279389588), déclenché par le commit de fusion.
- État au dernier contrôle : build statique, copie routage, correction `lang`, manifeste et installation de `lftp` réussis; préflight FTP sécurisé en cours. Allowlist, sauvegarde distante, transfert FTP et publication non confirmés. Tests, narrative guards, lint et typecheck verts; rafraîchissements de données ignorés en mode code-only.

Ce rapport est un checkpoint daté. Le statut de production doit être actualisé après la fin du run, sans extrapoler depuis un build ou une fusion.

## Décisions et protections à conserver

1. Dépôt de travail unique : `prophete221/bttspredict`. Ne pas reprendre `prophetebeta`, `bttsbet.online` ou un miroir comme base du site principal.
2. Toute intervention se fait sur une branche dédiée; pas de modification directe de `main`.
3. Pas de merge ou de déploiement sans autorisation explicite correspondant au périmètre.
4. Les pages SEO protégées gardent leurs textes, titres, descriptions, canonicals, hreflang et autres signaux. Le changement de rendu visuel approuvé pour la PR #214 ne vaut pas autorisation générale de retoucher leur contenu.
5. Ne pas toucher aux flux de pronostics, archives, historique public/VIP, paiements, administration ou données partenaires lors d'une tâche documentaire.
6. Ne jamais supprimer ni réécrire un fichier historique simplement parce qu'il semble ancien. Vérifier ses références, consommateurs et workflows avant toute dépréciation.
7. Pas de page de maintenance/interstitielle pendant les publications.

## Fusion #214 et déploiement associé

- PR #214 : fusionnée, commit `34be2430e9e7bf9d8d14e56f845b8a04bc65f6e6`.
- Périmètre : extension du shell Concept C aux cartes de pronostics et au Match Center.
- Contrôles vus au dernier état : tests de régression, garde-fous narratifs, ESLint et TypeScript réussis.
- Build statique : réussi. Copie routage, correction des attributs `lang`, manifeste et installation de `lftp` : réussis. Préflight FTP sécurisé : en cours. Allowlist, sauvegarde distante, transfert FTP et vérifications publiques : non confirmés.
- FTP, vérifications des routes, sitemap/hreflang et preuve de production : pas encore confirmés.
- Les étapes de rafraîchissement ESPN/Gemini, vérification des résultats, historique, transferts et VIP ont été ignorées par le mode code-only.

Run à suivre : [Build & Deploy #2731](https://github.com/prophete221/bttspredict/actions/runs/49279389588).

## Méthodes actuelles et méthodes à ne pas confondre

| Sujet | Référence actuelle | À ne pas faire / interprétation erronée |
|---|---|---|
| Développement local | `npm ci --legacy-peer-deps`, `npm run dev` | Ne pas supposer qu'un vieux lockfile ou un `npm install` libre est équivalent. |
| Tests | `npm test` (Vitest) | Ne pas annoncer que lint/build valent tests applicatifs. |
| Lint | `npm run lint` | Ne pas ignorer une erreur ni ajouter des désactivations ESLint sans justification et test. |
| TypeScript | `npx tsc --noEmit` | Ne pas se fier uniquement au build Next.js, surtout si une configuration historique ignore les erreurs. |
| Export | `npm run build -- --webpack` dans le workflow de production | Ne pas publier un dossier `out/` d'un build ancien ou non associé au SHA courant. |
| Prévisualisation export | `npm start` sert `out/` avec `serve` sur le port 3000 | Ce n'est pas `next start`; le projet est exporté statiquement. |
| Production | GitHub Actions `.github/workflows/deploy.yml` puis FTP LWS | Ne pas utiliser Vercel comme chemin de production, ni copier manuellement des fichiers hors procédure. |
| Publication code-only | Push autorisé avec marqueur `[code-only]`; `[site-wide-cards]` élargit l'allowlist aux pages/cartes rendues nécessaires | Ne pas confondre code-only avec un déploiement de données ou une exécution complète ESPN/Gemini. |
| Mode manuel | `workflow_dispatch` expose les modes décrits dans le workflow (full/code/vip) | Ne pas inventer un mode ni réutiliser les options d'un ancien workflow sans relire le YAML actuel. |
| FTP | Manifeste, préflight, allowlist, sauvegarde et commandes ciblées; pas de suppression générale en mode code-only | Ne pas employer un miroir FTP avec suppression, un `lftp mirror --delete` improvisé ou une purge manuelle. |
| Audit visuel | Captures multi-routes/viewports + inspection réelle + tests runtime | Un nombre de captures sans revue humaine ne prouve pas que chaque écran est visuellement validé. |
| SEO | Comparaison des métadonnées et textes avant/après, routes protégées explicitement exclues | Ne pas réutiliser des chiffres GSC datés comme s'ils étaient actuels. |

## Documentation : hiérarchie et statut

- `DESIGN_REFACTOR_PROGRESS.md` : journal de travail détaillé et reprise obligatoire; ses anciens checkpoints restent historiques, le dernier addendum daté fait foi.
- `README.md` : présentation du produit et procédures générales; les statuts de déploiement y sont datés.
- `docs/project/reports/ETAT_PROJET.md` : état synthétique du projet.
- `docs/project/reports/JOURNAL_PROJET.md` : chronologie des sessions.
- `RAPPORT_REFONTE_PR.md` : rapport technique historique de refonte; l'addendum #214 précise le statut actuel.
- `GLM_MASTER_EXECUTION_REPORT.md` et `GLM_TASK_003/004/005_REPORT.md` : rapports de missions antérieures. Ils ne sont pas des instructions d'exécution actuelles.
- Audits SEO, promo, benchmark et design datés : conserver leurs constats avec leur date/périmètre; ne pas les présenter comme une mesure courante.
- `CHATGPT_PROJECT_CONTEXT.md` et `PROJECT_MEMORY.md` : documents de passation; le dernier checkpoint daté prime sur les anciennes consignes contradictoires.

## Fichiers, méthodes et données historiques

Un nom contenant `legacy`, `old`, `archive`, `backup`, `deprecated` ou une date ancienne ne suffit pas à prouver qu'un fichier est inutilisé. Avant de supprimer ou remplacer :
1. rechercher les imports, références, scripts, tests, workflows et liens documentaires;
2. distinguer fichier de production, fixture de test, archive historique, capture et sauvegarde;
3. vérifier si un alias ou un ancien chemin est encore demandé par les tests ou par le SEO;
4. produire une liste des consommateurs et une preuve d'absence d'usage avant toute suppression;
5. isoler la suppression dans un changement dédié, avec tests et revue.

Les données publiques `predictions.json`, `win-history.json`, les archives et les données VIP ne sont pas des artefacts jetables. Ne pas les nettoyer lors d'une simple maintenance documentaire.

## Travail restant après ce checkpoint

1. Laisser le run #2731 terminer et consigner son résultat réel.
2. Si le run réussit, vérifier l'étape FTP et contrôler les routes publiques, le sitemap, les canonicals et les hreflang avant de déclarer la publication.
3. Effectuer la revue visuelle de production page par page, en FR/EN/AR et aux viewports prévus; distinguer capture automatisée et validation humaine.
4. Mesurer le délai d'apparition du premier pronostic sur mobile et desktop.
5. Identifier les fichiers/méthodes réellement morts par analyse des références et non par leur nom; ne rien supprimer dans cette passe documentaire.
6. Mettre à jour ce rapport, la feuille de route et le README avec le SHA/run et les preuves réelles après chaque étape.

## Limites de cette mise à jour

Cette passe modifie la documentation uniquement. Elle ne modifie aucun code applicatif, aucune donnée, aucun fichier SEO, aucun secret, aucun workflow et aucun réglage FTP. Aucun merge ni déploiement de cette branche documentaire n'est effectué ici.


## Exemples de fichiers « legacy » vérifiés par recherche de références

Le mot `legacy` ne signifie pas automatiquement « mort » :

- `src/data/legacy-ar-match-slugs.json` est encore lu par `scripts/verify-ar-match-popup-live.mjs`, `scripts/verify-arabic-promo-allowlist-live.mjs` et `scripts/prepare-ar-match-popup-cleanup.mjs`; il est aussi importé par `tests/ar-match-popup.test.ts` et contrôlé par `tests/deployment-security.test.ts`. **À conserver** tant que cette procédure de vérification/nettoyage AR existe.
- `scripts/prune-arabic-nonpromo.mjs` est encore appelé par le `postbuild` de `package.json` et importé par `scripts/verify-arabic-promo-internal-links.mjs`, `scripts/verify-arabic-promo-allowlist-live.mjs` et les tests. **Méthode active**, pas un ancien script à supprimer.
- `tests/free-predictions-ui-legacy-fields.test.tsx` protège volontairement l'interface contre la réapparition d'anciens champs xG/lambda et de probabilités du modèle local. **Garde de non-régression active**, même si elle contient le mot legacy.
- Les tests `legacy-auth-security` et `legacy-credential-cleanup` sont des garde-fous de sécurité/nettoyage des anciennes valeurs de navigateur. Leur nom ne prouve pas qu'ils sont inutiles.

Cette vérification est ciblée, pas un audit exhaustif de tous les fichiers. Aucun de ces éléments n'a été supprimé ou désactivé. Pour chaque autre candidat, compléter la recherche d'import, d'exécution, de workflow et de test avant de conclure.


## Addendum d'exécution — 14 décembre 2026, contrôle 12:03 UTC

- Le run #2731 / `49279389588` a progressé : sauvegarde HTML distante et préparation des commandes de rollback terminées avec succès.
- L'étape FTP ciblée (job `151617938232`, étape 39) est toujours `in_progress`. Les étapes de publication .htaccess et vérifications live/sitemap/hreflang ne sont pas encore exécutées.
- Le build, les tests, narrative guards, lint, typecheck, manifeste, allowlist et garde de conservation des archives sont réussis.
- Le pruning distant est conditionnellement exclu pour le push `[code-only]`; il ne doit pas être déclenché manuellement. Les suppressions statiques AR restent désactivées dans le workflow courant.
- Conclusion : **publication non confirmée**. Ne pas inspecter la nouvelle version comme déployée ni poursuivre l'audit visuel de production avant la fin du job et les vérifications live.
- La feuille de route a été réordonnée sur cette branche documentaire; PR #215 reste en brouillon et non fusionnée.


## Addendum de production vérifiée — 14 décembre 2026

Le run #2731 / `49279389588` est terminé en succès. FTP allowlist : 1 675 chemins confirmés, code 0, aucune suppression générale. `.htaccess` STOR direct réussi. Canonical 4/4; sitemap HTTP 200, 79 URL, 15/15 pages promotionnelles contrôlées, 0 erreur; allowlist AR 16/16. Le rollback n'a pas été invoqué. Les suppressions AR et le pruning distant ont été ignorés selon les conditions du workflow.

Contrôles HTTP publics échantillonnés : accueil FR/EN, tableaux BTTS/Over, combiné, VIP et promos AR ciblées en 200. Les routes promos arabes répondent avec `lang=ar` et `dir=rtl`. `/ar/` n'est pas une page publiée dans le sitemap; son 404 ne prouve donc pas une régression. L'ancienne route `/ar/bonus-888starz-btts221` reste en 200 et listée; examiner le doublon/canonical avant décision.

Le flux `predictions.json` est daté du 14-12-2026 02:15Z et `win-history.json` du 14-12-2026 02:24Z. La page VIP montre les plans avant l'historique; aucun paiement réel n'a été effectué.

Mesure navigateur de la homepage : placeholder puis 29 cartes visibles dans une fenêtre observée de 0 à 5 secondes. Le navigateur ne permettait pas de lire les API Performance/console; aucune mesure exacte en millisecondes n'est disponible. Cause isolée : MatchCenter attendait `Promise.all` entre le flux pronostics et l'historique. Correctif et test en PR #216, encore draft/non fusionnée.

**Anomalie SEO ouverte confirmée :** `/maintenance.html` répond 200, manque de meta description et ne contient que `robots=noarchive`; robots.txt autorise le crawl. Les pages `/predictions-archive/` et `/vip-admin/admin.html` ont respectivement `noindex,follow` et `noindex,nofollow`. Corriger la page maintenance sur une branche dédiée.


## Addendum — inventaire ciblé des scripts, 14 décembre 2026

Le dépôt main contient 66 éléments dans `scripts/` (dont un bytecode Python). Le workflow de déploiement ne lance pas `prune-archives.mjs`; il vérifie l'inventaire complet et bloque toute suppression d'archives. Le script `prune-archives.mjs` est non destructif et son test conserve 125 fichiers byte-identiques. Les anciennes mentions de rétention à 90 archives dans README/rapports sont obsolètes; README corrigé dans la branche documentaire.

Scripts actifs confirmés : `prune-arabic-nonpromo.mjs` (postbuild), `prepare-ar-match-popup-cleanup.mjs`, `prepare-stale-match-deletions.mjs` (plans FTP ciblés), `visual-audit-all-pages.mjs` (workflow visuel), `analyze_with_gemini.py` (alias de `enrich_predictions.py`). Les scripts `capture-lot2.py` et `verify-lot2-visual.py` sont historiques PR #165 et codent un chemin local et un port obsolètes; ils ne doivent pas être utilisés comme QA courante. Un `.pyc` est suivi par Git, mais aucune suppression n'a été effectuée. Aucun script n'a été supprimé sur la base de son nom seul.


## Addendum — SEO, promotions, VIP et revue visuelle (14 décembre)

- Cinq pages SEO protégées contrôlées en HTML public : HTTP 200, titles/descriptions/robots/canonicals/hreflang/H1 présents; aucun changement SEO fait.
- OpenSEO indique que Search Console et GA4 ne sont pas connectés; l'export GSC brut récent n'est pas disponible. Les chiffres 10 nov.–7 déc. sont historiques, donc pas de redirection ou réécriture basée uniquement sur ces chiffres.
- 18 URL promotionnelles du sitemap répondent HTTP 200, index/follow, titles/descriptions présents. Codes et liens affiliés des quatre partenaires préservés; liens marqués sponsored/nofollow. Date affichée 10 décembre.
- LineBet Sénégal/général et 888Starz bonus/tutoriel ont des canonicals/hreflang et intents distincts; aucune fusion/301 proposée sans GSC.
- VIP : ancre `#historique-vip` vérifiée, plans avant l'historique, données chargées sans erreur; aucun paiement réel.
- Audit visuel qualitatif à ~970×950 : aucun overflow, overlap, clipping ou image cassée; 390×844 et 1440×900 non testés dans le navigateur interactif. Workflow Playwright PR #216 encore en capture.
- Des `odds: null` existent dans le flux public et produisent N/A; d'autres matchs n'ont qu'un seul marché sélectionné. C'est une absence de données, pas une permission d'inventer.
- PR #216 et #217 : tests, guards, lint, TypeScript et build verts; captures visuelles encore en cours; non fusionnées/non déployées. PR #215 documentation prête pour revue, non fusionnée.


### Anomalie ouverte — source de l'historique VIP

Le composant `VipWinHistory.tsx` lit `/win-history.json` et filtre les victoires du registre principal, sans filtre de niveau VIP. Le Worker contient `vip_publications`, mais aucune route publique de lecture de cet historique n'a été trouvée; les routes exposées sont santé, demandes, crypto, synchronisation interne et administration. La section « Historique VIP » n'est donc pas alimentée par un flux VIP indépendant. Ne pas exposer les données privées du Worker. Décision à prendre avant modification : conserver le libellé en expliquant la source principale, ou publier un flux public séparé uniquement à partir des publications VIP explicitement approuvées et partageables.


## Addendum — export Search Console retrouvé dans le dépôt (10 nov.–7 déc. 2026)

Correction du checkpoint précédent : aucun export brut n'était trouvé dans Library, mais le fichier `bttspredict.com-Performance-on-Search-2026-12-09.xlsx` est suivi dans le dépôt. Les feuilles Pages/Requêtes ont été extraites. Pages prioritaires : `/ar/code-promo-melbet` 4 clics / 3 024 impressions / CTR 0,13 % / position 25,25; `/code-promo-linebet-senegal` 0/388/0 %/25,73; `/bonus-888starz` 0/299/0 %/22,73; `/en/code-promo-1xbet` 0/202/0 %/26,49. Requêtes arabes Melbet dominantes : 613 impressions sur `برومو كود melbet`, 375 sur `برومو كود ميلبيت`, 266 sur `الرمز الترويجي melbet`, 266 sur `رمز ترويجي melbet`, sans clics dans cet export. Période terminée le 7 décembre, donc avant le contenu revu le 10 décembre.

La refonte éditoriale transactionnelle est déjà visible en production sur les 18 routes échantillonnées (code, bénéfices confirmés, étapes, FAQ, termes officiels, liens affiliés). Pas de réécriture supplémentaire avant une nouvelle fenêtre GSC postérieure au 10 décembre. Écart de périmètre à conserver : cet export page-level compte 4 clics sur 11 pages promo; un rapport antérieur indiquait 6 clics/3 744 impressions. Ne pas fusionner les périmètres.


### Correction de l'observation sur GiftPopup
Le popup 1xBet n'est pas automatique au chargement : `GiftPopup.tsx` l'affiche seulement après un défilement au-delà de 30 %, l'exclut des pages VIP/promo et mémorise la fermeture pour la session (ou la journée sur la page Over 2.5 prioritaire). Il est clairement étiqueté comme publicité. Le rapport visuel l'a déclenché en scrollant; aucune correction requise.


### Mesure instrumentée — délai du premier pronostic
Playwright/Performance Navigation API sur production : 390×844 DCL 161–223 ms, Load 1 432 ms, 0 carte au DCL, première carte 11 721–11 794 ms; 1440×900 DCL 165 ms, Load 1 517 ms, 0 carte au DCL, première carte 11 851 ms. `predictions.json` répond en 53–59 ms et `win-history.json` en 94–99 ms. Aucun console error; aucun overflow (document 380 px/390, 1 430 px/1 440). Diagnostic : HTML initial vide, cartes ajoutées après hydratation client. L'attente Promise.all est secondaire; le réseau ne justifie pas 12 s. PR #216 injecte un seed de build dans l'état initial SSR et sépare l'historique; attendre ses mesures Playwright pour confirmer la correction.


### Responsive QA instrumentée
Accueil : 390×844, 29 cartes, colonne unique, carte 352 px, aucun overflow; 1440×900, deux colonnes, carte 574 px, aucun overflow. Promos AR 1xBet/Melbet/888Starz : 390 et 1440, HTTP 200, `lang=ar`, `dir=rtl`, aucun overflow. VIP : 390 et 1440, aucun overflow. Interaction hamburger non validée; les captures/mesures de layout ne valent pas validation de son clic.


### CI visuelle — coût et portée
Le workflow `visual-preview.yml` n'alimente pas `VISUAL_AUDIT_ROUTES`; le script capture donc toutes les 178 routes à 6 largeurs (1 068 captures), même pour une PR à un seul fichier. Les runs PR #216/#217 restent sur cette étape. Le précédent audit complet PR #214 avait déjà 1 068 captures sans échec. Optimisation proposée : route allowlist calculée depuis le diff et skip pour docs-only; non appliquée dans cette passe.
