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
function routeFor(file) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  if (IGNORE.has(rel) || rel.endsWith("/404.html")) return null;
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return "/" + rel.slice(0, -"index.html".length);
  return "/" + rel.slice(0, -".html".length);
}
function safeName(route) {
  if (route === "/") return "home";
  return route.replace(/^\\/+|\\/+$/g, "").replace(/[^a-zA-Z0-9_-]+/g, "__").slice(0, 170) || "root";
}
await walk(ROOT);
const routes = [...new Map(files.map(file => [routeFor(file), file]).filter(([route]) => route !== null)).keys()].sort();
await fs.mkdir(DEST, { recursive: true });
const browser = await chromium.launch({ headless: true });
const manifest = [];
const failures = [];
try {
  for (let i = 0; i < routes.length; i++) {
    const route = routes[i];
    const slug = safeName(route);
    const record = { route, slug, captures: {}, errors: [] };
    for (const viewport of [
      { name: "mobile", width: 390, height: 844 },
      { name: "desktop", width: 1440, height: 900 }
    ]) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
        isMobile: viewport.name === "mobile",
        hasTouch: viewport.name === "mobile"
      });
      const page = await context.newPage();
      page.setDefaultNavigationTimeout(25000);
      page.setDefaultTimeout(10000);
      const consoleErrors = [];
      page.on("pageerror", error => consoleErrors.push(error.message.slice(0, 300)));
      try {
        const response = await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 25000 });
        await page.waitForTimeout(650);
        // Scroll in small increments to activate lazy sections and images before full-page capture.
        const height = await page.evaluate(() => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight));
        for (let y = 0; y < height; y += Math.max(500, viewport.height * 0.8)) {
          await page.evaluate(pos => window.scrollTo(0, pos), y);
          await page.waitForTimeout(90);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(180);
        const fileName = `${slug}-${viewport.name}-full.png`;
        const target = path.join(DEST, fileName);
        await page.screenshot({ path: target, fullPage: true, animations: "disabled", timeout: 30000 });
        const details = await page.evaluate(() => ({
          title: document.title,
          h1: document.querySelector("h1")?.innerText?.trim().slice(0, 240) || "",
          lang: document.documentElement.lang || "",
          direction: document.documentElement.dir || getComputedStyle(document.documentElement).direction,
          width: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight
        }));
        record.captures[viewport.name] = {
          file: fileName,
          status: response?.status() ?? null,
          ...details,
          consoleErrors
        };
      } catch (error) {
        const message = String(error?.message || error).slice(0, 500);
        record.errors.push({ viewport: viewport.name, message });
        failures.push({ route, viewport: viewport.name, message });
      } finally {
        await context.close();
      }
    }
    manifest.push(record);
    if ((i + 1) % 25 === 0 || i + 1 === routes.length) {
      await fs.writeFile(path.join(DEST, "manifest.json"), JSON.stringify({
        generatedAt: new Date().toISOString(),
        source: "built branch static export",
        routeCount: routes.length,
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
await fs.writeFile(path.join(DEST, "manifest.json"), JSON.stringify({
  generatedAt: new Date().toISOString(),
  source: "built branch static export",
  routeCount: routes.length,
  completed: manifest.length,
  failures,
  pages: manifest
}, null, 2));

const contactDir = path.join(DEST, "contact-sheets");
await fs.mkdir(contactDir, { recursive: true });
for (const viewportName of ["mobile", "desktop"]) {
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
      const meta = await sharp(source).metadata();
      const cropHeight = Math.min(meta.height || 844, viewportName === "mobile" ? 844 : 900);
      const cropWidth = Math.min(meta.width || (viewportName === "mobile" ? 390 : 1440), viewportName === "mobile" ? 390 : 1440);
      const thumb = await sharp(source)
        .extract({ left: 0, top: 0, width: cropWidth, height: cropHeight })
        .resize(200, 390, { fit: "contain", background: "#101820" })
        .png().toBuffer();
      const label = Buffer.from(`<svg width="210" height="30"><rect width="210" height="30" fill="#101820"/><text x="5" y="19" font-size="11" fill="#ffffff">${String(offset + j + 1).padStart(3, "0")} ${item.route.replace(/&/g, "&amp;").replace(/</g, "&lt;").slice(0, 27)}</text></svg>`);
      const x = (j % columns) * cellW + 5;
      const y = Math.floor(j / columns) * cellH;
      composites.push({ input: thumb, left: x + 5, top: y + 32 });
      composites.push({ input: label, left: x, top: y });
    }
    const sheet = path.join(contactDir, `${viewportName}-${String(Math.floor(offset / batchSize) + 1).padStart(3, "0")}.jpg`);
    await sharp({ create: { width: cellW * columns, height: cellH * Math.ceil(batch.length / columns), channels: 3, background: "#0b1117" } })
      .composite(composites).jpeg({ quality: 78 }).toFile(sheet);
  }
}
console.log(`VISUAL_AUDIT_CONTACT_SHEETS count=${Math.ceil(manifest.length / 20) * 2}`);

console.log(`VISUAL_AUDIT_DONE routes=${routes.length} failures=${failures.length}`);
if (manifest.length !== routes.length || failures.length) process.exitCode = 1;
