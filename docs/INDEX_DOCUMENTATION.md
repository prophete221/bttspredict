# Index documentaire BTTSPredict

Dernière mise à jour : 14 décembre 2026. Dépôt principal : `prophete221/bttspredict`.

## Ordre de priorité documentaire

1. **État de production le plus récent** : rapport `docs/project/reports/ETAT_DOCUMENTATION_ET_METHODES_2026-12-14.md`, puis résultat final du workflow GitHub référencé dans ce rapport.
2. **Reprise et feuille de route** : `DESIGN_REFACTOR_PROGRESS.md`, en lisant son dernier checkpoint daté et non les anciennes entrées isolées.
3. **Description produit et commandes** : `README.md`.
4. **État synthétique et chronologie** : `docs/project/reports/ETAT_PROJET.md` et `docs/project/reports/JOURNAL_PROJET.md`.
5. **Rapport de la refonte** : `RAPPORT_REFONTE_PR.md`, avec son addendum du 14 décembre.
6. **Passation / mémoire** : `CHATGPT_PROJECT_CONTEXT.md` et `PROJECT_MEMORY.md`; leur checkpoint le plus récent prime.
7. **Rapports de prestataires et audits datés** : conserver comme sources historiques. Ils ne remplacent jamais les données du dépôt ou les workflows les plus récents.

## Documents de référence

| Document | Usage | Statut |
|---|---|---|
| `README.md` | Produit, architecture, commandes et règles générales | Actualisé le 14-12-2026 |
| `DESIGN_REFACTOR_PROGRESS.md` | Feuille de route et journal exhaustif de reprise | Historique conservé, dernier checkpoint prioritaire |
| `docs/project/reports/ETAT_DOCUMENTATION_ET_METHODES_2026-12-14.md` | Statut de fusion/déploiement et méthodes à suivre/éviter | Référence opérationnelle datée |
| `docs/project/reports/ETAT_PROJET.md` | État synthétique | Addendum 14-12-2026 |
| `docs/project/reports/JOURNAL_PROJET.md` | Chronologie des travaux | Addendum 14-12-2026 |
| `RAPPORT_REFONTE_PR.md` | Détails de la refonte | Historique + addendum PR #214 |
| `CHATGPT_PROJECT_CONTEXT.md` | Passation technique | Checkpoint 14-12-2026 ajouté |
| `PROJECT_MEMORY.md` | Règles produit et mémoire de travail | Checkpoint 14-12-2026 ajouté |
| `GLM_MASTER_EXECUTION_REPORT.md`, `GLM_TASK_003/004/005_REPORT.md` | Historique de missions déléguées | Ne pas utiliser comme état courant |
| Audits SEO, promo et design datés | Résultats au moment de chaque audit | Ne pas extrapoler au présent sans nouvel audit |

## Règles anti-retour arrière

- Une instruction ancienne ne prévaut pas sur un checkpoint plus récent et vérifié.
- Une branche de travail ancienne n'est jamais présumée active.
- Ne jamais confondre build, merge, transfert FTP et vérification publique : ce sont quatre états distincts.
- Ne jamais confondre le mode code-only avec une actualisation des pronostics ou de l'historique.
- Ne jamais restaurer un ancien workflow ou une ancienne méthode FTP sans comparer le YAML et les scripts actuels.
- Ne jamais supprimer un fichier nommé `legacy`, `archive`, `old` ou `deprecated` sans analyse des imports, références, tests, workflows et routes.
- Ne jamais modifier les pages SEO protégées, données publiques/VIP, paiements ou secrets dans une passe documentaire.
- Après chaque publication, mettre à jour le rapport, la feuille de route et le README avec le SHA, le run, le résultat FTP et les vérifications publiques réellement observées.

## Clarification des noms « legacy »

Certains fichiers contenant `legacy` restent actifs : `src/data/legacy-ar-match-slugs.json` alimente les scripts de vérification et de nettoyage AR; `scripts/prune-arabic-nonpromo.mjs` est appelé au postbuild; plusieurs tests `legacy-*` empêchent la réintroduction d'anciens comportements ou champs. Ne pas les supprimer sur la seule base de leur nom. Le rapport d'état du 14-12-2026 documente les références vérifiées.

## Documents historiques

Les anciens rapports restent volontairement intacts afin de préserver leur valeur probante. Leur date et leur périmètre font partie de leur sens. Pour les réutiliser, reprendre les preuves et les commandes pertinentes, puis les revalider sur le code courant.
