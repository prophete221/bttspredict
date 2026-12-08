#!/usr/bin/env node
/**
 * Ensure validated BTTS picks are present in the French and English static HTML,
 * not only after hydration. An honestly empty validated feed remains allowed.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const payload = JSON.parse(readFileSync(join(root, 'public/predictions.json'), 'utf8'))
const routes = [
  {
    label: 'fr',
    candidates: [
      join(root, 'out/btts/predictions/today.html'),
      join(root, 'out/btts/predictions/today/index.html'),
    ],
  },
  {
    label: 'en',
    candidates: [
      join(root, 'out/en/btts/predictions/today.html'),
      join(root, 'out/en/btts/predictions/today/index.html'),
    ],
  },
]
const parts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Dakar', year: 'numeric', month: '2-digit', day: '2-digit',
}).formatToParts(new Date())
const dateParts = Object.fromEntries(parts.map(part => [part.type, part.value]))
const today = dateParts.year + '-' + dateParts.month + '-' + dateParts.day
const rows = [
  ...(Array.isArray(payload.free) ? payload.free : []),
  ...(Array.isArray(payload.predictions) ? payload.predictions : []),
]
function market(value) {
  const normalized = String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')
  if (normalized === 'btts') return 'BTTS'
  if (normalized === 'over25' || normalized === 'o25') return 'O2.5'
  return null
}
function selection(value) {
  const normalized = String(value ?? '').trim().toLowerCase()
  if (normalized === 'oui' || normalized === 'yes') return 'yes'
  if (normalized === 'non' || normalized === 'no') return 'no'
  return null
}
function normalizeText(value) {
  return String(value).toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/\s+/g, ' ').trim()
}
function isStrictPick(row) {
  if (!row || row.ai_source !== 'gemini-stats-v1' || row.ai_abstain !== false ||
      row.ai_model !== 'gemini-3.5-flash-lite' || row.ai_response_status !== 'pick' ||
      row.modelEngine !== 'gemini-stats-v1') return false
  const normalizedMarket = market(row.ai_market)
  const normalizedSelection = selection(row.prediction)
  const probability = row.proba
  if (!normalizedMarket || normalizedMarket !== market(row.type) || !normalizedSelection ||
      typeof probability !== 'number' || !Number.isFinite(probability) ||
      probability < 0 || probability > 1 || !Array.isArray(row.predictions) ||
      row.predictions.length !== 1) return false
  const nested = row.predictions[0]
  return Boolean(nested && nested.modelEngine === 'gemini-3.5-flash-lite' &&
    market(nested.type) === normalizedMarket && selection(nested.prediction) === normalizedSelection &&
    typeof nested.proba === 'number' && Math.abs(nested.proba - probability) < 1e-9)
}
const now = Date.now()
const expected = rows.filter(row => {
  if (!isStrictPick(row) || typeof row.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(row.date) || row.date < today) return false
  if (!String(row.home || '').trim() || !String(row.away || '').trim()) return false
  const dateCheck = new Date(row.date + 'T00:00:00.000Z')
  if (!Number.isFinite(dateCheck.getTime()) || dateCheck.toISOString().slice(0, 10) !== row.date) return false
  if (row.date > today) return true
  if (!/^\d{2}:\d{2}$/.test(String(row.time || ''))) return false
  const [hours, minutes] = row.time.split(':').map(Number)
  const [year, month, day] = row.date.split('-').map(Number)
  if (hours > 23 || minutes > 59) return false
  const kickoff = Date.UTC(year, month - 1, day, hours, minutes)
  return Number.isFinite(kickoff) && kickoff > now
})
for (const route of routes) {
  const htmlPath = route.candidates.find(existsSync)
  if (!htmlPath) {
    console.error('[btts-static] Exported ' + route.label + ' BTTS today HTML was not found.')
    process.exit(1)
  }
  const html = readFileSync(htmlPath, 'utf8')
  let itemList
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(match[1])
      if (parsed?.['@type'] === 'ItemList') { itemList = parsed; break }
    } catch { /* another JSON-LD block may be independent */ }
  }
  if (expected.length > 0) {
    if (!itemList || itemList['@type'] !== 'ItemList' ||
        !Array.isArray(itemList.itemListElement) || itemList.itemListElement.length === 0) {
      console.error('[btts-static] Upcoming validated picks exist, but ' + route.label + ' HTML has no usable ItemList JSON-LD.')
      process.exit(1)
    }
    const exportedNames = new Set(itemList.itemListElement.map(item => item.name))
    const hasExpected = expected.some(row => exportedNames.has(String(row.home) + ' vs ' + String(row.away)))
    if (!hasExpected) {
      console.error('[btts-static] No currently validated upcoming match appears in ' + route.label + ' static HTML.')
      process.exit(1)
    }
    const visibleText = normalizeText(html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#(?:39|x27);/gi, "'").replace(/&nbsp;/gi, ' '))
    const hasVisibleMatch = expected.some(row =>
      visibleText.includes(normalizeText(row.home)) && visibleText.includes(normalizeText(row.away)))
    if (!hasVisibleMatch) {
      console.error('[btts-static] JSON-LD exists, but no validated match is rendered in the initial visible HTML for ' + route.label + '.')
      process.exit(1)
    }
  }
  console.log('[btts-static] ' + route.label + ' OK — ' + expected.length +
    ' strict upcoming source rows; ' + (itemList?.numberOfItems ?? 0) +
    ' ItemList matches; ' + htmlPath.slice(root.length + 1))
}
