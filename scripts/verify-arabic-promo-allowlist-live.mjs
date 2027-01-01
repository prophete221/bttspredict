#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ARABIC_PROMO_PATHS, RESTORED_AR_PATHS } from './prune-arabic-nonpromo.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DEFAULT_BASE = 'https://bttspredict.com'
const DEFAULT_TIMEOUT_MS = 10000
const DEFAULT_ATTEMPTS = 3
const DEFAULT_RETRY_DELAY_MS = 300
export const LEGACY_AR_MATCH_SLUGS = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/legacy-ar-match-slugs.json'), 'utf8'),
)

function parseArgs(argv) {
  return Object.fromEntries(argv.map(arg => {
    const index = arg.indexOf('=')
    return index < 0 ? [arg.replace(/^--/, ''), 'true'] : [arg.slice(2, index), arg.slice(index + 1)]
  }))
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

export function buildArabicAllowlistChecks(slugs = LEGACY_AR_MATCH_SLUGS) {
  if (!Array.isArray(slugs) || slugs.length !== 36 || slugs.some(slug => typeof slug !== 'string')) {
    throw new Error('La liste doit contenir exactement les 36 slugs AR historiques connus')
  }
  // Check representative historical match URLs only. The .htaccess rule
  // blocks the entire /ar/match prefix; testing all 36 slugs adds load to LWS
  // without increasing coverage of that prefix rule.
  const representativeSlugs = [slugs[0], slugs[14], slugs[slugs.length - 1]]
  // LOT 1 (M1.3) — l'allowlist live est dérivée de la MÊME source de vérité que
  // le prune build (prune-arabic-nonpromo.mjs), lui-même croisé avec la policy
  // par tests/lot1-arabic-restoration.test.ts : les 5 promos + les 19 routes
  // restaurées sont PUBLIÉES (200), y compris la page d'accueil AR (/ar, /ar/,
  // /ar.html). Toute divergence future entre policy et vérificateur live casse
  // le test unitaire, pas la production.
  const allowed = [...ARABIC_PROMO_PATHS, ...RESTORED_AR_PATHS].map(route => `/ar${route}`)
  const forbidden = [
    '/ar/index.html',
    '/ar/match',
    '/ar/match/',
    ...representativeSlugs.map(slug => `/ar/match/${encodeURIComponent(slug)}`),
  ]
  // Lot sûr 404 (2027-01-01) : anciennes URL AR connues de Google mais pages
  // volontairement non restaurées en AR. Elles redirigent en 301 vers
  // l'équivalent EN réel (même destination que la navigation AR) ; le
  // vérificateur contrôle le statut ET la destination, sans suivre le lien.
  const legacyRedirects = [
    { path: '/ar/cgu', expectedLocation: '/en/cgu' },
    { path: '/ar/mentions-legales', expectedLocation: '/en/mentions-legales' },
    { path: '/ar/historique', expectedLocation: '/en/historique' },
    { path: '/ar/btts-c-est-quoi', expectedLocation: '/en/btts-c-est-quoi' },
    { path: '/ar/btts/statistics', expectedLocation: '/ar/statistiques' },
  ]
  return [
    ...allowed.map(route => ({ path: route, expectedStatus: 200, kind: 'allowed-promo' })),
    // Variantes directes de la page d'accueil AR (réécriture générique vers
    // ar.html) et de deux routes représentatives (service fichier plat).
    { path: '/ar', expectedStatus: 200, kind: 'allowed-promo' },
    { path: '/ar.html', expectedStatus: 200, kind: 'allowed-promo' },
    // Canonicalisation GSC 2026-12-24 : /ar.html/ redirige en 301 vers /ar,
    // le vérificateur suit la redirection et attend donc le 200 final.
    { path: '/ar.html/', expectedStatus: 200, kind: 'allowed-promo' },
    { path: '/ar/vip.html', expectedStatus: 200, kind: 'allowed-promo' },
    ...legacyRedirects.map(route => ({ ...route, expectedStatus: 301, kind: 'legacy-redirect' })),
    ...forbidden.map(route => ({ path: route, expectedStatus: 404, kind: 'forbidden-route' })),
  ]
}

export async function verifyArabicPromoAllowlist({
  base = DEFAULT_BASE,
  fetchImpl = globalThis.fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  attempts = DEFAULT_ATTEMPTS,
  retryDelayMs = DEFAULT_RETRY_DELAY_MS,
} = {}) {
  if (typeof fetchImpl !== 'function') throw new Error('Fetch indisponible pour vérifier les routes arabes')
  const normalizedBase = base.replace(/\/$/u, '')
  const checks = buildArabicAllowlistChecks()
  const results = new Array(checks.length)
  let next = 0

  const worker = async () => {
    while (true) {
      const index = next++
      if (index >= checks.length) return
      const check = checks[index]
      const url = `${normalizedBase}${check.path}`
      let lastError = ''
      for (let attempt = 1; attempt <= attempts; attempt++) {
        try {
          const response = await fetchImpl(url, {
            // Les redirections legacy sont contrôlées sans les suivre, pour
            // prouver le 301 et sa destination exacte.
            redirect: check.expectedStatus === 301 ? 'manual' : 'follow',
            signal: AbortSignal.timeout(timeoutMs),
            headers: { 'cache-control': 'no-cache' },
          })
          const contentType = response.headers?.get?.('content-type') || ''
          const location = response.headers?.get?.('location') || ''
          const statusMatches = response.status === check.expectedStatus
          const htmlMatches = check.expectedStatus !== 200 || contentType.toLowerCase().includes('text/html')
          const locationMatches = !check.expectedLocation
            || location === check.expectedLocation
            || location.endsWith(check.expectedLocation)
          results[index] = {
            ...check,
            url,
            status: response.status,
            contentType,
            ...(location ? { location } : {}),
            attempts: attempt,
            ok: statusMatches && htmlMatches && locationMatches,
            ...(!statusMatches ? { error: `HTTP ${response.status}, attendu ${check.expectedStatus}` } : {}),
            ...(statusMatches && !htmlMatches ? { error: `Type de contenu non HTML : ${contentType || 'absent'}` } : {}),
            ...(statusMatches && !locationMatches ? { error: `Redirection vers ${location || 'aucune destination'}, attendu ${check.expectedLocation}` } : {}),
          }
          break
        } catch (error) {
          lastError = errorMessage(error)
          if (attempt < attempts) await delay(retryDelayMs * attempt)
          else {
            results[index] = {
              ...check,
              url,
              status: null,
              contentType: '',
              attempts: attempt,
              ok: false,
              error: lastError,
            }
          }
        }
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(4, checks.length) }, () => worker()))
  const failed = results.filter(result => !result.ok)
  return {
    checkedAt: new Date().toISOString(),
    base: normalizedBase,
    allowedPromoCount: [...ARABIC_PROMO_PATHS].length + RESTORED_AR_PATHS.length,
    forbiddenRouteCount: checks.length - [...ARABIC_PROMO_PATHS].length - RESTORED_AR_PATHS.length,
    routeCount: checks.length,
    passedCount: checks.length - failed.length,
    failedCount: failed.length,
    outcome: failed.length ? 'blocked' : 'verified',
    results,
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const reportPath = path.resolve(ROOT, args.report || 'out/ar-promo-allowlist-live-check.json')
  const report = await verifyArabicPromoAllowlist({ base: args.base || DEFAULT_BASE })
  fs.mkdirSync(path.dirname(reportPath), { recursive: true })
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`)
  console.log(`[ar-promo-allowlist] ${report.passedCount}/${report.routeCount} routes conformes; promos=${report.allowedPromoCount}; autres routes bloquées=${report.forbiddenRouteCount}; outcome=${report.outcome}`)
  for (const result of report.results.filter(item => !item.ok)) {
    console.error(`[ar-promo-allowlist] ${result.kind} ${result.path}: ${result.error}`)
  }
  if (report.failedCount) process.exitCode = 1
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main()
}
