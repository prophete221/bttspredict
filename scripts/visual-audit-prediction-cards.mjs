import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import { failureAnnotation, pickInteractionCardIndex, selectCompetitionRoutes } from "./visual-audit-prediction-cards-lib.mjs";

/**
 * Visual proof for the prediction cards actually changed by PR #256.
 *
 * This is deliberately stricter than a route screenshot pass:
 * - every configured route must exist in the static build;
 * - every route must render at least one .cc3-card at mobile and desktop;
 * - BTTS pages must prove market selection, analysis expansion and copy state;
 * - the manifest records route, language, viewport, state, dimensions and file;
 * - any missing route/capture/state, overflow, page error or RTL failure exits 1.
 */
const BASE = process.env.VISUAL_AUDIT_BASE_URL || "http://127.0.0.1:3000";
const OUT = path.resolve("out");
const DEST = path.resolve(process.env.VISUAL_CARD_AUDIT_DEST || "visual-audit/prediction-cards");
const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: "desktop-1440", width: 1440, height: 900, isMobile: false, hasTouch: false },
];
const EXPECTED_ROUTE_COUNT = Number(process.env.VISUAL_CARD_EXPECTED_ROUTE_COUNT || 16);
// Deterministic rendering clock: competition/today cards filter out matches
// whose kickoff has passed, so an evening CI run would find empty pages for
// competitions that played earlier that day (observed 2026-12-18 20:49 GMT:
// Serie A 17:30/19:45 kickoffs, zero cards, audit correctly failed).
// Freeze the browser clock to the morning of the real feed date so the audit
// always renders the published day's real cards. Timers stay real; only
// Date/Date.now are fixed, and only on competition routes: freezing every
// route caused React hydration error #418 on Over/combined pages whose SSR
// countdown text is rendered at build time (observed 2026-12-18 evening).
// Competition cards arrive after a client fetch, so no SSR mismatch there.
// Home, BTTS and correct-score routes also tolerate the frozen clock
// (verified 2026-12-19 on branch data) and need it for determinism: with
// the wall clock, a long league name whose only matches kicked off earlier
// that day disappears from every card and the mandatory longLeagueNames
// state fails on time of day, not on card code (CI run 50490623527).
// Over and combined routes keep the wall clock because of the hydration
// mismatch above. This does not weaken any assertion.
let AUDIT_CLOCK_ISO = process.env.VISUAL_CARD_AUDIT_CLOCK || null;
const feed = JSON.parse(await fs.readFile(path.resolve("public/predictions.json"), "utf8"));
if (!AUDIT_CLOCK_ISO && /^\d{4}-\d{2}-\d{2}$/.test(feed.date || "")) {
  AUDIT_CLOCK_ISO = `${feed.date}T08:00:00.000Z`;
}
if (!AUDIT_CLOCK_ISO) {
  throw new Error("Visual card audit: no audit clock (feed date missing and VISUAL_CARD_AUDIT_CLOCK unset)");
}
// Competition routes follow the leagues actually present, eligible and
// displayable (+0/+1/+2 date tabs) in the real feed at the audit clock.
// When the real feed cannot prove them that day (2026-12-21 main feed:
// Premier League at +6, zero long names), selectCompetitionRoutes falls
// back to an explicit deterministic fixture served by interception on
// competition routes only; mode/reason land in the manifest/inventory
// and every assertion stays identical. Route/capture counts unchanged.
const competitionSelection = selectCompetitionRoutes(feed, AUDIT_CLOCK_ISO);
const ROUTES = [
  { route: "/", lang: "fr", kind: "home" },
  { route: "/en", lang: "en", kind: "home" },
  { route: "/ar", lang: "ar", kind: "home" },
  { route: "/btts/predictions/today", lang: "fr", kind: "btts", interactions: true },
  { route: "/en/btts/predictions/today", lang: "en", kind: "btts", interactions: true },
  { route: "/ar/btts/predictions/today", lang: "ar", kind: "btts", interactions: true },
  { route: "/over-2-5/predictions/today", lang: "fr", kind: "over" },
  { route: "/en/over-2-5/predictions/today", lang: "en", kind: "over" },
  { route: "/ar/over-2-5/predictions/today", lang: "ar", kind: "over" },
  ...competitionSelection.routes,
  { route: "/btts-and-over-2-5-predictions-today", lang: "fr", kind: "combined" },
  { route: "/en/btts-and-over-2-5-predictions-today", lang: "en", kind: "combined" },
  { route: "/ai-correct-score-predictions", lang: "fr", kind: "correct-score" },
  { route: "/ar/ai-correct-score-predictions", lang: "ar", kind: "correct-score" },
];

function buildFiles(route) {
  if (route === "/") return [path.join(OUT, "index.html")];
  return [
    path.join(OUT, `${route.slice(1)}.html`),
    path.join(OUT, route.slice(1), "index.html"),
  ];
}
function slug(route) {
  return route === "/" ? "home" : route.replace(/^\/+|\/+$/g, "").replace(/[^a-z0-9]+/gi, "__");
}
async function exists(file) {
  try { await fs.access(file); return true; } catch { return false; }
}
async function dimensions(file) {
  const meta = await sharp(file).metadata();
  return { width: meta.width || 0, height: meta.height || 0 };
}

if (ROUTES.length !== EXPECTED_ROUTE_COUNT) {
  throw new Error(`Prediction-card route scope mismatch: expected ${EXPECTED_ROUTE_COUNT}, configured ${ROUTES.length}`);
}
const missingBuildRoutes = [];
for (const item of ROUTES) {
  const candidates = buildFiles(item.route);
  const present = await Promise.all(candidates.map(exists));
  if (!present.some(Boolean)) missingBuildRoutes.push(item.route);
}
if (missingBuildRoutes.length) {
  throw new Error(`Prediction-card routes missing from build: ${missingBuildRoutes.join(", ")}`);
}

await fs.rm(DEST, { recursive: true, force: true });
await fs.mkdir(DEST, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined,
});
const manifest = {
  generatedAt: new Date().toISOString(),
  headSha: process.env.VISUAL_AUDIT_HEAD_SHA || process.env.GITHUB_SHA || null,
  workflowRunId: process.env.GITHUB_RUN_ID || null,
  source: competitionSelection.mode === "fixture"
    ? "Chromium, built branch static export, real repository data; competition routes on explicit deterministic fixture (see competitionSelection.reason)"
    : "Chromium, built branch static export, real repository data",
  auditClockISO: AUDIT_CLOCK_ISO,
  feedDate: feed.date || null,
  competitionSelection,
  expectedRouteCount: EXPECTED_ROUTE_COUNT,
  routeCount: ROUTES.length,
  viewports: VIEWPORTS.map(({ name, width, height }) => ({ name, width, height })),
  routes: [],
  captures: [],
  failures: [],
  auxiliaryChecks: [],
  specialStates: {
    longTeamNames: false,
    longLeagueNames: false,
    missingOdds: false,
    formAvailable: false,
    formUnavailable: false,
    vipVisible: false,
  },
};

async function inspectPage(page, item, viewport) {
  return page.evaluate(({ lang }) => {
    const cards = [...document.querySelectorAll(".cc3-card")];
    const visibleCards = cards.filter(card => {
      const rect = card.getBoundingClientRect();
      const style = getComputedStyle(card);
      return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden";
    });
    const teamNames = [...document.querySelectorAll(".cc3-tname")].map(el => el.textContent?.trim() || "");
    const leagues = [...document.querySelectorAll(".cc3-league")].map(el => el.textContent?.trim() || "");
    const odds = [...document.querySelectorAll(".cc3-modds")].map(el => el.textContent?.trim() || "");
    const forms = [...document.querySelectorAll(".cc3-form")];
    const longNameCandidates = visibleCards.map(card => ({
      cardIndex: cards.indexOf(card),
      teamNames: [...card.querySelectorAll(".cc3-tname")].map(el => el.textContent?.trim() || "").filter(text => text.length >= 18),
      leagueNames: [...card.querySelectorAll(".cc3-league")].map(el => el.textContent?.trim() || "").filter(text => text.length >= 18),
    })).filter(candidate => candidate.teamNames.length || candidate.leagueNames.length);
    const scoreLongNameCard = candidate => Number(candidate.teamNames.length > 0) + Number(candidate.leagueNames.length > 0);
    const longestInCard = candidate => Math.max(0, ...candidate.teamNames.map(text => text.length), ...candidate.leagueNames.map(text => text.length));
    longNameCandidates.sort((a, b) => scoreLongNameCard(b) - scoreLongNameCard(a) || longestInCard(b) - longestInCard(a));
    const longNameCardIndex = longNameCandidates[0]?.cardIndex ?? null;
    const longNameCardRect = longNameCardIndex === null ? null : (() => {
      const rect = cards[longNameCardIndex]?.getBoundingClientRect();
      return rect ? { left: rect.left, right: rect.right, width: rect.width, height: rect.height } : null;
    })();
    const longTeamChecks = visibleCards.flatMap(card => {
      const cardIndex = cards.indexOf(card);
      const cardRect = card.getBoundingClientRect();
      return [...card.querySelectorAll(".cc3-tname")]
        .map(el => {
          const text = el.textContent?.trim() || "";
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          const lineClamp = style.webkitLineClamp || "none";
          const clippedByOverflow = el.scrollWidth > el.clientWidth + 1
            && (style.overflowX === "hidden" || style.overflow === "hidden" || style.textOverflow === "ellipsis" || style.whiteSpace === "nowrap");
          const clippedByLineClamp = !["none", "unset", "0"].includes(lineClamp) && el.scrollHeight > el.clientHeight + 1;
          const truncated = clippedByOverflow || clippedByLineClamp;
          const clipped = rect.left < cardRect.left - 1 || rect.right > cardRect.right + 1
            || rect.left < -1 || rect.right > innerWidth + 1;
          const fontSize = Number.parseFloat(style.fontSize) || 0;
          return {
            cardIndex, text, length: text.length, width: rect.width, height: rect.height,
            scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, scrollHeight: el.scrollHeight, clientHeight: el.clientHeight,
            whiteSpace: style.whiteSpace, overflowX: style.overflowX, textOverflow: style.textOverflow,
            lineClamp, fontSize, truncated, clipped,
            readable: rect.width > 0 && rect.height > 0 && fontSize >= 11 && !truncated && !clipped,
          };
        })
        .filter(check => check.length >= 18);
    });
    const longLeagueChecks = visibleCards.flatMap(card => {
      const cardIndex = cards.indexOf(card);
      const cardRect = card.getBoundingClientRect();
      return [...card.querySelectorAll(".cc3-league")]
        .map(el => {
          const text = el.textContent?.trim() || "";
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          const truncated = el.scrollWidth > el.clientWidth + 1
            && (style.overflowX === "hidden" || style.textOverflow === "ellipsis" || style.whiteSpace === "nowrap");
          const clipped = rect.left < cardRect.left - 1 || rect.right > cardRect.right + 1
            || rect.left < -1 || rect.right > innerWidth + 1;
          const fontSize = Number.parseFloat(style.fontSize) || 0;
          return {
            cardIndex, text, length: text.length, width: rect.width, height: rect.height,
            scrollWidth: el.scrollWidth, clientWidth: el.clientWidth,
            whiteSpace: style.whiteSpace, overflowX: style.overflowX,
            textOverflow: style.textOverflow, fontSize, truncated, clipped,
            readable: rect.width > 0 && rect.height > 0 && fontSize >= 11 && !truncated && !clipped,
          };
        })
        .filter(check => check.length >= 18);
    });
    return {
      url: location.href,
      title: document.title,
      htmlLang: document.documentElement.lang || "",
      htmlDir: document.documentElement.dir || "",
      direction: getComputedStyle(document.documentElement).direction,
      expectedLang: lang,
      cardCount: cards.length,
      visibleCardCount: visibleCards.length,
      documentWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      viewportWidth: innerWidth,
      horizontalOverflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) > innerWidth + 1,
      longestTeamName: teamNames.sort((a, b) => b.length - a.length)[0] || "",
      longestLeagueName: leagues.sort((a, b) => b.length - a.length)[0] || "",
      longNameCardIndex,
      longNameCardRect,
      longTeamChecks,
      longLeagueChecks,
      missingOddsCount: odds.filter(value => value === "—" || value === "-").length,
      formCount: forms.length,
      cardsWithoutForm: visibleCards.filter(card => !card.querySelector(".cc3-form")).length,
      firstCardRect: (() => { const r = visibleCards[0]?.getBoundingClientRect(); return r ? { left: r.left, right: r.right, width: r.width, height: r.height } : null; })(),
      clippedMarketCount: visibleCards.reduce((count, card) => {
        const cardRect = card.getBoundingClientRect();
        return count + [...card.querySelectorAll(".cc3-mkt")].filter(market => {
          const r = market.getBoundingClientRect();
          return r.left < cardRect.left - 1 || r.right > cardRect.right + 1;
        }).length;
      }, 0),
      vipVisible: [...document.querySelectorAll(".cc3-vipslot, .cc3-vipcover, .cc3-card--vip")].some(el => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      }),
    };
  }, { lang: item.lang });
}

async function recordCapture(page, item, viewport, state, target, details, extra = {}) {
  const file = path.relative(DEST, target).split(path.sep).join("/");
  if (!(await exists(target))) throw new Error(`Mandatory capture missing: ${file}`);
  const dims = await dimensions(target);
  if (dims.width < 240 || dims.height < 80) throw new Error(`Mandatory capture has invalid dimensions ${dims.width}x${dims.height}: ${file}`);
  manifest.captures.push({
    route: item.route,
    language: item.lang,
    kind: item.kind,
    viewport: viewport.name,
    viewportWidth: viewport.width,
    viewportHeight: viewport.height,
    state,
    file,
    imageWidth: dims.width,
    imageHeight: dims.height,
    cardCount: details.cardCount,
    visibleCardCount: details.visibleCardCount,
    horizontalOverflow: details.horizontalOverflow,
    longestTeamName: details.longestTeamName,
    longestLeagueName: details.longestLeagueName,
    longNameCardIndex: details.longNameCardIndex,
    longTeamChecks: details.longTeamChecks,
    longLeagueChecks: details.longLeagueChecks,
    ...extra,
  });
}

try {
  for (const item of ROUTES) {
    const routeRecord = { ...item, viewports: {} };
    manifest.routes.push(routeRecord);
    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
        isMobile: viewport.isMobile,
        hasTouch: viewport.hasTouch,
        permissions: ["clipboard-read", "clipboard-write"],
      });
      await context.addInitScript((clockIso) => {
        localStorage.setItem("bttsbet_cookie_consent", JSON.stringify({
          status: "accepted", preferences: { analytics: false }, timestamp: "visual-card-audit",
        }));
        if (clockIso) {
          const fixed = new Date(clockIso).getTime();
          const RealDate = Date;
          class AuditDate extends RealDate {
            constructor(...args) { super(...(args.length ? args : [fixed])); }
            static now() { return fixed; }
          }
          window.Date = AuditDate;
        }
      }, ["competition", "home", "btts", "correct-score"].includes(item.kind) ? AUDIT_CLOCK_ISO : null);
      const page = await context.newPage();
      page.setDefaultNavigationTimeout(30000);
      page.setDefaultTimeout(15000);
      const pageErrors = [];
      const consoleErrors = [];
      const networkErrors = [];
      const ignoredEspnImageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));
      page.on("console", message => {
        if (message.type() !== "error") return;
        const text = message.text();
        const locationUrl = message.location()?.url || "";
        // Chromium reports blocked remote crests as generic console resource
        // errors. They are classified only when the matching requestfailed
        // evidence is an ESPN image; all other console errors remain fatal.
        if (text.includes("ERR_TUNNEL_CONNECTION_FAILED") && ignoredEspnImageErrors.length) {
          ignoredEspnImageErrors.push(`console ${locationUrl} ${text}`);
          return;
        }
        consoleErrors.push(locationUrl ? `${text} at ${locationUrl}` : text);
      });
      page.on("requestfailed", request => {
        const error = request.failure()?.errorText || "request failed";
        // Remote crests are not card logic; a tunnel/DNS failure in the audit
        // sandbox is recorded separately and must not hide a real page error.
        if (request.resourceType() === "image" && /espncdn\.com/.test(request.url())) { ignoredEspnImageErrors.push(`${error} ${request.url()}`); return; }
        if (error !== "net::ERR_ABORTED") networkErrors.push(`${error} ${request.url()}`);
      });
      page.on("response", response => {
        if (response.status() >= 400) networkErrors.push(`HTTP ${response.status()} ${response.url()}`);
      });

      try {
        if (item.kind === "competition" && competitionSelection.mode === "fixture") {
          await page.route("**/predictions-competitions.json", route => route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify(competitionSelection.fixtureFeed),
          }));
        }
        const response = await page.goto(BASE + item.route, { waitUntil: "domcontentloaded", timeout: 30000 });
        if (response?.status() !== 200) throw new Error(`HTTP ${response?.status()}`);
        if (item.kind === "competition" && item.dayOffset > 0) {
          // Earliest displayable match is on the +1/+2 tab; the page
          // defaults to today, so click the matching date tab for real.
          const dateTabs = page.locator('[role="group"] button');
          await dateTabs.nth(item.dayOffset).click({ timeout: 15000 });
        }
        await page.waitForSelector(".cc3-card", { state: "visible", timeout: 20000 });
        await page.waitForTimeout(700);
        const firstCard = page.locator(".cc3-card").first();
        await firstCard.scrollIntoViewIfNeeded();
        await page.waitForFunction(() => {
          const card = document.querySelector(".cc3-card");
          return card && Number(getComputedStyle(card).opacity) > 0.9;
        }, null, { timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(350);
        let details = await inspectPage(page, item, viewport);
        if (!details.visibleCardCount) throw new Error("No visible .cc3-card rendered");
        if (!details.firstCardRect || details.firstCardRect.width < 240) {
          throw new Error(`First prediction card collapsed: ${JSON.stringify(details.firstCardRect)}`);
        }
        if (details.firstCardRect.left < -1 || details.firstCardRect.right > viewport.width + 1) {
          throw new Error(`First prediction card outside viewport: ${JSON.stringify(details.firstCardRect)}`);
        }
        if (details.clippedMarketCount) {
          throw new Error(`Clipped prediction markets: ${details.clippedMarketCount}`);
        }
        if (details.htmlLang !== item.lang) throw new Error(`html lang ${details.htmlLang}, expected ${item.lang}`);
        if (item.lang === "ar" && (details.htmlDir !== "rtl" || details.direction !== "rtl")) {
          throw new Error(`Arabic route is not RTL: dir=${details.htmlDir}, direction=${details.direction}`);
        }
        if (details.horizontalOverflow) {
          throw new Error(`Horizontal overflow: document ${details.documentWidth}px, viewport ${details.viewportWidth}px`);
        }
        const longTeamFailures = (details.longTeamChecks || []).filter(check => !check.readable);
        if (longTeamFailures.length) {
          throw new Error(`Long team name not readable (truncation/clipping/small font): ${JSON.stringify(longTeamFailures.slice(0, 3))}`);
        }
        manifest.specialStates.longTeamNames ||= (details.longTeamChecks || []).some(check => check.readable);
        if (details.longNameCardIndex !== null && (!details.longNameCardRect || details.longNameCardRect.width < 240
          || details.longNameCardRect.left < -1 || details.longNameCardRect.right > viewport.width + 1)) {
          throw new Error(`Long-name prediction card collapsed/outside viewport: ${JSON.stringify(details.longNameCardRect)}`);
        }
        const longLeagueFailures = (details.longLeagueChecks || []).filter(check => !check.readable);
        if (longLeagueFailures.length) {
          throw new Error(`Long league name not readable (truncation/clipping/small font): ${JSON.stringify(longLeagueFailures.slice(0, 3))}`);
        }
        manifest.specialStates.longLeagueNames ||= (details.longLeagueChecks || []).some(check => check.readable);
        manifest.specialStates.missingOdds ||= details.missingOddsCount > 0;
        manifest.specialStates.formAvailable ||= details.formCount > 0;
        manifest.specialStates.formUnavailable ||= details.cardsWithoutForm > 0;
        manifest.specialStates.vipVisible ||= details.vipVisible;

        const baseName = `${slug(item.route)}-${viewport.name}`;
        const normalFile = path.join(DEST, `${baseName}-normal.png`);
        const normalCard = Number.isInteger(details.longNameCardIndex)
          ? page.locator(".cc3-card").nth(details.longNameCardIndex)
          : firstCard;
        await normalCard.scrollIntoViewIfNeeded();
        await normalCard.screenshot({ path: normalFile, timeout: 30000 });
        await recordCapture(page, item, viewport, "normal", normalFile, details, {
          missingOddsCount: details.missingOddsCount,
          formCount: details.formCount,
          vipVisible: details.vipVisible,
        });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(150);
        const pageFile = path.join(DEST, `${baseName}-page-top.png`);
        await page.screenshot({ path: pageFile, fullPage: false, timeout: 30000 });
        await recordCapture(page, item, viewport, "page-top", pageFile, details);

        const interaction = { required: Boolean(item.interactions) };
        if (item.interactions) {
          // The first card of the day may legitimately carry a single
          // market (observed 2026-12-19). Prove the interactions on the
          // first card that really has two selectable markets, an analysis
          // panel and a copy button; fail when no such card exists.
          const descriptors = await page.evaluate(() =>
            [...document.querySelectorAll(".cc3-card")].map(card => ({
              marketCount: card.querySelectorAll("[data-cc3-market]").length,
              hasAnalysis: Boolean(card.querySelector("details.cc3-details")),
              hasCopy: Boolean(card.querySelector('[data-cc3-action="copy"]')),
            })));
          const interactionCardIndex = pickInteractionCardIndex(descriptors);
          if (interactionCardIndex < 0) {
            throw new Error(
              "No BTTS card with at least 2 selectable markets, analysis panel and copy button "
              + `among ${descriptors.length} card(s): ${JSON.stringify(descriptors)}`,
            );
          }
          interaction.cardIndex = interactionCardIndex;
          interaction.cardDescriptors = descriptors;
          const interactionCard = page.locator(".cc3-card").nth(interactionCardIndex);
          await interactionCard.scrollIntoViewIfNeeded();
          const markets = interactionCard.locator("[data-cc3-market]");
          const marketCount = await markets.count();
          if (marketCount < 2) throw new Error(`Expected at least 2 selectable markets, found ${marketCount}`);
          const marketIds = [];
          for (let i = 0; i < marketCount; i++) marketIds.push(await markets.nth(i).getAttribute("data-cc3-market"));
          interaction.marketIds = marketIds;

          for (const [index, state] of [[0, "btts-selected"], [1, "over-selected"]]) {
            await markets.nth(index).click();
            await page.waitForFunction(({ cardIndex, marketIndex }) => {
              const card = document.querySelectorAll(".cc3-card")[cardIndex];
              const buttons = card?.querySelectorAll("[data-cc3-market]");
              return buttons?.[marketIndex]?.getAttribute("aria-pressed") === "true";
            }, { cardIndex: interactionCardIndex, marketIndex: index });
            const pressed = [];
            for (let i = 0; i < marketCount; i++) pressed.push(await markets.nth(i).getAttribute("aria-pressed"));
            if (pressed[index] !== "true") throw new Error(`${state}: aria-pressed=${pressed[index]}`);
            const file = path.join(DEST, `${baseName}-${state}.png`);
            await interactionCard.screenshot({ path: file, timeout: 30000 });
            details = await inspectPage(page, item, viewport);
            await recordCapture(page, item, viewport, state, file, details, { ariaPressed: pressed, interactionCardIndex });
            interaction[state] = { ariaPressed: pressed, file: path.basename(file) };
          }

          const detailsPanel = interactionCard.locator("details.cc3-details").first();
          if (await detailsPanel.count()) {
            await detailsPanel.locator("summary").click();
            await page.waitForFunction(cardIndex =>
              document.querySelectorAll(".cc3-card")[cardIndex]
                ?.querySelector("details.cc3-details")?.open === true, interactionCardIndex);
            const file = path.join(DEST, `${baseName}-analysis-open.png`);
            await interactionCard.screenshot({ path: file, timeout: 30000 });
            details = await inspectPage(page, item, viewport);
            await recordCapture(page, item, viewport, "analysis-open", file, details, { interactionCardIndex });
            interaction.analysisOpen = { file: path.basename(file) };
            await detailsPanel.locator("summary").click();
            await page.waitForFunction(cardIndex =>
              document.querySelectorAll(".cc3-card")[cardIndex]
                ?.querySelector("details.cc3-details")?.open === false, interactionCardIndex);
            interaction.analysisClosedAfterToggle = true;
          } else {
            throw new Error("Mandatory analysis panel missing on BTTS interaction card");
          }

          const copyButton = interactionCard.locator('[data-cc3-action="copy"]').first();
          if (!(await copyButton.count())) throw new Error("Mandatory copy button missing on BTTS interaction card");
          await copyButton.click();
          await page.waitForFunction(cardIndex => {
            const state = document.querySelectorAll(".cc3-card")[cardIndex]
              ?.querySelector('[data-cc3-action="copy"]')?.getAttribute("data-copy-state");
            return state === "success" || state === "failed";
          }, interactionCardIndex);
          const copyState = await copyButton.getAttribute("data-copy-state");
          const copyLabel = (await copyButton.innerText()).trim();
          const file = path.join(DEST, `${baseName}-copy-${copyState}.png`);
          await interactionCard.screenshot({ path: file, timeout: 30000 });
          details = await inspectPage(page, item, viewport);
          await recordCapture(page, item, viewport, `copy-${copyState}`, file, details, { copyState, copyLabel, interactionCardIndex });
          interaction.copy = { state: copyState, label: copyLabel, file: path.basename(file) };
          if (!["success", "failed"].includes(copyState)) throw new Error(`Invalid copy state ${copyState}`);
        }

        if (pageErrors.length) throw new Error(`Page errors: ${pageErrors.join(" | ")}`);
        if (consoleErrors.length) throw new Error(`Console errors: ${consoleErrors.join(" | ")}`);
        if (networkErrors.length) throw new Error(`Network errors: ${networkErrors.join(" | ").slice(0, 1200)}`);
        routeRecord.viewports[viewport.name] = { ok: true, details, interaction, pageErrors, consoleErrors, networkErrors, ignoredEspnImageErrorCount: ignoredEspnImageErrors.length };
      } catch (error) {
        const message = String(error?.message || error).slice(0, 1200);
        manifest.failures.push({ route: item.route, viewport: viewport.name, message, pageErrors, consoleErrors, networkErrors, ignoredEspnImageErrorCount: ignoredEspnImageErrors.length });
        routeRecord.viewports[viewport.name] = { ok: false, message, pageErrors, consoleErrors, networkErrors, ignoredEspnImageErrorCount: ignoredEspnImageErrors.length };
        console.error(`VISUAL_CARD_FAILURE route=${item.route} viewport=${viewport.name} ${message}`);
      } finally {
        await context.close();
      }
    }
  }

  // Auxiliary EN correct-score security smoke check. It is intentionally
  // outside the 16-route / 88-capture card manifest so the historical audit
  // contract remains unchanged while the previously uncovered EN page is
  // still exercised in a real browser at mobile width.
  {
    const route = "/en/ai-correct-score-predictions";
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    try {
      await context.addInitScript(clockIso => {
        localStorage.setItem("bttsbet_cookie_consent", JSON.stringify({
          status: "accepted", preferences: { analytics: false }, timestamp: "visual-card-audit-en-correct-score",
        }));
        const fixed = new Date(clockIso).getTime();
        const RealDate = Date;
        class AuditDate extends RealDate {
          constructor(...args) { super(...(args.length ? args : [fixed])); }
          static now() { return fixed; }
        }
        window.Date = AuditDate;
      }, AUDIT_CLOCK_ISO);
      const page = await context.newPage();
      const pageErrors = [];
      const consoleErrors = [];
      const ignoredEspnImageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));
      page.on("console", message => {
        if (message.type() !== "error") return;
        const text = message.text();
        // Same classification as the main routes: blocked remote ESPN
        // crests only, proven by the matching requestfailed evidence.
        if (text.includes("ERR_TUNNEL_CONNECTION_FAILED") && ignoredEspnImageErrors.length) {
          ignoredEspnImageErrors.push(`console ${text}`);
          return;
        }
        consoleErrors.push(text);
      });
      page.on("requestfailed", request => {
        if (request.resourceType() === "image" && /espncdn\.com/.test(request.url())) {
          ignoredEspnImageErrors.push(`${request.failure()?.errorText || "request failed"} ${request.url()}`);
        }
      });
      const response = await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 30000 });
      if (response?.status() !== 200) throw new Error(`HTTP ${response?.status()}`);
      // The English route intentionally uses its own correct-score-card
      // markup; FR/AR use PredictionCardCompact and .cc3-xchip. Assert the
      // actual EN component instead of borrowing the FR/AR selector.
      await page.waitForSelector(".correct-score-card__score", { state: "visible", timeout: 20000 });
      const result = await page.evaluate(() => {
        const cards = [...document.querySelectorAll(".correct-score-card")];
        const scores = cards.map(card => card.querySelector(".correct-score-card__score"));
        const cardText = cards.map(card => card.textContent || "").join(" ");
        const ariaText = [...document.querySelectorAll("[aria-label]")].map(el => el.getAttribute("aria-label") || "").join(" ");
        const scoreText = scores.map(score => score?.textContent || "");
        return {
          lang: document.documentElement.lang,
          cardCount: cards.length,
          scoreCount: scores.filter(Boolean).length,
          scoreText,
          cardText,
          ariaText,
          hasMaskedScore: scoreText.length > 0 && scoreText.every(value => value.includes("•-•")),
        };
      });
      if (result.lang !== "en") throw new Error(`html lang ${result.lang}, expected en`);
      if (!result.cardCount || result.scoreCount !== result.cardCount || !result.hasMaskedScore) {
        throw new Error(`EN correct-score cards or masked score missing: ${JSON.stringify({ cardCount: result.cardCount, scoreCount: result.scoreCount, scoreText: result.scoreText })}`);
      }
      // Match score separators without confusing dates or longer numeric tokens.
      const exactScorePattern = /(?<!\d)\d{1,2}\s*[-–]\s*\d{1,2}(?!\d)/;
      if (exactScorePattern.test(result.cardText) || exactScorePattern.test(result.ariaText)) {
        throw new Error("EN correct-score route exposes a numeric score in card DOM or aria-label");
      }
      if (pageErrors.length || consoleErrors.length) {
        throw new Error(`EN correct-score browser errors: ${[...pageErrors, ...consoleErrors].join(" | ")}`);
      }
      manifest.auxiliaryChecks.push({ route, viewport: "mobile-390", ok: true, cardCount: result.cardCount, scoreCount: result.scoreCount, hasMaskedScore: result.hasMaskedScore });
      console.log(`VISUAL_CARD_AUXILIARY_CHECK route=${route} viewport=mobile-390 cards=${result.cardCount} scores=${result.scoreCount} masked=true`);
    } catch (error) {
      const message = String(error?.message || error).slice(0, 1200);
      manifest.failures.push({ route, viewport: "mobile-390", message: `EN correct-score auxiliary check: ${message}` });
      console.error(`VISUAL_CARD_FAILURE route=${route} viewport=mobile-390 ${message}`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

const requiredSpecialStates = ["longTeamNames", "longLeagueNames", "missingOdds", "formAvailable", "formUnavailable", "vipVisible"];
for (const key of requiredSpecialStates) {
  if (!manifest.specialStates[key]) {
    manifest.failures.push({ route: "special-states", viewport: "all", message: `Mandatory special state not observed in real data: ${key}` });
  }
}
const expectedCaptures = ROUTES.length * VIEWPORTS.length * 2
  + ROUTES.filter(item => item.interactions).length * VIEWPORTS.length * 4;
const envExpectedCaptures = Number(process.env.VISUAL_CARD_EXPECTED_CAPTURE_COUNT || expectedCaptures);
if (envExpectedCaptures !== expectedCaptures) {
  manifest.failures.push({ route: "manifest", viewport: "all", message: `Configured expected capture count ${envExpectedCaptures} != computed ${expectedCaptures}` });
}
manifest.expectedCaptureCount = expectedCaptures;
manifest.captureCount = manifest.captures.length;
if (manifest.captureCount !== expectedCaptures) {
  manifest.failures.push({
    route: "manifest", viewport: "all",
    message: `Mandatory capture count mismatch: expected ${expectedCaptures}, produced ${manifest.captureCount}`,
  });
}
for (const capture of manifest.captures) {
  if (!(await exists(path.join(DEST, capture.file)))) {
    manifest.failures.push({ route: capture.route, viewport: capture.viewport, message: `Manifest file missing: ${capture.file}` });
  }
}

const contactDir = path.join(DEST, "contact-sheets");
await fs.mkdir(contactDir, { recursive: true });
const sheetCaptures = manifest.captures.filter(capture => capture.state !== "page-top");
for (let offset = 0; offset < sheetCaptures.length; offset += 12) {
  const batch = sheetCaptures.slice(offset, offset + 12);
  const cellW = 300, cellH = 470, columns = 3;
  const composites = [];
  for (let i = 0; i < batch.length; i++) {
    const capture = batch[i];
    const thumb = await sharp(path.join(DEST, capture.file))
      .resize(280, 410, { fit: "contain", background: "#101820" }).png().toBuffer();
    const labelText = `${capture.route} ${capture.viewport} ${capture.state}`.slice(0, 48)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const label = Buffer.from(`<svg width="290" height="34"><rect width="290" height="34" fill="#101820"/><text x="5" y="21" font-size="11" fill="#ffffff">${labelText}</text></svg>`);
    const x = (i % columns) * cellW + 5;
    const y = Math.floor(i / columns) * cellH;
    composites.push({ input: thumb, left: x + 5, top: y + 38 });
    composites.push({ input: label, left: x, top: y });
  }
  const sheet = path.join(contactDir, `prediction-cards-${String(Math.floor(offset / 12) + 1).padStart(3, "0")}.jpg`);
  await sharp({ create: { width: cellW * columns, height: cellH * Math.ceil(batch.length / columns), channels: 3, background: "#0b1117" } })
    .composite(composites).jpeg({ quality: 82 }).toFile(sheet);
}
manifest.contactSheets = (await fs.readdir(contactDir)).sort().map(file => `contact-sheets/${file}`);

const inventory = [
  "# INVENTAIRE_CAPTURES — cartes de pronostics PR #256",
  "",
  `Généré le ${manifest.generatedAt} — Chromium réel, build de la branche, données réelles du dépôt.`,
  "",
  `- Routes attendues : ${manifest.expectedRouteCount}`,
  `- Routes capturées : ${manifest.routes.length}`,
  `- Captures attendues : ${manifest.expectedCaptureCount}`,
  `- Captures produites : ${manifest.captureCount}`,
  `- Échecs : ${manifest.failures.length}`,
  `- États spéciaux : ${JSON.stringify(manifest.specialStates)}`,
  `- Compétition sélectionnée (mode ${manifest.competitionSelection.mode}${manifest.competitionSelection.reason ? `, raison : ${manifest.competitionSelection.reason}` : ""}) : ${manifest.competitionSelection.selected.map(entry => `${entry.league} (${entry.slug}, ${entry.matchCount} match(s), premier coup d'envoi ${entry.earliestKickoff}, onglet +${entry.dayOffset})`).join(" ; ")}`,
  `- Compétitions éligibles : ${manifest.competitionSelection.eligible.map(entry => entry.slug).join(", ")}`,
  "",
  "| Route | Langue | Viewport | État | Fichier | Dimensions image | Cartes visibles | Débordement | Équipes longues lisibles | Ligues longues lisibles |",
  "|---|---|---|---|---|---:|---:|---|---|---|",
  ...manifest.captures.map(c => {
    const teams = c.longTeamChecks?.length ? (c.longTeamChecks.every(check => check.readable) ? "oui" : "NON") : "—";
    const leagues = c.longLeagueChecks?.length ? (c.longLeagueChecks.every(check => check.readable) ? "oui" : "NON") : "—";
    return `| \`${c.route}\` | ${c.language} | ${c.viewport} ${c.viewportWidth}x${c.viewportHeight} | ${c.state} | \`${c.file}\` | ${c.imageWidth}x${c.imageHeight} | ${c.visibleCardCount} | ${c.horizontalOverflow ? "OUI" : "non"} | ${teams} | ${leagues} |`;
  }),
  "",
  "## Échecs",
  ...(manifest.failures.length ? manifest.failures.map(f => `- ${f.route} ${f.viewport} : ${f.message}`) : ["- Aucun."]),
  "",
].join("\n");
await fs.writeFile(path.join(DEST, "INVENTAIRE_CAPTURES.md"), inventory);
await fs.writeFile(path.join(DEST, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`VISUAL_CARD_AUDIT routes=${manifest.routeCount}/${manifest.expectedRouteCount} captures=${manifest.captureCount}/${manifest.expectedCaptureCount} contactSheets=${manifest.contactSheets.length} failures=${manifest.failures.length}`);
if (manifest.failures.length) {
  console.error(`VISUAL_CARD_FAILURES ${JSON.stringify(manifest.failures)}`);
  // Surface each failure as a GitHub annotation + step summary: detailed
  // job logs require authentication, annotations do not, and a CI-only
  // failure must remain diagnosable. Diagnostics only, no assertion change.
  for (const failure of manifest.failures) console.error(failureAnnotation(failure));
  if (process.env.GITHUB_STEP_SUMMARY) {
    const summary = [
      "## Visual card audit failures",
      "",
      `- Routes: ${manifest.routeCount}/${manifest.expectedRouteCount}`,
      `- Captures: ${manifest.captureCount}/${manifest.expectedCaptureCount}`,
      `- Competition selected: ${manifest.competitionSelection.selected.map(entry => entry.slug).join(", ")}`,
      `- Special states: ${JSON.stringify(manifest.specialStates)}`,
      "",
      ...manifest.failures.map(failure => `- \`${failure.route}\` ${failure.viewport}: ${failure.message}`),
      "",
    ].join("\n");
    await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
  }
  process.exitCode = 1;
}
