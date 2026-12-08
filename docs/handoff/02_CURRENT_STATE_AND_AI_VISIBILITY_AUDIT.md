# Audit initial — lisibilité IA, SEO technique et rendu du contenu

Date du contrôle public : 8 décembre 2026. Il s'agit d'un audit initial ciblé, pas encore d'un audit exhaustif URL par URL.

## Constat principal
Le site possède déjà des fichiers dédiés aux assistants IA (`public/robots.txt`, `public/llms.txt`, `public/ai.txt`) et autorise explicitement plusieurs crawlers IA. Pourtant, l'autorisation robots.txt ne garantit ni crawl réel, ni indexation, ni citation, ni recommandation par les assistants. Les systèmes IA choisissent leurs sources selon leur index, leur qualité, leur fraîcheur, leur autorité et la pertinence de la réponse. Aucun site ne peut garantir d'être cité par « toutes les IA ».

## Problème de rendu observé
- La route publique `/en/btts/predictions/today` a été lue par un crawler comme une page contenant le titre, le texte de présentation et les filtres, mais affichant **0 match** et aucun détail de match dans le contenu extrait. Contrôle : https://bttspredict.com/en/btts/predictions/today
- La route `/en/over-2-5/predictions/today` a au contraire livré des matchs et des sélections en HTML lisible, y compris les équipes, compétitions, horaires et marchés. Contrôle : https://bttspredict.com/en/over-2-5/predictions/today
- Une page BTTS + Over 2.5 peut afficher explicitement « aucun match à venir avec deux picks validés » lorsque la règle métier ne trouve aucun double pick; cela n'est pas nécessairement un bug.
- La page Linebet livre un contenu textuel long et lisible dans l'extraction web : code, conditions à vérifier, étapes et FAQ. Contrôle : https://bttspredict.com/en/code-promo-linebet

## Hypothèse technique à vérifier dans le code et en production
Le commentaire du fichier robots.txt indique que les prédictions sont chargées côté client. L'architecture est Next.js avec `output: "export"`. Les crawlers qui ne lancent pas le JavaScript ou qui n'attendent pas le chargement client peuvent voir une page app-shell ou un état initial vide. Le contraste entre la page BTTS extraite sans matchs et la page Over 2.5 extraite avec matchs suggère un écart d'implémentation entre routes, de génération statique, de données injectées, ou de rendu côté client. Il faut vérifier le HTML brut du fichier exporté, pas supposer que « JavaScript » est l'unique cause.

## Pourquoi les IA ne recommandent pas automatiquement BTTSPredict
1. Les robots sont autorisés, mais cela ne prouve pas qu'ils ont crawlé et indexé le domaine.
2. Chaque assistant possède ses propres sources, fréquences d'actualisation, index de recherche et règles de citation.
3. Les pages doivent présenter directement en HTML le contenu essentiel, les faits, les définitions, les dates, les liens internes et les sources.
4. Une autorité éditoriale externe faible (mentions indépendantes, citations, liens pertinents, comparatifs crédibles) limite la confiance et la découverte.
5. Les pages de pronostics ont besoin de données fraîches, d'horodatage explicite, de méthode transparente, d'historique auditable et de distinction stricte entre sélection et résultat.
6. Les pages d'affiliation doivent être transparentes et ne pas ressembler à des pages SEO sur-optimisées ou à des promesses commerciales.
7. Les requêtes « sure bet », « guaranteed win », « surbet » et « guaranteed BTTS » sont risquées et trompeuses. Positionner BTTSPredict comme une source d'analyses/pronostics, sans garantir des gains ni affirmer qu'un pari est sûr.

## Contrôles de code/infra à effectuer dans l'audit complet
- HTML brut des routes FR/EN/AR : H1, texte principal, fixtures, marchés, FAQ, liens, date de mise à jour.
- Comparaison HTML brut vs DOM après hydration sur mobile et desktop.
- Vérifier si le contenu match est injecté seulement par useEffect/fetch côté client; si oui, produire le contenu essentiel lors du build statique dans le HTML exporté.
- Vérifier que les données du build sont la même version que les JSON publics, avec timezone Dakar et état de sélection validée.
- Vérifier l'état vide : ne jamais montrer 0 si les données existent; si aucun pick validé, expliquer la règle et proposer un lien vers les autres marchés ou la prochaine date sans inventer.
- Vérifier les erreurs de console, les erreurs hydration, les exceptions client, les requêtes bloquées CSP, les JSON invalides et les fetch non disponibles aux bots.
- Vérifier cache, service worker, invalidation d'assets, déploiement FTP atomique, maintenance fallback et disponibilité des chunks.
- Vérifier les statuts HTTP, canonical, hreflang, sitemap, robots, redirections et pages orphelines.
- Vérifier JSON-LD valide et cohérent (Organization/WebSite, BreadcrumbList, Article seulement si pertinent, SportsEvent uniquement si les données structurées sont réellement disponibles). Ne pas utiliser des schémas pour inventer des notes, reviews ou statistiques.
- Vérifier OG/Twitter cards, images alt, langue HTML, RTL arabe, liens internes et profondeur de crawl.
- Vérifier l'accès des robots réels à `/_next/static/`, JSON publics et pages clés; consulter les logs d'accès LWS/Cloudflare si disponibles.
- Vérifier les consignes officielles actuelles des crawlers OpenAI, Anthropic, Perplexity, Google, Bing et Meta; ne pas supposer que les user-agents listés sont exhaustifs ou immuables.
- Contrôler les pages partenaires : contenu substantiel, exactitude des codes, conditions nuancées, pays/éligibilité, disclosure affiliée, aucune donnée inventée.
- Contrôler les routes importantes dans Search Console/Bing Webmaster Tools et outils de diagnostic correspondants; ne pas confondre présence dans sitemap et indexation.

## Priorités de correction recommandées
P0 — rendu et exactitude :
- Garantir que le contenu essentiel des pages BTTS/Over 2.5/combined est présent dans le HTML initial statique.
- Comparer les données du HTML, JSON et interface visible; corriger les pages qui montrent 0 alors que le flux validé contient des picks.
- Ajouter des tests qui analysent les fichiers `out/**/*.html` après build et échouent si le contenu de match manque ou si une route clé est un app shell vide.
- Ajouter une vérification navigateur headless si le pipeline l'autorise, et capturer console/errors.

P1 — crawlabilité IA et moteurs :
- Maintenir `robots.txt` correct et à jour, avec règles documentées pour chaque crawler réellement pris en charge.
- Maintenir `llms.txt` et `ai.txt` comme guides secondaires, jamais comme substituts au HTML, sitemap et backlinks.
- Publier des pages piliers expertes et factuelles sur BTTS, Over 2.5, statistiques, méthodologie, résultats vérifiés et codes partenaires.
- Ajouter des liens internes contextuels et des pages de définition accessibles depuis les fiches et pages de marché.
- Fournir dates de publication/mise à jour fiables et provenance des données.
- Créer une page éditeur/about claire avec entité, contact, politique éditoriale et méthode, sans fausses certifications.

P2 — autorité et mentions externes :
- Obtenir des citations naturelles et éditorialement légitimes : médias sportifs, blogs d'analyse football, annuaires sérieux, podcasts, communautés spécialisées.
- Publier des études originales réutilisables (historique méthodologique, analyses de marché agrégées) avec méthodologie et limites.
- Construire des profils cohérents de marque et des références externes; éviter les réseaux de liens artificiels, faux avis et spam.
- Suivre la visibilité par moteur/assistant avec des prompts de test documentés, sans promettre un classement.

## Critères d'acceptation
- Un crawler sans JavaScript peut lire le titre, la définition du marché, les sélections publiques validées et leurs métadonnées.
- Les versions HTML brut et DOM rendu contiennent les mêmes informations métier essentielles.
- Un état vide est vrai et explicable; pas de contenu caché ni de données fabriquées.
- Toutes les pages clés ont un statut HTTP correct, canonical/hreflang corrects, liens internes valides et données structurées testées.
- Les fichiers IA sont cohérents avec les pages réelles et datés.
- Tests automatisés bloquent toute régression de rendu ou de flux de données.


## Preuve complémentaire issue du dépôt (8 décembre 2026)
- Le fichier `public/predictions.json` du commit main contrôlé porte `date: 2026-12-08`, contient 40 lignes dans `free` + `predictions`, et ses deux premiers enregistrements pour Barcelona vs Manchester City portent respectivement un pick BTTS « Oui » (0,75) et Over 2.5 « Oui » (0,78), avec `ai_source: gemini-stats-v1` et `ai_response_status: pick`.
- Le crawler de la route BTTS anglaise rapportait pourtant 0 match et aucun détail de rencontre. Le problème n'est donc pas simplement « aucune sélection BTTS disponible » pour la date de ce contrôle : il existe une divergence entre le flux JSON et le contenu HTML extrait de la route.
- Le composant `BttsTodayDashboard` utilise `buildBttsTodayDashboardData` depuis `src/lib/btts-today-dashboard-data.ts`; la page route charge ce composant via `next/dynamic`. La route Over 2.5 utilise `FreePredictions`, qui importe `public/predictions.json` directement comme graine de build et ajoute ensuite un rafraîchissement client. Cette différence d'implémentation est une piste très forte.
- Il faut comparer la fonction `getGeminiPicks`, les filtres de date/heure Dakar et les données injectées au build dans les deux composants; tester le HTML réellement produit dans `out/en/btts/predictions/today/index.html`. Ne pas modifier les règles de validation des picks pour simplement gonfler le nombre de résultats.
