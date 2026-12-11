# Feuille de route GLM — Direction artistique LiveScoresWebApp pour BTTSPredict

**Mission complète :** [MISSION_GLM_LIVESCORES_ART_DIRECTION.md](./MISSION_GLM_LIVESCORES_ART_DIRECTION.md)  
**Référence :** https://github.com/raul0073/LiveScoresWebApp  
**Statut initial :** préparée — GLM doit confirmer la prise en charge et l'arrêt de ses autres tâches.

## Principe non négociable
Réutiliser uniquement les principes visuels observables de LiveScoresWebApp. BTTSPredict garde ses propres pages, titres, textes, routes, liens, fonctionnalités, données, intégrations, identité et SEO. Aucun changement fonctionnel ou éditorial.

## État Git connu au moment de la préparation
- Dépôt : `prophete221/bttspredict`.
- `main` observé : `e2be4988c9287a04314aa9714d342c1776663aac`.
- PR #186 : **fermée et fusionnée** le 11 décembre 2026, commit de merge `e2be4988c9287a04314aa9714d342c1776663aac`. Les travaux précédents sur les cartes Score exact et le hero sont donc déjà intégrés à `main`. Ils ne doivent pas être considérés comme non fusionnés ni réécrits aveuglément. GLM doit les auditer visuellement par rapport à la nouvelle référence.
- Branche documentaire créée : `docs/glm-livescores-art-direction-2026-12-11`.
- Aucun fichier applicatif modifié par la préparation de cette mission.
- Aucun message direct n'a été envoyé à GLM depuis ChatGPT ; le propriétaire doit lui transmettre le texte de lancement.

## Phases et statut

| Phase | Travail | Statut |
|---|---|---|
| 0 | Arrêt propre des autres tâches GLM, sauvegarde et rapport d'état | À faire par GLM |
| 1 | Étude factuelle de LiveScoresWebApp et captures de référence | À faire |
| 2 | Audit des composants/styles/pages BTTSPredict et inventaire de non-régression | À faire |
| 3 | Design system proposé + captures accueil et pronostics | À faire |
| 4 | Validation explicite du propriétaire avant toute implémentation | En attente |
| 5 | Application visuelle progressive après validation | Bloquée jusqu'à validation |
| 6 | QA FR/EN/AR/RTL, multi-viewport, tests et comparaison intégrale | À faire après implémentation |
| 7 | Rapport final ; merge/déploiement uniquement après autorisation distincte | À faire |

## Garde-fous permanents
- Aucun changement de titres, H1, textes, libellés ou contenus.
- Aucun changement de routes, URLs, redirections, liens ou destinations.
- Aucune suppression, création ou réorganisation fonctionnelle de blocs/pages.
- Aucune modification d'API, schémas, données, calculs, pronostics, cotes, marchés, historiques, VIP, paiements ou intégrations.
- Aucune modification SEO : metadata, canonical, hreflang, JSON-LD, sitemap, robots, signaux et cinq pages protégées.
- FR/EN/AR et RTL doivent rester corrects.
- Branche dédiée issue du `main` actuel ; aucun travail sur `main`.
- Aucun merge, push de publication ou déploiement FTP/LWS sans autorisation explicite.
- Ne jamais effacer le travail non commité de GLM pour changer de tâche.
- Toute incertitude, échec de test ou modification hors périmètre déclenche un arrêt et un rapport.

## Critères de validation
- La direction artistique de LiveScoresWebApp est clairement reconnaissable dans les choix visuels, sans reprendre son identité.
- BTTSPredict reste identifiable et toutes ses fonctions/contenus restent inchangés.
- Captures avant/après et tests réels post-hydratation fournis.
- Aucune régression de texte, route, lien, fonctionnalité, donnée ou SEO.
- Toute vérification non effectuée est marquée NON VÉRIFIÉE.

## Journal de session
### 11 décembre 2026 — Préparation de la mission
- Cahier des charges et feuille de route créés sur une branche documentaire.
- Pas de modification applicative.
- En attente de transmission à GLM et de son rapport d'arrêt.


## Verrou de livraison — obligatoire

- GLM crée une **nouvelle branche d'implémentation dédiée** depuis le `main` vérifié. La branche documentaire actuelle sert uniquement à conserver le cahier des charges.
- Tous les changements applicatifs restent sur cette branche. `main` est strictement intouchable : aucun commit, push, cherry-pick, rebase, écriture ou modification directe sans autorisation explicite préalable du propriétaire.
- Avant toute fusion ou tout déploiement, GLM remet un rapport final complet au propriétaire et à ChatGPT : SHA/base, diff exhaustif, fichiers modifiés, captures avant/après post-hydratation, tests et logs, comparatifs de non-régression (contenus, titres, routes, liens, fonctions, données, API et SEO), contrôle FR/EN/AR/RTL et responsive, risques et éléments NON VÉRIFIÉS.
- ChatGPT examine les preuves et rend une recommandation explicite **VALIDER** ou **REJETER / DEMANDER DES CORRECTIONS**. Tout manque ou échec bloque la livraison.
- Une recommandation favorable ne constitue pas une autorisation de fusion ou de déploiement : le propriétaire doit donner une autorisation explicite pour la fusion dans `main`, puis une autorisation distincte pour le déploiement.
- Sans ces autorisations, la PR reste non fusionnée et aucun déploiement n'est lancé.


## Preuves visuelles obligatoires pour 100 % des pages

Après la refonte, GLM doit remettre des captures réelles après hydratation pour **chaque page et chaque variante linguistique existante** de BTTSPredict, pas seulement les pages d'exemple.

- Inventaire exhaustif des routes et langues avant/après.
- Au minimum une capture pleine page mobile et une desktop par page/variante ; tablette et viewports supplémentaires pour les mises en page spécifiques.
- Captures rapprochées des composants importants propres à chaque page.
- Arabe en RTL ; toutes les captures doivent provenir du Preview correspondant au SHA soumis.
- Manifeste indexé par route, langue, viewport et état, avec date, environnement et SHA.
- Comparaison avant/après lorsque possible et liste explicite des pages/captures manquantes.

**Blocage absolu :** une page ou variante sans preuve après refonte suffit à rendre le rapport incomplet. Rejet ou demande de correction ; aucun merge ni déploiement.
