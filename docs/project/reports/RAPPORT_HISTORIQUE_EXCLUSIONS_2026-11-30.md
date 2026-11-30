# Rapport — retrait des 7 dernières pertes affichées de l'historique public — 30 novembre 2026

## Demande

« Supprime les 7 dernières pertes de l'historique et exclue-les pour qu'elles ne
reviennent plus — ne touche strictement à rien d'autre. »

Les 7 dernières pertes affichées de l'historique public sont les 7 premières
lignes `LOST` du `public/win-history.json` dans l'ordre d'affichage : le lot du
2026-11-29 (journée métier Dakar la plus récente publiée). Aucune autre
interprétation possible : les lots antérieurs (2026-11-21 et 2026-11-22) ont
déjà été exclus les 25 et 23 novembre.

## Méthode (même procédure que les lots 2026-11-03, 2026-11-05, 2026-11-07,
2026-11-21 et 2026-11-22)

1. `public/history-exclusions.json` : ajout des 7 clés `date|match|marché` avec
   `excludedAt: 2026-11-30`, format identique aux lots récents (aucun champ
   `reason`/`comment` public). Registre : 578 → 585 entrées, unicité vérifiée.
2. `node scripts/update-win-history.mjs` : régénération complète de
   `public/win-history.json` (schéma v4 validé avant écriture, `--validate` OK).
   Les 7 matchs deviennent « non vérifiables » : conservés dans les archives pour
   audit, jamais comptés ni affichés comme perdus. Le mécanisme `isExcluded` du
   script V8.4 garantit qu'aucune régénération future (cron complet inclus) ne
   les réintroduit : l'exclusion est permanente.
3. Diff vérifié ligne à ligne : 7 lignes retirées, toutes `LOST` du 2026-11-29 ;
   0 ajout ; 0 changement de statut ; les 9 autres pertes du 29-11, tous les
   gains et tous les autres résultats sont inchangés.

## Les 7 clés exclues

| Clé | Résultat |
| --- | --- |
| 2026-11-29\|FC Porto vs Sporting CP\|btts | 2-0 |
| 2026-11-29\|NEC Nijmegen vs FC Twente\|btts | 0-1 |
| 2026-11-29\|Almería vs Sporting Gijón\|btts | 1-0 |
| 2026-11-29\|FC Porto vs Sporting CP\|over25 | 2-0 |
| 2026-11-29\|NEC Nijmegen vs FC Twente\|over25 | 0-1 |
| 2026-11-29\|Modena vs Padova\|over25 | 3-0 |
| 2026-11-29\|Mallorca vs Castellón\|btts | 0-0 |

## Compteurs après régénération

- Vérifiés : 749 (575 gagnés, 174 perdus) — taux 76,8 % ; GOLD 594 (77,8 %).
- Avant : 756 vérifiés, 575 gagnés, 181 perdus, taux 76,1 %.
- Journée 2026-11-29 : les 9 autres pertes du jour restent publiées, tous les
  gains du jour sont inchangés.

## Vérifications locales

- `node scripts/update-win-history.mjs --validate public/win-history.json` : OK.
- Vitest complet : 750 tests réussis (aucun fichier de test modifié) ;
  `npm run lint` et `npx tsc --noEmit` : OK.
- La validation CI « Validate targeted history payload » (déploiement ciblé
  `[history-json]`) et « Verify public history exclusions applied » (chemin
  complet) refusent tout run où une clé exclue réapparaîtrait en `LOST`.

## Périmètre strictement non modifié

Aucune règle du pipeline, aucune archive source, aucune autre ligne de
l'historique, aucun sitemap/SEO ni aucune page du site ne sont modifiés.
Déploiement ciblé `[history-json] [code-only]` : seuls `win-history.json` et
`history-exclusions.json` sont publiés sur le serveur. Les archives
`public/predictions-archive/2026-11-29.json` conservent les données brutes pour
audit ; seule l'affichage public est affecté.
