import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const ROOT = path.resolve("out");
const DEST = path.resolve("visual-audit");
const BASE = "http://127.0.0.1:3000";
const AXE = process.env.AXE_CORE_PATH;
if (!AXE) throw new Error("AXE_CORE_PATH is required");
const ignored = new Set(["404.html", "500.html"]);
const files = [];
async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(full);
  }
}
function routeFor(file) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  if (ignored.has(rel) || rel.endsWith("/404.html")) return null;
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return "/" + rel.slice(0, -"index.html".length);
  return "/" + rel.slice(0, -".html".length);
}
await walk(ROOT);
const routes = [...new Set(files.map(routeFor).filter(Boolean))].sort();
const browser = await chromium.launch({ headless: true });
const results = [];
try {
  for (const route of routes) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await context.addInitScript(() => localStorage.setItem("bttsbet_cookie_consent", JSON.stringify({ status: "accepted", preferences: { analytics: false }, timestamp: "visual-audit" })));
    const page = await context.newPage();
    try {
      const response = await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.addScriptTag({ path: AXE });
      const scan = await page.evaluate(async () => {
        const result = await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] }
        });
        return {
          violations: result.violations.map(v => ({
            id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl,
            nodes: v.nodes.slice(0, 12).map(n => ({ target: n.target, summary: n.failureSummary?.slice(0, 500) }))
          })),
          passes: result.passes.length,
          incomplete: result.incomplete.length,
          inapplicable: result.inapplicable.length
        };
      });
      results.push({ route, status: response?.status() ?? null, ...scan });
    } catch (error) {
      results.push({ route, error: String(error?.message || error).slice(0, 500) });
    } finally {
      await context.close();
    }
    if (results.length % 20 === 0 || results.length === routes.length) {
      await fs.mkdir(DEST, { recursive: true });
      await fs.writeFile(path.join(DEST, "axe-report.json"), JSON.stringify({ routeCount: routes.length, completed: results.length, pages: results }, null, 2));
      console.log("AXE_PROGRESS " + results.length + "/" + routes.length);
    }
  }
} finally {
  await browser.close();
}
const serious = results.flatMap(p => (p.violations || []).filter(v => v.impact === "critical" || v.impact === "serious").map(v => ({ route: p.route, id: v.id, impact: v.impact, help: v.help })));
const failed = results.filter(p => p.error || p.status !== 200);
console.log("AXE_DONE routes=" + routes.length + " pagesWithViolations=" + results.filter(p => (p.violations || []).length).length + " seriousOrCritical=" + serious.length + " navigationFailures=" + failed.length);
console.log("AXE_SERIOUS " + JSON.stringify(serious));
if (serious.length || failed.length || results.length !== routes.length) process.exitCode = 1;
