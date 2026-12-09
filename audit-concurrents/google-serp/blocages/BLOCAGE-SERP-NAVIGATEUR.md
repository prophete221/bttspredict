# Blocages de collecte SERP navigateur — documentation précise

**Date des tests : 2026-12-09 (20:00–20:15 UTC)** · **Environnement d'exécution : sandbox Linux, navigateur Chromium headless (agent-browser), réseau de sortie datacenter Hong Kong (Alibaba).**

## 1. Google — blocage CAPTCHA (impossibilité d'exécuter les captures demandées)

- URL testée : `https://www.google.com/search?q=code+promo+1xbet&hl=fr&num=10`
- Comportement observé : redirection automatique vers `https://www.google.com/sorry/index?continue=...`
- Message exact affiché par Google : « Nos systèmes ont détecté un trafic exceptionnel sur votre réseau informatique. Cette page permet de vérifier que c'est bien vous qui envoyez des requêtes, et non un robot. »
- IP vue par Google : `47.57.232.232` (affichée par Google lui-même sur la page)
- Test complémentaire : version basique `&gbv=1` → **même redirection /sorry/** (CAPTCHA obligatoire).
- Requêtes concernées : les 26 requêtes FR/EN/AR de la mission.
- **Décision : aucun contournement tenté** (proxy, IP résidentielle, etc.), conformément à la règle « ne pas contourner les protections d'accès ».
- Preuve conservée : `blocages/GOOGLE-captcha-sorry-preuve-2026-12-09.png` (capture réelle de la page /sorry/).

## 2. Bing — résultats dégradés / filtrés (non exploitables comme preuve SERP)

- Test effectué en complément (clairement étiqueté « moteur complémentaire », jamais présenté comme Google).
- Requêtes testées : les 26 requêtes FR/EN/AR (params `setlang` + `count=12`), puis 2 variantes épurées (`q` seul, `mkt=en-US`).
- Comportement observé :
  - `code promo 1xbet` (FR) → résultats hors sujet : « Visual Studio Code », « Code.org », « Claude Code » (les termes de paris sont **filtrés** par Bing depuis cette IP) ;
  - `melbet promo code` (EN, sans paramètre) → interface servie en arabe (`- بحث`), **0 résultat organique extractible** ;
  - requêtes AR → pages quasi vides.
- Interprétation (hypothèse, non vérifiable depuis cet environnement) : filtrage régional des contenus de paris sportifs + réputation d'IP datacenter.
- **Décision : les captures Bing dégradées n'ont PAS été conservées comme données SERP** ; 2 exemples archivés comme preuve du comportement :
  - `blocages/BING-resultats-degrades-preuve-FR-2026-12-09.png` + `.dom.json`
  - `blocages/BING-resultats-vides-preuve-AR-2026-12-09.png` + `.dom.json`
- Les autres captures Bing (52 fichiers) ont été supprimées pour éviter toute confusion avec des données SERP valides.

## 3. Méthode réellement utilisée pour les positions

Les positions organiques du dossier proviennent d'**appels réels à une API de recherche web** (outil WebSearch), exécutés le 2026-12-09 19:48–19:49 UTC :

- 28 requêtes exécutées (12 FR, 8 EN, 6 AR + 2 contrôle BTTSPredict), 244 résultats organiques enregistrés tels que retournés.
- **Limites à connaître** :
  - pays de recherche non contrôlé (IP de sortie Hong Kong) → les positions observées ne représentent pas un pays cible précis ;
  - les annonces sponsorisées ne sont pas détectables via cette API (colonne « annonce_sponsorisée » = « non détectable ») ;
  - ces positions sont des **observations ponctuelles** et ne représentent en rien une position « universelle » ni un classement Google FR/EN/AR complet.
- Données : `google_serp_results.csv` (racine), `google-serp/{FR,EN,AR}/resultats.csv`, payloads bruts + requête par requête dans `raw-api/`.

## 4. Blocages de collecte des pages concurrentes (navigateur + curl + WebFetch)

| Page | Blocage exact | Preuve |
|---|---|---|
| goal.com (1xbet promo, EN) | Géo-blocage : « This content is not available in your location » (template Next.js noindex) depuis IP HK | `1xbet/pages/goal-com-1xbet-promo-code.metadata.json` |
| mbgb1111.org/fr/bonus/promo-code-3057271 | Connexion TCP impossible (timeout ×3, serveurs 145.79.29.32 / 145.79.24.148 injoignables depuis HK) | `melbet/pages/mbgb1111-fr-bonus-promo-code.metadata.json` |
| new.johnnybet.com/melbet-promo-code-ar | Sous-domaine supprimé (NXDOMAIN), page 404 confirmée | `melbet/pages/johnnybet-melbet-promo-code-ar.metadata.json` |
| sportytrader.com (4 pages) | Contenu récupérable via **curl** (200, HTML complet) ; navigateur headless bloqué par défi Cloudflare « Just a moment… » → captures d'écran impossibles | `*/captures/sportytrader-*.CAPTURE-BLOQUEE.txt` |
| 1x-bet.mobi/fr/promo | Géo-blocage 1xBet → redirection /fr/block (« Accès refusé ») | `1xbet/pages/1x-bet-mobi-promo.metadata.json` |
| tribuna.com (×2) | Cloudflare managed challenge non résolu (403, boucle) | `*/pages/tribuna-*.metadata.json` |
| m-melbet.com/en/promo | Redirection officielle /en/block (géo-blocage Melbet) | `melbet/pages/m-melbet-promo.metadata.json` |
| dailysports.net | Cloudflare « Just a moment… » non résolu (55 s) | `melbet/pages/dailysports-melbet-promo-code.metadata.json` |
| wincomparator.com (×2) | Cloudflare WAF dur « Sorry, you have been blocked » (403 systématique) | `*/pages/wincomparator-*.metadata.json` |
| eaglepredict.com | Cloudflare WAF dur (403 + challenge) | `linebet/pages/eaglepredict-*.metadata.json` |
| 888starz.bet/en/bonus/rules/1st | Géo-blocage serveur (geoCode=HK, règle 2371) → /en/block | `888starz/pages/888starz-bet-bonus-rules-1st.metadata.json` |
| parierfacile.com | Site injoignable (timeout ×6, Network unreachable) | `888starz/pages/parierfacile-888starz-code-promo-ci.metadata.json` |

**Conséquence** : 13 pages en contenu intégral, 13 pages bloquées (documentées, preuves archivées, aucune donnée inventée). Les pages bloquées devront être re-collectées depuis une IP résidentielle FR/UE si nécessaire.
