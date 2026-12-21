#!/usr/bin/env node
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ARABIC_PROMO_PATHS } from '../src/lib/arabic-promo-routes.ts'
import { RESTORED_AR_PATHS } from '../src/lib/arabic-restored-routes.ts'

const BASE = 'https://bttspredict.com'
const PROMO_SLUGS = [
  '/code-promo-linebet',
  '/code-promo-1xbet',
  '/code-promo-melbet',
  '/bonus-888starz',
]
const ARABIC_PROMO_SET = new Set(ARABIC_PROMO_PATHS.filter((path) => path !== '/bonus-888starz-btts221'))
// LOT 1 (M1.3) : les 19 routes AR restaurées sont publiées et référencées dans
// le sitemap (hreflang normalisé LOT 4) — même source de vérité que la policy.
const RESTORED_AR_SET = new Set(RESTORED_AR_PATHS)
const MATCH_ROUTE_RE = /^\/(?:[a-z]{2}\/)?match(?:\/|$)/i

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}

function isUnsupportedArabicPath(pathname) {
  if (pathname === '/ar.html') return true
  if (pathname !== '/ar' && !pathname.startsWith('/ar/')) return false
  const route = normalizePath(pathname.slice(3) || '/')
  return !ARABIC_PROMO_SET.has(route) && !RESTORED_AR_SET.has(route)
}

export function validateSitemap(xml) {
  const errors = []
  const urls = []
  const alternates = []
  for (const match of xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)) urls.push(match[1].trim())
  for (const match of xml.matchAll(/<xhtml:link\b[^>]*\bhref\s*=\s*(["'])(.*?)\1[^>]*\/?\s*>/gi)) alternates.push(match[2].trim())

  const seen = new Set()
  const paths = new Set()
  for (const value of urls) {
    try {
      const url = new URL(value)
      const path = normalizePath(url.pathname)
      if (url.origin !== BASE) errors.push(`URL hors domaine canonique: ${value}`)
      if (seen.has(url.href)) errors.push(`URL en doublon: ${value}`)
      seen.add(url.href)
      paths.add(path)
      if (isUnsupportedArabicPath(path)) errors.push(`URL arabe hors allowlist: ${value}`)
      if (MATCH_ROUTE_RE.test(path)) errors.push(`URL Match interdite dans le sitemap: ${value}`)
    } catch {
      errors.push(`URL invalide: ${value}`)
    }
  }

  for (const value of alternates) {
    try {
      const url = new URL(value)
      const path = normalizePath(url.pathname)
      if (url.origin !== BASE) errors.push(`Alternate hors domaine canonique: ${value}`)
      if (isUnsupportedArabicPath(path)) errors.push(`Alternate arabe hors allowlist: ${value}`)
      if (MATCH_ROUTE_RE.test(path)) errors.push(`Alternate Match interdit: ${value}`)
    } catch {
      errors.push(`Alternate invalide: ${value}`)
    }
  }

  const requiredPromoPaths = PROMO_SLUGS.flatMap(slug => [slug, `/en${slug}`, `/ar${slug}`])
  const missingPromoPaths = requiredPromoPaths.filter(path => !paths.has(path))
  if (urls.length === 0) errors.push('Aucune URL <loc> trouvée.')
  if (missingPromoPaths.length > 0) errors.push(`Pages promo absentes du sitemap: ${missingPromoPaths.join(', ')}`)

  return {
    urlCount: urls.length,
    alternateCount: alternates.length,
    duplicateCount: urls.length - seen.size,
    promoRouteCount: requiredPromoPaths.length - missingPromoPaths.length,
    missingPromoPaths,
    unsupportedArabicCount: errors.filter(error => error.includes('arabe hors allowlist')).length,
    errors,
  }
}

export async function fetchAndValidateSitemap(fetchImpl = fetch) {
  const sitemapUrl = new URL(`${BASE}/sitemap.xml`)
  sitemapUrl.searchParams.set('_verify', String(Date.now()))
  const response = await fetchImpl(sitemapUrl.href, {
    headers: { 'cache-control': 'no-cache, no-store, max-age=0' },
  })
  if (!response.ok) {
    return { httpStatus: response.status, urlCount: 0, alternateCount: 0, promoRouteCount: 0, errors: [`sitemap.xml répond HTTP ${response.status}`] }
  }
  const result = validateSitemap(await response.text())
  return { httpStatus: response.status, ...result }
}

async function main() {
  const report = { checkedAt: new Date().toISOString(), ...(await fetchAndValidateSitemap()) }
  const reportArg = process.argv.find(arg => arg.startsWith('--report='))
  if (reportArg) writeFileSync(reportArg.slice('--report='.length), JSON.stringify(report, null, 2))
  console.log(`[live-sitemap] HTTP ${report.httpStatus}; ${report.urlCount} URLs; ${report.promoRouteCount}/15 pages promo; ${report.errors.length} erreur(s).`)
  for (const error of report.errors) console.error(`[live-sitemap] ${error}`)
  if (report.errors.length > 0) process.exit(1)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main()
