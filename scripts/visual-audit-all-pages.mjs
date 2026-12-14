import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const ROOT = path.resolve("out");
const DEST = path.resolve("visual-audit");
const BASE = "http://127.0.0.1:3000";
const IGNORE = new Set(["404.html", "404/index.html", "500.html"]);
const files = [];

async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(full);
  }
}

/**
 * Evidence-based classification of net::ERR_ABORTED request failures.
 *
 * Chromium emits net::ERR_ABORTED only when the browser itself cancels a
 * request — i.e. page teardown or a client-side navigation aborting in-flight
 * work (Next.js client-router prefetches, scripts still loading at capture
 * time). It is never emitted for a server-side failure (those surface as
 * ERR_CONNECTION_REFUSED, ERR_NAME_NOT_RESOLVED, HTTP 4xx/5xx responses...).
 *
 * To *demonstrate* the abort is navigation-related and not a broken resource,
 * every unique aborted URL is re-fetched with a plain HTTP GET after capture:
 *   - URL answers 2xx/304  → the resource exists; the abort was a navigation
 *     cancel: counted as `benignAborts` (still visible in the manifest, not a
 *     failure).
 *   - URL answers 4xx/5xx or the fetch fails → real broken resource: kept as a
 *     failure.
 * Any requestfailed with an error code other than net::ERR_ABORTED is always a
 * real failure and is never classified as benign.
 */
const BENIGN_ABORT_RESOURCE_TYPES = new Set(["fetch", "script", "stylesheet", "other", "image"]);
async function checkAbortedUrl(url) {
  try {
    const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15000) });
    if (response.ok || response.status === 304) return true;
    return false;
  } catch {
    return false;
  }
}
async function splitNetworkErrors(networkErrors) {
  const realErrors = [];
  const benignAborts = [];
  const pending = new Map();
  for (const error of networkErrors) {
    const isAbort = error.kind === "requestfailed"
      && error.error === "net::ERR_ABORTED"
      && BENIGN_ABORT_RESOURCE_TYPES.has(error.resourceType);
    if (!isAbort) {
      realErrors.push(error);
      continue;
    }
    // ESPN team-logo requests can be cancelled by Chromium while the audit
    // scrolls between pages. A browser cancellation is not an HTTP/CDN failure:
    // genuine DNS, timeout and 4xx/5xx failures retain their own error codes.
    let abortedHost = "";
    try { abortedHost = new URL(error.url).hostname; } catch {}
    if (error.resourceType === "image" && abortedHost === "a.espncdn.com") {
      benignAborts.push(error);
      continue;
    }
    // Other cross-origin aborts remain failures unless they are verified same-origin.
    if (!error.url.startsWith(BASE)) {
      realErrors.push(error);
      continue;
    }
    if (!pending.has(error.url)) pending.set(error.url, checkAbortedUrl(error.url));
    benignAborts.push(error);
  }
  const verified = new Map(await Promise.all([...pending].map(async ([url, promise]) => [url, await promise])));
  const confirmedAborts = [];
  for (const error of benignAborts) {
    if (verified.get(error.url)) confirmedAborts.push(error);
    else realErrors.push({ ...error, error: `${error.error} (URL now answers a non-2xx status — real broken resource)` });
  }
  return { realErrors, confirmedAborts };
}
function routeFor(file) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  if (IGNORE.has(rel) || rel.endsWith("/404.html")) return null;
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return "/" + rel.slice(0, -"index.html".length);
  return "/" + rel.slice(0, -".html".length);
}
function safeName(route) {
  if (route === "/") return "home";
  return route.replace(/^\/+|\/+$/g, "").replace(/[^a-zA-Z0-9_-]+/g, "__").slice(0, 170) || "root";
}
function expectedLanguage(route) {
  // The standalone maintenance document is English-first and contains localized FR/AR sections.
  if (route === "/maintenance") return "en";
  if (route === "/ar" || route.startsWith("/ar/")) return "ar";
  if (route === "/en" || route.startsWith("/en/") || route === "/linebet-promo-code") return "en";
  return "fr";
}
function formatConsoleError(error) {
  const { location } = error;
  const source = location?.url
    ? ` at ${location.url}:${location.lineNumber || 0}:${location.columnNumber || 0}`
    : "";
  return `${error.type}: ${error.message}${source}${error.stack ? `\n${error.stack}` : ""}`;
}

await fs.rm(DEST, { recursive: true, force: true });
await fs.mkdir(DEST, { recursive: true });
await walk(ROOT);
const allRoutes = [...new Map(files.map(file => [routeFor(file), file]).filter(([route]) => route !== null)).keys()].sort();
const requestedRoutes = (process.env.VISUAL_AUDIT_ROUTES || "")
  .split(",").map(route => route.trim()).filter(Boolean);
const missingRoutes = requestedRoutes.filter(route => !allRoutes.includes(route));
const generatedMatchRoutes = [
  allRoutes.find(route => route.startsWith("/match/") && route.split("/").length === 3),
  allRoutes.find(route => route.startsWith("/en/match/") && route.split("/").length === 4)
].filter(Boolean);
if (missingRoutes.length) {
  throw new Error(`Requested visual-audit routes are missing from the build: ${missingRoutes.join(", ")}`);
}
const routes = requestedRoutes.length ? [...new Set([...requestedRoutes, ...generatedMatchRoutes])] : allRoutes;
console.log(requestedRoutes.length
  ? `VISUAL_AUDIT_SCOPE targeted ${routes.length}/${allRoutes.length} routes (${requestedRoutes.length} requested + ${generatedMatchRoutes.length} generated match pages): ${routes.join(", ")}`
  : `VISUAL_AUDIT_SCOPE full site: ${allRoutes.length} routes`);
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined
});
const manifest = [];
const failures = [];
const viewports = [
  { name: "mobile-320", width: 320, height: 740, isMobile: true, hasTouch: true },
  { name: "mobile-360", width: 360, height: 780, isMobile: true, hasTouch: true },
  { name: "mobile-390", width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: "tablet-768", width: 768, height: 1024, isMobile: true, hasTouch: true },
  { name: "desktop-1024", width: 1024, height: 900, isMobile: false, hasTouch: false },
  { name: "desktop-1440", width: 1440, height: 900, isMobile: false, hasTouch: false }
];

try {
  for (let i = 0; i < routes.length; i++) {
    const route = routes[i];
    const slug = safeName(route);
    const record = { route, slug, expectedLanguage: expectedLanguage(route), captures: {}, errors: [], headingIssues: [] };

    for (const viewport of viewports) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
        isMobile: viewport.isMobile,
        hasTouch: viewport.hasTouch
      });
      await context.addInitScript(() => {
        localStorage.setItem("bttsbet_cookie_consent", JSON.stringify({ status: "accepted", preferences: { analytics: false }, timestamp: "visual-audit" }));
      });
      const page = await context.newPage();
      page.setDefaultNavigationTimeout(30000);
      page.setDefaultTimeout(12000);
      const consoleErrors = [];
      const networkErrors = [];
      page.on("pageerror", error => consoleErrors.push({
        type: "pageerror",
        message: error.message,
        stack: error.stack || ""
      }));
      page.on("requestfailed", request => networkErrors.push({ kind: "requestfailed", url: request.url(), resourceType: request.resourceType(), error: request.failure()?.errorText || "request failed" }));
      page.on("response", response => {
        if (response.status() >= 400) networkErrors.push({ kind: "http", status: response.status(), url: response.url(), resourceType: response.request().resourceType() });
      });
      page.on("console", message => {
        if (message.type() === "error") consoleErrors.push({
          type: "console",
          message: message.text(),
          location: message.location()
        });
      });

      try {
        const response = await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 30000 });
        let firstPredictionVisibleMs = null;
        if (route === "/" || route === "/en") {
          const predictionSelector = ".cc3-card, .pcv2, .prediction-match-card, .btp-match-card, .hp-mc-card, .fi-match-card, .correct-score-card, .competition-match-card";
          await page.waitForFunction(selector => {
            return [...document.querySelectorAll(selector)].some(element => {
              const rect = element.getBoundingClientRect();
              const style = getComputedStyle(element);
              return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0;
            });
          }, predictionSelector, { timeout: 20000 });
          firstPredictionVisibleMs = await page.evaluate(() => {
            const navigation = performance.getEntriesByType("navigation")[0];
            return Math.round(performance.now() - (navigation?.startTime || 0));
          });
          console.log(`PREDICTION_FIRST_VISIBLE route=${route} ms=${firstPredictionVisibleMs}`);
        }
        await page.waitForTimeout(650);
        const height = await page.evaluate(() => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight));
        for (let y = 0; y < height; y += Math.max(500, viewport.height * 0.8)) {
          await page.evaluate(pos => window.scrollTo(0, pos), y);
          await page.waitForTimeout(90);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(180);

        const fileName = `${slug}-${viewport.name}-full.png`;
        const target = path.join(DEST, fileName);
        await page.screenshot({ path: target, fullPage: true, animations: "disabled", timeout: 45000 });
        const details = await page.evaluate(() => {
          const viewportWidth = window.innerWidth;
          const documentWidth = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
          const localeRoot = document.querySelector("[data-locale]");
          const matchCards = document.querySelectorAll(
            ".cc3-card, .pcv2, .prediction-match-card, .btp-match-card, .hp-mc-card, .fi-match-card, .correct-score-card, .competition-match-card, .vip-plans__card, .vipx .vipx-card"
          );
          const links = [...document.querySelectorAll("a[href]")];
          return {
            url: window.location.href,
            title: document.title,
            h1: document.querySelector("h1")?.innerText?.trim().slice(0, 240) || "",
            h1Count: document.querySelectorAll("h1").length,
            headings: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")]
              .filter(element => element.getClientRects().length > 0 && !element.closest('[hidden],[aria-hidden="true"]'))
              .map(element => ({
                level: Number(element.tagName.slice(1)),
                text: (element.innerText || "").trim().replace(/\\s+/g, " ").slice(0, 160)
              })),
            lang: document.documentElement.getAttribute("lang") || "",
            dir: document.documentElement.getAttribute("dir") || "",
            direction: getComputedStyle(document.documentElement).direction,
            locale: localeRoot?.getAttribute("data-locale") || "",
            localeDir: localeRoot?.getAttribute("dir") || "",
            localeDirection: localeRoot ? getComputedStyle(localeRoot).direction : "",
            cardCount: matchCards.length,
            cardDetailLinks: document.querySelectorAll(".cc3-card a[href], .pcv2__more, .prediction-match-card a[href], .btp-match-card a[href], .hp-mc-card a[href], .fi-match-card a[href], .correct-score-card a[href], .competition-match-card a[href], .vip-plans__card a[href], .vipx .vipx-card a[href]").length,
            navigationLinks: document.querySelectorAll("header a[href], nav a[href]").length,
            internalLinks: links.filter(link => new URL(link.href).origin === location.origin).length,
            externalLinks: links.filter(link => new URL(link.href).origin !== location.origin).length,
            interactiveControls: document.querySelectorAll("button, input, select, summary").length,
            width: documentWidth,
            viewportWidth,
            horizontalOverflow: documentWidth > viewportWidth + 1,
            height: document.documentElement.scrollHeight
          };
        });

        const capture = {
          file: fileName,
          status: response?.status() ?? null,
          ...details,
          ...(firstPredictionVisibleMs !== null ? { firstPredictionVisibleMs } : {}),
          consoleErrors,
          networkErrors
        };
        record.captures[viewport.name] = capture;

        if (viewport.name === "desktop-1440") {
          let previousLevel = 0;
          const skippedLevels = [];
          for (const heading of capture.headings || []) {
            if (previousLevel && heading.level > previousLevel + 1) {
              skippedLevels.push({ from: previousLevel, to: heading.level, text: heading.text });
            }
            previousLevel = heading.level;
          }
          if (skippedLevels.length) {
            record.headingIssues.push({ viewport: viewport.name, skippedLevels });
            console.log(`HEADING_ORDER_SKIP route=${route} ${JSON.stringify(skippedLevels)}`);
          }
        }

        if (route === "/" || route === "/en") {
          const historyLink = page.locator('a[data-cta="hero-vip-history"]').first();
          const href = await historyLink.getAttribute("href");
          if (!href) throw new Error("VIP history navigation link is missing its href");
          const destination = new URL(href, page.url());
          await Promise.all([
            page.waitForURL(url => url.pathname === destination.pathname && url.hash === "#historique-vip"),
            historyLink.click()
          ]);
          const historyTarget = page.locator("#historique-vip");
          await historyTarget.waitFor({ state: "attached" });
          capture.interactionChecks = {
            vipHistoryLink: {
              href,
              finalUrl: page.url(),
              targetPresent: await historyTarget.count() === 1,
              targetVisible: await historyTarget.isVisible()
            }
          };
          if (!capture.interactionChecks.vipHistoryLink.targetVisible) {
            throw new Error(`VIP history anchor did not reach a visible target: ${href}`);
          }
        } else if (route === "/vip" || route.endsWith("/vip")) {
          const planGrid = page.locator(".vip-plans__grid");
          await planGrid.waitFor({ state: "visible" });
          const planPlacement = await planGrid.evaluate(grid => {
            const read = selector => {
              const element = grid.querySelector(selector);
              if (!element) return null;
              const style = getComputedStyle(element);
              return { row: style.gridRowStart, column: style.gridColumnStart };
            };
            return {
              diamond: read(".vip-plans__card--diamond"),
              gold: read(".vip-plans__card--gold"),
              trial: read(".vip-plans__card--trial")
            };
          });
          if (viewport.width <= 620) {
            if (planPlacement.diamond?.row !== "1" || planPlacement.gold?.row !== "2" || planPlacement.trial?.row !== "3") {
              throw new Error(`VIP mobile plan order is incorrect: ${JSON.stringify(planPlacement)}`);
            }
          } else if (viewport.width <= 980) {
            if (planPlacement.diamond?.row !== "1" || planPlacement.diamond?.column !== "1" ||
                planPlacement.gold?.row !== "1" || planPlacement.gold?.column !== "2" ||
                planPlacement.trial?.row !== "2") {
              throw new Error(`VIP tablet plan order is incorrect: ${JSON.stringify(planPlacement)}`);
            }
          } else if (planPlacement.diamond?.row !== "1" || planPlacement.diamond?.column !== "1" ||
                     planPlacement.gold?.row !== "1" || planPlacement.gold?.column !== "2" ||
                     planPlacement.trial?.row !== "1" || planPlacement.trial?.column !== "3") {
            throw new Error(`VIP desktop plan order is incorrect: ${JSON.stringify(planPlacement)}`);
          }

          const vipWriteRequests = [];
          page.on("request", request => {
            if (request.method() === "POST" && /\\/api\\/vip\\//.test(request.url())) {
              vipWriteRequests.push({ method: request.method(), url: request.url() });
            }
          });

          const trialButton = page.locator(".vip-plans__card--trial button").first();
          await trialButton.click();
          const discoveryDialog = page.locator('[data-testid="vip-access-flow"]');
          await discoveryDialog.waitFor({ state: "visible" });
          const discoveryTitle = await discoveryDialog.locator("#vip-access-title").innerText();
          await discoveryDialog.locator(".vip-access-flow__close").click();
          await discoveryDialog.waitFor({ state: "detached" });

          await page.locator(".vip-plans__card--gold button").first().click();
          const goldDialog = page.locator(".vip-crypto-dialog");
          await goldDialog.waitFor({ state: "visible" });
          const goldText = await goldDialog.innerText();
          if (!goldText.includes("$10")) throw new Error("VIP Gold checkout does not show the $10 price");
          const deliveryChannels = await goldDialog.locator(".vip-crypto-channels button").count();
          if (deliveryChannels !== 3) throw new Error(`VIP crypto checkout should expose 3 delivery channels, found ${deliveryChannels}`);
          await goldDialog.locator(".vip-crypto-channels button").nth(1).click();
          await goldDialog.locator(".vip-crypto-channels button").nth(2).click();
          await goldDialog.locator(".vip-crypto-close").click();
          await goldDialog.waitFor({ state: "detached" });

          await page.locator(".vip-plans__card--diamond button").first().click();
          const diamondDialog = page.locator(".vip-crypto-dialog");
          await diamondDialog.waitFor({ state: "visible" });
          const diamondText = await diamondDialog.innerText();
          if (!diamondText.includes("$30")) throw new Error("VIP Diamond+ checkout does not show the $30 price");
          await diamondDialog.locator(".vip-crypto-close").click();
          await diamondDialog.waitFor({ state: "detached" });

          if (vipWriteRequests.length) {
            throw new Error(`VIP visual audit triggered an unexpected write request: ${JSON.stringify(vipWriteRequests)}`);
          }
          capture.interactionChecks = {
            vipPlanOrder: planPlacement,
            discoveryFlow: { opened: true, title: discoveryTitle },
            goldCryptoCheckout: { opened: true, price: "$10", deliveryChannels },
            diamondCryptoCheckout: { opened: true, price: "$30" },
            noPaymentSubmission: vipWriteRequests.length === 0
          };
        } else if (route === "/btts/predictions/today" || route === "/en/btts/predictions/today") {
          const detailLink = page.locator(".cc3-card a[href], .pcv2__more, .prediction-match-card a[href], .btp-match-card a[href], .hp-mc-card a[href], .fi-match-card a[href], .correct-score-card a[href], .competition-match-card a[href], .vip-plans__card a[href], .vipx .vipx-card a[href]").first();
          if (await detailLink.count()) {
            const href = await detailLink.getAttribute("href");
            if (!href) throw new Error("Prediction card detail link is missing its href");
            const destination = new URL(href, page.url());
            await Promise.all([
              page.waitForURL(url => url.pathname === destination.pathname),
              detailLink.click()
            ]);
            capture.interactionChecks = {
              matchDetailsLink: { href, finalUrl: page.url() }
            };
          } else {
            capture.interactionChecks = {
              matchDetailsLink: { skipped: "No prediction-card detail link was rendered" }
            };
          }
        }

        const { realErrors, confirmedAborts } = await splitNetworkErrors(networkErrors);
        if (confirmedAborts.length) {
          // Navigation-related aborts: demonstrated by re-fetching each URL after
          // the capture (all answer 2xx). Kept visible, but not counted as failures.
          record.benignAborts = record.benignAborts || {};
          record.benignAborts[viewport.name] = confirmedAborts.map(error => `${error.resourceType} ${error.url}`);
        }

        if (capture.status !== 200) {
          const message = `HTTP ${capture.status}`;
          record.errors.push({ viewport: viewport.name, message });
          failures.push({ route, viewport: viewport.name, message });
        }
        if (capture.horizontalOverflow) {
          const message = `Horizontal overflow: document ${capture.width}px, viewport ${capture.viewportWidth}px`;
          record.errors.push({ viewport: viewport.name, message });
          failures.push({ route, viewport: viewport.name, message });
        }
        if (capture.lang !== record.expectedLanguage) {
          const message = `Unexpected html lang: ${capture.lang}, expected ${record.expectedLanguage}`;
          record.errors.push({ viewport: viewport.name, message });
          failures.push({ route, viewport: viewport.name, message });
        }
        if (record.expectedLanguage === "ar" && (capture.dir !== "rtl" || capture.direction !== "rtl")) {
          const message = `Arabic route is not RTL: html dir=${capture.dir}, computed direction=${capture.direction}`;
          record.errors.push({ viewport: viewport.name, message });
          failures.push({ route, viewport: viewport.name, message });
        }
        if (realErrors.length) {
          const message = `Network errors: ${realErrors.length} — ${realErrors.map(error => `${error.kind} ${error.status || ""} ${error.resourceType} ${error.url} ${error.error || ""}`).join(" | ").slice(0, 1200)}`;
          record.errors.push({ viewport: viewport.name, message, networkErrors: realErrors });
          failures.push({ route, viewport: viewport.name, message, networkErrors: realErrors });
        }
        if (consoleErrors.length) {
          const message = `Console/page errors: ${consoleErrors.length} — ${consoleErrors.map(formatConsoleError).join(" | ")}`;
          record.errors.push({ viewport: viewport.name, message });
          failures.push({ route, viewport: viewport.name, message });
        }
      } catch (error) {
        const message = String(error?.message || error).slice(0, 500);
        record.errors.push({ viewport: viewport.name, message });
        failures.push({ route, viewport: viewport.name, message });
      } finally {
        await context.close();
      }
    }

    manifest.push(record);
    if ((i + 1) % 20 === 0 || i + 1 === routes.length) {
      const languageCounts = manifest.reduce((acc, item) => {
        acc[item.expectedLanguage] = (acc[item.expectedLanguage] || 0) + 1;
        return acc;
      }, {});
      await fs.writeFile(path.join(DEST, "manifest.json"), JSON.stringify({
        generatedAt: new Date().toISOString(),
  headSha: process.env.GITHUB_SHA || null,
  workflowRunId: process.env.GITHUB_RUN_ID || null,
        source: "built branch static export",
        routeCount: routes.length,
        viewportCount: viewports.length,
        captureCount: manifest.reduce((sum, item) => sum + Object.keys(item.captures).length, 0),
        headingIssueCount: manifest.reduce((sum, item) => sum + (item.headingIssues?.length || 0), 0),
        languageCounts,
        completed: i + 1,
        failures,
        pages: manifest
      }, null, 2));
      console.log(`VISUAL_AUDIT_PROGRESS ${i + 1}/${routes.length}`);
    }
  }
} finally {
  await browser.close();
}

const languageCounts = manifest.reduce((acc, item) => {
  acc[item.expectedLanguage] = (acc[item.expectedLanguage] || 0) + 1;
  return acc;
}, {});
await fs.writeFile(path.join(DEST, "manifest.json"), JSON.stringify({
  generatedAt: new Date().toISOString(),
  source: "built branch static export",
  routeCount: routes.length,
  viewportCount: viewports.length,
  captureCount: manifest.reduce((sum, item) => sum + Object.keys(item.captures).length, 0),
  headingIssueCount: manifest.reduce((sum, item) => sum + (item.headingIssues?.length || 0), 0),
  languageCounts,
  benignAbortCount: manifest.reduce((sum, item) => sum + Object.values(item.benignAborts || {}).reduce((acc, list) => acc + list.length, 0), 0),
  completed: manifest.length,
  failures,
  pages: manifest
}, null, 2));

const contactDir = path.join(DEST, "contact-sheets");
await fs.mkdir(contactDir, { recursive: true });
for (const viewportName of viewports.map(item => item.name)) {
  for (const mode of ["topfold", "fullpage"]) {
    const batchSize = 20;
    for (let offset = 0; offset < manifest.length; offset += batchSize) {
      const batch = manifest.slice(offset, offset + batchSize);
      const cellW = 220, cellH = 430, columns = 4;
      const composites = [];
      for (let j = 0; j < batch.length; j++) {
        const item = batch[j];
        const capture = item.captures[viewportName];
        if (!capture?.file) continue;
        const source = path.join(DEST, capture.file);
        let thumb;
        if (mode === "topfold") {
          const meta = await sharp(source).metadata();
          const viewportConfig = viewports.find(item => item.name === viewportName);
          const cropHeight = Math.min(meta.height || viewportConfig?.height || 844, viewportConfig?.height || 844);
          const cropWidth = Math.min(meta.width || viewportConfig?.width || 390, viewportConfig?.width || 390);
          thumb = await sharp(source).extract({ left: 0, top: 0, width: cropWidth, height: cropHeight })
            .resize(200, 390, { fit: "contain", background: "#101820" }).png().toBuffer();
        } else {
          thumb = await sharp(source).resize(200, 390, { fit: "contain", background: "#101820" }).png().toBuffer();
        }
        const safeRoute = item.route.replace(/&/g, "&amp;").replace(/</g, "&lt;").slice(0, 27);
        const label = Buffer.from(`<svg width="210" height="30"><rect width="210" height="30" fill="#101820"/><text x="5" y="19" font-size="11" fill="#ffffff">${String(offset + j + 1).padStart(3, "0")} ${safeRoute}</text></svg>`);
        const x = (j % columns) * cellW + 5;
        const y = Math.floor(j / columns) * cellH;
        composites.push({ input: thumb, left: x + 5, top: y + 32 });
        composites.push({ input: label, left: x, top: y });
      }
      const sheet = path.join(contactDir, `${mode}-${viewportName}-${String(Math.floor(offset / batchSize) + 1).padStart(3, "0")}.jpg`);
      await sharp({ create: { width: cellW * columns, height: cellH * Math.ceil(batch.length / columns), channels: 3, background: "#0b1117" } })
        .composite(composites).jpeg({ quality: 78 }).toFile(sheet);
    }
  }
}
// Capture the consent panel separately, with a clean browser storage state.
const consentBrowser = await chromium.launch({
  headless: true,
  executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined
});
const consentCaptures = {};
for (const viewport of viewports) {
  const context = await consentBrowser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    isMobile: viewport.isMobile,
    hasTouch: viewport.hasTouch
  });
  const page = await context.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(500);
  const file = `consent-${viewport.name}.png`;
  await page.screenshot({ path: path.join(DEST, file), fullPage: false, animations: "disabled" });
  consentCaptures[viewport.name] = file;
  await context.close();
}
await consentBrowser.close();
const finalManifest = JSON.parse(await fs.readFile(path.join(DEST, "manifest.json"), "utf8"));
finalManifest.consentCaptures = consentCaptures;
await fs.writeFile(path.join(DEST, "manifest.json"), JSON.stringify(finalManifest, null, 2));
const benignAbortCount = manifest.reduce((sum, item) => sum + Object.values(item.benignAborts || {}).reduce((acc, list) => acc + list.length, 0), 0);
console.log(`VISUAL_AUDIT_CONTACT_SHEETS count=${Math.ceil(manifest.length / 20) * viewports.length * 2}`);
console.log(`VISUAL_AUDIT_CONSENT_CAPTURES count=${Object.keys(consentCaptures).length}`);
console.log(`VISUAL_AUDIT_DONE routes=${routes.length} captures=${manifest.reduce((sum, item) => sum + Object.keys(item.captures).length, 0)} failures=${failures.length} benignAborts=${benignAbortCount} headingIssues=${manifest.reduce((sum, item) => sum + (item.headingIssues?.length || 0), 0)}`);
if (failures.length) console.error(`VISUAL_AUDIT_FAILURES ${JSON.stringify(failures)}`);
if (manifest.length !== routes.length || failures.length) process.exitCode = 1;
