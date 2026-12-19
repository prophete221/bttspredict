# BTTSPredict — Project handover and continuity notes

> Living handover document for ChatGPT and any collaborator taking over the project.
> Update this file whenever a material decision, code change, test, deployment, or blocker occurs.
> Last updated: 2026-11-14 (UTC).

## 1. Project identity

- Repository: `prophete221/bttspredict` (private GitHub repository).
- Production website: https://bttspredict.com
- Product/brand direction: **BTTSPredict only**. VISION221 is exclusively the LINEBET promo code, never a platform name, slogan, or commercial signature.
- Product: multilingual football analytics and predictions platform, with free and VIP experiences.
- Main product languages: French, English, Arabic; Arabic must use proper RTL behavior.
- Primary user workflow: mobile-first. The project owner works mainly from Android and does not rely on a desktop computer.

## 2. Working agreement — do not violate

1. **Never commit directly to `main`.** Work on a dedicated feature/fix branch.
2. **Never merge, deploy, or change production resources without the owner's explicit approval.**
3. Do not alter production Cloudflare Workers, D1 data, secrets, DNS, or live configuration as part of ordinary development.
4. Never read, print, copy, or request secret values. It is acceptable to check whether a secret name is configured.
5. Do not trust the README as the sole source of truth. Inspect actual source files, package scripts, migrations, workflows, and deployed configuration.
6. Preserve working SEO pages, URLs, and titles unless a strong, evidence-backed reason and explicit approval justify a change. In particular protect:
   - `/en/btts-and-over-2-5-predictions-today`
   - Other established BTTS / Over 2.5 landing pages.
7. Prefer small, reviewable commits. Before each change, identify affected files and acceptance criteria. After each change, run the relevant tests/build and report exact results.
8. Keep production state and repository state clearly distinguished. A GitHub commit does not prove that Cloudflare has deployed it.
9. Do not claim a task is complete unless the relevant file/commit/test/deployment result has actually been verified.
10. When uncertain, stop before a risky or irreversible action and explain the uncertainty.

## 3. Current GitHub work state

### Active working branch

- Branch: `rebuild/vision221-premium-design-2026-11-14`.
- Created from the current `main` commit `e7943e81faf28fe588a129ee6d3d8e1a52db0f45`.
- Current head: `e8454f81eaef020a53fbc69f12105f1ebba415a1`.
- This branch is the clean redesign baseline. Its authoritative design brief is `docs/design/BTTSPREDICT_DESIGN_SYSTEM.md`; the mandatory workspace reset is documented in `docs/design/CUE_WORKSPACE_RESET.md`.
- PR #129: https://github.com/prophete221/bttspredict/pull/129
- PR #128 is abandoned as a design source and must not be reused.
- Owner explicitly authorized completion, merge and FTP production deployment on 2026-11-14, conditional on validation passing.
- Current PR scope: new visual CSS layer, root stylesheet import, mobile navigation label/height, and browser dark theme. SEO routes/metadata, prediction logic/data, affiliate URLs/tracking, VIP entitlements/payments, Cloudflare resources and the FTP workflow remain unchanged.
- Latest GitHub Actions PR run #1317 failed before runner assignment: `runner_id=0`, zero steps, no downloadable logs. This is not evidence of a code/build failure; it also does not count as a passing validation. Do not merge until the build/test checks execute successfully.
- Production is deployed to `bttspredict.com` through GitHub Actions FTP. Do not treat Vercel as the production deployment target.
- No merge or production deployment has occurred for PR #129.

Branch URL: https://github.com/prophete221/bttspredict/tree/rebuild/vision221-premium-design-2026-11-14

### Before resuming work

- Fetch the latest `main` SHA and active branch SHA.
- Check open pull requests and recent commits.
- Check whether another collaborator has updated the active branch.
- Inspect the real source and workflow state; do not rely only on this note.
- If `main` has moved, decide whether to update/rebase the working branch safely. Do not overwrite concurrent work.

## 4. Cloudflare environment — previously verified, read-only

The Cloudflare connection was successfully authenticated during the 2026-11-13 session. The following resources were discovered:

### Workers

- `bttspredict-vip-production-api`
- `bttspredict-vip-staging-api`
- `bttspredict-github-bridge`

### D1 databases

- `bttspredict-vip-production-db`
- `bttspredict-vip-staging-db`

Production Worker previously inspected:
- Worker: `bttspredict-vip-production-api`
- Bound D1 database: `bttspredict-vip-production-db`
- An hourly cron was configured.
- Configured secret names included `ADMIN_PASSWORD`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHANNEL_ID`, and `TELEGRAM_OWNER_CHAT_ID`. **Secret values were not read and must never be exposed.**

Production D1 database was inspected read-only. At that time:
- 3 VIP requests were recorded, all in `approved_pending_telegram`.
- 22 candidate records were present, all `ineligible`.
- Relevant tables included `vip_requests`, `vip_candidates`, `vip_publications`, `vip_publication_runs`, `vip_candidate_sync_state`, and `d1_migrations`.

VIP publication status — 2026-12-17 (post-activation):
- PR #250 (`fix/vip-telegram-trilingual-gemini-reliability-2026-12-17`) was merged into `main` at `9748ba3898c8b01b66bd9ab741a4df1039e1c196`. Final PR CI run `50125662660` succeeded: regression tests, Python tests, lint, typecheck and static build.
- Cloudflare Worker `bttspredict-vip-production-api` was deployed as version `e61b24b2-80d4-4bfc-bc2d-228650295657`, deployment `1a18496b-04f6-4091-839d-20c984b36f6a`, routed 100%. Live binding `VIP_PUBLICATION_POLICY=verified-auto-v1`; public `/health` returned `storageReady=true` and `vipPublicationConfigured=true`. Existing D1 and secret bindings were preserved; no secret values were read or changed.
- Manual VIP workflow run `50126949995` (#3087, `workflow_dispatch`, mode `vip`) completed successfully. ESPN collection and Worker/Python regression checks succeeded. Gemini processed 142 of 173 fixture rows but produced 0 verified private variants. Candidate-source output was `eligible=0`; sync wrote D1 audit row `github:50126949995:1` with `accepted_count=0` and `shortfallReason=no_eligible_gemini_candidates`.
- `vip_publications` remains empty and no `telegram_message_id` exists. No Telegram message was sent because there were no admissible candidates. Do not fabricate or weaken evidence thresholds to force publication.
- Telegram channel bot posting permissions remain unverified: the publisher's readiness check is executed only when at least one eligible candidate reaches the send path. The next eligible sync will exercise that check before sending.
- The automatic publication policy is active for future eligible candidates. The absence of a message on this run reflects zero Gemini-verified picks, not a paused publication policy.
- No website FTP deployment or protected SEO-page change was made. Muse PR #249 remains untouched. `DESIGN_REFACTOR_PROGRESS.md` is still owned by Muse's open PR #249; defer its update until that work finishes.
- Presence of Telegram secrets does not prove that Telegram notifications are successfully delivered.

All Cloudflare observations above are time-stamped snapshots. Re-check current state before relying on them. Production resources and production D1 data must remain untouched unless separately authorized.

## 5. Product and business direction

The owner has expressed the following intended direction; verify current implementation before changing it:

- Free **VIP Discovery** access for 7 days.
- Paid **VIP Pro** tier.
- Binance/crypto payment with genuine payment verification.
- Telegram notifications and automated activation/expiration only after payment verification.
- A user clicking “I paid” is not proof of payment.
- Goal: increase free registrations and convert suitable users to paid VIP Pro.
- Do not invent payment minimums, bonuses, bookmaker restrictions, or promotional claims.

Historical affiliate references (verify current code and approved partner terms before use):
- Linebet: code `VISION221`, domain `lb-aff.com`, ad `22611` (older APK ad `66803`).
- 1xBet: code `Vipbtts`, domain `reffpa.com`, ad `1599`.
- Melbet: code `Bttswin`, domain `refpa3665.com`, ad `2170`.
- 888Starz: code `btts221`, domain `888ghta.com`.
- The four commercial partnerships are international/global: 1xBet Global, LineBet, MelBet and 888Starz. Distinguish the global partnership scope from operator access and offer eligibility/terms by account country. Never describe a partnership as Senegal-only or Africa-only. Never claim a code or promotion works worldwide, or universal 300%/cashback/weekly benefits, unless current official evidence confirms that exact offer and eligibility.

## 6. Visual and UX direction

The owner wants a coherent redesign, not merely a color swap:

- Premium, trustworthy football analytics product; **not a blog**.
- Dark visual system across the full site.
- Mobile-first, then desktop.
- Clear hierarchy, restrained depth/3D treatment on prediction cards, compact readable content.
- Mobile bottom navigation should be limited to: **ACCUEIL / PRONOSTICS / VIP**.
- Desktop navigation should look intentional and professional.
- French, English, and Arabic must remain coherent; Arabic needs real RTL support.
- Inspect the current UI and shared components before selecting or implementing design tokens.
- Avoid broad visual rewrites that risk existing working routes or SEO.

Historical areas/files to re-inspect (paths may have changed):
- `src/components/bttsbet/ApplicationNavigationShell.tsx`
- `src/components/bttsbet/Navbar.tsx`
- `src/app/vip/page.tsx`
- `VipJourneyModal.tsx`
- `src/contexts/AuthContext.jsx`
- `workers/vip-api/src/index.js`
- `workers/vip-api/wrangler.jsonc`
- `workers/vip-api/migrations/`
- `public/vip-admin/admin.html`
- `public/vip-admin/admin.js`

## 7. SEO and performance guardrails

Historical Search Console snapshot (not necessarily current):
- 3 months: 367 clicks, 3.75k impressions, 9.8% CTR, average position 57.3.
- At a later point, traffic was reported above 20 visits/day, with traffic concentrated on English prediction pages.
- Affiliate dashboard had shown 2 Linebet clicks and 0 signups at that time.

These are historical observations, not current analytics. Before diagnosing a traffic decline, collect fresh analytics/Search Console evidence and compare date ranges, page groups, country, device, impressions, clicks, CTR, and position.

Never change proven page titles, canonical URLs, or slugs casually. The English BTTS/Over 2.5 page listed above is explicitly considered valuable by the owner.

## 8. Known historical technical observations — re-verify

- Firebase authentication context was previously observed in `src/contexts/AuthContext.jsx`, with email/password, Google login, password reset, and Firestore profile support.
- A prior audit reported that `AuthProvider` was not wired into `src/app/layout.tsx` and that login/register routes were not found. This may have changed; inspect current code before acting.
- A previous VIP frontend flow reportedly asked for bookmaker, promo code, registration confirmation, a deposit amount, bookmaker ID, Telegram details, deposit screenshot, and consent. This older flow may conflict with the intended Discovery/Pro subscription model.
- Previous GitHub PR/branch references (including PR #117 and `feat/refonte-complete-nov2026`) are historical. Check current PR state rather than assuming they remain open or unmerged.
- Previous Gemini issue: Python `google-genai` SDK, `GEMINI_API_KEY`, batches of 3; intermittent 503 failures and local empirical fallback. Do not change the prediction pipeline without fresh code/log inspection and tests.

## 9. Working method and handover updates

For each work item, record:

- **Objective:** what outcome is being pursued.
- **Evidence:** exact files, logs, API responses, or metrics inspected.
- **Plan:** smallest safe change and files affected.
- **Implementation:** branch, commit SHA, and changed files.
- **Validation:** commands/tests and exact pass/fail outcomes.
- **Risk:** SEO, user data, payments, auth, security, or production impact.
- **Next step:** one clearly defined next action.

Update this file after every material milestone:
- new branch/PR/commit;
- meaningful code or design decision;
- test/build result;
- discovery of a production/repository mismatch;
- new blocker or resolved blocker;
- deployment only if explicitly authorized and verified.

Keep the latest status near the top of this file so a new conversation can resume quickly.

## 10. Latest checkpoint

As of 2026-11-13:
- GitHub private repository access: verified.
- Working branch creation: verified.
- Cloudflare account connection: verified.
- Cloudflare resource inspection: read-only and verified at the time.
- File-content write on the working branch: **verified** by commit 73ddd7b81b9c1e4bccfba5ec46060bd1eaf7eab5; the file was successfully re-fetched.
- Source changes: none made in this takeover session before this document.
- Merge/deployment/production writes: none performed.

**Immediate next action:** re-fetch current `main`, active branch, open PRs, and actual project structure; then perform a source-grounded audit and make one small, useful, testable change on the working branch. Do not merge or deploy.

## 11. Verified resumption checkpoint — 2026-11-13 (UTC)

- Private repository access is currently working. The installed GitHub connection reports admin, maintain, pull, and push permissions for prophete221/bttspredict.
- The default branch is main; the repository is private and not archived.
- Latest commit found on the repository's recent commit search: 6ac049324bda675345554d405e77b21e4c4a191c (chore: auto-update data, 2026-11-13 13:58:20 UTC).
- A compare of main against chatgpt/project-takeover-2026-11-13 reports: branch is ahead by 1, behind by 0; merge base equals the latest main SHA above. The only branch change is the added CHATGPT_PROJECT_CONTEXT.md (182 lines). No source code changes have been made on this branch.
- package.json has identical blob SHA on main and the working branch: db50e41214caddf1a1067998694b9b8b842baa77.
- The actual root layout imports ApplicationNavigationShell, BottomNavigation, analytics, cookie consent, gift popup, and legacy credential cleanup. The global layout currently contains root metadata; avoid modifying it without a dedicated SEO review.
- The active mobile bottom navigation component currently defines exactly three tabs (home, predictions, VIP) and applies localized paths and Arabic RTL direction. The global navigation shell renders Navbar above the page content.
- The current VIP page source still describes lifetime VIP access after manual owner approval; this is not the same as the previously discussed VIP Discovery 7-day / VIP Pro subscription concept. Treat this as a product-direction mismatch to resolve before implementing any subscription/payment changes.
- Recent repository PR search surfaced work including #126 (competition/Aviator pages with a stated FTP capacity/deployment blocker), #125 (future Gemini picks on homepage), #124 (public Gemini feed extension), and #122 (VIP candidate batch/status with D1 migration). Their live states and checks must be inspected before relying on their descriptions; do not merge or deploy them.
- No Cloudflare resources were modified. No merge or deployment was performed.

### Resumption decision

Continue with a read-only source and workflow audit first. Prioritize understanding the reported traffic decline using current analytics evidence if the owner can provide it or connect the relevant source. Do not make SEO metadata, URL, sitemap, feed, or deployment changes based on guesswork.
### Traffic diagnosis carried forward from the owner's 2026-11-13 report

- Search Console comparison: 28 Oct–3 Nov 2026 = 580 clicks / 4,664 impressions; 4–10 Nov = 611 clicks / 5,029 impressions (+5.3% clicks, +7.8% impressions). Average position moved from 13.37 to 13.94 (slightly worse). This does not establish an overall Google-search traffic decline.
- Daily signal: 113 clicks on 7 Nov versus 65 on 10 Nov; this is a short-window decline worth monitoring, not evidence by itself of a Google penalty.
- Top pages over the reported 28-day period: /en/btts-and-over-2-5-predictions-today (748 clicks / 3,699 impressions), /en/over-2-5/predictions/today (425 clicks), English homepage (390 clicks). Kenya and Nigeria led by clicks; mobile accounted for approximately 90% (1,635 / 1,823 clicks).
- Owner reports no new onsite registrations since launch. Search Console does not measure total website visits or onsite conversion; compare GA4 and/or hosting logs and instrument the visit → signup → VIP request → verified payment funnel before attributing the decline.
- Current VIP page source still advertises lifetime access after manual approval and asks for bookmaker-related information. This creates a mismatch with the owner's desired lower-friction crypto subscription path, but do not implement payments until the product rules, verification source, refund/expiry behavior, and Telegram notification flow are audited.

### Workflow observation from current main

- .github/workflows/deploy.yml triggers on main pushes (with public/** ignored), a 3-hour schedule, three separate daily VIP candidate schedules, manual dispatch, and pull_request checks. Public deployment and private VIP candidate generation are distinct workflow paths. Do not run or dispatch workflows as part of this audit.

## 12. Resumption audit — 2026-11-13 (UTC, second pass)

- Re-read the complete continuity file from `chatgpt/project-takeover-2026-11-13` before proceeding.
- Latest main commit confirmed by repository commit search: `6ac049324bda675345554d405e77b21e4c4a191c` (`chore: auto-update data`, 2026-11-13 13:58:20 UTC).
- GitHub compare `main@6ac049324bda675345554d405e77b21e4c4a191c...chatgpt/project-takeover-2026-11-13` reports the working branch ahead by 3 commits and behind by 0. The only changed path is `CHATGPT_PROJECT_CONTEXT.md` (210 additions); no application source changes are on the takeover branch.
- The working branch exists and is discoverable. The repository branch search shows `main` and the takeover branch among the available branches.
- PRs #126, #125, #124, #123, #122, #121, #120, #119, #118, and #117 were fetched individually and are closed/merged. Older PRs #86 and #56 remain open and have not been updated since August 2026; they should be treated as stale, not as current development activity.
- Main source re-check: `package.json` blob remains `db50e41214caddf1a1067998694b9b8b842baa77`. Root `src/app/layout.tsx` still owns global metadata; no SEO metadata edits are authorized by this audit.
- `.github/workflows/deploy.yml` on main still uses `NEXT_PUBLIC_GA_ID` from GitHub Actions repository variables for the production build. The workflow also runs PR checks; scheduled public deployment and VIP-only candidate paths remain separate. No workflow was dispatched.
- `src/components/bttsbet/AnalyticsLoader.tsx` reads only `NEXT_PUBLIC_GA_ID`; it loads GA only in a production build and only after stored cookie consent has `preferences.analytics === true`. Therefore a GA4 property may exist while collection remains inactive if the variable is absent or consent has not been granted. No GA measurement ID or secret value was read.
- The user's attempted GA4 connection in Windsor.ai failed because Google reported no GA4 properties accessible to `luxxdii@gmail.com`. This is an account/property access issue until proven otherwise; do not create a duplicate GA4 property or change site tracking yet.
- Cloudflare was not re-inspected in this pass because the current task was repository resumption and no Cloudflare change is justified. No Cloudflare resources, production data, DNS, secrets, merges, or deployments were changed.

### Current safe next step

Continue a read-only analytics/authentication funnel audit: verify whether `NEXT_PUBLIC_GA_ID` is configured without exposing any secret values, inspect cookie-consent behavior and signup route/event instrumentation, then identify the correct Google account/property owner for GA4. Do not change code, tracking configuration, SEO metadata, or production until the evidence identifies a minimal fix and the owner approves it.


## 13. Analytics and signup audit — 2026-11-13 (UTC, current pass)

- Re-verified `package.json` on `main` and `chatgpt/project-takeover-2026-11-13`: identical blob SHA `db50e41214caddf1a1067998694b9b8b842baa77`. The working branch remains a documentation-only branch relative to the application source; no production code changes were made.
- Read current `src/components/bttsbet/AnalyticsLoader.tsx`. GA4 is loaded only when `NEXT_PUBLIC_GA_ID` is present at build time, the build is production, and localStorage key `bttsbet_cookie_consent` contains `preferences.analytics === true`. Otherwise the GA disable flag is set. No measurement ID was exposed.
- Read current `CookieConsent.tsx`. First-time visitors are shown a consent panel; Accept enables analytics and advertising, Refuse disables both, and custom preferences are persisted. It dispatches `cookie-consent-changed`, which AnalyticsLoader listens for.
- Read current `src/app/layout.tsx`: it renders AnalyticsLoader and CookieConsent globally. Root metadata and SEO configuration were not changed.
- Read current `src/contexts/AuthContext.jsx`. It defines Firebase email/password registration, login, Google login, password reset, and Firestore profile creation. Firebase configuration is sourced from `VITE_FIREBASE_*` build environment variables. No secret/config values were requested or exposed.
- Important unresolved integration concern: neither the root layout nor `src/app/[locale]/layout.tsx` wraps children in `AuthProvider`. GitHub code search returned no indexed results for `AuthProvider` / `useAuth`; component and route directory listings did not reveal obvious login/register/signup routes. This is a strong indication the Firebase context may be orphaned, but a complete repository-wide reference scan is still required before concluding.
- The GitHub connector does not expose a safe read operation for repository Actions variables in the current tool set. Therefore presence of `NEXT_PUBLIC_GA_ID` and the `VITE_FIREBASE_*` variables remains unverified. Never read secret values; only check whether names are configured.
- No source code, workflow, environment variable, Cloudflare resource, production data, DNS, or secret was changed. No workflow was dispatched; no merge or deployment occurred.

### Next audit steps
1. Complete repository-wide reference scan for `AuthProvider` / `useAuth` and locate any hidden or legacy signup UI.
2. Ask the owner to confirm in GitHub Settings whether the non-secret Actions variable `NEXT_PUBLIC_GA_ID` is present, without sharing its value in chat. Confirm required Firebase environment variable names are configured in the build environment, without exposing values.
3. If auth is genuinely unwired, map the smallest safe route/provider integration proposal; do not implement until existing UI and intended registration flow are understood.


## 14. GA4 configuration confirmation — 2026-11-13

- Owner checked GitHub repository Settings → Secrets and variables → Actions.
- Confirmed `NEXT_PUBLIC_GA_ID` does NOT appear among configured Actions variables (owner explicitly confirmed).
- `VIP_CANDIDATE_API_URL` is present, but it is unrelated and does not substitute for the GA4 Measurement ID.
- Consequence from current source: `AnalyticsLoader.tsx` cannot initialize GA4 because the build-time `NEXT_PUBLIC_GA_ID` value is missing. Analytics also remains consent-gated (`preferences.analytics === true`).
- Next: obtain the GA4 Measurement ID (`G-XXXXXXXXXX`) from the Google Analytics property, then add it as an Actions repository variable named exactly `NEXT_PUBLIC_GA_ID`. Do not paste the ID into source code. Confirm workflow actually injects repository variables into the build environment before deployment; verify after deploy using GA4 Realtime/Tag Assistant and consent acceptance.
- Prior connection blocker: user previously reported Google Analytics said no GA4 accounts were accessible while signed in as `luxxdii@gmail.com`. Therefore first verify the correct Google account has access to the GA4 property, or create a GA4 property if none exists.
- No repository source, Actions variable, secret, production config, or deployment was changed during this confirmation.


## 15. GA4 Web stream created — 2026-11-13

- User created the GA4 account/property and Web data stream named `BTTSPredict Website` for `https://bttspredict.com`.
- User supplied stream ID: `16337488315`. This is the numeric GA4 stream ID, NOT the Measurement ID needed by the site's `NEXT_PUBLIC_GA_ID`.
- GA4 UI currently reports “Aucune donnée reçue au cours des dernières 48 h”; this is expected until the web tag is installed/deployed and receives traffic, and is not by itself evidence of a fault.
- Next required value: retrieve the stream's Measurement ID in format `G-XXXXXXXXXX` from Admin → Data streams → BTTSPredict Website. User should share only that non-secret Measurement ID (never any credentials).
- After obtaining it, add it as GitHub Actions variable `NEXT_PUBLIC_GA_ID` only after verifying the build workflow passes repository variables into the Next.js build environment. Then deploy only with explicit owner approval and verify GA4 Realtime after consenting to analytics.
- No source code, Actions variable, secret, production setting, or deployment changed in this step.


## 16. Identifier clarification — 2026-11-13

- User supplied `GTM-NGVK3V3V`. This is a Google Tag Manager container ID (prefix `GTM-`), not a GA4 Measurement ID (prefix `G-`).
- Do not set `NEXT_PUBLIC_GA_ID` to this GTM ID. The existing AnalyticsLoader expects a GA4 measurement ID.
- Next: guide user to GA4 Admin → Data streams → BTTSPredict Website → Measurement ID (format `G-XXXXXXXXXX`). Keep GTM separate; do not configure or inject it unless the project is intentionally migrated to GTM and code/workflow are audited first.
- No code, environment variable, or deployment changed.


## 17. Reprise de l'audit Analytics — 2026-11-13 (UTC)

- Relecture directe de ce fichier sur la branche active avant toute autre intervention.
- Dépôt privé accessible via la connexion GitHub; branche `chatgpt/project-takeover-2026-11-13` confirmée existante.
- Comparaison GitHub actuelle `main...chatgpt/project-takeover-2026-11-13`: branche en avance de 8 commits, en retard de 0; l'unique chemin modifié reste `CHATGPT_PROJECT_CONTEXT.md` (273 ajouts). Aucun changement applicatif n'est présent sur la branche de reprise.
- SHA du dernier commit trouvé sur `main`: `6ac049324bda675345554d405e77b21e4c4a191c` (`chore: auto-update data`, 2026-11-13 13:58:20 UTC). Le merge-base correspond à ce SHA; la branche de travail n'est donc pas en retard sur main à cet instant.
- PR ouvertes détectées: #86 (refactor VIP legacy) et #56 (README); elles sont anciennes et ne concernent pas le suivi Analytics immédiat. Les autres PR récentes avaient été indiquées fermées/mergées dans la section 12.
- Fichiers réels relus sur `main` et la branche de reprise: `src/components/bttsbet/AnalyticsLoader.tsx` (blob `c00b38a337cc2b28288d8d8b6b2b78c58c6fdf1a`), `.github/workflows/deploy.yml` (blob `a1487a27620b4cf93db0ccc0a3bfd29c6c34e78c`), `src/app/layout.tsx` (blob `afdcc7b593a999b7c028f58d47045b4baff8a8ff`), `src/components/bttsbet/CookieConsent.tsx` (blob `2aee11a7e9d10a73a3d6dc927eeae0055f3d374a`). Les blobs des fichiers contrôlés sont identiques entre main et la branche de travail.
- `AnalyticsLoader.tsx` utilise exclusivement `process.env.NEXT_PUBLIC_GA_ID` et le chargement Google tag `gtag/js?id=${GA_ID}`; il ne configure pas un conteneur GTM. Le code exige un build production et le consentement analytique enregistré dans `bttsbet_cookie_consent` avec `preferences.analytics === true`.
- `CookieConsent.tsx` persiste les choix et émet `cookie-consent-changed`; Accepter active analytics, Refuser le désactive, et la personnalisation respecte le choix enregistré.
- `src/app/layout.tsx` monte globalement AnalyticsLoader et CookieConsent. Aucun changement SEO/layout n'a été fait.
- Le workflow `.github/workflows/deploy.yml` injecte bien `${{ vars.NEXT_PUBLIC_GA_ID }}` dans l'environnement des deux étapes de build (build conditionnel PR et build de déploiement). Le chaînon workflow → build est donc déjà présent; la variable de dépôt elle-même avait été déclarée absente par le propriétaire et n'a pas été modifiée.
- Le nombre `16337488315` est l'identifiant numérique du flux Web GA4, et `GTM-NGVK3V3V` est un identifiant de conteneur GTM. Aucun des deux ne peut remplacer la Measurement ID GA4 `G-XXXXXXXXXX` attendue par le code actuel.
- La recherche de code GitHub a renvoyé zéro résultat pour les termes GTM/GA, mais l'index de code du dépôt est signalé indisponible; ces résultats ne prouvent donc pas l'absence de références ailleurs dans le dépôt. Les fichiers actifs ci-dessus ont été vérifiés directement.
- Décision technique recommandée (pas encore appliquée): conserver GA4 direct pour le moment. C'est le chemin déjà implémenté et câblé dans les deux builds; migrer vers GTM imposerait de modifier le chargeur, la gestion du consentement et la configuration du conteneur, avec un risque de double comptage. GTM ne doit pas être injecté en parallèle de GA4 direct.
- Prochaine étape sans modification de production: récupérer la Measurement ID GA4 au format `G-XXXXXXXXXX`; ensuite seulement, confirmer le paramétrage de la variable GitHub Actions (nom uniquement, valeur jamais copiée dans le chat). Déploiement soumis à autorisation explicite et vérification GA4 Realtime après consentement.
- Aucun fichier source, workflow, variable Actions, secret, configuration Cloudflare, donnée de production, merge ou déploiement n'a été modifié pendant cet audit.


## 18. Measurement ID GA4 fournie — 2026-11-13

- Le propriétaire a fourni la Measurement ID GA4 du flux BTTSPredict Website: `G-F705Z3L2HT`.
- Cette valeur correspond au format attendu par `AnalyticsLoader.tsx` et doit être utilisée pour la variable GitHub Actions `NEXT_PUBLIC_GA_ID`.
- L'identifiant GTM `GTM-NGVK3V3V` reste distinct et ne doit pas être utilisé dans cette variable.
- La connexion GitHub utilisée ici ne fournit aucune action de lecture/écriture des variables Actions (les actions disponibles couvrent les fichiers, branches et PR; les API sensibles de secrets/paramètres ne sont pas prises en charge). La variable n'a donc pas été créée ni modifiée par cet assistant.
- Action requise côté propriétaire: GitHub → dépôt `prophete221/bttspredict` → Settings → Secrets and variables → Actions → Variables → New repository variable; Name: `NEXT_PUBLIC_GA_ID`; Value: `G-F705Z3L2HT`.
- Après création, aucun déploiement automatique ne doit être lancé manuellement sans approbation explicite. La vérification de présence/absence de l'ancienne variable et les tests GA4 Realtime restent à faire après autorisation de déploiement.
- Aucun code source, workflow, secret, variable Actions ou production modifié dans cette étape.


## 19. Variable GitHub Actions ajoutée — confirmation du propriétaire — 2026-11-13

- Le propriétaire confirme avoir ajouté la variable de dépôt GitHub Actions `NEXT_PUBLIC_GA_ID`.
- Valeur attendue selon l'étape précédente: Measurement ID GA4 `G-F705Z3L2HT`. Cette valeur n'a pas été relue depuis GitHub; la présence, le nom exact, la portée (repository variable) et la valeur restent donc confirmés par déclaration du propriétaire, pas par vérification indépendante.
- Le workflow `.github/workflows/deploy.yml` avait déjà été relu et transmet `vars.NEXT_PUBLIC_GA_ID` aux étapes de build concernées.
- Prochaine étape: avant tout déploiement, effectuer une dernière vérification du workflow et obtenir une autorisation explicite du propriétaire. Après un déploiement autorisé, accepter le consentement Analytics sur le site puis vérifier la réception dans GA4 Realtime / Tag Assistant.
- Aucun workflow n'a été lancé, aucun déploiement, merge, changement de code, secret ou ressource de production n'a été effectué à la suite de cette confirmation.


## 20. PR de mise en service GA4 bloquée par les contrôles — 2026-11-13 (UTC)

- Après confirmation du propriétaire que la variable GitHub Actions `NEXT_PUBLIC_GA_ID` a été ajoutée, création de la PR #127: https://github.com/prophete221/bttspredict/pull/127.
- PR basée sur `main`, branche source `chatgpt/project-takeover-2026-11-13`; comparaison avant ouverture: 11 commits d'avance, 0 en retard, un seul fichier modifié (`CHATGPT_PROJECT_CONTEXT.md`), aucune modification du code applicatif.
- L'intention de déploiement est strictement `code-only`, pour éviter les tâches de mise à jour des pronostics et le pipeline privé VIP du mode `full`.
- Le workflow PR #1153 (run ID `43492348400`) a échoué presque immédiatement: job `pull-request-checks` en échec avec zéro étape exposée et aucun runner assigné. Les jobs `deploy` et VIP ont été ignorés comme prévu sur un événement pull_request.
- Une tentative de relance des jobs en échec a été acceptée, mais le second essai a également échoué immédiatement sans étapes; les logs de job ne sont pas récupérables via les actions GitHub actuellement disponibles.
- Le statut Vercel du commit de tête était encore `pending` au dernier contrôle. La PR était ouverte et signalée mergeable par GitHub, mais les contrôles n'étaient pas validés.
- Décision de sécurité: ne pas fusionner et ne pas déployer tant que l'échec des contrôles GitHub et le statut Vercel ne sont pas clarifiés. Aucun workflow de déploiement, FTP, mise à jour de pronostics, synchronisation VIP, merge, changement SEO, modification de code source ou changement Cloudflare n'a été effectué.
- Étape suivante: examiner le run #1153 dans GitHub Actions et le contrôle Vercel de la PR #127; déterminer pourquoi le job échoue avant la première étape et pourquoi Vercel reste en attente. Une fois les contrôles validés, fusionner en squash avec un titre de commit contenant `[code-only]`, puis surveiller le déploiement et vérifier GA4 Realtime après consentement analytique.

## 21. Première correction du consentement GA4 — 2026-11-13

- Commit de correction : `5fd8049381b23d1c131f89d944664056f2985c2a`.
- Fichier modifié : `src/components/bttsbet/CookieConsent.tsx` uniquement.
- Le panneau de consentement restaure désormais les préférences déjà enregistrées lorsqu'il s'affiche ou est rouvert pour personnalisation. Avant, l'interface repartait visuellement des valeurs par défaut, ce qui pouvait induire l'utilisateur en erreur sur ses choix enregistrés.
- Le texte FR/EN/AR précise désormais que les cookies analytiques et publicitaires ne sont activés qu'après accord explicite. L'ancien texte laissait entendre que continuer à naviguer valait acceptation.
- Correctif complémentaire : un consentement JSON illisible ou sans objet `preferences` est maintenant invalidé, puis le bandeau est réaffiché au lieu de considérer à tort qu'un choix existe. Commit : `0d1774c403ce1e5432abacaf478a27ada8516a23`.
- Le mécanisme GA4 existant reste en opt-in ; aucun GTM, aucun changement d'identifiant, aucune modification SEO.
- Validation après commit : fichier relu sur la branche et deux changements attendus confirmés. Contrôles GitHub Actions pas encore apparus au moment du relevé ; statut Vercel en attente.
- Aucun merge, aucun déploiement en production, aucune modification de `main`.
- Prochaine étape : attendre les contrôles du commit, corriger toute erreur de lint/typecheck/test, puis poursuivre la vérification GA4 et le déploiement code-only seulement lorsque les contrôles sont verts.

## 22. CI: build de production ajouté à tous les contrôles PR — 2026-11-13 (UTC)

- Relecture du workflow réel `.github/workflows/deploy.yml` et comparaison avec les exécutions récentes.
- Constat : le job `pull-request-checks` exécutait tests Python/Node, lint et typecheck, mais l'étape `Build static export` était conditionnée à une branche de données publique très spécifique (`work/public-upcoming-picks-20261109`). La plupart des PR ne validaient donc pas le build Next.js de production.
- Correction sur la branche de travail : retrait de cette condition uniquement pour l'étape `Build static export`. Chaque PR doit maintenant compiler le site avec le même build `npm run build -- --webpack` et transmettre `vars.NEXT_PUBLIC_GA_ID`.
- Les étapes de collecte, enrichissement Gemini et validation de données restent conditionnées à la branche dédiée; elles ne sont pas rendues générales. Le déploiement reste interdit depuis une branche PR.
- Commit : `35432dc1d5cbf19b90b436830c4182e905d9fd04`.
- Vérification de l'historique Actions : les jobs de production sur `main` ont démarré normalement avec runners GitHub valides (ex. run #1156, runner ID 1000002732). Les jobs PR #1153 à #1157 échouent en 1–2 secondes avec `runner_id=0`, aucun runner et aucune étape. Cela isole le problème aux exécutions pull_request / attribution de runner, mais ne permet pas d'identifier la cause de configuration exacte depuis les APIs disponibles.
- Vercel pour le commit précédent est maintenant `success`; le nouveau commit doit recevoir son propre contrôle.
- Aucun merge, aucun déploiement de production, aucun changement de `main`, aucune modification des données publiques/privées ou de Cloudflare.
- Prochaine étape : vérifier le statut du nouveau commit et le comportement du runner PR; demander au propriétaire de vérifier les paramètres Actions si le runner reste non assigné. Ne pas contourner les contrôles ni fusionner tant que le build et les contrôles ne sont pas validés.


## 23. Nouveau brief de refonte et reset Cue — 2026-11-14 (UTC)

- Le propriétaire confirme l'objectif commercial prioritaire : générer de nouvelles inscriptions sur chacun des bookmakers partenaires, et non promouvoir VISION221 comme signature.
- Identité officielle unique : **BTTSPredict**. `VISION221` est exclusivement le code promo LINEBET.
- Codes validés dans le brief de refonte : LINEBET `VISION221`; 1xBet `vipbtts`; MelBet `Bttswin`; 888Starz `btts221`. Priorité commerciale : LINEBET et 1xBet, puis MelBet et 888Starz. Tous les partenaires restent présents.
- Création des documents directeurs sur la branche `rebuild/vision221-premium-design-2026-11-14` :
  - `docs/design/BTTSPREDICT_DESIGN_SYSTEM.md` : brief produit, direction artistique originale, parcours de conversion, préservation des fonctions et critères d'acceptation.
  - `docs/design/CUE_WORKSPACE_RESET.md` : procédure obligatoire de suppression de l'ancien espace local jetable de Cue et de nouveau checkout propre.
- La branche de reconstruction a été confirmée existante. `package.json` correspond à `main` (blob identique) lors de ce contrôle.
- Limite d'accès : le connecteur GitHub ne donne pas accès au disque/espace local privé de Cue. Le reset local ne peut donc pas être déclaré exécuté par ChatGPT; Cue ou un opérateur ayant accès doit fournir la preuve demandée dans `CUE_WORKSPACE_RESET.md`.
- Aucun ancien design n'a été importé. Aucun code applicatif n'a été modifié à cette étape. Aucun test, preview, merge ou déploiement n'a été exécuté.
- Prochaine étape : transmettre à Cue le document de reset, exiger la preuve d'un checkout propre, puis seulement commencer l'audit fonctionnel et la création du nouveau design depuis les références approuvées.


## 24. Reprise VIP crypto et incident de connexion Cloudflare — 2026-12-07 (UTC)

- L'utilisateur demande une mise en service VIP aujourd'hui, sans fusion ni déploiement sans autorisation explicite. Branche de travail : `chatgpt/vip-subscriptions-crypto-2026-12-07`; PR #156 ouverte, non fusionnée et encore en brouillon (48 fichiers; head `012c5cd4029111afc099b1fd4c449e8691ddf8ec`).
- Source de vérité relue : `docs/vip-subscriptions/PROJECT_CONTEXT.md`. Offre souhaitée : essai 72 h par le parcours bookmaker existant, dépôt minimum 3 $ chez le bookmaker, preuve et validation manuelle; ne pas modifier ce parcours. Gold 10 $ / 30 jours et Diamond+ 30 $ / 30 jours par crypto distincte.
- Cryptos demandées : USDT TRC20 et TRX sur TRON, BTC mainnet. Le code/PR affirme explicitement que le paiement crypto reste désactivé tant que vérification indépendante de chaîne et authentification du compte ne sont pas implémentées. Ne jamais activer un checkout qui accepte un TXID sans contrôle indépendant de transaction, réseau, adresse destinataire, montant et confirmations.
- Le propriétaire indique que son tableau de bord Cloudflare semble déconnecté / qu'il ne parvient plus à se connecter. Il souhaite une solution alternative si le compte ne peut être récupéré, mais veut conserver le Worker Cloudflare existant et le parcours bookmaker 72 h inchangés.
- État de production non certifié : les tentatives de configuration des secrets et d'interrogation D1 dans la session n'ont pas fourni de confirmation lisible et vérifiable. Ne pas répéter que les migrations 0008/0009 ont été appliquées ni que les secrets ont été enregistrés sans lecture de vérification explicite. La PR #156 contient les migrations 0008 et 0009, mais sa description indique « No production resources, D1 databases, secrets, or deployments were changed ».
- Adresses déjà fournies auparavant par le propriétaire; ne pas les redemander par défaut et ne jamais les écrire dans un fichier public ou dans les valeurs visibles d'une PR. Si la mémoire de session ne les restitue pas avec certitude, demander au propriétaire de les re-saisir dans le formulaire secret du fournisseur choisi, jamais dans un document public.
- Piste alternative à évaluer : héberger uniquement le nouveau service paid-crypto sur un autre fournisseur (ex. Render/Fly.io/VPS) avec base SQL et secrets privés; conserver Cloudflare Worker actuel pour le trial bookmaker 72 h. Ne pas déplacer le DNS, ne pas remplacer le Worker existant, ne pas toucher au parcours trial ni au SEO protégé. Vérifier d'abord les dépendances, les URLs/API du front et Telegram avant de choisir.
- Étapes de reprise : (1) aider à récupérer l'accès Cloudflare via login officiel, vérifier compte/email/SSO et méthode 2FA; (2) en parallèle, auditer les capacités réelles du code crypto et les cinq chaînes demandées — le code actuel semble n'inclure que USDT TRC20, TRX et BTC, pas SOL/DOGE; (3) décider du vérificateur indépendant par chaîne (explorateurs/API ou nœuds) et seuils de confirmations; (4) seulement ensuite migrations, secrets, déploiement et tests de bout en bout; (5) ne fusionner/déployer qu'après autorisation explicite.
- Ne pas prétendre que le VIP crypto est actif. L'essai 72 h doit continuer via le système Cloudflare déjà en place.

## Mise à jour VIP crypto — 2026-12-07 15:25 UTC
- L'accès Cloudflare API a été confirmé par `whoami` comme `luxxdii@gmail.com`; cela ne répare pas la session navigateur de l'utilisateur. Les accès UI et API sont distincts.
- PR #156 mise à jour sur la branche existante, toujours draft/open/non-merged/non-deployed. Head actuel au moment de cette note : `3b308292d1d63f19a149227ac0d280b72f530c5a`. Les cinq pages SEO protégées vérifiées ne figurent pas dans les fichiers modifiés.
- Le checkout de branche prend maintenant en charge USDT TRC20, TRX, BTC, SOL et DOGE. L'interface présente des choix avec logos de marque Simple Icons, montant calculé, adresse de réception copiable et champ TXID. Le backend inclut les validations de format/adresse, prix SOL/DOGE et les liens d'explorateur correspondants dans l'admin.
- Migration `0010_vip_crypto_sol_doge.sql` créée pour étendre les contraintes SQL sans perdre les commandes existantes. Elle n'a PAS été appliquée en production.
- Alertes Telegram : les demandes d'essai 72 h notifient le propriétaire; la notification d'essai inclut maintenant bookmaker, code, dépôt déclaré, identifiant et contact. La soumission d'un TXID payant envoie une alerte privée au propriétaire; la réponse expose `ownerAlertSent`.
- Les adresses publiques des cinq wallets ont été retrouvées dans le contexte antérieur et leurs formats correspondent aux validations. Une tentative de création des secrets Cloudflare a été bloquée par les contrôles de sécurité de la plateforme; aucun wallet secret n'a été enregistré. Ne jamais mettre les adresses dans Git.
- Le contrôle on-chain reste manuel par l'administrateur. Aucun système automatique de vérification blockchain n'est implémenté; ne pas présenter le paiement comme automatiquement vérifié.
- Dernier CI au moment de cette note : workflow `47852921389` encore pending. Attendre les résultats avant d'affirmer que les tests sont verts. Ne pas fusionner, déployer ou appliquer la migration sans autorisation explicite.


## Audit IA / HTML statique / sécurité de déploiement — 2026-12-08

- Branche de travail : fix/btts-static-html-ai-crawl-deploy-safety.
- PR #162 : https://github.com/prophete221/bttspredict/pull/162
- Dernier head vérifié : d631a2bb933aa68cb099035160f7194440d9cab6.
- Statut : PR ouverte, non fusionnée, non déployée. Le propriétaire a explicitement approuvé toutes les corrections de l'audit et demandé de poursuivre sans relances inutiles.
- Cause du BTTS vide pour les robots : la route EN ne transmettait pas de snapshot initial au dashboard client. La route FR avait déjà le snapshot, mais pas de JSON-LD ItemList. Les deux routes construisent désormais leur snapshot avec buildBttsTodayDashboardData(public/predictions.json, new Date(initialNow)), l'injectent dans le composant et publient un ItemList. EN a ssr: true explicite.
- Garde post-build verify-btts-static-content.mjs : contrôle FR + EN; si le flux contient un pick Gemini strict, exige un ItemList ET au moins une rencontre visible dans le HTML initial. Les règles de validation ne sont pas assouplies et aucun pick n'est inventé.
- Entité IA : src/lib/site-structured-data.ts expose Organization + WebSite sur chaque page HTML via le root layout; verify-jsonld.mjs exige ce graphe sur chaque page exportée (sauf la page système maintenance.html). llms.txt et ai.txt indiquent le périmètre BTTS / Over 2.5, les codes partenaires exacts et précisent que le site ne publie pas de surebets/arbitrages.
- Liens internes : breadcrumb de /ar/bonus-888starz-btts221 redirigé vers /en au lieu du /ar inexistant. Les composants de navigation, inscription, prédictions, VIP et guides partenaires utilisent désormais /code-promo-linebet canonique; l'ancien slug reste en 301.
- Contrôles post-build ajoutés : allowlist des 5 pages AR et leurs liens/JSON-LD; intégrité des liens internes vers les pages match; couverture des titres; JSON-LD global; présence des matchs BTTS dans le HTML.
- Maintenance FTP : public/maintenance.html trilingue; .htaccess sert HTTP 503 quand .maintenance.flag existe. Le workflow active la page avant l'upload de code, vérifie le 503, garde le flag si une étape échoue, puis le retire seulement après les vérifications live routes/canonicals/sitemap et vérifie le retour HTTP 200. Les déploiements planifiés de données n'activent pas la maintenance, mais retirent un éventuel flag résiduel après succès.
- Points de l'ancien audit déjà couverts dans le code actuel : le filtre sitemap retire les URLs AR hors allowlist; les redirections HTTPS/non-www sont déjà présentes et ont un vérificateur live; les titres H1 des compétitions utilisent leur nom propre; la page VIP possède déjà ses alternates FR/EN. Le seuil arbitraire de 65 caractères pour les titres n'est pas un critère Google et ne doit pas être utilisé comme échec automatique.
- Blocage de validation actuel : Vercel a répondu api-deployments-free-per-day (quota preview journalier épuisé, réessai dans environ un jour). Aucun build/test vert n'a été confirmé. Ne pas fusionner ni déployer avant confirmation du test suite, lint, typecheck, build et contrôles post-build.
- Branche séparée pour Meta AI : meta-ai-art-direction-and-ai-visibility, handoff documentaire sous docs/handoff/; elle reste indépendante de la PR #162.


## Cahier des charges maître — crédibilité, rétention et identité produit (2026-12-08)

### Décision du propriétaire
Le propriétaire valide la direction de refonte globale proposée le 8 décembre 2026. Objectif : faire évoluer BTTSPredict en véritable plateforme internationale de football, crédible, utile, cohérente, mobile-first et monétisable durablement. La priorité n'est pas de « faire plus IA » ni de multiplier les textes : c'est de fournir une valeur concrète, démontrable et récurrente aux visiteurs.

Identité à préserver :
- « Plateforme N°1 Mondiale » (positionnement de marque demandé par le propriétaire, pas une affirmation de classement vérifié).
- « BTTS & Over 2.5 Master ».
- Marque BTTSPredict uniquement ; VISION221 reste exclusivement le code promo Linebet.
- FR / EN / AR avec RTL arabe correct.
- Univers visuel premium football / data, sombre et maîtrisé, sans esthétique casino ni kitsch génératif.
- Hero cohérent sur toutes les pages : animation holographique/3D football sobre, légère et fluide ; fallback statique mobile et respect de prefers-reduced-motion. L'animation ne doit jamais ralentir le contenu principal.

### Règles anti-hallucination et anti-fausse crédibilité — BLOQUANTES
1. Aucune statistique, probabilité, cote, résultat, forme récente, absence, source, date de mise à jour, nombre d'utilisateurs, témoignage, avis, badge de confiance, partenariat, certification, adresse crypto, condition de bonus ou performance ne peut être inventé.
2. Les chiffres de performance doivent être recalculés depuis les résultats réels et une définition stable (période, marché, échantillon, gagnés/perdus/annulés, date de calcul). Toujours montrer le dénominateur et l'historique utile ; ne pas afficher un pourcentage seul.
3. Ne jamais annoncer « sûr », « garanti », « sans risque », « bénéfice assuré », « taux de réussite garanti », ni promettre des gains. Les pronostics sont des estimations incertaines, pas des certitudes.
4. Toute donnée dynamique doit avoir une source, un horodatage et un état clair (à venir, en direct, terminé, indisponible). Si source absente ou donnée périmée : afficher l'indisponibilité ou masquer l'élément, jamais compléter par supposition.
5. Aucune fausse identité d'auteur, expertise, expérience, équipe, photo, témoignage ou preuve sociale. Les auteurs/éditeurs ne sont nommés que si l'identité et la responsabilité sont réelles.
6. Les méthodes et limites doivent être expliquées sobrement à l'endroit utile. Ne pas cacher l'usage de l'automatisation lorsqu'il est pertinent pour comprendre le produit ; ne pas transformer le site en brochure « IA ».
7. Toute traduction FR/EN/AR doit conserver le sens exact, les conditions et les limites. Pas de remplissage SEO traduit automatiquement sans contrôle.
8. Les offres bookmaker, codes, restrictions, pays éligibles, dépôts et moyens de paiement doivent être vérifiés auprès de sources officielles avant publication. Ne pas généraliser un bonus à tous les pays sans preuve.
9. Adresses wallet et secrets restent hors Git, hors HTML public avant nécessité et exclusivement servis par le mécanisme sécurisé/API autorisé.
10. Quand un fait n'est pas vérifié, l'indiquer comme inconnu et ne pas le transformer en certitude.

### Règles éditoriales : supprimer le « look généré par IA »
Éliminer ou réécrire :
- Les introductions génériques (« Dans le monde du football… », « Découvrez notre plateforme… »), slogans répétés, superlatifs creux, phrases qui paraphrasent le titre.
- Les blocs de conseils internes, notes de développement, consignes de modèle, textes d'explication sur le fonctionnement du site qui n'aident pas le visiteur.
- Les longues listes de mots-clés, FAQ artificiellement multipliées, paragraphes répétitifs, sections qui existent seulement pour allonger la page.
- Les labels vagues (« analyse avancée », « technologie intelligente », « expérience ultime ») sans fonctionnalité ou preuve concrète.
- Les cartes décoratives sans donnée utile, badges non justifiés, icônes sans fonction, CTA redondants, popups intrusives et faux compteurs d'urgence.
- Les formulations uniformes qui rendent toutes les pages identiques ; chaque page doit avoir une fonction, une information et un angle propres.
Conserver :
- Les explications nécessaires à l'usage, la méthodologie utile, les limites des prédictions, les sources, les horodatages, les conditions de paiement/abonnement, les mentions légales, l'affiliation et le jeu responsable.
- Le contenu SEO réellement utile, mais le rendre lisible, hiérarchisé et non répétitif. Ne jamais supprimer du texte stratégique simplement pour raccourcir.

### Crédibilité produit — éléments à construire ou vérifier
- Pronostics : choix clairement présentés, marchés lisibles, date/heure, compétition, équipes, données disponibles et niveau d'incertitude ; aucune cote si elle n'est pas réellement fournie.
- Historique public consultable : pronostics passés, résultats gagnés/perdus/annulés, sélection exacte publiée, horodatage et règles de calcul des statistiques. Ne jamais réécrire rétroactivement un pronostic.
- Statistiques : échantillon, période, nombre de sélections, bilan W/L/void, calcul vérifiable, filtres BTTS / Over 2.5 / équipes ; état vide explicite.
- Sources et méthode : page méthodologie courte, précise, honnête ; préciser ce qui est calculé, ce qui provient d'une source externe et ce qui n'est pas disponible.
- Produit : navigation simple, pages rapides, états loading/error/empty propres, aucune page morte ou promesse non tenue.
- VIP : avantages concrets et vérifiables, prix/durée/conditions visibles avant paiement, essai 72 h décrit sans ambiguïté, checkout Telegram/WhatsApp fonctionnel, confirmation réelle, aucune adresse de paiement inventée.
- Partenaires : liens et codes exacts ; disclosure affiliée visible mais discrète ; conditions bookmaker vérifiées et pays éligibles documentés.
- Contact/support : canal réel, réponse attendue réaliste, pas de faux avis ou de faux volume client.
- Fidélisation : favoris/équipes/compétitions si les données et le stockage sont fiables ; alertes opt-in utiles et non-spam ; historique consultable ; retour quotidien motivé par les nouveaux matchs, résultats et analyses réellement mis à jour. Ne pas ajouter une fonctionnalité fictive ou demander trop de données personnelles.

### Benchmark web consulté le 2026-12-08
Sources de référence à relire avant les décisions majeures :
- Google Search Central, people-first content : https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search Central, gen AI content : https://developers.google.com/search/docs/fundamentals/using-gen-ai-content/
- Google Search Central, spam policies / scaled content abuse : https://developers.google.com/search/docs/essentials/spam-policies
- Google Search Central, page experience : https://developers.google.com/search/docs/appearance/page-experience
- Google Search Central, Core Web Vitals : https://developers.google.com/search/docs/appearance/core-web-vitals
- Baymard checkout usability research : https://baymard.com/research/checkout-usability
- Baymard checkout UX 2026 : https://baymard.com/research-articles/current-state-of-checkout-ux
- YouTube recommendation system (official) : https://support.google.com/youtube/answer/16533387
- FotMob product listing / features : https://play.google.com/store/apps/details?id=com.mobilefootie.wc2010
- Similarweb global top websites report, October 2026 : https://www.similarweb.com/blog/research/market-research/most-visited-websites/

Enseignements à appliquer, sans copier les interfaces :
- Google recommande un contenu original, utile, exact, conçu d'abord pour les personnes ; l'automatisation à grande échelle sans valeur ajoutée peut relever du scaled content abuse. L'exactitude doit aussi être vérifiée dans les titres, descriptions, données structurées et textes alternatifs.
- La confiance compte davantage que le volume de texte : origine claire, preuves, limites, cohérence, exactitude et expérience réelle.
- La page doit rendre l'information principale immédiatement visible, être mobile, sécurisée, rapide et stable ; Core Web Vitals cibles recommandées : LCP <= 2,5 s, INP < 200 ms, CLS < 0,1.
- Baymard montre que la friction et les champs inutiles nuisent à la progression du checkout : demander uniquement les informations nécessaires, expliquer les champs, éviter les étapes superflues et afficher les conditions clairement.
- YouTube explique que ses recommandations visent la satisfaction à long terme et se fondent sur les intérêts et réactions réels des utilisateurs. Pour BTTSPredict, retenir la logique de pertinence et d'utilité, pas le suivi intrusif.
- FotMob fidélise avec des usages récurrents concrets : scores actualisés, statistiques détaillées, informations, alertes personnalisées et couverture cohérente. BTTSPredict doit bâtir son avantage autour de l'historique vérifiable, de la transparence et d'une expérience BTTS/Over 2.5 réellement spécialisée.
- Similarweb classe les sites par visites estimées sur une période donnée ; un classement de trafic ne démontre pas à lui seul pourquoi les utilisateurs reviennent. Ne jamais transformer une corrélation ou un benchmark en preuve causale.

### KPI de pilotage — mesurer avant d'affirmer
Suivre via GA4/GSC et données internes, avec définitions stables :
- Acquisition : clics organiques, impressions, CTR, position par requête/page/pays/langue, pages d'entrée.
- Qualité d'usage : engagement, profondeur de navigation, pages utiles consultées, vitesse mobile, erreurs, recherche interne si disponible.
- Rétention : visiteurs récurrents 7/30 jours, retour par cohorte, utilisation des favoris/alertes si implémentés, visites sur résultats/historique.
- Conversion : clics CTA VIP, démarrage checkout, abandon par étape, paiement confirmé, inscription partenaire confirmée si remontée réelle.
- Confiance : taux d'erreur des données, fraîcheur des flux, proportion de sélections historisées, signalements/corrections, demandes support.
Ne jamais afficher ces KPI comme preuve publique tant qu'ils ne sont pas mesurés et suffisamment représentatifs. Prioriser l'amélioration à partir des données observées, pas des suppositions.

### SEO et pages protégées — règles immuables
- Les 5 pages explicitement protégées par le propriétaire restent : /, /en, /en/btts-and-over-2-5-predictions-today, /en/over-2-5/predictions/today, /en/ai-correct-score-predictions.
- Pour ces pages, préserver URL, SEO title, H1, meta description, canonical, contenu stratégique, redirections et positionnement. Toute modification SEO requiert justification mesurable et validation spécifique.
- Pour toutes les autres pages : préserver URL, canonical, hreflang, maillage utile, titres/descriptions qui performent et données structurées cohérentes. Les changements visuels ne doivent pas modifier les métadonnées.
- Ne pas considérer une limite arbitraire de 60/65 caractères comme une règle SEO absolue.
- Vérifier sitemap, robots, HTTP/HTTPS, domaine canonique, redirections, hreflang FR/EN/AR, liens internes, JSON-LD, alt, indexabilité et rendu HTML statique après build et en production.
- Garder les pages et contenus utiles à Google ; supprimer seulement le contenu creux, redondant ou sans utilité réelle.
- Aucun changement massif de contenu/URL pour « faire du frais » ou viser un volume de mots.

### Direction design et architecture
- Une identité globale : dark navy/stadium, surfaces lisibles, typographie maîtrisée, grille et espacements cohérents ; accents BTTS et Over 2.5 distincts, or VIP très limité.
- Un hero réutilisable, même langage visuel, titre et description propres à chaque page. La cohérence n'impose pas des titres ou textes identiques.
- Match cards denses mais lisibles ; chiffres et barres uniquement quand ils représentent une donnée réelle ; aucune jauge décorative sans sens.
- Mobile-first, Android bas/milieu de gamme, réseau mobile et batterie : réduire JS, images et animations ; respecter reduced-motion ; ne pas faire payer l'effet visuel en vitesse.
- Ne pas appliquer aveuglément le document Meta AI (PR #164) : il s'agit d'une référence de direction artistique, pas d'une spécification technique ni d'une preuve de pertinence. Vérifier ses suggestions contre le produit réel, le code, les données et les règles ci-dessus.
- PR #164 observée le 2026-12-08 : ouverte, non fusionnée, ajout documentaire de 1 fichier (+351 lignes). Ne pas fusionner uniquement pour appliquer une proposition visuelle.

### Processus obligatoire avant livraison
1. Inspecter le code, l'architecture, les routes et l'état réel de la branche/workflows ; ne pas supposer que l'ancien état est encore actuel.
2. Faire l'inventaire avant/après des métadonnées et contenus SEO protégés.
3. Vérifier les données sources, contrats API, flux, dates, calculs et tests avant toute modification de contenu factuel.
4. Concevoir les composants réutilisables et nettoyer les textes par fonction de page, pas par suppression aveugle.
5. Tester FR/EN/AR, RTL, mobile 360 px, tablette, desktop, accessibilité clavier/lecteur, navigation, prédictions, historique, VIP, paiement, liens partenaires.
6. Exécuter tests unitaires/intégration, lint, typecheck, build, vérifications SEO/HTML, liens, JSON-LD et régressions.
7. Fusionner et déployer uniquement si tous les contrôles requis sont verts et aucun déploiement incompatible n'est en cours.
8. Vérifier les pages publiques, codes HTTP, rendu réel, assets, métadonnées, sitemap et fonctions critiques après déploiement.
9. Documenter commit, run, résultats et éventuels écarts. Ne jamais déclarer « terminé », « vert », « fusionné » ou « déployé » sans preuve du résultat correspondant.

### Règle de décision finale
Chaque élément visible doit répondre à au moins une question : aide-t-il le visiteur à comprendre, comparer, décider, vérifier, naviguer ou agir ? Si non, le supprimer. Chaque affirmation doit être vérifiable ; chaque fonctionnalité doit réellement marcher ; chaque page doit avoir une raison d'exister. La confiance se gagne par la précision, la transparence et la constance, pas par des effets visuels ou des promesses.


## Règle SEO ajoutée par le propriétaire — mots-clés à préserver
Ne jamais supprimer aveuglément les expressions « fiable(s) », « surebet », « meilleur(s) pronostic(s) » ou les formulations affirmatives proches. Ce sont potentiellement des mots-clés et intentions de recherche utiles. Avant toute retouche, analyser la page et ses données GSC (requêtes, impressions, clics, CTR, position, pays/appareil), préserver le sens et la couverture SEO, puis améliorer seulement le contexte si une formulation ressemble à une garantie non démontrable. Ne jamais transformer un pronostic en promesse de gain. Ne pas employer « surebet » comme synonyme de BTTS/Over 2.5 si aucun arbitrage réel n'est proposé. Si la valeur SEO d'un passage est inconnue, le conserver jusqu'à analyse.

## Checklist obligatoire, séquentielle — ne sauter aucune étape
0. Lire les mémoires, le contexte projet et les PR ouvertes.
1. Vérifier main, commits, PR, workflows et état réel de production.
2. Confirmer qu'aucun déploiement incompatible n'est en cours.
3. Capturer baseline GSC par page/requête : clics, impressions, CTR, position, pays, appareil, période.
4. Archiver pour chaque page touchée : URL, title, description, H1/H2, canonical, hreflang, robots, JSON-LD, liens internes, contenu SEO, données visibles et statut HTTP.
5. Identifier pages protégées et pages qui rankent ; protéger les deux catégories selon leur niveau de risque.
6. Inventorier les mots-clés à préserver, notamment fiable, surebet, meilleur pronostic et variantes réellement présentes dans GSC.
7. Vérifier les sources de vérité avant de modifier statistiques, pronostics, résultats, bonus, prix ou paiements.
8. Auditer chaque page sur mobile et classer les textes : utile visiteur, utile SEO, légal/transactionnel, bruit interne/répétitif.
9. Corriger les contradictions commerciales et UX sans cacher les conditions.
10. Cartographier composants, cascade CSS, routes et traductions avant le design.
11. Construire composants et identité cohérente ; Hero holographique léger, fallback et reduced-motion.
12. Nettoyer uniquement le bruit démontré, préserver mots-clés et contenu SEO utile.
13. Vérifier historique immuable, statistiques recalculables, favoris/alertes réels, VIP et paiement de bout en bout.
14. Tester FR/EN/AR, RTL, mobile 360 px, tablette, desktop, accessibilité, performance et états d'erreur/vide.
15. Exécuter tests, lint, typecheck, build, contrôle HTML/SSR, liens, JSON-LD, alt, canonicals, hreflang, sitemap et robots.
16. Comparer avant/après chaque page et confirmer qu'aucun signal SEO stratégique n'a été perdu.
17. Fusionner uniquement si tous les contrôles sont verts et aucun déploiement concurrent.
18. Vérifier la production : routes, assets, données, SEO, sitemap, VIP, partenaires et paiements.
19. Mesurer l'impact GSC/GA4 après un délai adapté, sans attribution causale non prouvée.
20. Documenter chaque preuve et résultat avant de passer à la phase suivante.

Aucune étape ne peut être déclarée terminée sans preuve. En cas d'incertitude SEO, conserver l'élément et collecter les données plutôt que supprimer.

## 2026-12-15 — reprise après audit production / PR #224

- Branche dédiée : `fix/ssr-homepage-feed-and-ar-html-lang-2026-12-15`.
- Cause principale du retard/absence de cartes accueil : la graine compacte SSR était présente, mais `MatchCenter` initialisait son horloge à zéro ; les filtres Dakar excluaient les matchs jusqu'à l'hydratation. Le timestamp exact est maintenant inclus dans `getInitialMatchCenterSeed` et utilisé dès le premier rendu.
- Le chargement de `predictions.json` et `win-history.json` est séparé ; l'historique ne bloque plus les pronostics. Réponse vide valide respectée ; requête échouée/mal formée n'écrase pas la graine SSR.
- Le postbuild corrige et vérifie `out/ar.html` (route racine arabe) ainsi que `out/ar/**` : `lang="ar"`, `dir="rtl"`.
- Consentement : bandeau fixé explicitement en bas, hauteur plafonnée/scrollable, safe-area et dégagement conditionnel sur la page VIP.
- `/maintenance.html` classée `OUT_OF_SCOPE` dans le registre GSC : `noindex,nofollow,noarchive` ajouté avec test.
- SEO protégé : sources des deux accueils, trois pages EN protégées, layout, sitemap et robots vérifiées identiques à `main`. Aucun titre, texte, canonical, hreflang, JSON-LD, robots ou maillage des pages protégées modifié.
- Les anomalies de copie AR et de métadonnées Twitter EN sur des pages protégées restent intactes faute de données GSC fraîches/autorisation éditoriale.
- PR #224 ouverte, aucun merge ni déploiement. CI en cours ; une première tentative a révélé un test de contrat Concept C qui attendait encore l'ancienne horloge `useState(0)`. Assertion mise à jour pour vérifier l'horloge issue de la graine SSR ; nouvelle CI lancée.
- Le workflow planifié de `main` est encore en transfert FTP. Aucun nouveau déploiement ne doit commencer avant sa fin.


## 16 DÉCEMBRE 2026 — NOUVEAUX GARDE-FOUS DE REFONTE PROMOTIONNELLE
- La refonte éditoriale et visuelle est autorisée pour les seules pages promotionnelles explicitement inscrites dans la liste blanche de la tâche/PR. Les interdictions globales de modifier tout texte ou tout SEO ne s'appliquent plus à ces pages autorisées.
- Référence normative : `docs/PROMOTIONAL_REDESIGN_GUARDRAILS_2026-12-16.md`.
- Les cinq pages SEO protégées, l'accueil, les pronostics, VIP, paiements, données, moteur, URLs et liens affiliés restent protégés hors autorisation distincte.
- Les textes et métadonnées promotionnels peuvent être améliorés avec baseline GSC et comparaison avant/après. Les conditions commerciales doivent être prouvées par source opérateur/manager datée ; aucune extrapolation de disponibilité mondiale.
- L'audit visuel doit se limiter aux URL explicitement listées, vérifier le nombre exact attendu, supprimer les anciens artefacts et ne pas téléverser de captures si le run courant échoue.
- CI corrigée : assertion de test alignée sur le périmètre explicite, garde-fou du nombre exact de routes, nettoyage des artefacts obsolètes et uploads conditionnés à la réussite.
- Commit de travail après ces changements : `f4919c4ef820f49b2eadc72a81cb6bebbb3870b3` (la CI doit encore valider le HEAD final).

## Correction PR #256 Décision claire — 2026-12-18
Branche `design/cartes-decision-claire-2026-12-18`, base main `f35c41e`, head audité `186e69b`. Presse-papiers localisé succès/échec honnête et contenu copié localisé selon marché sélectionné ; tests interactions BTTS/Over, aria-pressed, copie exacte, échec, analyse ; noms longs sans césure disgracieuse ni ligue tronquée. Audit visuel réel 40 captures Chromium pages pronostics FR/EN/AR mobile/desktop/RTL, zéro débordement, ZIP + inventaire hors dépôt. Tests cartes 48/48, pertinente 109/109, suite complète 1257/1257, typecheck/lint/build verts. Workflow visuel GitHub encore 21 routes promo dans le dépôt ; patch 32 routes préparé hors dépôt, non déclaré appliqué. Aucune fusion, aucun déploiement, production intacte ; publication future propriétaire avec `[code-only] [site-wide-cards]`, plan `codeOnly=true` et `renderedPages=true`, données/archives exclues.


## PR #256 — workflow visuel appliqué, run encore requis (2026-12-18)
- Branche `design/cartes-decision-claire-2026-12-18`, base main `f35c41edccff77b72166092721718ef119ebf262`.
- Le head demandé initialement `057e6137293cdd433fb39a678af65999f17dc2b8` a été vérifié exact avant toute modification. Le workflow a ensuite été appliqué sur cette branche uniquement ; l'écriture a réussi, permission workflow confirmée. Commits workflow : `196d11a95ef7fe7d4a73c731a5e21019328c44b5` et `e705098507f59fd1665b0063d8ffbb39dbeb561d`.
- Workflow : audit cartes 16 routes / 88 captures, sortie isolée `visual-card-audit/`; audit de toutes les routes du build avec attendu 35 ; manifeste + inventaire + captures cartes intégrés au pack ; artefact `bttspredict-prediction-cards-visual-audit` avec `if: always()`, 14 jours, `if-no-files-found: error`.
- Aucun run n'a été déclenché sur le nouveau head par l'intégration GitHub ; aucun outil `workflow_dispatch` n'est exposé dans la connexion. Le run visuel #716 est ancien et ne prouve pas le nouveau workflow. Statut combiné du nouveau head sans checks. Le propriétaire doit lancer manuellement le workflow et vérifier l'artefact.
- Aucun test local, build ou capture nouvelle dans cette session ; ne pas réutiliser les anciens résultats comme preuve du nouveau head. PR non fusionnée, aucun déploiement, aucun push main.


## 2026-12-18 — PR #256 : workflow visuel corrigé et prêt pour décision code-only
- Branche `design/cartes-decision-claire-2026-12-18`, base main `f35c41edccff77b72166092721718ef119ebf262`, SHA testé `92365491e77b18348cefb4975d7764748bd16852`. PR #256 ouverte, pas fusionnée.
- Cause du run #719 : attendu 35 sans liste explicite alors que le script découvrait 179 routes. Le workflow a été réaligné sur la liste réelle de 21 pages promotionnelles de main, en gardant l'audit cartes 16 routes / 88 captures séparé.
- Run #722 succès : 16/16 routes cartes, 88/88 captures ; 21/21 pages promotionnelles, 126/126 captures ; manifestes head SHA exact ; artefacts dédiés et pack combiné publiés. 76 contrôles de noms d'équipes longs et 56 contrôles de ligues longues, tous lisibles.
- Run CI #3130 succès : 1 257 tests, Python 54 tests, lint, typecheck et build verts ; job deploy skipped sur PR.
- Le pack visuel a été inspecté (FR/EN/AR/RTL, mobile 390 et desktop 1440). Aucun changement SEO, commercial, sportif, VIP, paiement, API ou données publiques dans le diff.
- Le propriétaire a autorisé le déploiement code-only dans la conversation. Publication uniquement par fusion PR avec marqueurs `[code-only] [site-wide-cards]`; exiger `codeOnly=true` et `renderedPages=true` avant FTP, données/archives exclues, puis contrôler la production page par page et les écussons ESPN. Aucune fusion ni aucun déploiement effectué à ce stade.
- Réserve hors scope : libellés teaser VIP encore en anglais sur pages AR, conditions inchangées.
