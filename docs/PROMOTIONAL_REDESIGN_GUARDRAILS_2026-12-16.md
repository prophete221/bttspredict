# Garde-fous dédiés à la refonte promotionnelle — 16 décembre 2026

## Décision du propriétaire

Les anciennes règles de protection globale ne doivent plus bloquer par défaut la refonte des pages promotionnelles. Une autorisation éditoriale et visuelle contrôlée est accordée aux seules URL promotionnelles explicitement inscrites dans la liste blanche de la tâche/PR. Cette autorisation ne s'étend jamais aux pages SEO protégées, à l'accueil, aux pages de pronostics, aux pages VIP ni au reste du site.

## 1. Périmètre modifiable

Sur les seules pages promotionnelles listées dans la PR :
- refonte complète de la présentation, de la hiérarchie, des composants, des cartes, des tableaux, des FAQ, des CTA et du responsive FR/EN/AR ;
- réécriture, clarification, enrichissement et réorganisation des textes promotionnels pour améliorer compréhension, confiance, intention de recherche et conversion ;
- optimisation des title, meta description, H1/H2, données structurées et maillage interne propres à ces pages, si les données GSC et l'intention de recherche sont examinées et si les URLs/canonicals restent cohérents ;
- harmonisation des hubs promotionnels et des pages détaillées, sans duplication artificielle ni contenu générique.

Ces pages ne sont plus soumises à l'interdiction générale de modifier tout texte ou tout élément SEO. Les changements doivent être justifiés page par page et documentés avant/après.

## 2. Protections qui restent absolues

- Aucune modification des cinq pages SEO protégées, de leurs textes, titres, H1, metas, canonicals, hreflang, JSON-LD, URLs, liens ou signaux de classement.
- Aucun changement des URLs promotionnelles existantes, des codes affiliés, des liens affiliés, des identifiants de tracking ou des redirections sans autorisation explicite et revue d'impact.
- Aucun changement du moteur de pronostics, des matchs, des résultats, des historiques, des données, des comptes, du VIP, des paiements, des workers, des API ou de la production.
- Ne jamais présenter une relation partenaire internationale comme une offre utilisable dans tous les pays.
- Ne jamais inventer ou extrapoler bonus, plafond, dépôt minimum, rollover, durée, cote minimale, conditions, disponibilité ou éligibilité.

## 3. Preuves commerciales obligatoires

Chaque fait commercial doit être relié à une source datée et identifiable : message du responsable partenaire, page officielle de l'opérateur, règlement de l'offre ou capture du compte/offre. Le dossier doit distinguer :
1. partenariat et portée géographique de la relation ;
2. pays où l'opérateur est disponible ;
3. pays/comptes éligibles à l'offre précise ;
4. conditions et limites du code promotionnel.

En cas de contradiction, la source la plus récente et spécifique à l'offre prévaut. Une donnée inconnue est indiquée comme à confirmer ou retirée de la promesse, jamais devinée.

## 4. SEO et mesure

Avant modification, enregistrer pour chaque URL de la liste blanche : clics, impressions, CTR, position, requêtes, pays, appareil et période GSC disponible. Après modification, comparer title, description, H1, structure, texte utile, liens, canonical, hreflang, JSON-LD et indexabilité. Préserver les requêtes qui performent ; améliorer l'intention sans bourrage de mots-clés. Toute migration d'URL exige une décision distincte et une preuve de nécessité.

## 5. Vérification visuelle ciblée

- La capture ne concerne que les URL modifiées listées dans la variable VISUAL_AUDIT_ROUTES.
- La CI doit vérifier le nombre exact de routes attendu. Aucune route générée, page d'accueil ou page protégée ne peut être ajoutée implicitement.
- Captures mobile, tablette et desktop, avec FR/EN/AR et RTL selon les pages modifiées.
- Nettoyer les anciens artefacts avant exécution ; ne jamais téléverser des captures anciennes si le test ou la capture courante échoue.
- Une capture prouve le rendu, pas la conformité éditoriale : inspection humaine des images et du manifeste obligatoire.
- Les erreurs de ressources externes sont évaluées selon leur URL, leur statut et leur responsabilité ; ne pas masquer les vraies erreurs, ne pas bloquer une refonte sur un faux positif de navigateur.

## 6. Portes de livraison

1. Diff limité à la liste blanche et aux fichiers nécessaires.
2. Tests, lint, TypeScript et build verts.
3. Audit visuel des seules pages modifiées, avec nombre exact de captures et inspection des preuves.
4. Revue des sources commerciales et comparaison SEO avant/après.
5. Fusion puis déploiement uniquement après rapport de validation et autorisation du propriétaire.

Cette politique remplace, pour les pages promotionnelles explicitement autorisées uniquement, les interdictions générales incompatibles avec leur refonte éditoriale et visuelle. Toutes les protections hors périmètre restent en vigueur.
