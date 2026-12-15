/**
 * Capture campagne VIP — avant/après refonte.
 * Matrice : /vip (FR), /en/vip (EN), /ar/vip (AR/RTL) × 390 / 768 / 1440.
 * Sorties : captures/vip-{phase}/ + rapport JSON des mesures (débordements,
 * chevauchements décoratif↔texte, erreurs console).
 * Usage : node scripts/vip-capture.mjs <before|after> [baseUrl]
 */
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const phase = process.argv[2] ?? 'before'
const BASE = process.argv[3] ?? 'http://localhost:3000'
const OUT_DIR = resolve(process.cwd(), 'captures', `vip-${phase}`)
mkdirSync(OUT_DIR, { recursive: true })

const VIEWPORTS = [
  { name: '390', width: 390, height: 844, dsf: 2 },
  { name: '768', width: 768, height: 1024, dsf: 2 },
  { name: '1440', width: 1440, height: 900, dsf: 1 },
]
const ROUTES = [
  { locale: 'fr', path: '/vip', label: 'vip-fr' },
  { locale: 'en', path: '/en/vip', label: 'vip-en' },
  { locale: 'ar', path: '/ar/vip', label: 'vip-ar' },
]

const report = { phase, base: BASE, generatedAt: new Date().toISOString(), views: [] }

const browser = await chromium.launch()
for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.dsf,
    isMobile: vp.width < 800,
    hasTouch: vp.width < 800,
    locale: vp.name === '390' ? undefined : undefined,
  })
  for (const route of ROUTES) {
    const page = await context.newPage()
    const consoleErrors = []
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 300)) })
    page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${String(e).slice(0, 300)}`))
    const url = `${BASE}${route.path}`
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
    await page.waitForTimeout(1200) // hydratation + fetch win-history.json

    // Mesures : débordement horizontal global + sections clés.
    const metrics = await page.evaluate(() => {
      const doc = document.documentElement
      const horizontalOverflow = Math.max(0, doc.scrollWidth - doc.clientWidth)
      const bodyOverflow = Math.max(0, document.body.scrollWidth - document.body.clientWidth)

      const boxOf = (sel) => {
        const el = document.querySelector(sel)
        if (!el) return null
        const r = el.getBoundingClientRect()
        return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }
      }

      // Chevauchement : éléments décoratifs vs textes du hero et titres de section.
      const decorSels = ['.vip-plans__motion-art', '.vip-plans__trophy', '.vip-plans__trophy-ball',
        '.vip-plans__trophy-wing', '.vip-plans__orbit', '.vip-plans__energy']
      const textSels = ['.vip-plans__hero-copy', '.vip-plans__hero h1', '.vip-plans__subtitle',
        '.vip-plans__section-head', '.vip-plans__grid']
      const boxes = {}
      const intersect = (a, b) => {
        if (!a || !b) return null
        const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)
        const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)
        const px = Math.max(0, overlapX) * Math.max(0, overlapY)
        return { overlapPx: Math.round(px), overlapX: Math.round(Math.max(0, overlapX)), overlapY: Math.round(Math.max(0, overlapY)) }
      }
      for (const s of [...decorSels, ...textSels]) boxes[s] = boxOf(s)
      const overlaps = []
      for (const d of decorSels) {
        for (const t of textSels) {
          const r = intersect(boxes[d], boxes[t])
          if (r && r.overlapPx > 0 && boxes[d] && boxes[t]) overlaps.push({ decor: d, text: t, ...r })
        }
      }
      // Textes tronqués visibles (scrollWidth > clientWidth) sur les titres clés.
      const clipped = []
      for (const s of ['.vip-plans__billing', '.vip-plans__hero h1', '.vip-plans__section-head h2']) {
        const el = document.querySelector(s)
        if (el && el.scrollWidth > el.clientWidth + 1) clipped.push({ selector: s, scrollW: el.scrollWidth, clientW: el.clientWidth })
      }
      return { horizontalOverflow, bodyOverflow, boxes, overlaps, clipped, dir: doc.getAttribute('dir') }
    })

    const baseName = `${route.label}-${vp.name}`
    await page.screenshot({ path: resolve(OUT_DIR, `${baseName}-top.png`) })
    await page.screenshot({ path: resolve(OUT_DIR, `${baseName}-full.png`), fullPage: true })

    report.views.push({ route: url, viewport: vp.name, label: baseName, metrics, consoleErrors })
    await page.close()
  }
  await context.close()
}
await browser.close()
writeFileSync(resolve(OUT_DIR, 'vip-capture-report.json'), JSON.stringify(report, null, 2))
const bad = report.views.filter(v => v.metrics.overlaps.length > 0 || v.metrics.horizontalOverflow > 0 || v.metrics.clipped.length > 0 || v.consoleErrors.length > 0)
console.log(`Phase ${phase} : ${report.views.length} vues capturées dans ${OUT_DIR}`)
console.log(`Vues avec anomalies (chevauchement/débordement/texte tronqué/console) : ${bad.length}/${report.views.length}`)
for (const v of bad) {
  console.log(`- ${v.label} : overflow=${v.metrics.horizontalOverflow}px overlaps=${JSON.stringify(v.metrics.overlaps)} clipped=${JSON.stringify(v.metrics.clipped)} console=${v.consoleErrors.length}`)
}
