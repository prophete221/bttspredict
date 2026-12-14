# BASELINE DE TESTS — BTTSPredict (HEAD audité)
## Phase 1 — Audit avant refonte

| Item | Valeur |
|---|---|
| Branche | `glm/seo-safe-technical-repair-2026-12-14` |
| SHA audité | `facbc424ebb1aa4660782aac417f25cc9bcff8f0` |
| Node | v24.23.0 |
| Date des exécutions | 14–15 décembre 2026 |

**Aucun test n'a été modifié, désactivé ou ajouté.** Aucune assertion affaiblie. Résultats bruts reproductibles depuis la racine du dépôt.

---

## 1. Commandes exécutées et résultats

| # | Commande | Résultat | Sortie clé |
|---|---|---|---|
| 1 | `npm install` | exit 0 | arbre installé, aucune erreur peer |
| 2 | `npm test` (Vitest) | **exit 0** | **151 fichiers de test, 1 099 tests, 1099 passés / 0 échec / 0 ignoré** — durée 157,9 s |
| 3 | `npm run lint` (ESLint) | **exit 0** | 0 erreur, 0 avertissement |
| 4 | `npx tsc --noEmit` (TypeScript) | **exit 0** | aucune erreur de type |
| 5 | `npm run build` (+ prebuild + postbuild) | **exit 0** | build Next.js statique + 8 vérifications post-build (détail §2) |

## 2. Vérifications post-build (exécutées automatiquement par `npm run build`)

| Vérification (script) | Résultat |
|---|---|
| `sanitize-public-data.mjs out` | 0 fichier nettoyé (protection publique OK) |
| `prune-arabic-nonpromo.mjs out` | 0 route non promo à retirer (l'export n'en génère déjà aucune) |
| `fix-html-lang.mjs out` | 78 fichiers EN + 5 fichiers AR corrigés (`lang`/`dir` uniquement) ; vérification stricte finale OK |
| `verify-seo.mjs` | 179 pages HTML ; 179/179 titles ; 176/179 descriptions (3 absentes = `maintenance`, `predictions-archive/index`, `vip-admin/admin`, toutes hors index) ; 0 vrai doublon de title ; alias volontaires documentés |
| `verify-jsonld.mjs` | 178 pages ; 176 avec JSON-LD ; **447 blocs valides, 0 invalide** ; 0 page sans graphe Organization/WebSite |
| `verify-image-alt.mjs` | 179 pages ; **1 882 images, 0 sans attribut alt** |
| `verify-btts-static-content.mjs` | FR OK + EN OK — 88 lignes `strict upcoming`, 22 ItemList |
| `verify-arabic-promo-internal-links.mjs` | OK — les 5 pages promo AR existent et ne lient que des routes AR publiées |
| `verify-internal-match-links.mjs` | OK — tous les liens internes vers fiches match résolvent |

## 3. Contrôles HTTP de production (GET uniquement, aucune écriture)

| URL | Statut observé le 14/12/2026 | Commentaire |
|---|---|---|
| `https://bttspredict.com/` | 200 | production saine |
| `https://bttspredict.com/en/btts-and-over-2-5-predictions-today` | 200 | page n°1 du site |
| `https://bttspredict.com/ar/code-promo-melbet` | 200 | promo AR publiée |
| `https://bttspredict.com/robots.txt` | 200 | autorise crawlers + IA |
| `https://bttspredict.com/sitemap.xml` | 200 | 79 URLs |
| `https://bttspredict.com/ar/vip` | **404** | URL indexée GSC (pos 1,12) → voir D1 |
| `https://bttspredict.com/ar/methodologie` | **404** | URL indexée GSC (pos 2,11) → voir D1 |
| `https://bttspredict.com/ar/btts/predictions/today` | **404** | URL indexée GSC (pos 3,11) → voir D1 |
| `https://bttspredict.com/ar/competitions` | **404** | URL indexée GSC (pos 5,49) → voir D1 |
| `https://bttspredict.com/ar` | **404** | racine AR → voir D1 |
| `https://bttspredict.com/en/match/club-brugge-vs-liverpool-2026-11-25` | **403** | match expiré, page d'erreur générique hébergeur → voir D2 |
| `https://bttspredict.com/match/bayern-munich-vs-fc-cologne-2026-11-20` | **403** | idem D2 |
| `https://bttspredict.com/ar/match/lens-vs-marseille-2026-11-08` | **404** | règle AR (.htaccess) → D1/D2 |
| `https://bttspredict.com/match/barcelona-vs-aston-villa-2026-11-03` | 200 | page match encore retenue |

## 4. Audit navigateur de l'export statique (preuve détaillée)

Source : `reports/glm-audit/audit_browser_manifest.json` — Playwright/Chromium headless, 17 routes × 3 viewports (390×844, 768×1024, 1440×900), serveur statique local avec mapping d'URLs propres (équivalent `.htaccess`), consentement neutralisé pour l'inspection du contenu.

Résultats synthétiques (chiffres exacts dans le manifeste horodaté) :

| Indicateur | Résultat |
|---|---|
| Réponses HTTP | 200 sur les routes exportées ; `/ar/vip` → 404 (contrôle volontaire du comportement attendu) |
| Erreurs console `error` | 0 (voir manifeste pour le détail par route/viewport) |
| `pageerror` (exceptions JS) | 0 |
| Requêtes échouées hors `ERR_ABORTED` | voir manifeste — les échecs DNS sur `a.espncdn.com` sont un artefact du bac à sable (déjà documenté dans les sessions 12/12 du journal : `net::ERR_NAME_NOT_RESOLVED` depuis ce type d'environnement ; les logos ESPN se chargent en production) |
| Débordements horizontaux | **0 sur les 51 combinaisons route × viewport** |
| `lang`/`dir` | FR = `fr` ; EN = `en/ltr` ; AR = `ar/rtl` (après postbuild) |
| Captures | 102 JPEG datées (`screenshots/`) : pleine page + écran par combinaison |

**Limites** : latences locales (pas de réseau réel) ; les mesures de délai du premier pronostic visible dans le manifeste valent comme preuve structurelle de dépendance au flux 1,1 Mo, pas comme latence production (voir D3 dans FULL_TECHNICAL_AUDIT.md).

## 5. Ce qui n'a pas été exécuté (et pourquoi)

| Contrôle | Raison |
|---|---|
| Tests Python du dépôt (`enrich_predictions_test.py`, `enrich_vip_candidates_test.py`) | intégrés à la CI ; exécution locale non requise pour la phase audit — aucune donnée ne doit être régénérée |
| Lighthouse/PageSpeed production | mesure réseau réelle non déclenchée pour éviter du trafic artificiel ; à re-mesurer avant les corrections de performance |
| Parcours VIP avec commande réelle | interdit (aucun paiement, aucune notification) |
| Audit Playwright des 179 routes × 3 viewports (complet) | l'audit couvre 17 routes représentatives toutes familles ; l'outil de couverture exhaustive existe dans le dépôt (`scripts/visual-audit-all-pages.mjs`) et sera réutilisé en phase implémentation |
