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

### 4.3 Déploiement de la refonte — EN COURS (dernier point : 2026-12-05 10:05 UTC)
- Run GitHub Actions **47503933721** (head `8c1d096`), démarré 09:22:39 UTC.
- À 10:02 UTC : tests, lint, typecheck, build static export **passés** ; étape FTP
  « Prune obsolete remote assets » toujours en cours ; étapes FTP restantes non
  exécutées (upload allowlist, .htaccess, vérifs AR, IndexNow).
- Fin attendue ~10:45 UTC. Vérifier l'état avec :
  `python3 /home/z/my-project/scripts/check-deploy-run.py`
- **Baseline live à 10:05 UTC** : 0/12 pages OK (script `verify-live-v6.py`) —
  le site servait encore l'ANCIEN contenu (ex. title 1xBet FR :
  « … 300 % et activation (2026) | BTTSPredict »), normal avant la fin du FTP.

### 4.4 À faire immédiatement (prochaines actions de l'agent)
1. **Vérifier le run 47503933721** (script ci-dessus). S'il a échoué : lire les logs
   GitHub Actions, corriger, repousser (workflow §7).
2. **Vérification live de la refonte** (curl sur https://www.bttspredict.com) :
   - `/code-promo-linebet-senegal`, `/code-promo-1xbet`, `/code-promo-melbet`,
     `/bonus-888starz` : nouveau title daté décembre 2026, sommaire, tableau pays,
     sections « code refusé », verdict, widget feedback ;
   - variantes `/en/...` et `/ar/...` mêmes éléments ;
   - IndexNow est notifié automatiquement par le workflow (étape finale).
3. Scripts utiles (recréés le 2026-12-05 ~10:05 UTC après recyclage du sandbox) dans
   `/home/z/my-project/scripts/` :
   - `check-deploy-run.py` : état des runs (token via env `GH_TOKEN`, jamais écrit
     dans le fichier) ; `python3 check-deploy-run.py <run_id>` pour un run précis ;
   - `verify-live-v6.py` : vérification live des 12 pages (4 FR + 4 EN + 4 AR),
     marqueurs attendus codés en dur (titles déc. 2026, Sommaire/Table of contents,
     id="pays", code-refuse, verdict, data-promo-feedback, disclosure, 18+) ;
     exit 0 si 12/12 ;
   - (`crawl-live.sh`, `monitor-html.sh`, `gsc-analyze.py`, `gsc-promo-agg.py`
     n'ont PAS encore été recréés — à recréer au besoin).
4. **Cron de reprise programmé** : job one-time 563573, déclenchement
   2026-12-05 19:15 tz Asia/Shanghai (= 11:15 UTC) — message autonome inclus
   (clone frais, check run, vérif live, compte rendu FR, update mémoire).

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

- [ ] **Vérifier le run 47503933721** (déploiement de la refonte) → puis vérification
      live complète (§4.4) et rendu compte à l'utilisateur.
- [ ] **Mesure GSC à 3-4 semaines** après le déploiement de la refonte : positions,
      clics, impressions sur les requêtes « code promo … » (scripts `gsc-analyze.py`,
      `gsc-promo-agg.py`). Décider d'itérations supplémentaires selon les résultats.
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
