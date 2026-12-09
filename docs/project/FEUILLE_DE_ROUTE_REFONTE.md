# Feuille de route de refonte — BTTSPredict

**Document de référence opérationnel.** À consulter avant chaque phase, chaque lot et chaque reprise de travail.
**Dernière mise à jour :** 2026-12-09 (UTC)
**Dépôt :** `prophete221/bttspredict`
**Production :** `https://bttspredict.com`

## 1. Objectif

Faire de BTTSPredict une plateforme internationale premium d'analyse et de pronostics football, mobile-first, fiable et commercialement efficace. La refonte doit améliorer l'expérience, la compréhension des marchés, la confiance, les inscriptions partenaires et les ventes VIP sans dégrader les données, les calculs, les fonctionnalités ni le référencement existant.

## 2. Identité et décisions approuvées

- Marque unique : **BTTSPredict**.
- Conserver les formulations protégées : **« Plateforme N°1 Mondiale »** et **« BTTS & Over 2.5 Master »**.
- VISION221 est exclusivement le code promotionnel LINEBET, jamais le nom de la plateforme.
- Direction visuelle de référence déjà documentée dans `docs/design/BTTSPREDICT_DESIGN_SYSTEM.md` et dans le rapport « Glacier Data » du 8 décembre : base midnight/navy, surfaces sobres, accent bleu glacier, lavande froide pour le marché Over 2.5 et l'univers VIP, forte lisibilité, effets discrets. Ne pas réintroduire les anciens verts bookmaker, néons, or jackpot ou effets 3D bruyants.
- Navigation mobile : exactement trois entrées **ACCUEIL / PRONOSTICS / VIP**, avec équivalents localisés FR/EN/AR.
- Langues : français, anglais et arabe. L'arabe doit être réellement RTL (direction, alignements, espacements logiques, navigation).
- Expérience mobile prioritaire, notamment Android et largeurs étroites.
- Priorité commerciale partenaires : LINEBET et 1xBet, puis MelBet et 888Starz. Ne retirer aucun partenaire secondaire.

### Codes partenaires exacts

| Partenaire | Code exact | Priorité |
|---|---|---|
| LINEBET | `VISION221` | Principale |
| 1xBet | `vipbtts` | Principale |
| MelBet | `Bttswin` | Secondaire |
| 888Starz | `btts221` | Secondaire |

Préserver les URLs affiliées, paramètres, identifiants et mécanismes d'attribution existants. Ne jamais inventer de conditions, montants, dépôts minimums, free spins, rollover, moyens de paiement ou éligibilité.

## 3. État initial vérifié au 9 décembre 2026

### Git et production

- Branche par défaut : `main`.
- HEAD `main` observé : `ba69fcef9f5525007f2f09c5ffaf4e13222ca96c`.
- Dernier commit : correctif de l'ancre `#historique-vip` (PR #173).
- PR #173 fusionnée le 9 décembre. Workflow FTP LWS du commit `ba69fcef...` : exécution push #48400416506 réussie; exécution planifiée #48409845507 également réussie.
- PR #167 « Move Match Center below predictions » est encore ouverte; ne pas l'absorber dans la refonte sans revue et décision séparées.
- Branche d'audit concurrentiel `audit/seo-concurrents-2026-12-10`, commit `8fdbe923...`, reste séparée de `main`. Son rapport a été relu : base documentaire utile, mais plusieurs conclusions doivent être corrigées avant d'en tirer des actions (API de recherche ≠ positions Google, faux positif `rel=sponsored`, seuil de mots arbitraire, etc.).
- PR #165 « Glacier Data » est marquée fusionnée par l'API GitHub au 8 décembre; son HEAD est un ancêtre de `main`. Le rapport de cette livraison contient toutefois une phrase finale contradictoire indiquant qu'elle n'aurait pas été fusionnée. La feuille de route retient l'état GitHub vérifié et demande de corriger la traçabilité documentaire.
- Le rapport « Glacier Data » déclare 859 tests Vitest réussis, TypeScript, ESLint et build réussis, 0 débordement sur 10 largeurs × 4 routes, et contrôles SEO postbuild stables. Ce sont des résultats consignés dans le rapport de livraison, pas des tests réexécutés pendant le présent audit.
- Le workflow FTP récent est réussi, mais il ne prouve pas à lui seul que chaque détail visuel a été vérifié sur un vrai téléphone Android.

### Livraisons déjà présentes à préserver

- Refonte « Glacier Data » : `src/app/art-2026.css`, `PredictionCardV2.tsx`, familles Accueil/BTTS/Over 2.5/match/VIP/statistiques/historique et RTL selon le rapport du 8 décembre.
- Correctif de l'ancre VIP `#historique-vip` : offres/plans en premier, historique tout en bas; ne jamais déplacer l'historique au-dessus des offres. Le défilement a un correctif post-hydratation, mais son comportement visuel sur téléphone réel reste à confirmer par test utilisateur.
- Les captures avant/après de la livraison « Glacier Data » sont dans `docs/project/reports/preuves-refonte-artistique-2026-12-08/`.

### Anomalies et réserves déjà connues

- Page `/code-promo-linebet-senegal` : la route publique redirige actuellement vers `/code-promo-linebet`, malgré des fichiers dédiés dans le dépôt. Le contenu dédié contient des affirmations sur inscription et moyens de paiement à vérifier auprès de sources officielles avant toute remise en ligne.
- Audit concurrentiel : résultats SERP via API ne doivent pas être décrits comme positions Google mesurées; Bing a été écarté car dégradé; attribut `rel=sponsored` déjà présent dans les snapshots contrôlés LineBet/1xBet; ne pas imposer 3 500 mots/page.
- Des problèmes SEO plus anciens (routes AR, hreflang, sitemap, redirections HTTP/WWW, liens internes, données structurées) ont été rapportés; leur état actuel doit être vérifié avant correction.
- Les cinq pages suivantes sont protégées : `/en/btts-and-over-2-5-predictions-today`, `/en`, `/en/over-2-5/predictions/today`, `/`, `/en/ai-correct-score-predictions`. Aucun changement d'URL, canonical, redirection, title, H1 principal ou contenu performant sans analyse et approbation spécifiques.

## 4. Phases et critères d'acceptation

Les statuts ne sont modifiés qu'après vérification. « Implémenté » ne signifie pas automatiquement « vérifié en production ».

| Phase | Périmètre | Statut au 09-12 |
|---|---|---|
| 0 | Audit, sauvegarde, inventaire, état Git/production, protection SEO | **En cours** |
| 1 | Direction artistique et design system | **Implémenté dans main selon PR #165; vérification de production à compléter** |
| 2 | Navigation, composants partagés, responsive, accessibilité | **Partiellement implémenté; audit du code actuel requis** |
| 3 | Accueil, BTTS, Over 2.5, match, statistiques, historique | **Refonte majeure présente; recette fonctionnelle complète à faire** |
| 4 | Pages promotionnelles et parcours d'inscription | **À auditer; priorité commerciale élevée** |
| 5 | FR / EN / AR, parité et RTL | **Socle existant et contrôles rapportés; audit route par route à faire** |
| 6 | VIP, abonnements, paiement et conversion | **Refonte visuelle et ancre VIP livrées; audit transactionnel/sécurité à faire** |
| 7 | SEO technique, contenu et visibilité | **Audit concurrentiel disponible mais à corriger; audit GSC/live requis** |
| 8 | Tests de non-régression, mobile réel, performance et recette | **À compléter** |
| 9 | Fusion et déploiement | **À chaque lot : autorisation explicite obligatoire; aucun déploiement global autorisé par ce document** |

### Phase 0 — Audit et sécurisation

Avant tout développement :
1. Relever le HEAD de `main`, branches actives, PR ouvertes, workflows et état de déploiement.
2. Vérifier la sauvegarde et la possibilité de revenir au commit stable.
3. Cartographier routes, pages, composants, données, APIs, authentification, VIP, paiements, affiliations, tests et scripts de build/déploiement.
4. Vérifier l'état live des pages prioritaires, codes promo, redirections, canonicals, robots, sitemap, hreflang et liens internes.
5. Examiner les données Search Console par requête, page, pays et langue avant toute décision SEO.
6. Classer les constats : fait vérifié, hypothèse, risque, recommandation, décision attendue.
7. Mettre à jour le journal et cette feuille de route avant de commencer une modification applicative.

**Acceptation :** état de référence daté, inventaire et liste de risques documentés, aucune zone sensible modifiée.

### Phase 1 — Design system

- Utiliser « Glacier Data » comme référence actuelle; ne pas repartir d'une nouvelle direction sans décision du propriétaire.
- Contrôler les tokens, contrastes AA, typographies, grilles, cartes, états vides/chargement/erreur, focus clavier et reduced-motion.
- Contrôler cohérence des couleurs par marché : BTTS bleu glacier; Over 2.5 lavande; états de résultat avec libellé et couleur.
- Éliminer les styles morts uniquement dans un lot séparé, après preuve d'absence d'usage et tests.
- Ne pas ajouter de gradients, halos, effets 3D ou décorations au détriment de la lisibilité.

**Acceptation :** tokens centralisés, composants cohérents, aucun contraste insuffisant, aucune régression fonctionnelle.

### Phase 2 — Navigation et composants partagés

- Vérifier les trois onglets mobiles ACCUEIL / PRONOSTICS / VIP et leurs routes localisées.
- Vérifier navigation desktop, footer, menus, dialogues, boutons, formulaires, états d'erreur.
- Cibles tactiles au moins 44 px; aucun débordement horizontal; focus visible et ordre clavier correct.
- Tester FR/EN/AR et RTL sur les composants partagés.

**Acceptation :** navigation stable sur les largeurs 320, 360, 375, 390, 412, 430, 768, 1024, 1280 et 1440 px; aucune route cassée.

### Phase 3 — Pages principales

- Accueil : hiérarchie claire, matchs importants, accès direct aux pronostics, confiance et navigation.
- BTTS / Over 2.5 : cartes lisibles, filtres tactiles, marchés et probabilités expliqués, fraîcheur/source visibles.
- Match : analyse, forme, statistiques, marchés et scores; aucune donnée inventée.
- Statistiques / historique / résultats : états vérifiés, filtres et cohérence des résultats.
- Préserver le pipeline de données, calculs, filtres, mapping de marchés, scores estimés et historique.

**Acceptation :** tests de contrat des données, routes et métadonnées inchangées sauf approbation; captures réelles avant/après.

### Phase 4 — Pages promotionnelles

Priorité transactionnelle : « code promo / bonus / inscription », distincte des pages pronostics.

Pour chaque partenaire :
1. Code exact et destination affiliée existante.
2. Offre réellement confirmée et date de vérification clairement distincte de la date de mise à jour éditoriale.
3. Procédure d'inscription et d'activation vérifiée.
4. Conditions disponibles, sans supposition.
5. CTA clair, copie du code et dépannage si refus.
6. Tracking mesurable sans prétendre connaître les inscriptions si le partenaire ne confirme pas.

Priorité LINEBET et 1xBet, puis MelBet et 888Starz. Corriger l'anomalie de la route LineBet Sénégal seulement après vérification officielle de chaque affirmation et validation du contenu final.

**Acceptation :** aucun lien affilié perdu, aucun code altéré, aucun bonus ou moyen de paiement inventé, CTA fonctionnels et événements de clic contrôlés.

### Phase 5 — Internationalisation

- Vérifier parité de contenu et de métadonnées FR/EN/AR.
- Vérifier `lang`, `dir`, hreflang, canonical et sitemap sur les routes éligibles.
- RTL complet : alignement, marges logiques, icônes directionnelles, formulaires, navigation et cartes.
- Ne pas créer des pages pays en série sans preuve GSC, contenu réellement local et disponibilité légale/commerciale vérifiée.

**Acceptation :** matrice de routes par langue, aucune traduction manquante critique, aucun hreflang/canonical contradictoire.

### Phase 6 — VIP et monétisation

- Respecter impérativement l'ordre : plans/offres d'abord, historique VIP tout en bas.
- Conserver l'ancre d'accueil `#historique-vip` et le défilement vers la section.
- Auditer les plans, accès, trial Discovery 7 jours, checkout, confirmation, activation, historique, compte et parcours d'assistance.
- Binance/crypto et Telegram uniquement selon les mécanismes réellement présents et validés; ne pas annoncer de paiement automatique si la vérification est manuelle.
- Protéger Firebase/Auth, entitlements, vérification serveur, D1, migrations, API, secrets et automatisations.
- Ne jamais afficher un statut VIP avant confirmation fiable du paiement.

**Acceptation :** tests des états paiement (réussi, échoué, en attente, doublon), contrôle d'accès serveur, historique cohérent et aucun secret exposé.

### Phase 7 — SEO et acquisition

- Examiner Search Console : requêtes, clics, impressions, CTR, position, pays, pages, périodes comparables.
- Préserver les mots-clés utiles (« fiable », « surebet », « meilleur pronostic ») lorsqu'ils correspondent à l'intention et sont justifiables.
- Distinguer SERP API de positions Google réellement mesurées.
- Corriger les erreurs 404/403, sitemap, hreflang, canonical, redirections et liens cassés après vérification live.
- Vérifier `rel=sponsored` sur toutes les destinations affiliées; ne pas proposer de correction déjà en place.
- Ajouter données structurées utiles (ex. BreadcrumbList) sans promesse de hausse de ranking.
- Écrire pour satisfaire l'intention, pas pour atteindre un nombre de mots arbitraire.

**Acceptation :** rapport avant/après basé sur données réelles, liste de pages touchées, validation des canonicals/URLs et contrôle des pages protégées.

### Phase 8 — Recette complète

- TypeScript, ESLint, Vitest, tests Python, build export/production.
- Tests de liens, routes, métadonnées, données, affiliations, formulaires, authentification et paiements.
- Playwright sur les 10 largeurs cibles, 4 familles principales au minimum, console sans erreur et sans overflow.
- Captures avant/après et preview vérifiable.
- Test utilisateur sur téléphone Android réel lorsque l'interaction tactile ou le comportement navigateur est important.
- Toute suite non exécutée doit être explicitement marquée « non exécutée ».

**Acceptation :** résultats exacts et reproductibles, aucune régression P0/P1, rapport de recette complet.

### Phase 9 — Livraison

- Branche dédiée issue du `main` vérifié au début du lot.
- Petits commits et PR draft, diff relu fichier par fichier.
- Vérifier les workflows et les artefacts; ne pas assimiler un succès PR à un déploiement production.
- Fusion et déploiement FTP LWS uniquement après autorisation explicite.
- Après déploiement : vérifier le commit servi, routes critiques, pages promo, VIP, SEO et logs disponibles.
- Prévoir rollback vers le commit de production précédent.

**Mise à jour d'autorisation (2026-12-09) :** le propriétaire a explicitement demandé de terminer la refonte, tester et déployer. Fusion et déploiement de BTTSPredict sont donc autorisés pour les lots de refonte validés; cette autorisation ne concerne jamais `prophetebeta` / `bttsbet.online`.

## 5. Règles de travail obligatoires à chaque étape

1. Lire cette feuille de route et le dernier journal avant d'agir.
2. Relever HEAD, branche, PR ouvertes et état du workflow.
3. Définir le périmètre, fichiers touchés, risques et critères d'acceptation.
4. Ne travailler que sur une branche dédiée; jamais de commit direct sur `main`.
5. Ne jamais mélanger BTTSPredict avec `prophete221/prophetebeta` ou `bttsbet.online`.
6. Ne modifier aucune donnée de pronostic, logique métier, authentification, paiement, affiliation ou ressource de production sans autorisation spécifique.
7. Ne supprimer aucune route, donnée, page, contenu ou test sans justification documentée et validation.
8. Après le lot : exécuter les tests pertinents, lire le diff, vérifier les fichiers, consigner les SHA exacts et mettre à jour le journal.
9. Distinguer explicitement : vérifié dans le dépôt, vérifié en preview, vérifié en production, déclaré par un collaborateur, non vérifié.
10. Si une information manque ou si le périmètre touche une zone protégée, arrêter et demander une décision plutôt que deviner.
11. Ne jamais prétendre qu'un test, une vérification mobile, une fusion ou un déploiement a eu lieu sans preuve.

## 6. Journal des mises à jour de cette feuille de route

### 2026-12-09 — Création de la feuille de route opérationnelle

- **Base Git vérifiée :** `main` à `ba69fcef9f5525007f2f09c5ffaf4e13222ca96c`.
- **Branche documentaire prévue :** `docs/roadmap-refonte-suivi-2026-12-09`.
- **Constats :** PR #173 fusionnée; workflow FTP push #48400416506 réussi; PR #165 signalée fusionnée par l'API GitHub et son HEAD est ancêtre de main; PR #167 toujours ouverte; audit concurrentiel sur une branche distincte.
- **Limites :** aucun audit exhaustif de toutes les routes live, aucun test sur appareil Android réel, aucun test applicatif relancé pendant la création du document.
- **Changements applicatifs :** aucun.
- **Fusion/déploiement de la présente feuille de route :** non autorisés.


### 2026-12-09 — Complément d'audit public en production

- **Accueil `/` :** page accessible. Les slogans protégés apparaissent dans le rendu public; navigation principale, accès pronostics, historique et VIP visibles. Le contenu extrait indique le bottom nav avec ACCUEIL / PRONOSTICS / Historique / VIP dans les liens finaux, tandis que la demande de référence impose trois onglets ACCUEIL / PRONOSTICS / VIP; vérifier le DOM/CSS mobile réel avant de conclure sur le nombre d'onglets visibles.
- **VIP `/vip` :** les formules sont avant « Historique VIP ». La page affiche actuellement un essai gratuit de **72 heures**, et non 7 jours, ainsi que des abonnements de 30 jours. Toute communication « Discovery 7 jours » doit rester suspendue tant que l'offre commerciale active n'est pas confirmée. L'historique apparaît après les formules et le parcours.
- **LineBet Sénégal :** le GET public de `/code-promo-linebet-senegal` redirige vers `/code-promo-linebet`. L'anomalie de route reste ouverte. La page générique affiche VISION221 et des bonus annoncés jusqu'à 300 %, cashback et bonus hebdomadaires, en précisant que l'éligibilité et les conditions doivent être vérifiées chez l'opérateur. Ne pas réintroduire des affirmations locales sur les moyens de paiement ou les modes d'inscription sans preuve officielle.
- **Limites :** extraction de pages publiques par navigateur, pas test sur appareil Android réel, pas vérification de compte bookmaker ni de disponibilité géographique, pas test du fonctionnement réel du checkout ou du scroll d'ancre.
- **Conséquence sur les phases :** Phase 2 reste partiellement implémentée; la conformité exacte du bottom nav doit être vérifiée sur viewport mobile. Phase 4 garde la route LineBet Sénégal comme anomalie prioritaire. Phase 6 confirme seulement l'ordre des sections et le texte de l'offre publique actuelle; le comportement interactif et la vérité commerciale restent à auditer.
- **Sources publiques consultées :** accueil `https://bttspredict.com/`, VIP `https://bttspredict.com/vip`, route LineBet Sénégal `https://bttspredict.com/code-promo-linebet-senegal`.


### 2026-12-09 — Audit GSC, navigation et déploiement VIP

- **GSC, 28 derniers jours :** 2 445 clics, 20 963 impressions, CTR global 11,66 %, position moyenne 15,4. Mobile : 2 243 clics / 15 963 impressions / CTR 14,05 % / position 11,98. Desktop : 174 / 4 743 / CTR 3,67 % / position 26,76. Ces écarts sont descriptifs; ils ne prouvent pas à eux seuls un défaut responsive.
- **Pages EN qui portent l'acquisition :**
  - `/en/btts-and-over-2-5-predictions-today` : 1 030 clics, 4 583 impressions, CTR 22,47 %, position 5,24.
  - `/en` : 591 clics, 6 071 impressions, CTR 9,73 %, position 18,01.
  - `/en/over-2-5/predictions/today` : 453 clics, 3 742 impressions, CTR 12,11 %, position 9,78.
  - Le mot-clé « sure btts and over 2.5 today » conserve une forte visibilité sur la page combinée; ne pas modifier son intention ni ses mots-clés sans nouvelle analyse.
- **Pages promotionnelles à travailler en priorité selon GSC :**
  - `/ar/code-promo-melbet` : 2 843 impressions, 4 clics, CTR 0,14 %, position 25,64.
  - `/code-promo-linebet-senegal` : 374 impressions, 0 clic, position 25,98; redirection vers la page LineBet internationale conservée en attente de mesure post-déploiement.
  - `/bonus-888starz` : 292 impressions, 0 clic, position 22,62.
  - `/en/code-promo-1xbet` : 202 impressions, 0 clic, position 26,49.
  - Les requêtes Melbet arabes portent l'essentiel de la demande promo; conserver « برومو كود », « الرمز الترويجي » et le code exact Bttswin sans promettre de pari gratuit.
- **PR #167 — Match Center sous le flux de pronostics :** revue du diff terminée; un seul composant touché, aucun changement de données ou SEO. Tests, lint, typecheck, export statique et preview Vercel réussis (workflow #2083). PR toujours ouverte, fusion autorisée après validation finale.
- **PR #174 — navigation mobile :** retour aux trois onglets ACCUEIL / PRONOSTICS / VIP; l'historique reste accessible via les liens existants et n'est pas supprimé. Tests, lint, typecheck et export statique réussis (workflow #2116); preview Vercel réussie. PR toujours ouverte.
- **PR #175 — exactitude des pages promo :** retrait des mentions non vérifiées de Mobile Money, Orange Money, Wave, MTN, pays africains et free spins; codes, URL, canoniques, hreflang et intention transactionnelle préservés. CI du dernier SHA `0eddad182b6461d1e6812c87086fbf8b5bcda19f` en attente; ne pas fusionner avant succès complet.
- **Worker VIP Cloudflare :** nouveau déploiement de `bttspredict-vip-production-api` effectué le 9 décembre, version de déploiement `73449bc9-3efa-4b62-9a90-de2312ae9b57`. Ajout de `UI_ORIGIN_WWW=https://www.bttspredict.com`; quatre liaisons secrètes et liaison D1 conservées; `VIP_PUBLICATION_POLICY=paused-trilingual-required` conservée (aucune activation automatique); cron `0 * * * *` inchangé.
- **D1 :** le schéma de `vip_crypto_orders` correspondait déjà à la migration 0012, mais son registre ne contenait que 0011. L'entrée `0012_vip_crypto_email_delivery.sql` a été ajoutée au registre après vérification du schéma, afin d'éviter de rejouer une migration qui reconstruit la table et pourrait écraser les e-mails.
- **État de production du site :** aucun merge des PR #167, #174 ou #175 à cette étape; aucun nouveau déploiement FTP LWS du site. Le Worker VIP est déployé. La vérification sur appareil Android réel, le checkout réel et le scroll tactile de l'ancre VIP restent non exécutés.
- **Suite obligatoire :** attendre le CI complet de la dernière tête PR #175, fusionner les lots validés, vérifier chaque workflow FTP LWS, puis contrôler en production les routes, la navigation mobile, les pages promo, VIP, sitemap/canonicals et les liens affiliés.


### 2026-12-09 — Fusion des lots UX et lancement de la livraison production

- **PR #167 fusionnée** : commit `883caf97384257115d2d03790deceb5b81bdb70a`. Le Match Center et son lien méthodologie sont déplacés sous le flux de pronostics; aucun fichier de données ni metadata SEO touché. CI précédent vert : tests, lint, typecheck, build statique; preview Vercel verte.
- **PR #174 fusionnée** : commit `f088a2ae3542306e01316eb0d0b5e6fcb75908ad`. Navigation mobile à exactement trois onglets ACCUEIL / PRONOSTICS / VIP; page et ancre d'historique conservées. CI vert : tests, lint, typecheck, build statique; preview Vercel verte.
- **Workflow de livraison site** : run `48418119662` / #2119 sur le commit de fusion #174 en cours. Régression/tests en cours; build statique, transfert FTP LWS, vérifications live des routes/sitemap/canonicals et purge contrôlée restent à confirmer. Les étapes de rafraîchissement des pronostics et de synchronisation des candidats VIP sont explicitement ignorées dans ce run.
- **PR #175** : fermée sans fusion car sa base était devenue obsolète après les fusions UX. Remplacée par **PR #176**, branche `fix/promo-claims-final-2026-12-09`, basée sur le nouveau main `f088a2ae...`; 13 fichiers repris. CI run `48418410312` en cours. Preview Vercel échoue uniquement sur `build-rate-limit` du compte; cela ne remplace pas le build statique GitHub Actions.
- **Main vérifié par relecture source** : `BottomNavigation.tsx` ne contient plus d'entrée `history`; `LocalizedCombinedPredictionsClient.tsx` place le bloc MATCH CENTER après `FreePredictions`.
- **Aucun test Android physique** ni checkout bookmaker réel effectué. Après FTP, vérifier la production sur les routes critiques, l'ordre VIP et l'ancre `#historique-vip`; le statut du workflow ne remplace pas ces contrôles.


### 2026-12-09 — Sécurité de configuration VIP et état des workflows

- **Écart de configuration VIP corrigé dans PR #176 :** `workers/vip-api/wrangler.jsonc` indiquait `verified-auto-v1` alors que la politique réellement active dans Cloudflare était `paused-trilingual-required`. La configuration dépôt est alignée sur la pause réelle et un test empêche sa réactivation accidentelle. Le code d'activation `verified-auto-v1` reste une garde explicite, non activée.
- **Worker en production :** la liaison `UI_ORIGIN_WWW` est active; les secrets et la liaison D1 ont été conservés; la politique reste en pause. Aucun essai de paiement réel ni test de notification Telegram n'a été effectué.
- **PR #176** compte maintenant 15 fichiers modifiés et 17 commits. Le run #2122 valide le dernier SHA `23b4ec68c1e6f4c2dd669d949bc2fe473ddb4533`; tests et lint du run précédent #2121 sont verts, build statique précédent vert; le run #2122 est en cours après les changements de configuration et le test VIP. Preview Vercel bloquée par la limite de builds du compte, sans échec de code établi.
- **Livraison site #2119** : tests, tests Python, lint, typecheck et build statique tous verts. Le préflight FTP LWS (étape 40, sauvegarde/état sûr/plan) est encore en cours; aucun transfert FTP ni vérification live n'est confirmé à cette heure. Les étapes de données, publication VIP et commit data sont ignorées; la protection des archives a réussi.


### 2026-12-09 — Dernière validation du lot promo/VIP

- **PR #176 — CI finale verte** sur le SHA `23b4ec68c1e6f4c2dd669d949bc2fe473ddb4533` : tests Vitest, garde narrative, lint, TypeScript et export statique réussis. Les étapes de collecte ESPN/Gemini et génération VIP privée sont ignorées, conformément au mode code-only.
- **Preview Vercel** : échec explicite `build-rate-limit` (limite de builds du compte). Ce n'est pas un échec de tests ni de build statique; le contrôle de livraison production reste GitHub Actions → FTP LWS.
- **Run production #2119** : tests, lint, typecheck, build statique, manifeste et allowlist réussis. Sauvegarde des pages HTML et préparation rollback encore en cours; FTP upload et contrôles live pas encore commencés. Ne pas déclarer le déploiement terminé avant la réussite du run et des vérifications live.


### 2026-12-09 — Contrôle IndexNow

- Le run de déploiement précédent `48400416506` a montré HTTP 403 sur les deux endpoints IndexNow/Bing (`UserForbiddedToAccessSite`) alors que le script quittait avec le code 0. La clé existe dans `public/` et le manifeste, mais n'était pas forcée dans l'allowlist de transfert si elle était inchangée; l'accessibilité réelle n'était pas vérifiée.
- **PR #177** corrige ce faux positif : le fichier de clé est explicitement téléversé et protégé du nettoyage à chaque déploiement; le script vérifie son URL publique et son contenu avant soumission, puis retourne un code non nul si aucun endpoint n'accepte la requête. L'étape du workflow est déjà `continue-on-error`, donc un refus Bing sera visible sans annuler le déploiement du site.
- CI PR #177 en cours; ne pas fusionner avant tests, lint, typecheck et build statique verts.


### 2026-12-09 — Correctif IndexNow fusionné

- **PR #177 fusionnée** : commit `5275277d008f9f3c776f49fde5e69100ec6f9f10`, avec marqueur `[code-only]`.
- CI complète verte sur le dernier SHA : tests, test narratif, lint, typecheck et build statique; validation ESPN/Gemini ignorée; aucun job de déploiement lancé depuis la PR.
- Le fichier IndexNow est désormais forcé dans les uploads racine, protégé du nettoyage; le script vérifie son URL/contenu avant soumission et signale un refus API en échec non bloquant.
- Le run de production de la fusion #177 doit attendre les déploiements déjà sérialisés (#2119 puis #2123). Vérifier ensuite que la clé est accessible et que l'IndexNow est accepté; sinon conserver l'avertissement et traiter la vérification Bing séparément.
