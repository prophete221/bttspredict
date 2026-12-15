#!/usr/bin/env node
// ═════════════════════════════════════════════════════════════════════════════
// LOT 5 — Captures avant/après de la refonte visuelle (preuves horodatées)
// ═════════════════════════════════════════════════════════════════════════════
// Sert out/ en local (mapping URLs propres équivalent .htaccess) puis capture
// les pages clés à 1440×900 (desktop top) et 390×844 (mobile top).
// Usage : node scripts/capture-refonte-shots.mjs <label>   (ex.: avant | apres)
// Sortie : reports/glm-audit/screenshots/refonte-<label>-*.jpg

import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = path.resolve('out')
const LABEL = process.argv[2] || 'shot'
const DEST = path.resolve('reports/glm-audit/screenshots')

const ROUTES = [
  ['home', '/'],
  ['en', '/en'],
  ['ar', '/ar'],
  ['vip', '/vip'],
  ['ar-vip', '/ar/vip'],
  ['btts-today', '/btts/predictions/today'],
]

const VIEWPORTS = [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
]

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' }

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0])
  const safe = path.normalize(clean).replace(/^(\.\.[/\\])+/, '')
  const base = path.join(ROOT, safe)
  if (!base.startsWith(ROOT)) return null
  const candidates = safe === '/' || safe === ''
    ? [path.join(ROOT, 'index.html')]
    : [path.join(ROOT, safe), base + '.html', path.join(base, 'index.html')]
  for (const candidate of candidates) {
    try {
      const stat = fs.statSync(candidate)
      if (stat.isFile()) return candidate
    } catch { /* suivant */ }
  }
  return null
}

const server = http.createServer((req, res) => {
  const file = resolveFile(req.url || '/')
  if (!file) { res.writeHead(404, { 'Content-Type': 'text/html' }); res.end(fs.readFileSync(path.join(ROOT, '404.html'))); return }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' })
  res.end(fs.readFileSync(file))
})

await new Promise(resolve => server.listen(3123, '127.0.0.1', resolve))
fs.mkdirSync(DEST, { recursive: true })

const browser = await chromium.launch({ args: ['--no-sandbox'] })
for (const [name, route] of ROUTES) {
  for (const [vpName, viewport] of VIEWPORTS) {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1, locale: route.startsWith('/ar') || name.startsWith('ar') ? 'ar' : 'fr' })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(String(error)))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    try {
      await page.goto(`http://127.0.0.1:3123${route}`, { waitUntil: 'networkidle', timeout: 20000 })
    } catch { /* capture quand même */ }
    await page.waitForTimeout(700)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)
    const shot = path.join(DEST, `refonte-${LABEL}-${name}-${vpName}-top.jpg`)
    await page.screenshot({ path: shot, quality: 70, type: 'jpeg' })
    console.log(`[${LABEL}] ${route} ${vpName}: overflow=${overflow} consoleErrors=${errors.length} -> ${path.basename(shot)}`)
    await context.close()
  }
}
await browser.close()
server.close()
