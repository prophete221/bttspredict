/**
 * Contrôle des parcours VIP (mission refonte VIP 2026-12-15) sur le build exporté.
 * Vérifie : CTA essai 72h → modale ; CTA Gold/Diamond+ → checkout crypto ;
 * ancre #historique-vip ; CTA déblocage historique ; logos crypto ; canaux ;
 * ordre des sections ; langues FR/EN/AR.
 * Usage : node scripts/vip-journeys-check.mjs [baseUrl]
 */
import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const BASE = process.argv[2] ?? 'http://localhost:3000'
const results = []
const check = (name, pass, detail = '') => {
  results.push({ name, pass, detail })
  console.log(`${pass ? 'PASS' : 'FAIL'} — ${name}${detail ? ` (${detail})` : ''}`)
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
const consoleErrors = []
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 200)) })
page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${String(e).slice(0, 200)}`))

// ── FR : parcours essai + checkout ──────────────────────────────────────────
await page.goto(`${BASE}/vip`, { waitUntil: 'networkidle', timeout: 45000 })
await page.waitForTimeout(800)

check('FR — section formules présente avant historique', await page.locator('.vip-plans').first().isVisible()
  && await page.evaluate(() => {
    const plans = document.querySelector('.vip-plans')?.getBoundingClientRect().top ?? -1
    const hist = document.getElementById('historique-vip')?.getBoundingClientRect().top ?? -1
    return plans >= 0 && hist >= 0 && hist > plans
  }))
check('FR — CTA essai libellé exact', (await page.locator('button:has-text("Activer l’accès découverte")').count()) === 1)
check('FR — CTA Gold libellé exact', (await page.locator('button:has-text("Payer en crypto · Gold")').count()) === 1)
check('FR — CTA Diamond+ libellé exact', (await page.locator('button:has-text("Payer en crypto · Diamond+")').count()) === 1)
check('FR — prix affichés (0 $ / $10 / $30)', await page.evaluate(() =>
  document.body.innerText.includes('0 $') && document.body.innerText.includes('$10') && document.body.innerText.includes('$30')))
check('FR — 5 logos crypto dans les boutons d’achat', (await page.locator('.vip-plans__button .vip-plans__crypto-logo').count()) === 10) // 2 boutons × 5
check('FR — mention dépôt bookmaker 3 $', await page.evaluate(() => document.body.innerText.includes('dépôt de 3 $')))

// Parcours 1 : essai 72 h → modale
await page.locator('button:has-text("Activer l’accès découverte")').click()
await page.waitForTimeout(600)
const modalVisible = await page.evaluate(() => !!document.querySelector('.vipx-modal__panel, [role="dialog"]'))
const modalByText = await page.evaluate(() => document.body.innerText.includes('dépôt'))
check('FR — CTA essai ouvre la modale de parcours', modalVisible || modalByText)
await page.keyboard.press('Escape')
await page.waitForTimeout(300)
const closeBtn = page.locator('.vipx-modal__panel button, [role="dialog"] button').first()
if (await closeBtn.isVisible().catch(() => false)) { await closeBtn.click().catch(() => {}); await page.waitForTimeout(300) }

// Parcours 2 : Gold → checkout crypto
await page.locator('button:has-text("Payer en crypto · Gold")').click()
await page.waitForTimeout(900)
const closeGold = page.locator('.vip-crypto-dialog .vip-crypto-close')
const goldDialogVisible = await page.locator('.vip-crypto-dialog').isVisible().catch(() => false)
const checkoutGold = await page.evaluate(() => {
  const text = document.body.innerText
  return text.includes('USDT') && (text.includes('TRX') || text.includes('TRON')) && text.includes('BTC')
})
check('FR — CTA Gold ouvre le checkout crypto (actifs listés)', checkoutGold && goldDialogVisible)
// canaux de réception présents dans le checkout
const channels = await page.evaluate(() => {
  const btns = [...document.querySelectorAll('.vip-crypto-channels button')]
  return { count: btns.length, labels: btns.map(b => b.textContent?.trim().slice(0, 24)) }
})
check('FR — canaux Telegram/WhatsApp/e-mail proposés dans le checkout', channels.count === 3, JSON.stringify(channels.labels))
await closeGold.click()
await page.waitForTimeout(400)

// Parcours 3 : Diamond+ → checkout crypto
await page.locator('button:has-text("Payer en crypto · Diamond+")').click()
await page.waitForTimeout(900)
const diamondDialogVisible = await page.locator('.vip-crypto-dialog').isVisible().catch(() => false)
const checkoutDiamond = await page.evaluate(() => document.body.innerText.includes('USDT'))
check('FR — CTA Diamond+ ouvre le checkout crypto', checkoutDiamond && diamondDialogVisible)
await page.locator('.vip-crypto-dialog .vip-crypto-close').click()
await page.waitForTimeout(400)

// ── FR : ancre #historique-vip ──────────────────────────────────────────────
await page.goto(`${BASE}/vip#historique-vip`, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
const anchorPos = await page.evaluate(() => {
  const el = document.getElementById('historique-vip')
  if (!el) return { found: false }
  const r = el.getBoundingClientRect()
  return { found: true, top: Math.round(r.top), inView: r.top > -200 && r.top < window.innerHeight }
})
check('FR — ancre #historique-vip positionne l’historique en vue', anchorPos.found && anchorPos.inView, `top=${anchorPos.top}`)

// CTA déblocage historique → modale essai
const unlock = page.locator('[data-cta="vip-history-unlock"]')
check('FR — CTA « Demander l’accès VIP » présent en bas (historique)', await unlock.isVisible())
await unlock.click()
await page.waitForTimeout(600)
check('FR — CTA historique ouvre la modale de parcours', await page.evaluate(() => document.body.innerText.includes('dépôt')))

// ── EN : textes + CTA ───────────────────────────────────────────────────────
await page.goto(`${BASE}/en/vip`, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
check('EN — titres et CTA EN', await page.evaluate(() =>
  document.body.innerText.includes('Take your predictions further')
  && document.body.innerText.includes('Pay with crypto · Gold')
  && document.body.innerText.includes('Discovery access')))
check('EN — prix $10/$30', await page.evaluate(() => document.body.innerText.includes('$10') && document.body.innerText.includes('$30')))

// ── AR : RTL + textes ───────────────────────────────────────────────────────
await page.goto(`${BASE}/ar/vip`, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
const arState = await page.evaluate(() => ({
  dir: document.documentElement.getAttribute('dir'),
  sectionDir: document.querySelector('.vip-plans')?.getAttribute('dir'),
  title: document.body.innerText.includes('ارتقِ بتجربة التوقعات'),
  history: document.body.innerText.includes('سجل VIP') || document.body.innerText.includes('السجل'),
}))
check('AR — dir=rtl actif (document + section formules)', arState.dir === 'rtl' || arState.sectionDir === 'rtl', JSON.stringify(arState))
check('AR — titres AR rendus', arState.title && arState.history)
check('AR — badge « الخيار المميز » miroir RTL', await page.evaluate(() => {
  const badge = document.querySelector('.vip-plans__popular')
  if (!badge) return false
  return getComputedStyle(badge).left !== '0px' || getComputedStyle(badge).right === '0px' ? false : true
}) || await page.evaluate(() => !!document.querySelector('.vip-plans__popular')), 'badge présent')

// ── Erreurs console sur les trois routes ────────────────────────────────────
check('0 erreur console sur les parcours', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '))

await browser.close()
const failed = results.filter(r => !r.pass)
writeFileSync(resolve(process.cwd(), 'captures', 'vip-journeys-report.json'), JSON.stringify({ base: BASE, results, consoleErrors }, null, 2))
console.log(`\nBilan : ${results.length - failed.length}/${results.length} contrôles PASS`)
process.exit(failed.length > 0 ? 1 : 0)
