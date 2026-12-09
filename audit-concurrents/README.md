# audit-concurrents/ — Audit SEO concurrentiel BTTSPredict (2026-12-09/10)

Audit des sites positionnés sur les requêtes transactionnelles « codes promo » de **1xBet, MelBet, LineBet, 888Starz** (FR / EN / AR), avec comparaison des pages promotionnelles BTTSPredict (codes affiliés préservés : `vipbtts`, `Bttswin`, `VISION221`, `btts221`).

## Contenu de chaque dossier

| Dossier | Contenu |
|---|---|
| `1xbet/`, `melbet/`, `linebet/`, `888starz/` | `pages/` = HTML brut, texte intégral, liste des liens, metadata JSON (39 champs, valeurs réelles uniquement) pour chaque page concurrente ; `captures/` = captures navigateur desktop (1366×768), mobile (390×844) et pleine page ; `analyse.md` = analyse éditoriale, technique et de conversion |
| `google-serp/FR|EN|AR/` | `captures/` = preuves visuelles (voir blocages) ; `resultats.csv` = positions organiques observées ; `raw-api/` = 28 JSON requête par requête + payloads bruts + `rows-all.tsv` (244 lignes) + `synthese-domaines.md` |
| `google-serp/blocages/` | Preuves du blocage Google (/sorry/ CAPTCHA) et du comportement dégradé Bing + documentation complète `BLOCAGE-SERP-NAVIGATEUR.md` |
| `comparisons/` | `inventaire-pages.csv` + `.md` (26 pages), `tableau-metadonnees.md`, `tableau-hn.md`, `bttspredict-vs-concurrents.md`, `bttspredict-live/` (HTML + metadata des 8 pages promo BTTSPredict rendues, collecte en lecture seule) |
| `final-report/` | Rapport final complet (12 sections) + `google_serp_results.csv` à la racine de `audit-concurrents/` |

## Méthode

- **Collecte pages** : curl (UA navigateur) → HTML → parsing Python (métadonnées, Hn, JSON-LD, liens, images, CTA, code promo, FAQ, technos, affiliation) ; repli navigateur headless quand curl est bloqué ; **aucune donnée inventée** (champs absents = null + liste `non_recuperables`).
- **Captures** : Chromium headless (agent-browser) — 24 captures concurrents réussies ; sportytrader bloqué Cloudflare côté navigateur (notes `CAPTURE-BLOQUEE.txt`).
- **SERP** : blocage Google documenté (IP datacenter HK → CAPTCHA `/sorry/`), positions collectées via **API de recherche web** (28 requêtes, 244 résultats réels, pays non contrôlé, annonces non détectables). Bing testé en complément → résultats dégradés, non exploités (preuves conservées).
- **BTTSPredict** : analyse du rendu live bttspredict.com en **lecture seule** + code du dépôt (main). **Aucune modification du site, du code, des URL, des codes affiliés, ni aucun déploiement.**

## Limites à connaître

1. Positions = observations ponctuelles via API, pas un classement Google universel (pays non contrôlé).
2. 13 pages concurrentes bloquées depuis l'IP datacenter (géo-blocages, Cloudflare) — preuves archivées dans chaque `metadata.json` (`page_bloquee.raison`) et dans `google-serp/blocages/BLOCAGE-SERP-NAVIGATEUR.md`.
3. Annonces sponsorisées non détectables via l'API utilisée.
4. Absence dans le HTML curl ≠ absence sur le site rendu (les pages JS-only sont signalées).

## Reproduction / re-prise

Scripts : `capture-competitors.sh`, `serp-bing-captures.sh`, `bttspredict-live-audit.py`, `consolidate-audit.py`, `gen-tableaux.py` (sous `scripts/` du projet d'exécution). Re-collecte recommandée depuis une IP résidentielle FR pour les 13 pages bloquées et pour des captures Google réelles.
