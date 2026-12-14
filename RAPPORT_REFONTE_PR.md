# Rapport de refonte complète BTTSPredict / VIP — GLM

**Branche :** `glm/refonte-complete` · **Base :** `docs/glm-refonte-cahier-des-charges` (brief inclus) → `main` (`87819e0`)
**Brief suivi :** `docs/REFONTE_GLOBALE_VIP_BTTSPREDICT_BRIEF_GLM.md` — les 17 sections ont été traitées.
**SHA de départ de l'audit :** `87819e069` (main) / `ca7c8c48f` (branche du brief).

> ⛔ **Confirmation explicite (§16.10) : aucune fusion effectuée, aucun déploiement effectué, aucun push sur `main`, aucun workflow de déploiement déclenché.** Le workflow `deploy.yml` ne se déclenche que sur `push → main` (+ 1 branche legacy) : cette branche ne déclenche rien. Arrêt obligatoire ici — attente de la revue de ChatGPT avant toute mise en production.

---

## 1. Rapport d'audit initial (§3)

### Architecture constatée
- **Next.js 16.1.3**, export statique (`output: "export"`), React 19, Tailwind 4. Déploiement FTP/LWS via `.htaccess` (301 http→https, www→apex, routes AR limitées aux 5 promos, `ErrorDocument 404`).
- **Backend VIP = Cloudflare Worker** `workers/vip-api` (D1 `bttspredict-vip-production-db`, migrations 0001→0012) à `https://bttspredict-vip-production-api.luxxdii.workers.dev`. Frontend et worker partagent les mêmes regexes de validation contact (vérifiées octet par octet).
- **i18n** : dictionnaire trilingue maison (`src/lib/i18n.ts`, 109 clés par locale, parité vérifiée) ; `next-intl` installé mais **jamais importé** (zéro usage dans src/tests). Route arabe volontairement limitée aux 5 pages promo (politique verrouillée par tests).
- **RTL** : géré par `dir` par composant + propriétés logiques CSS dans les calques récents ; `<html lang>` corrigé côté client pour /en et /ar.
- **Tests** : Vitest + Testing Library, 116 fichiers / 816 tests **tous verts avant modifications**. 7 scripts de vérification en `postbuild` (metadata, JSON-LD, alt d'images, contenu BTTS, liens arabes, liens de matchs, sanitisation des données).

### Problèmes constatés (gravité, fichier, correction)
| # | Problème | Gravité | Fichier(s) | Correction |
|---|---|---|---|---|
| A1 | Achat VIP : toute erreur serveur non mappée (`invalid_order`, `origin_not_allowed`, `origin_required`, `invalid_json`, `payload_too_large`, `not_found`, `method_not_allowed`) affiche le message générique « Impossible de traiter la demande. Réessaie. » | **Bloquante** (§10.2) | `src/app/vip/VipCryptoCheckout.tsx` | Mapping complet + messages utiles (voir §2.1) |
| A2 | Réponse non JSON (page d'erreur edge/proxy) fait planter `response.json()` → message générique | Élevée | idem | `readJsonResult()` défensif |
| A3 | Origine `https://www.bttspredict.com` rejetée par le worker (`origin_not_allowed` 403 sans CORS) → échec fetch → message générique ; reproduit en direct depuis un origine non canonique pendant la vérification | **Bloquante** (§10.2) | `workers/vip-api/src/index.js` + `wrangler.jsonc` | `UI_ORIGIN_WWW` + `isAllowedOrigin()` + CORS écho |
| A4 | Migrations D1 0011/0012 possiblement non appliquées en prod : `order_storage_unavailable` pour **toute** commande si le schéma désync | **Bloquante côté infra** | `workers/vip-api/PRODUCTION-SETUP.md` | Doc : migrations 0001→0012 + procédure de diagnostic (action propriétaire) |
| A5 | Logos WhatsApp/Telegram chargés depuis `cdn.simpleicons.org` (CDN externe blocable — regions cibles) ; `<img>` distants | Élevée (§10.2 « logo officiel reconnaissable ») | `VipJourneyModal.tsx` | SVG inline auto-hébergés `ChannelLogos.tsx`, couleurs officielles, `role="img"` + `aria-label` |
| A6 | Phrase interdite « Discover the VIP experience **through the existing bookmaker flow** » (EN) + équivalent AR sur la carte d'essai | Élevée (§10.1) | `VipPlans.tsx` | EN « Discover the VIP experience. » / AR « اكتشف تجربة VIP. » |
| A7 | **11 mentions périmées** « paiement VIP pas encore ouvert / checkout not available yet » alors que le checkout crypto est en production (vérifié `/health` : `cryptoCheckoutConfigured:true`) | Élevée (§7/§10.4) | `i18n.ts` (fr/en/ar ×2), `HistoriqueClient.tsx`, `StatistiquesClient.tsx`, `cgu/page.tsx`, `LocalizedLegalPage.tsx` (AR), `constants.ts` ×2, `VipCardWidget.tsx`, `PromoVip.tsx` | Remplacées par le fonctionnement réel : « se paient en crypto ; accès activé après vérification du paiement » |
| A8 | « Flux validé » : formulation vague visible (hero + notes compétitions ×3 langues) | Moyenne (§7) | `Hero.tsx`, `CompetitionPageContent.tsx` | « Historique public vérifié » + infobulle concrète ; notes = « sélections déjà publiées sur BTTSPredict (Pronostics du jour) » |
| A9 | H1 identiques FR/EN sur les 11 pages compétition (22 pages) | Moyenne (§4.3) | `CompetitionPageContent.tsx` | Qualificateur localisé dans le H1 (FR « Pronostics et prochains matchs », EN « Predictions and upcoming matches », AR équivalent) |
| A10 | `hreflang ar → /ar/code-promo-linebet-senegal` (404) émis par les pages senegal ; `prune-arabic-nonpromo.mjs` existant mais **non câblé** au postbuild | Moyenne (§4.3) | `package.json` | Script câblé en postbuild : head nettoyé au build (2 fichiers) |
| A11 | Navigation mobile basse à 3 onglets (Accueil/Pronostics/VIP) — le brief exige HISTORIQUE | Moyenne (§5) | `BottomNavigation.tsx` | 4 onglets, `t.nav.history` trilingue, icône dédiée, actif sur `/historique`, `/resultats-verifies`, `/statistiques` |
| A12 | Hero : images statiques (`hero-matchday-analytics.webp` + fond `hero-stadium-approved.webp`) — brief exige l'animation holographique | Moyenne (§6) | `Hero.tsx`, `globals.css`, `layout.tsx` | `HeroHologram.tsx` + `hologram-2026.css` (voir §2.3) |
| A13 | Grammaire EN cassée : « only when it comes is included in the public picks » | Faible | `i18n.ts:271` | « only when the selection is included… » |
| A14 | Code mort trompeur `VipClient.tsx` (ancienne page VIP « Débloquer VIP 1 Mois Gratuit », ancien numéro WhatsApp, 0 import) | Faible (§1.6/§7) | `src/app/vip/VipClient.tsx` | Supprimé (0 référence vérifiée avant suppression) |
| A15 | Canaux de contact illisibles à 360 px (logos 30 px + padding 14 px, texte tronqué) | Faible (§12) | `vip.css` | Média ≤480 px : logos 24 px, padding réduit, libellés wrappables |
| A16 | `seoSchemas.ts` (7 builders JSON-LD) jamais importé — chaque page redéclare inline | Info | `src/lib/seoSchemas.ts` | Non supprimé (référencé par un test de cohérence publique) — signalé pour décision |
| A17 | `sitemap lastmod` identique (jour courant) pour les 75 URLs | Info | `sitemap.ts` | **Volontairement conservé** : chaque build rafraîchit réellement les picks du jour et les mois des promos (« décembre 2026 ») ; changer exigerait un suivi par page sans source fiable. Point soumis à la revue |
| A18 | Pages `/code-promo-linebet-senegal` (FR+EN) : canonicals auto-référents mais `.htaccess` les 301 vers `/code-promo-linebet` | Info (contradiction sans effet : jamais servies) | pages + `public/.htaccess` | **Décision minimaliste** : pages conservées (fixtures de 4 fichiers de tests FTP), 301 conserve l'autorité, hreflang ar orphelin retiré du head au build (A10). Deux options propres sont proposées à la revue (§7 Risques) |
| A19 | ~30 composants orphelins (MobileTabBar, StickyCTABar, ComboBuilder, etc.) + `next-intl`/`react-router-dom` inutilisés | Info | divers | Non supprimés en masse (risque > bénéfice dans ce diff) — inventaire complet disponible sur demande ; `VipClient.tsx` seul supprimé (texte trompeur) |

## 2. Corrections apportées (fichiers concernés)

### 2.1 Parcours VIP WhatsApp / Telegram (§10.2) — cause réelle et correctifs
**Contrat client↔serveur vérifié inchangé** (payload camelCase, regexes identiques, aucun champ requis manquant, consentement non requis pour les commandes crypto) — le bug n'était **pas** dans le payload. Causes réelles traitées :
1. **Erreurs non mappées** → `VipCryptoCheckout.tsx` : table complète (`rate_limited`, `price_quote_unavailable`, `wallet_not_configured`, `order_storage_unavailable`, `service_unavailable`, `invalid_order`, `invalid_json`, `payload_too_large`, `not_found`, `method_not_allowed`, `origin_not_allowed`, `origin_required`) ; `invalid_order` explique précisément quoi corriger (identifiant Telegram 5–32 caractères ou numéro WhatsApp avec indicatif) ; erreurs d'origine renvoient vers `https://bttspredict.com`. Traces console (`vip-crypto-order-failed <code>`) sans donnée personnelle.
2. **Parse JSON défensif** → page d'erreur HTML renvoyée par un edge ne plante plus (→ message « service indisponible » mappé).
3. **Origine www** → worker : `UI_ORIGIN_WWW=https://www.bttspredict.com` acceptée partout (CORS, OPTIONS, POST), ACAO renvoyée sur l'origine demandée. **Redéploiement du worker requis après revue** (config + code).
4. **Diagnostic infra documenté** → `PRODUCTION-SETUP.md` : migrations 0011/0012 exigées, symptôme exact d'un schéma D1 désynchronisé.
5. **Double-clic** : bouton désactivé pendant `busy` (testé) + restauration `sessionStorage` d'une commande existante (pas de doublon).
6. **Confirmation/status** : codes `order_not_payable`/`order_not_found` mappés sur le message « demande expirée, recommencer » au lieu du générique.
7. **Logos officiels** : SVG inline (Telegram #26A5E4, WhatsApp #25D366) partagés entre l'essai et l'achat, `role="img"`+`aria-label`, plus aucun CDN externe.

### 2.2 VIP — essai, crypto, prix (§10.1/§10.3/§10.4)
- Texte d'essai **exactement « Découvre l'expérience VIP »** (FR inchangé, EN/AR alignés, phrase bookmaker retirée) — verrouillé par `tests/trial-copy.test.ts`.
- Dépôt 3 $ : présenté comme **condition externe** (« Effectue le dépôt chez le bookmaker, pas auprès de BTTSPredict ») — conservé et testé.
- Crypto : les 5 actifs affichés (USDT TRC20, TRX, BTC, SOL, DOGE) sont **exactement** ceux supportés par le worker (whitelist L699 + `cryptoWallet()` env) ; adresses **uniquement** depuis la config runtime (aucune adresse en dur) ; aucun paiement déclaré confirmé sans revue admin.
- « paiement instantané / accès activé » : absent partout ; le fonctionnement réel (activation après vérification) est affiché (§10.4).

### 2.3 Hero holographique (§6)
- `HeroHologram.tsx` : SVG pur rendu côté serveur — terrain tactique (ligne médiane, rond central, surfaces), ballon holographique central (motif pentagones), 2 anneaux orbitaux lents (26 s / 19 s), traînée de balayage (12 s), 6 particules discrètes.
- **Zéro dépendance ajoutée**, zéro JS d'animation (CSS seulement), masquage `prefers-reduced-motion: reduce` → rendu statique complet (le SVG SSR sert aussi de fallback sans JS) ; pause automatique onglet masqué / carte hors écran (IntersectionObserver gardé) ; décoratif (`aria-hidden`, `pointer-events:none`).
- Les deux images statiques ne sont plus chargées (`globals.css` : fond photo retiré sur les 2 blocs `page-design--home .hp-live`, dégradés de lisibilité conservés) ; les fichiers d'images restent dans `public/` (non référencés).

### 2.4 Navigation mobile (§5)
- 4 onglets **ACCUEIL / PRONOSTICS / HISTORIQUE / VIP** sur les routes réelles (`/`, `/btts/predictions/today`, `/historique`, `/vip`), état actif via `matchPath` (Historique couvre aussi `/resultats-verifies` et `/statistiques`), libellés trilingues `t.nav.*`, RTL arabe inchangé (les onglets globaux restent masqués en ar : aucune destination arabe publiée — politique verrouillée par tests).

### 2.5 SEO (§4)
- Routes protégées : **aucune URL supprimée ni modifiée** ; canonicals absolus, hreflang fr/en (+ar sur les 5 promos) et `x-default` inchangés ; sitemap 75 URLs (37 fr / 33 en / 5 ar, zéro `/match`, zéro `/ar` hors allowlist) — vérifié dans `out/sitemap.xml`.
- H1 compétitions différenciés par locale (A9) : le mot-clé de la compétition reste en tête de H1.
- `prune-arabic-nonpromo.mjs` câblé en `postbuild` (A10) : le `<head>` des pages senegal ne référence plus d'URL ar 404. Résiduel documenté : la charge utile RSC (`self.__next_f`) garde la mention — invisible aux crawlers lisant le head, et la page est 301 en production.
- robots.txt gelé byte-for-byte (test) : intact.

### 2.6 Accessibilité / responsive (§12)
- Contrôles exécutés au navigateur : **360 px** (accueil, VIP, checkout, historique) et **1280 px** : aucun débordement horizontal (`scrollWidth <= innerWidth` vérifié), navigation 4 onglets, canaux VIP lisibles après correctif A15, focus visibles conservés (`focus-visible:ring`), cibles ≥ 44 px conservées.
- Images : 2007 `<img>` analysées par `verify-image-alt` — 0 sans `alt`.
- Contrastes : palette existante inchangée ; le chip hero et les notes restent en gris clair sur fond sombre (#D0D9DB sur #0B2237 ≈ 10:1).

### 2.7 Sécurité (§13)
- Seule variable publique : `NEXT_PUBLIC_GA_ID`. Aucun secret/token/adresse en dur côté client (scan complet `src/`) ; adresses crypto = variables runtime worker uniquement ; journalisation sans PII ; validation serveur inchangée (regexes, rate limit, proof magic bytes) ; mentions légales et jeu responsable conservées partout.

## 3. Routes protégées — statut SEO avant/après (§4.2, §16.4)

| Route | Existe | Title (unique) | Canonical | hreflang | Avant | Après |
|---|---|---|---|---|---|---|
| `/` | ✓ | « BTTSPredict — Pronostics BTTS du jour et Over 2,5 » | absolu ✓ | fr/en/x-default | OK | OK (hologramme, chip concrète) |
| `/en` | ✓ | « BTTS Predictions Today & Over 2.5 » | absolu ✓ | fr/en/x-default | OK | OK |
| `/ar` | 404 par politique (5 promos AR uniquement, `.htaccess` 404) | — | — | — | conforme à la politique verrouillée | inchangé |
| `/vip` | ✓ | « Centre VIP — Intelligence match privée » | absolu ✓ | fr/en/x-default | OK | claims obsolètes corrigés |
| `/pronostics` | ✓ | hérite de /btts/predictions/today | → /btts/predictions/today ✓ | — | canonical consolidé | inchangé |
| `/historique` | ✓ | « Historique vérifié — Nouveau suivi public » | absolu ✓ | fr/en | OK | disclaimer corrigé |
| `/statistiques` | ✓ | « Statistiques » | absolu ✓ | fr | OK | disclaimer corrigé |
| `/btts/predictions/today` | ✓ | « Pronostics BTTS du jour — Sélections gratuites » | absolu ✓ | fr | OK | inchangé (ItemList vérifié) |
| `/en/btts/predictions/today` | ✓ | EN équivalent | absolu ✓ | fr/en | OK | inchangé |
| `/over-2-5/predictions/today` | ✓ | « Pronostics Over 2,5 du jour » | absolu ✓ | fr | OK | inchangé |
| `/en/over-2-5/predictions/today` | ✓ | EN équivalent | absolu ✓ | fr/en | OK | inchangé |
| `/code-promo-1xbet` (Vipbtts) | ✓ | unique, daté | absolu ✓ | fr/en/ar/x-default | OK | inchangé |
| `/code-promo-linebet-senegal` | ✓ (301 prod → /code-promo-linebet) | unique | auto-référent (jamais servi) | fr/en/x-default (ar retiré du head) | **ar→404** | **corrigé au build** (A10) |
| `/code-promo-melbet` (Bttswin) | ✓ | unique, daté | absolu ✓ | fr/en/ar/x-default | OK | inchangé |
| `/bonus-888starz-btts221` (btts221) | ✓ | unique, daté | absolu ✓ | fr/en/ar/x-default | OK | inchangé |
| `/competitions/<slug>` ×11 | ✓ | uniques par locale | absolu ✓ | fr/en | **H1 FR=EN ×11** | **H1 différenciés** (A9) |

Codes partenaires vérifiés inchangés : Linebet **VISION221**, 1xBet **Vipbtts**, Melbet **Bttswin**, 888Starz **btts221** ; liens d'affiliation réels conservés (`constants.ts`), priorité Linebet/1xBet respectée, `rel="sponsored nofollow"`.

## 4. Rapport de tests (§14, §16.5)

### Résultats réels (commandes + sorties)
| Commande | Avant (baseline `87819e0`/`ca7c8c48`) | Après (ce rapport) |
|---|---|---|
| `npx tsc --noEmit` | exit 0 | **exit 0** |
| `npm run lint` | exit 0 | **exit 0** |
| `npm test` | **116 fichiers / 816 tests verts** | **121 fichiers / 843 tests verts** (+5 fichiers, +27 tests, 0 suppression, 0 skip) |
| `npm run build` (prebuild + next build + postbuild complet) | — (non exécuté en baseline) | **exit 0**, chaîne postbuild intégralement verte |

### Détails postbuild (exécutés à chaque build)
- `verify-seo` : 197 pages, 197/197 titles, 194/197 descriptions (3 pages légitimement sans description : 404/_not-found/…), **2 titles identiques = cas préexistants bénins** (`404.html`/`_not-found.html` et `/pronostics` → canonical `/btts/predictions/today`).
- `verify-jsonld` : 196 pages, 490 blocs, 0 invalide, 0 sans graphe Organization/WebSite.
- `verify-image-alt` : 2007 images, 0 sans alt.
- `verify-btts-static-content` : FR + EN OK — 46 lignes strictes `upcoming`, 16 ItemList (données réelles, filtre validé, aucune invention).
- `verify-arabic-promo-internal-links` : les 5 pages AR existent et ne lient que des routes AR publiées.
- `verify-internal-match-links` : tous les liens internes `/match/...` résolvent vers des pages exportées.
- `prune-arabic-nonpromo` : **2 fichiers hreflang ar orphelins nettoyés** (senegal FR/EN).
- `sanitize-public-data` : 0 fichier nettoyé (pare-feu données inchangé).

### Nouveaux tests ciblés (27)
- `tests/vip-worker-origin.test.ts` (6) — worker réel importé : commande Telegram 201 + adresse depuis env ; **origine www acceptée** ; OPTIONS 204 ×2 origines avec ACAO correct ; 403 `origin_required`/`origin_not_allowed` ; validation `invalid_order` toujours active ; commande WhatsApp 201.
- `tests/vip-crypto-checkout.test.tsx` (8) — composant réel + fetch mocké : logos officiels présents (0 `simpleicons`), gating contact, payload exact, mapping `invalid_order`/`origin_not_allowed`/`rate_limited`/réponse non-JSON (message ≠ générique), double-clic impossible (1 seule requête).
- `tests/hero-hologram.test.tsx` (5) — SVG décoratif sans `<img>` ; pause `document.hidden` ; aucune animation hors `prefers-reduced-motion: no-preference` ; aucune lib d'animation.
- `tests/trial-copy.test.ts` (4) — texte essai exact FR/EN/AR ; phrase « parcours bookmaker existant » absente ; condition externe 3 $ conservée ; promesse « activé après vérification » intacte.
- `tests/no-stale-payment-claims.test.ts` (2) — balayage récursif de `src/` : 0 mention périmée « paiement pas encore ouvert » (8 formulations) ; mentions honnêtes présentes.
- `tests/bottom-navigation.test.ts` (3) — 4 onglets exacts + icônes distinctes + labels trilingues.
- `tests/competition-render.test.tsx` (+1) — H1 FR ≠ H1 EN sur la même compétition.
- Aucun test existant supprimé, désactivé ou affaibli ; aucune assertion affaiblie ; `bottom-navigation.test.ts` renforcé (3→4 onglets exigés par le brief).

### Blocages et limites honnêtes
- Les parcours WhatsApp/Telegram/crypto sont testés (a) en unitaire/intégration avec réponses mockées et (b) **visuellement en navigateur sur le build local** avec fetch mocké page-side : aucune commande réelle n'a été créée, aucun paiement envoyé, aucune écriture production (les preuves sont dans `docs/project/reports/preuves-refonte-2026-12-08/`). Un POST réel depuis une origine non autorisée renvoie 403 **avant toute écriture** (constaté et documenté) — la création de commande réelle reste une vérification à faire par le propriétaire après déploiement.
- Les migrations D1 0011/0012 ne peuvent pas être vérifiées depuis l'extérieur (nécessite `wrangler d1 migrations list`) — **action propriétaire**, documentée.
- La capture `prefers-reduced-motion` en navigateur n'est pas émulateable avec l'outil utilisé ; la contrainte est verrouillée par `tests/hero-hologram.test.tsx` (aucune animation hors media query) et par le CSS.
- Safari/Chrome réels sur Android physique non disponibles dans cet environnement.

## 5. Parcours VIP testé — détail (§16.7)

| Étape | Résultat | Preuve |
|---|---|---|
| Ouverture checkout Gold (mobile 360) | Modal accessible, 3 canaux + 5 actifs lisibles | `vip-checkout-mobile.png` |
| Canal WhatsApp | Logo officiel vert + champ « WhatsApp » (+ indicatif) | `vip-checkout-whatsapp.png` |
| Continuer → erreur `invalid_order` (mock 422) | « La demande est incomplète ou invalide… » (≠ générique) | `vip-checkout-erreur-specifique.png` |
| Continuer → succès (mock 201) | Vue commande : référence, forfait, réseau TRON, montant exact, adresse + copier, avertissement réseau, expiry, « J'ai effectué le paiement » | `vip-checkout-commande.png` |
| Erreur d'origine non autorisée (constat en direct, sans écriture) | Message générique avant correctif ; mapping + acceptation www corrigés dans ce diff ; unit-test 403/201 | §2.1 + `tests/vip-worker-origin.test.ts` |
| Essai 72 h (parcours bookmaker) | Logos SVG inline au lieu du CDN, champs Telegram/WhatsApp + regexes identiques client/serveur (inchangées), validation manuelle affichée | `vip-mobile.png` + tests existants |
| Crypto : actifs affichés vs backend | Identiques (USDT_TRC20/TRX/BTC/SOL/DOGE) ; adresses = env uniquement ; jamais « confirmé » sans revue | §2.2 |

## 6. Performance / dépendances (§16.8)

- **Aucune dépendance ajoutée, aucune retirée** (`package.json` : seul le `postbuild` a changé). L'hologramme = SVG/CSS (≈ 8 Ko non minifié CSS + composant), remplace deux images hero (dont une 2176×1632 WebP) **chargées sur l'accueil** → moins d'octets d'images sur la page la plus visitée.
- Animations CSS `transform`/`opacity` compositables, pauses hors écran, aucune boucle JS.
- `next-intl` (inutilisé) et `react-router-dom` (inutilisé) : **conservés** pour limiter le diff — retrait recommandé en suivi (0 impact bundle, ils ne sont jamais bundlés).

## 7. Risques restants et validations humaines requises (§16.9)

1. **Worker à redéployer** après revue : `UI_ORIGIN_WWW` + gate d'origine mis à jour (`wrangler.jsonc` + `src/index.js`). Sans ce redéploiement, le correctif www reste inactif en production (le frontend, lui, est déjà prêt).
2. **Migrations D1 0011/0012 à vérifier côté propriétaire** (`npx wrangler d1 migrations list bttspredict-vip-production-db`) — cause probable n°1 du bug d'achat si non appliquées ; symptôme et procédure documentés dans `PRODUCTION-SETUP.md`.
3. `/code-promo-linebet-senegal` : deux options propres restantes — (a) supprimer les fichiers FR/EN (pages jamais servies, 301 conservée ; 4 fichiers de tests FTP à ajuster) ou (b) retirer les 301 `.htaccess` pour restaurer les pages comme canonicals. Décision éditoriale propriétaire ; l'état actuel (301 + head nettoyé) est fonctionnel et sans signal contradictoire servi.
4. RSC résiduel (payload `self.__next_f`) conserve la mention hreflang ar sur les pages senegal — invisible au head, page 301 en prod ; si souhaité, étendre `prune-arabic-nonpromo.mjs` au JSON du flight data.
5. ~30 composants orphelins + `next-intl`/`react-router-dom` inutilisés : nettoyage recommandé en lot séparé (inventaire sur demande).
6. `sitemap lastmod` uniforme : conservé volontairement (voir A17) — à arbitrer si vous préférez des dates par page.
7. Vérification post-déploiement recommandée (hors périmètre, jamais exécutée ici) : achat réel USDT de 10 $ en test sur `gold`, puis admin review.

## 8. Liste de contrôle finale du brief (§17)

- [x] Identité BTTSPredict et slogans protégés (H1 « Plateforme N°1 Mondiale / BTTS & Over 2.5 Master » inchangés, rendus une fois chacun)
- [x] Refonte cohérente pages principales + VIP (hero, nav, VIP, éditorial, SEO)
- [x] Navigation mobile fonctionnelle (4 destinations réelles, état actif)
- [x] FR/EN/AR cohérents — RTL arabe inchangé et vérifié (`dir` par composant, tests existants verts)
- [x] Hero holographique performant + fallback statique natif + reduced-motion
- [x] Aucun texte interne ou remplissage visible (« Flux validé » remplacé, code mort trompeur supprimé, 0 TODO/placeholder — scans propres)
- [x] Contenu utile et mots-clés SEO préservés (aucune URL/title/canonical modifiés ni supprimés)
- [x] Routes, metadata, canonical, hreflang, sitemap vérifiés (artefacts `out/` contrôlés)
- [x] Aucune régression SEO non expliquée (tableau §3 ; 2 warnings titles préexistants bénins)
- [x] Pronostics/historique : données réelles et états cohérents (vérificateurs postbuild + tests existants verts, aucun inventé)
- [x] Erreur d'achat WhatsApp corrigée et testée (mapping + www + parse + worker tests)
- [x] Erreur d'achat Telegram corrigée et testée (idem)
- [x] Logos WhatsApp et Telegram visibles (SVG officiels inline, testés)
- [x] Contact utilisateur correctement collecté (payload inchangé + regexes identiques client/serveur, testé)
- [x] Options crypto affichées uniquement si réellement supportées (whitelist worker = whitelist UI)
- [x] Codes partenaires et liens exacts (VISION221 / Vipbtts / Bttswin / btts221, liens réels)
- [x] Tests complets exécutés et documentés (843 verts, commandes réelles citées)
- [x] Build/export de production réussi (exit 0 + chaîne de vérification verte)
- [x] Aucun secret exposé (scan + audit §2.7)
- [x] **PR en brouillon — aucune fusion, aucun déploiement**
- [x] **Attente obligatoire de la revue de ChatGPT avant toute mise en production**

## 9. Preuves de rendu (§16.6)

Dans `docs/project/reports/preuves-refonte-2026-12-08/` :
- `accueil-desktop-hero.png` — 1280 px : hologramme (terrain + ballon), identité, chip « Historique public vérifié », match réel en vedette.
- `accueil-mobile-360.png` — 360 px : aucun débordement, nav 4 onglets.
- `vip-mobile.png` / `vip-checkout-mobile.png` / `vip-checkout-whatsapp.png` — canaux + actifs avec logos officiels, 360 px.
- `vip-checkout-erreur-specifique.png` — message d'erreur spécifique (fetch mocké localement).
- `vip-checkout-commande.png` — vue commande complète (mock local).
- `historique-mobile.png` — onglet HISTORIQUE actif, taux réels (75,7 % global, 889 résultats).

## 10. Lot 2 — raccordements réels demandés par l'audit du commit `5a429b7` (2026-12-08)

L'audit indépendant du commit `5a429b7` a confirmé : composants (`CryptoLogos.tsx`, `VipEmblem.tsx`) créés mais **jamais importés** par les écrans réels, caractères Unicode de substitution toujours rendus (₮, « TRX », ₿, ◎, Ð), couronne générique toujours dans la navigation, export mort `StickyVipBandeau` pointant vers un fichier supprimé (le commit ne **buildait même pas** : `module-not-found` sur `index.ts:28`), et 11 tests CI en échec (run #2050, 6 `crypto-logos.test.ts` + 5 `vip-emblem.test.ts`). Ces défauts ont été corrigés dans le commit **`b4179dc`** — même branche, même PR #165, toujours en brouillon, jamais fusionnée ni déployée.

### 10.1 Défauts confirmés → raccordements réels effectués
| Défaut confirmé par l'audit | État réel vérifié après `b4179dc` |
|---|---|
| `VipPlans.tsx` utilisait `/crypto-logos/*.svg` sans importer `CryptoLogos` (images supprimées du même commit → liens morts) | Import réel de `CryptoLogos` ; rangée `CryptoPaymentMarks` (5 `<CryptoLogo>` officiels) rendue **2 fois** (boutons Gold et Diamond+), alignée horizontalement à côté du texte ; 0 `<img …crypto>` restant |
| `VipCryptoCheckout.tsx` gardait ₮/TRX/₿/◎/Ð | `CryptoLogo` rendu sur la sélection des 5 actifs **et** le récapitulatif (logo + montant exact) ; 0 caractère Unicode de substitution ; palette lavande du checkout |
| `BottomNavigation.tsx` gardait `IconCrown` | `import VipEmblem` + `<VipEmblem size={22} />` sur l'onglet VIP ; couronne absente du codebase |
| `Navbar.tsx` : emblème non intégré | Emblème rendu dans le switch d'icônes (drawer + liens desktop) et dans le CTA `fi-topbar__vip` ; emblème premium 64 px au héros VIP (`VipPlans`) |
| `vip.css` gardait `.vip-crypto-mark` et l'or du checkout | Règles `.vip-crypto-mark*` et hex or (`#d7b75a`, `#282316`, `#3a2b16`) purgées ; `.vip-crypto-logo` à taille uniforme 24 px ; eyebrow du checkout dégagé du bouton fermer |
| `index.ts` exportait `StickyVipBandeau` (fichier supprimé) | Export mort retiré ; le build production redevient possible |

### 10.2 Correctif CSS du basculement d'emblème (défaut trouvé par la vérification locale)
La couleur de l'onglet VIP mobile était écrasée par des règles `!important` plus spécifiques des anciens calques (`refonte-2026.css` → gris `#8493A6`, `football-intelligence.css` → `#91a8ae`/`#8DE7E0`, `identity-2026.css` → bleu volt à l'activation). `art-2026.css` chargé en dernier ne gagnait pas : spécificité 0-2-0 contre 0-3-0/0-4-0. Corrigé en `.bottomnav-shell .bottomnav-tab--vip` (0-3-0) et `.bottomnav-shell .bottomnav-tab--vip.is-active` (0-4-0) → repos `#B7B8F3`, actif `#C8C9F7`, vérifié par style calculé Playwright (`rgb(183, 184, 243)`).

### 10.3 Résultats réels des tests (à la reprise, pas seulement annoncés)
| Commande | Résultat réel |
|---|---|
| `npx vitest run` | **124 fichiers / 878 tests verts, 0 échec** (dont `crypto-logos.test.ts` 11/11 et `vip-emblem.test.ts` 8/8 — les 11 échecs CI d'avant) |
| `npx tsc --noEmit` | exit 0 |
| `npm run lint` (eslint) | exit 0 |
| `npm run build` (chaîne postbuild complète) | exit 0 — 205 pages HTML ; titles 205/205 ; JSON-LD 513 blocs, 0 invalide ; 2155 images, 0 sans alt ; FR/EN BTTS OK ; liens AR et liens matchs OK |

### 10.4 Résultat réel du workflow GitHub Actions (vérifié, pas supposé)
- Run **#2050** (push `5a429b7`) : **failed** (1 m 58 s) — correspond aux 11 échecs cités par l'audit.
- Run **#2051** (push `b4179dc`, événement `pull_request #165 synchronize`) : **completed successfully** (3 m 36 s) — constaté sur la page Actions filtrée sur la branche `glm/refonte-complete`. Ce sont les deux seuls runs déclenchés par des pushes sur cette branche le jour du lot 2.
- Note de transparence : l'API REST GitHub est restée en rate-limit depuis l'environnement de travail ; la vérification a été faite sur la page Actions publique (statut et durée affichés), pas sur l'API.

### 10.5 Vérification visuelle réelle (Playwright, build local servi)
Script `scripts/verify-lot2-visual.py` — **46/46 PASS, 0 FAIL** :
- Emblème VIP : 4 onglets mobiles ; onglet VIP = emblème exclusif (0 couronne) ; **repos** → rendu outline visible / premium masqué ; **actif** → premium visible avec gradient lavande unique par instance (`useId`) ; desktop → premium visible dans `fi-topbar__vip` et au héros VIP (64 px mesurés).
- Parcours crypto avec **API mockée** (aucun ordre réel, aucun appel sortant) : 5 actifs au checkout, chaque actif avec un logo vectoriel aux couleurs officielles vérifiées dans le DOM (`#26A17B` USDT, `#EF0027` TRX, `#F7931A` BTC, `#00FFA3`+`#DC1FFF` SOL, `#C2A633` DOGE) ; récapitulatif avec logo vectoriel + montant exact ; boutons Gold/Diamond+ = 5 logos chacun en **rangée horizontale** (hauteur mesurée ≈ 19-22 px, jamais empilée) à 390 px **et** 320 px, sans chevauchement ni débordement.
- Débordements : 0 px sur 4 pages (accueil, /vip, pronostics du jour, page match) × 10 largeurs (320→1440).
- FR/EN/AR : parcours VIP vérifié en FR **et** EN (10 logos sur les deux boutons, 5 actifs, récapitulatif, libellés localisés) ; pages AR en `dir=rtl`, 0 débordement à 390 px, 0 teinte or sur la navigation. (Le VIP n'existe pas en AR : politique produit inchangée.)
- SEO inchangé avant/après : titles, canonicals, hreflang (fr/en/x-default) et blocs JSON-LD identiques sur /vip, /en/vip, page AR (comparés octet par octet entre le build `5a429b7` et ce build).

### 10.6 Preuves avant/après du lot 2 (committées)
`captures/lot2/avant/` (état `5a429b7` servi en local) vs `captures/lot2/apres/` (état `b4179dc`) — 7 vues identiques côte à côte : nav mobile accueil, nav mobile VIP actif, boutons 390 px, boutons 320 px, sélection checkout, récapitulatif checkout, desktop 1440. À l'avant on voit réellement : couronne générique dorée sur l'onglet VIP (texte or `#d8c18e`), caractères Unicode ₮/« TRX »/₿/◎/Ð dans des cercles substituts, anneaux de sélection et bouton « Continuer » dorés dans le checkout, coches or sur la liste de confiance du héros. À l'après : emblème exclusif V facetté (outline au repos, premium lavande actif), 5 logos officiels vectoriels par bouton en rangée horizontale, sélection et récapitulatif aux couleurs officielles des marques sur fond lavande.
- Générés par `scripts/capture-lot2.py` (consentement cookies posé en `localStorage` avant navigation → **aucune fenêtre masquant le contenu** ; API paiement mockée).
- Note honnête : le commit `5a429b7` ne buildant pas (export mort), le travail de capture « avant » a requis le retrait de cette seule ligne dans un worktree local jetable — **aucune autre modification** ; tous les autres défauts visuels de l'état « avant » sont intacts sur les captures.

### 10.7 Points restés ouverts (honnêteté)
- Vercel Preview Comments / déploiements preview déclenchés par la PR : hors périmètre de la refonte, non vérifiés ici.
- La vérification d'un paiement réel (10 $ USDT sur gold) reste une action propriétaire post-déploiement (inchangée, cf. §7.7).
- `next-intl`/`react-router-dom` inutilisés et ~30 composants orphelins : nettoyage recommandé en lot séparé (inchangé).

## 11. Fusion et déploiement — autorisation du propriétaire exécutée (2026-12-08)

Autorisation explicite reçue : « Si tu as fini toutes les corrections et que les tests sont verts, fusionne et déploie. »

### 11.1 Gate de fusion (vérifié juste avant la fusion, sur l'arbre exact fusionné)
- `npx vitest run` : **124 fichiers / 878 tests verts** · `tsc --noEmit` exit 0 · `eslint` exit 0 · `npm run build` exit 0 (205 pages, chaîne SEO verte).
- `origin/main` était **ancêtre strict** de la branche (0 commit non intégré, 0 conflit possible).
- CI du dernier commit de la branche : run **#2052** (push `4fecea3`) **completed successfully** (3 m 35 s) — vient s'ajouter au run **#2051** (push `b4179dc`) **success** (3 m 36 s).

### 11.2 Fusion réelle
- Merge commit **`a0e3fc5`** (`merge --no-ff glm/refonte-complete`), poussé sur `main` : `11b069a..a0e3fc5`. La PR #165 est ainsi intégralement atteignable depuis `main` (GitHub la marque « Merged » à l'actualisation de son cache de page).
- Après la fusion, des commits parallèles du propriétaire/co-agent (`[code-only]` : correctifs FTP LWS `d1fadea`, `e0a034e`, `4fc6f07`, `9e5ac73`, + `74a6095 chore: auto-update data`) sont arrivés sur `main` ; l'arbre local a été resynchronisé (fast-forward). Aucun conflit avec le contenu de la refonte.

### 11.3 Déploiement réel (workflow « Build & Deploy to bttspredict.com »)
- Run **#2053** (fusion `a0e3fc5`) : **failed 27 m 47 s** — cause cohérente avec l'historique récent : échecs FTP LWS récurrents (#2043 23 m, #2046 26 m, #2048 55 m), que le propriétaire a corrigés en parallèle sur `main` pendant l'opération.
- Run **#2058** (commit `9e5ac73`, correctif FTP) : a mené le déploiement à terme — **le site de production sert désormais le nouveau build** (id `DQ64IGFutLLm7FAnGg9rD` visible dans le HTML de toutes les pages testées, ancien id `fgPefZ7TvtqzIjA1GTcM0` disparu).

### 11.4 Vérification production (vérité terrain, https://bttspredict.com)
- Pages HTTP 200 toutes au build `DQ64IGFutLLm7FAnGg9rD` : `/`, `/en`, `/en/vip`, `/vip`, `/ar/code-promo-1xbet`, `/btts/predictions/today`.
- `/vip` en ligne : 2 emblèmes `vip-emblem`, 0 référence ancienne (`/crypto-logos/` preloads et couronne disparues), les cinq couleurs officielles des marques présentes dans les SVG inline (`#26A17B`, `#EF0027`, `#F7931A`, `#00FFA3`+`#DC1FFF`, `#C2A633`).
- SEO en ligne intact : title, canonical `https://bttspredict.com/vip`, hreflang fr/en/x-default (comparés aux valeurs d'avant fusion).
- **Suite complète des 46 contrôles Playwright exécutée contre la production** (script pointé sur https://bttspredict.com, API paiement interceptée côté navigateur — aucun ordre réel) : **46/46 PASS, 0 FAIL** — emblème repos/actif, palette lavande mesurée `rgb(183,184,243)`, 5 logos par bouton en rangée horizontale 390 px et 320 px, parcours checkout complet avec logos officiels, RTL arabe, 0 débordement 320→1440 sur 4 pages.

### 11.5 Restes post-déploiement (action propriétaire)
- Le Worker VIP (`workers/vip-api`) n'a pas été redéployé (identifiants Cloudflare hors de portée) : si les migrations 0011/0012 et `UI_ORIGIN_WWW` ne sont pas encore appliqués en production, suivre `workers/vip-api/PRODUCTION-SETUP.md` (cf. §7.1-§7.2).
- Vérifier un paiement réel de test (10 $ USDT sur gold) avant communication grand public.

---
*Refonte fusionnée et déployée avec l'autorisation du propriétaire. Vérifications continues possibles via `scripts/verify-lot2-visual.py` (BASE modifiable).*


## 12. Addendum — PR #214 fusionnée et déploiement code-only en cours (14 décembre 2026)

- La PR #214 est fusionnée. Commit de fusion : `34be2430e9e7bf9d8d14e56f845b8a04bc65f6e6`.
- Le run de production associé est [49279389588](https://github.com/prophete221/bttspredict/actions/runs/49279389588).
- Au dernier contrôle, tests, garde-fous narratifs, lint et TypeScript étaient réussis; le build statique était encore en cours. Aucun transfert FTP ni contrôle de production n'était confirmé.
- Le mode code-only a ignoré les rafraîchissements de données, l'historique, les résultats, les transferts et la génération VIP. Ne pas attribuer à cette publication une actualisation des données.
- L'audit automatisé de branche a capturé 178 routes × 6 viewports (1 068 captures, 0 échec de capture); la revue humaine détaillée en production reste à effectuer.
- Référence opérationnelle et liste des méthodes à ne pas réutiliser aveuglément : `docs/project/reports/ETAT_DOCUMENTATION_ET_METHODES_2026-12-14.md`.
- Les anciens paragraphes de ce rapport relatifs à PR #165 et à des déploiements de décembre antérieurs restent des preuves historiques, non l'état courant de PR #214.


## 13. Addendum — contrôles post-publication PR #214 et correctifs en attente

La PR #214 est publiée; run #2731 réussi. Contrôles publics : allowlist AR 16/16, canonical 4/4, sitemap 79 URL, 15/15 promos. La revue homepage à 970 px et les mesures exactes 390/1440 sont consignées dans le dernier checkpoint de `DESIGN_REFACTOR_PROGRESS.md`.

Deux défauts non liés à la PR #214 ont été isolés :
- Retard des cartes Match Center : 11,7–11,9 s après navigation malgré des feeds en 53–99 ms. PR #216 injecte les picks de build au rendu initial et sépare l'historique. CI tests/build verts; captures visuelles en cours.
- `maintenance.html` sans noindex : PR #217 ajoute `noindex,nofollow,noarchive`. CI tests/build verts; captures visuelles en cours.

Aucune de ces PR n'est fusionnée ou déployée. La source de l'historique VIP reste un point produit ouvert : le panneau actuel dérive du registre public, sans flux VIP public indépendant.
