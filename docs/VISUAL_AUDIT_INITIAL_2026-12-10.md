# Audit visuel initial — BTTSPredict, toutes les routes exportées

**Date :** 10 décembre 2026  
**Branche auditée :** `refonte/promo-direction-artistique-2026-12-10`  
**Commit source des captures :** `10e09f2a48c4356f3647f65bdeb9ccc3a3957192`  
**Workflow :** [Visual preview run #5](https://github.com/prophete221/bttspredict/actions/runs/48562571903)  
**Artefact :** `bttspredict-visual-audit-run-5.zip`

## Couverture réellement capturée

Le manifeste de l'artefact indique **186 routes, 186 captures mobiles et 186 captures desktop**, soit **372 captures**. Toutes ont un statut 200 dans l'environnement de prévisualisation, aucune erreur de capture et aucune erreur console consignée.

| Langue détectée | Routes |
|---|---:|
| Français | 97 |
| Anglais | 84 |
| Arabe (RTL) | 5 |
| **Total** | **186** |

- Mobile : 390 px de largeur.
- Desktop : 1440 px de largeur.
- Les captures couvrent les pages publiques, pages de matchs, compétitions, statistiques, pages légales, VIP et les 17 routes promotionnelles.
- Les planches de contact mobiles et desktop, ainsi que les planches pleine page créées pour cette inspection, ont été parcourues pour couvrir l'ensemble des 186 routes. Les captures individuelles des pages promotionnelles prioritaires ont également été ouvertes en taille réelle.
- Le manifeste indique `routeCount: 186`, et non 931. Le chiffre 931 indiqué dans la description actuelle de la PR n'est donc pas confirmé par ce run ; il doit être réconcilié avec le build/export actuel avant d'annoncer une couverture de 931 pages.

## Constats transversaux

### P0 — Exactitude éditoriale des pages promotionnelles
- Plusieurs pages annoncent « jusqu'à 300 % », cashback, bonus hebdomadaires ou une portée « mondiale/internationale » sans preuve officielle datée et propre au code, au compte et au pays.
- Le fait que ces avantages soient décrits comme « annoncés » ne suffit pas à établir que le code partenaire les déclenche.
- Les pages confondent encore parfois code partenaire, lien affilié, téléchargement APK et activation d'une offre. Le nouveau texte doit distinguer ces actions et ne jamais suggérer qu'un simple clic ou téléchargement active le code.
- Les codes exacts restent : Linebet `VISION221`, 1xBet `vipbtts`, MelBet `Bttswin`, 888Starz `btts221`.

### P1 — Longueur, répétition et intention de recherche
- Les pages promotionnelles font environ 4 200 à 7 800 px sur mobile selon la route.
- Les pages cumulent un hero, un bloc d'offre, des étapes, de longues FAQ (souvent 10 à 15 questions), un guide de vérification, un tableau de bénéfices et des liens connexes. Plusieurs blocs répètent la même réserve sur le pays, le compte et le dépôt.
- Certaines FAQ répètent la même question avec une légère variation de mot-clé ; d'autres introduisent des instructions opérationnelles non vérifiées (ex. emplacement exact du champ, parcours APK ou vérification de coupon).
- Le bloc « page générée le » et les dates de modification calculées automatiquement peuvent donner l'impression d'une vérification éditoriale récente qui n'a pas nécessairement eu lieu. Ne conserver une date de vérification que si une vérification réelle est effectuée et documentée.
- La page `/codes-promo` et son équivalent anglais sont encore structurés comme des pages éditoriales longues plutôt que comme un accès transactionnel immédiat.

### P1 — Consentement et lecture mobile
- Le panneau de préférences/consentement apparaît au-dessus du contenu sur de nombreuses captures mobiles et masque une partie des blocs.
- Son comportement doit être revu dans une phase transversale distincte ; ne pas contourner le consentement ni supprimer les choix de l'utilisateur.

### P2 — Hiérarchie et densité
- La base sombre graphite/bleu est cohérente, mais certaines pages accumulent trop de cartes, de panneaux et de bordures.
- Les pages de compétitions sans rencontres ont des états vides très répétitifs et des pages de faible densité. Le contenu vide doit rester clair sans multiplier les blocs explicatifs.
- Certaines pages longues de statistiques/historique demandent une hiérarchie plus nette et des raccourcis vers les sections importantes.
- Les pages de matchs sont globalement cohérentes entre les langues, mais les panneaux de consentement peuvent masquer des éléments du dashboard sur mobile.
- La page d'accueil desktop présente un grand espace vertical vide dans la zone des matchs lorsque le flux n'a pas de contenu à afficher. La page d'accueil et `/en` sont SEO protégées : constater le problème, ne pas modifier ces routes sans autorisation spécifique.

### RTL / arabe
- Les cinq routes arabes présentes dans ce build sont rendues en `lang=ar` et `dir=rtl`.
- Les codes latins et noms de marques doivent rester explicitement isolés en LTR via `bdi`.
- L'arabe est bien présent dans les cinq routes promotionnelles exportées ; le contenu reste toutefois trop long et répète les mêmes avertissements.
- Le build ne contient pas de pages arabes non promotionnelles. Ne pas déduire que toutes les pages françaises/anglaises possèdent déjà un équivalent arabe.

## Routes promotionnelles auditées

20 routes liées aux promotions : 17 pages partenaires, deux hubs et une route de redirection historique.
- FR : `/code-promo-1xbet`, `/code-promo-linebet`, `/code-promo-linebet-senegal`, `/code-promo-melbet`, `/bonus-888starz`, `/bonus-888starz-btts221`, `/codes-promo`.
- EN : `/en/code-promo-1xbet`, `/en/code-promo-linebet`, `/en/code-promo-linebet-senegal`, `/en/code-promo-melbet`, `/en/bonus-888starz`, `/en/bonus-888starz-btts221`, `/en/promo-codes`.
- AR : `/ar/code-promo-1xbet`, `/ar/code-promo-linebet`, `/ar/code-promo-melbet`, `/ar/bonus-888starz`, `/ar/bonus-888starz-btts221`.
- Route historique de redirection : `/linebet-promo-code` (redirige vers la page EN canonique).

## Plan de correction approuvé par le propriétaire

1. Terminer l'inspection visuelle initiale avant toute édition (fait pour les 186 routes exportées).
2. Corriger les textes promotionnels sur toutes les variantes publiées FR/EN/AR : code exact, statut de vérification, étapes conditionnelles, disponibilité pays/compte, FAQ utiles et concises.
3. Retirer les pourcentages, cashback, bonus hebdomadaires et promesses « mondial/international » qui ne sont pas prouvés pour le code précis.
4. Réduire les blocs répétés, les FAQ redondantes et les dates générées automatiquement qui ne correspondent pas à une vérification réelle.
5. Préserver les routes, canoniques, hreflang, données structurées cohérentes, codes affiliés et les cinq pages SEO protégées.
6. Générer de nouvelles captures de toutes les routes du build après correction, mobile, tablette et desktop.
7. Réinspecter visuellement toutes les routes et chaque langue, puis ouvrir individuellement les pages promo corrigées en pleine taille.
8. Ne valider que si le manifeste, les tests, la comparaison SEO et la revue visuelle confirment le résultat. Aucun merge ni déploiement sans autorisation séparée.

## Limites
Cette revue visuelle porte sur l'export statique du commit source mentionné et sur les captures produites en environnement de prévisualisation. Elle ne constitue pas un test de fonctionnement des comptes bookmaker, une vérification de l'offre affiliée, une mesure de conversion en production ni une revue pixel par pixel des 372 fichiers originaux à pleine résolution. Les pages SEO protégées ont été observées mais ne seront pas éditées.
