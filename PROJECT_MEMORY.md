# PROJECT_MEMORY.md — Mémoire de pilotage du projet bttspredict

> **Si tu es l'agent IA qui reprend ce projet : lis CE FICHIER EN ENTIER avant toute action.**
> Il a été créé le 2026-12-05 à la demande de l'utilisateur pour garantir la continuité
> entre les discussions (le sandbox est recyclé, seule la mémoire dans le repo survit).
> Ce fichier vit à la racine du repo, branche `main`. **Ne jamais y écrire de secrets**
> (token GitHub, identifiants FTP) : le repo est accessible en ligne.
> Mise à jour : à chaque étape majeure du projet, committer une nouvelle version de ce fichier.

---

## 1. Le projet en une ligne

Site **bttspredict.com** (prédictions BTTS / Over 2.5) avec des landing pages promotionnelles
pour 4 bookmakers : **Linebet, 1xBet, Melbet, 888Starz**. Next.js export statique.
Repo GitHub `prophete221/bttspredict` (branche `main`), déploiement automatique via
GitHub Actions (workflow `deploy.yml` = « Build & Deploy to bttspredict.com ») vers
l'hébergeur **LWS** en FTP diff. Durée d'un run complet : **~1 h 20**.

## 2. Codes promo — mapping EXACT (vérifié par les tests, ne JAMAIS modifier)

| Bookmaker | Code exact | Pages FR principales |
|---|---|---|
| **Linebet** | `VISION221` | `/code-promo-linebet-senegal`, `/linebet-promo-code` |
| **1xBet** | `vipbtts` | `/code-promo-1xbet` |
| **Melbet** | `Bttswin` | `/code-promo-melbet` |
| **888Starz** | `btts221` | `/bonus-888starz`, `/bonus-888starz-btts221` |

Chacune a une variante `[locale]` (EN/AR) : `src/app/[locale]/code-promo-*/page.tsx`,
`src/app/[locale]/bonus-888starz*/page.tsx`. Le code `VISION221` est **international**
(mais la route historique `code-promo-linebet-senegal` doit rester, test verrouillé).
Source de vérité : `tests/promo-seo-titles.test.ts` (liste `PROMO_FILES`).

## 3. Mission prioritaire ABSOLUE (feu vert PERMANENT — ne pas redemander la confirmation)

**Objectif business de l'utilisateur** : pages promo en **première position Google**
(ex. requête « code promo linebet »), de **vrais clics** et de **nouveaux inscrits**.

Ses exigences explicites (reprises de ses mots) :
- « Je veux une refonte très sérieuse avec de nouveaux titres et de nouveaux textes ».
- « J'ai déjà rejeté une refonte trop timide » (première itération jugée cosmétique).
- **Modèle à copier ET améliorer** : la page #1 Google
  `https://www.basketusa.com/paris-sportifs/afrique/linebet/codepromo/`
- « Tous les codes sont internationaux et tous c'est 300 % de bonus à l'inscription,
  à toi de compléter les bonus qui manquent » — pour **TOUS** les bookmakers.
- Feu vert permanent : faire tout le nécessaire pour que les pages promo reçoivent
  du trafic (Linebet / 1xBet / Melbet / 888Starz), sans re-confirmation.
- Garde-fous à adapter : « si des garde-fous empêchent la refonte complète de passer,
  enlève-les » → interprétation retenue : les tests qui verrouillent l'ancien copy sont
  mis à jour pour verrouiller le NOUVEAU ; les garde-fous d'honnêteté restent intacts.

### Anatomie du modèle basketusa (#1) — à copier et dépasser
~3 500 mots ; sommaire ~11 sections ; **tableau pays par pays avec devises locales** ;
**test réel documenté** (« vérifié depuis la Côte d'Ivoire : 6 560 XOF libérés en 17
combinés ») ; étapes d'activation pas à pas ; FAQ ; **section dépannage** ; **comparatif
concurrents** ; verdict ; bloc jeu responsable ; auteur identifié ; **date de mise à
jour fraîche**.

## 4. État du projet — au 2026-12-05 ~09:50 UTC

### 4.1 Déjà déployé et vérifié en production (phase 1)
- Maillage interne : composant `PromoCodeSection` sur les pages phares → guides codes promo.
- Page FR autonome `/btts-and-over-2-5-predictions-today`.
- Méta AR `/ar/code-promo-melbet` alignée sur le cluster GSC « رهان مجاني » (~600 impressions).
- Commits `1da9ba4` (maillage) + `a813ba4` (méta AR) — run **47487025413** success.
- (Run 47484805253 avait été annulé par concurrence — voir §7 pour le comportement actuel.)

### 4.2 Refonte complète « méthode pages #1 » — COMMITÉE ET POUSSÉE : `8c1d096`
Commit du **2026-12-05 09:22:35 UTC** : « seo(promo): refonte complete des pages codes
promo — methode des pages #1 » (21 fichiers, +787/−155). Contenu :
- **Nouveau `src/components/bttsbet/PromoGuideContent.tsx`** (575 lignes, FR/EN/AR) :
  sommaire cliquable, bonus détaillé (300 % annoncés + cashback + bonus hebdo),
  conditions indicatives famille 1xBet, activation en 4 étapes (case
  « Participer aux offres bonus »), **tableau 17 pays** avec devises + paiements
  Mobile Money, dépôt pas à pas, dépannage « code refusé : 6 vérifications »,
  verdict avantages/limites, bloc jeu responsable.
- **Nouveau `src/components/bttsbet/PromoCodeFeedback.tsx`** : widget
  « Le code a-t-il fonctionné ? ».
- Nouveaux titres/metas **datés décembre 2026** pour les 10 pages promo + variantes
  locale. Exemples réels du nouveau ton :
  - « Code promo Linebet VISION221 : jusqu'à 300 % de bonus (décembre 2026) »
  - « Code promo 1xBet vipbtts : jusqu'à 300 % de bonus (décembre 2026) »
  (constantes `TITLE` / `DESCRIPTION` en tête de chaque `page.tsx`)
- H1 / intros / étapes réécrits (3 → 4 étapes concrètes) ; FAQ réécrite 3 langues,
  JSON-LD aligné ; garde-fous étendus aux nouveaux fichiers ; disclosures conservées.
- Fichiers protégés intouchables : sitemap, layout, robots, home.

### 4.3 Déploiement de la refonte — TERMINÉ EN SUCCÈS
- Run GitHub Actions **47503933721** (head `8c1d096`) : **completed/success**
  (09:22:39 -> 10:30:30 UTC). FTP OK, .htaccess OK, allowlist AR vérifiée OK.
- Historique : baseline live 0/12 à 10:05 UTC (ancien contenu servi avant la fin du
  FTP) — résorbée dès la fin du déploiement.

### 4.4 Audit approfondi des 16 pages promo + sitemap (2026-12-05 ~10:45 UTC)
Script complet : `python3 /home/z/my-project/scripts/audit-promo-live.py`
(16 pages = 6 FR + 5 EN + 5 AR, titles EXACTS sans suffixe template, marqueurs
sommaire/tableau pays/code refusé/verdict/feedback/disclosure/18+, cache-buster
pour tester l'ORIGINE, plus audit sitemap). Résultats :
- **15/16 pages conformes** : 5 FR (dont btts221 tutoriel) + 5 EN + 4 AR +
  /linebet-promo-code = 301 serveur vers la page principale (voulu).
- **Sitemap OK** : 102 URLs, 0 doublon, 15/15 URLs promo présentes avec
  lastmod >= 2026-12-05 ; /linebet-promo-code correctement EXCLUE (page 301,
  sitemap gelé volontaire — NE PAS l'y ajouter).
- **1 page NON conforme** : `/ar/bonus-888starz-btts221` servait encore l'ancien
  shell AR (title d'avant-refonte, pas de guide).
- Cache CDN LWS : `/code-promo-1xbet` (et brièvement d'autres) servait du cache
  edge périmé SANS cache-buster ; max-age=0 → se résorbe tout seul (vérifié FRAIS
  avec cache-buster = contenu d'origine à jour).
- **IndexNow du run 47503933721 : 403 Forbidden** (Bing non notifié, étape non
  bloquante). À re-vérifier sur les runs suivants ; Bing recrawl de toute façon.

### 4.5 Cause racine page AR périmée + correctif déployé (2026-12-05 ~10:57 UTC)
- Cause : `scripts/protected-promo-routes.mjs` gelait `ar/bonus-888starz-btts221`
  (`PRESERVED_PROMO_ROUTE_PREFIXES`, commit transitoire c4edb7b du 2026-11-23) :
  l'empreinte live était réinjectée dans le diff ET l'allowlist excluait le fichier
  → la refonte ne pouvait JAMAIS se publier sur cette page.
- Correctif : commit **8fdf7a9** « fix(deploy): degel de ar/bonus-888starz-btts221 »
  (dégel + garde-fous mis à jour : `protected-promo-routes.test.ts`,
  `ftp-upload-allowlist.test.ts`). `linebet-promo-code` reste gelée (301 serveur).
- Validations : 755/755 vitest, lint OK, tsc OK, build OK, revert
  promo-build-date.generated.ts OK.
- Run **47511961711** (head 8fdf7a9) démarré 10:57:16 UTC — fin attendue ~12:20 UTC.
  À la fin : re-vérifier `/ar/bonus-888starz-btts221` (title AR attendu :
  « أين تُدخل رمز 888Starz btts221؟ دليل التطبيق (ديسمبر 2026) », + sommaire AR,
  id="البلدان", widget feedback) → audit 16/16 attendu.

### 4.6 Prochaine étape SEO
- Laisser Google indexer/rafraîchir (IndexNow 403 à surveiller). Mesurer la
  progression dans **3-4 semaines** (~début janvier 2027) via GSC (requêtes
  « code promo … » : positions, clics, impressions) puis décider d'itérations (§8).

Scripts utiles dans `/home/z/my-project/scripts/` :
- `check-deploy-run.py` : état des runs (token via env `GH_TOKEN`, jamais écrit
  dans le fichier) ; `python3 check-deploy-run.py [<run_id>]` ;
- `audit-promo-live.py` : AUDIT DE RÉFÉRENCE — 16 pages promo + sitemap
  (cache-buster origin, titles exacts, marqueurs guide, cache CDN, exit 0 si tout
  vert) ; utiliser `--json` pour un rapport machine ;
- `verify-live-v6.py` (12 pages, marqueurs souples) et `verify-refonte-live.py`
  (créé par le run cron, 12 pages) : contrôles rapides moins stricts ;
- scripts historiques du repo : `crawl-live.sh`, `monitor-html.sh`,
  `gsc-analyze.py`, `gsc-promo-agg.py` (à recréer si le sandbox les perd).

## 5. Garde-fous et tests (état APRÈS la refonte — respecter)

- `tests/promo-code-copy.test.ts` :
  - codes exacts obligatoires dans tous les fichiers promo (liste §2) ;
  - aucune ponctuation collée aux codes dans les textes visibles ;
  - handlers de copie presse-papier strictement égaux au code (jamais une phrase).
- `tests/promo-seo-titles.test.ts` :
  - **phrases interdites** dans tout le copy promo (FR/EN/AR) :
    « partner confirms / according to the partner / le partenaire confirme /
    confirmé par le partenaire / selon le partenaire / يؤكد الشريك / وفقًا للشريك »
    et « 100 free spins / no wagering requirements / sans condition de mise /
    first deposit / premier dépôt / dépôt de 1 € » ;
  - route historique Linebet conservée (`SLUG = 'code-promo-linebet-senegal'`),
    code NON restreint au Sénégal ;
  - disclosure affiliation obligatoire dans `PromoLandingShell.tsx`
    (`affiliateDisclosure|data-affiliate-disclosure`) et `Star888PromoClient.tsx` ;
  - baseline SEO protégée : `tests/fixtures/seo-protected-baseline.json`
    (URL + title + canonical des routes non promo — NE PAS CASSER).
- `tests/deployment-security.test.ts` : **tripwire sécurité déploiement — NE PAS TOUCHER**.
- Autres tests connexes : `promo-affiliate-disclosure.test.ts`,
  `affiliate-link-consolidation.test.ts`, `protected-promo-routes.test.ts`,
  `star888-promo-faq.test.ts`, `promo-1xbet-mobile-layout.test.ts`,
  `editorial-implementation-copy.test.ts`, `no-invented-data.test.ts`.
- Honnêteté non négociable : 18+ / jeu responsable, aucune fausse promesse
  (pas de « garanti », pas de gains promis), aucune donnée inventée
  (les chiffres affichés doivent rester plausibles, sourcés ou clairement indicatifs).

## 6. Fichiers clés de l'écosystème promo

- Pages FR : `src/app/code-promo-{linebet-senegal,1xbet,melbet}/page.tsx` + leurs
  clients `XbetClient.tsx`, `LinebetClient.tsx`, `MelbetClient.tsx` ;
  `src/app/bonus-888starz/` (page + `Star888Client.tsx`), `src/app/bonus-888starz-btts221/`,
  `src/app/linebet-promo-code/`.
- Variantes locale : `src/app/[locale]/code-promo-*/page.tsx`, `[locale]/bonus-888starz*/`.
- Composants partagés : `src/components/bttsbet/` → `PromoLandingShell.tsx`,
  `PromoGuideContent.tsx` (nouveau, cœur de la refonte), `PromoValueContent.tsx`,
  `PromoVerificationGuide.tsx`, `PromoCodeSection.tsx` (maillage), `PromoCodeFeedback.tsx`
  (nouveau), `LocalizedPromoClient.tsx`, `Star888PromoClient.tsx`, `Btts221PromoClient.tsx`,
  `PromoPageRedesign.module.css`, `PromoBookmakerGlass.module.css`.
- Libs : `src/lib/promo-faq.ts` (FAQ 3 langues + JSON-LD), `src/lib/bookmakers.ts`,
  `src/lib/promo-build-date.generated.ts` (généré au build — **revert avant commit**).
- **Fichiers GELÉS** : `src/app/sitemap.ts`, `src/app/layout.tsx`, `src/app/page.tsx`
  (racine), robots. Le voyage AR est géré par allowlist (voir
  `tests/prune-arabic-nonpromo.test.ts`, `verify-arabic-promo-allowlist-live.test.ts`).

## 7. Workflow de déploiement (à suivre à la lettre)

1. **Cloner FRAIS à chaque session** (sandbox recyclé) :
   `git clone --depth 50 https://x-access-token:<TOKEN>@github.com/prophete221/bttspredict /home/z/my-project/bttspredict`
   puis `git fetch origin` avant toute reprise.
2. `npm ci --legacy-peer-deps`.
3. Validations : `npx vitest run` + lint + `npx tsc --noEmit` + `npm run build`
   (export statique → `out/`).
4. **Revert `src/lib/promo-build-date.generated.ts`** avant commit (généré au build).
5. Commit préfixé **`[code-only]`** (build + FTP sans refresh données ESPN/VIP)
   — message doit refléter les vrais changements.
6. Push : `git push https://x-access-token:<TOKEN>@github.com/prophete221/bttspredict main`.
7. Le workflow `deploy.yml` se déclenche sur push `main` (sauf `public/**`), sur cron
   toutes les 3 h (`0 */3 * * *` — refresh données + déploiement) et en
   `workflow_dispatch` (modes full / code / vip). Pipeline : tests → build statique →
   FTP diff vers LWS → restauration fichiers protégés → `.htaccess` par STOR →
   vérifications AR → IndexNow.
8. **Concurrence** : les déploiements publics sont maintenant **sérialisés sans
   annulation** (`concurrency.group = deploy-<ref>`, cancel désactivé) — un nouveau
   run ATTEND le précédent. Toujours vérifier qu'aucun run n'est en cours avant un
   push de code (`check-deploy-run.py`). Pour un push non-site (docs, notes), ajouter
   **`[skip ci]`** au message de commit pour ne déclencher aucun run.
9. Surveillance : `python3 /home/z/my-project/scripts/check-deploy-run.py`
   (+ cron one-time, tz **Asia/Shanghai** si créé via l'outil cron).
10. Vérifications live post-deploy : curl sur les URLs de prod (titles, sections,
    liens, méta), puis rendu compte à l'utilisateur **en français**.
- 🔐 **Secrets** : jamais de token/identifiants dans le repo, les fichiers ou les
  commits. Le token GitHub est fourni par l'utilisateur dans la conversation.
  Secrets FTP = secrets GitHub Actions.

## 8. Tâches en suspens

- [x] **Refonte complète déployée (run 47503933721, succès) et vérifiée live 12/12**
      (fait le 2026-12-05, cf. §4.3-4.4).
- [x] **Audit approfondi 16 pages promo + sitemap** (§4.4) : 15/16 conformes,
      sitemap OK ; page AR btts221 périmée identifiée → dégel (§4.5, commit 8fdf7a9).
- [ ] **Confirmer le run 47511961711** (dégel AR btts221) puis re-vérifier
      `/ar/bonus-888starz-btts221` en live → objectif audit **16/16**.
- [ ] **Surveiller IndexNow 403** (Bing non notifié sur le run 47503933721) —
      vérifier l'étape finale des prochains runs ; si 403 persistant, investiguer
      la clé (`/ba48253f4d8544b3a93cc49a1498381a.txt`) côté Bing Webmaster.
- [ ] **Mesure GSC à 3-4 semaines** (soit ~début janvier 2027) après le déploiement de
      la refonte : positions, clics, impressions sur les requêtes « code promo … »
      (scripts `gsc-analyze.py`, `gsc-promo-agg.py`). Décider d'itérations
      supplémentaires selon les résultats.
- [ ] **Suppression des 7 dernières pertes LOST** : à confirmer par l'utilisateur
      (scripts `add-last7-exclusions.mjs`, `exclude-lost-1122.py` déjà préparés).
- [ ] Fenêtre fichiers de travail : non désactivable (déjà expliqué à l'utilisateur).
- [ ] Tenir à jour ce fichier (nouveau commit à chaque étape majeure, avec `[skip ci]`
      si le commit ne contient que ce fichier).

## 9. Leçons techniques (acquises — ne pas réapprendre)

- Le **sandbox est recyclé entre les messages** : toute copie locale peut être périmée
  ou disparaître → TOUJOURS `git fetch` / re-clone frais avant de travailler.
- Les outils **Glob / LS sont peu fiables** sur ce sandbox → utiliser Bash
  (`find`, `ls`, `wc -l`) et `rg`.
- Ancien comportement annulé par concurrence (run 47484805253) : désormais sérialisé
  (§7.8), mais rester prudent : vérifier l'état des runs avant de pousser.
- Captures 390 px (mobile) pour vérifier un rendu responsive si besoin
  (`capture-cards.cjs` etc. dans scripts/).
- Aucun placeholder ne doit rester dans les livrables (XXX, TODO, 【】, undefined, NaN).
- Répondre toujours à l'utilisateur **en français**.
- Date de référence des contenus : décembre 2026 (titres datés à maintenir à jour
  chaque mois pour la fraîcheur SEO — voir `promo-date-generator.test.ts`).

## 10. PLAN DE REPRISE (checklist de l'agent qui reprend)

1. Cloner le repo frais (token fourni par l'utilisateur) + `git fetch`.
2. Lire ce fichier EN ENTIER.
3. `python3 /home/z/my-project/scripts/check-deploy-run.py` → état du dernier run.
4. Vérifier le live de la refonte (§4.4) : 4 pages FR + variantes EN/AR.
5. Si un problème : corriger en respectant les garde-fous (§5) et le workflow (§7),
   validations complètes, commit `[code-only]`, push, surveiller, revérifier le live.
6. Si tout est bon : rendre compte à l'utilisateur en français (avec preuves URL),
   puis proposer la suite (itérations SEO, mesure GSC à 3-4 semaines).
7. Mettre à jour ce fichier si l'état du projet change.
