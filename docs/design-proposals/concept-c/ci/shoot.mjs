/**
 * Captures Playwright des maquettes Concept C (HTML produits par render.tsx)
 * + contrôles réels : overflow page/carte aux 4 tailles, erreurs console,
 * styles calculés RTL. Écrit les JPEG finaux dans previews/ + la maquette
 * autonome concept-c-maquette.html. Échoue (exit 1) si un débordement ou une
 * erreur console est détecté.
 */
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, ".out");
const PREVIEWS = resolve(HERE, "../previews");

mkdirSync(PREVIEWS, { recursive: true });

const results = { overflow: [], console: [], rtl: null, checks: {} };

async function launch() {
  try {
    return await chromium.launch({ channel: "chrome" });
  } catch {
    console.log("Chrome système absent — installation du Chromium Playwright…");
    execSync("npx playwright install chromium", { stdio: "inherit" });
    return await chromium.launch();
  }
}

const browser = await launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});
const page = await ctx.newPage();
const consoleMsgs = [];
page.on("console", (m) => consoleMsgs.push([m.type(), m.text()]));
page.on("pageerror", (e) => consoleMsgs.push(["pageerror", String(e)]));

const OVERFLOW_JS = `(() => ({
  docScroll: document.documentElement.scrollWidth,
  inner: window.innerWidth,
  cards: Array.from(document.querySelectorAll('.cc3-card')).map(c => ({
    w: c.scrollWidth, cw: c.clientWidth, id: c.getAttribute('data-match-id')
  }))
}))()`;

/* ── 1. Overflow aux 4 tailles exigées (page fr) ── */
for (const w of [320, 390, 768, 1440]) {
  await page.setViewportSize({ width: w, height: 1000 });
  await page.goto(`file://${join(OUT, "fr.html")}`, { waitUntil: "networkidle" });
  const m = await page.evaluate(OVERFLOW_JS);
  const pageOv = m.docScroll > m.inner + 1;
  const cardOv = m.cards.filter((c) => c.w > c.cw + 1);
  results.overflow.push({
    viewport: w,
    docScrollWidth: m.docScroll,
    innerWidth: m.inner,
    page_overflow: pageOv,
    cards_overflow: cardOv,
  });
}

/* ── 2. Captures JPEG finales ── */
const shots = [
  { out: "concept-c-desktop.jpg", w: 1440, h: 1000, url: "fr.html" },
  { out: "concept-c-mobile.jpg", w: 390, h: 844, url: "fr.html" },
  { out: "concept-c-arabe.jpg", w: 1440, h: 1000, url: "ar.html" },
  { out: "concept-c-variantes.jpg", w: 1440, h: 1000, url: "all.html" },
];
for (const s of shots) {
  await page.setViewportSize({ width: s.w, height: s.h });
  await page.goto(`file://${join(OUT, s.url)}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  await page.screenshot({
    path: join(PREVIEWS, s.out),
    type: "jpeg",
    quality: 82,
    fullPage: true,
  });
  console.log(`capture: ${s.out} (${s.w}px)`);
}

/* ── 3. Contrôles RTL (styles calculés sur la page ar) ── */
await page.setViewportSize({ width: 1440, height: 1000 });
await page.goto(`file://${join(OUT, "ar.html")}`, { waitUntil: "networkidle" });
results.rtl = await page.evaluate(`(() => {
  const sec = document.querySelector('.demo-section-rtl');
  const card = sec.querySelector('.cc3-card');
  const markets = sec.querySelector('.cc3-markets');
  const act = sec.querySelector('.cc3-act');
  const away = sec.querySelector('.cc3-team--away');
  return {
    sectionDir: sec.getAttribute('dir'),
    cardDirection: getComputedStyle(card).direction,
    marketsBorderInlineStart: getComputedStyle(markets).borderInlineStartWidth,
    marketsBorderRight: getComputedStyle(markets).borderRightWidth,
    actBorderInlineStart: getComputedStyle(act).borderInlineStartWidth,
    awayJustify: getComputedStyle(away).justifyContent,
  };
})()`);

/* ── 4. Structure : actions délégables présentes ── */
await page.goto(`file://${join(OUT, "fr.html")}`, { waitUntil: "networkidle" });
results.checks.actions = await page.evaluate(`(() => {
  const counts = { match: 0, analyse: 0, unlock: 0 };
  for (const el of document.querySelectorAll('[data-cc3-action]')) {
    counts[el.getAttribute('data-cc3-action')] = (counts[el.getAttribute('data-cc3-action')] || 0) + 1;
  }
  return counts;
})()`);
results.checks.cards = await page.evaluate("() => document.querySelectorAll('.cc3-card').length");

/* ── 5. Maquette autonome (all.html, déjà sans script) ── */
const all = readFileSync(join(OUT, "all.html"), "utf8");
writeFileSync(join(PREVIEWS, "concept-c-maquette.html"), all);
console.log("maquette autonome écrite: concept-c-maquette.html");

/* ── 6. Erreurs console ── */
results.console = consoleMsgs.filter(([t]) => t === "error" || t === "pageerror");

await browser.close();

console.log("RESULTATS " + JSON.stringify(results, null, 2));

let failed = false;
for (const o of results.overflow) {
  if (o.page_overflow || o.cards_overflow.length > 0) failed = true;
}
if (results.console.length > 0) failed = true;
if (results.rtl.cardDirection !== "rtl") failed = true;
if (failed) {
  console.error("ÉCHEC: débordement / erreur console / RTL incorrect");
  process.exit(1);
}
console.log("OK: aucun débordement (320/390/768/1440), RTL correct, 0 erreur console.");
