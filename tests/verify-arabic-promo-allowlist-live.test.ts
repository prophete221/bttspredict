import { describe, expect, it } from 'vitest'
import { ARABIC_PROMO_PATHS, RESTORED_AR_PATHS } from '../scripts/prune-arabic-nonpromo.mjs'
import {
  buildArabicAllowlistChecks,
  LEGACY_AR_MATCH_SLUGS,
  verifyArabicPromoAllowlist,
} from '../scripts/verify-arabic-promo-allowlist-live.mjs'

function response(status: number, url: string, location = '') {
  return {
    status,
    url,
    headers: {
      get: (name: string) => name.toLowerCase() === 'location'
        ? location
        : 'text/html; charset=utf-8',
    },
  }
}

describe('vérification live de l’allowlist arabe', () => {
  it('contrôle les 5 promos + les 20 routes restaurées (LOT 1) et bloque match/ pages non restaurées', () => {
    const checks = buildArabicAllowlistChecks()
    const allowed = checks.filter(check => check.kind === 'allowed-promo')
    const forbidden = checks.filter(check => check.kind === 'forbidden-route')

    const expectedAllowed = [...ARABIC_PROMO_PATHS, ...RESTORED_AR_PATHS]
      .map(route => `/ar${route}`)
      .concat(['/ar', '/ar/vip.html', '/ar.html', '/ar.html/'])
    expect(allowed.map(check => check.path).sort()).toEqual(expectedAllowed.sort())
    expect(allowed.every(check => check.expectedStatus === 200)).toBe(true)
    expect(allowed.map(check => check.path)).toContain('/ar')
    expect(allowed.map(check => check.path)).toContain('/ar/')
    expect(allowed.map(check => check.path)).toContain('/ar/vip')
    expect(forbidden.every(check => check.expectedStatus === 404)).toBe(true)
    expect(forbidden.map(check => check.path)).toContain('/ar/index.html')
    expect(forbidden.map(check => check.path)).toContain('/ar/match')
    expect(forbidden.map(check => check.path)).toContain('/ar/match/')
    expect(forbidden.map(check => check.path)).not.toContain('/ar/btts-c-est-quoi')
    expect(forbidden.map(check => check.path)).not.toContain('/ar/mentions-legales')
    const legacy = checks.filter(check => check.kind === 'legacy-redirect') as unknown as Array<{ path: string; expectedStatus: number; expectedLocation: string }>
    expect(legacy.map(check => [check.path, check.expectedLocation])).toEqual([
      ['/ar/cgu', '/en/cgu'],
      ['/ar/mentions-legales', '/en/mentions-legales'],
      ['/ar/historique', '/en/historique'],
      ['/ar/btts-c-est-quoi', '/en/btts-c-est-quoi'],
      ['/ar/btts/statistics', '/ar/statistiques'],
    ])
    expect(legacy.every(check => check.expectedStatus === 301)).toBe(true)
    expect(forbidden.map(check => check.path)).toContain(`/ar/match/${encodeURIComponent(LEGACY_AR_MATCH_SLUGS[LEGACY_AR_MATCH_SLUGS.length - 1])}`)
  })

  it('réussit uniquement si les routes publiées répondent 200 HTML et les autres 404', async () => {
    const checks = buildArabicAllowlistChecks()
    const expected = new Map<string, { expectedStatus: number; expectedLocation?: string }>(checks.map(check => [`https://example.test${check.path}`, check]))
    const report = await verifyArabicPromoAllowlist({
      base: 'https://example.test/',
      fetchImpl: (async (url: string) => {
        const check = expected.get(url)
        return response(check?.expectedStatus ?? 500, url, check?.expectedLocation ?? '')
      }) as unknown as typeof fetch,
      retryDelayMs: 0,
    })

    expect(report.outcome).toBe('verified')
    expect(report.allowedPromoCount).toBe([...ARABIC_PROMO_PATHS].length + RESTORED_AR_PATHS.length)
    expect(report.allowedPromoCount).toBe(25)
    expect(report.failedCount).toBe(0)
    expect(report.routeCount).toBe(checks.length)
  })

  it('bloque la publication si une route non restaurée répond encore 200', async () => {
    const checks = buildArabicAllowlistChecks()
    const expected = new Map<string, { expectedStatus: number; expectedLocation?: string }>(checks.map(check => [`https://example.test${check.path}`, check]))
    const report = await verifyArabicPromoAllowlist({
      base: 'https://example.test',
      fetchImpl: (async (url: string) => {
        const check = expected.get(url)
        const status = url.endsWith('/ar/mentions-legales') ? 200 : check?.expectedStatus ?? 500
        return response(status, url, check?.expectedLocation ?? '')
      }) as unknown as typeof fetch,
      retryDelayMs: 0,
    })

    expect(report.outcome).toBe('blocked')
    expect(report.failedCount).toBe(1)
    expect(report.results.find(result => result.path === '/ar/mentions-legales')?.ok).toBe(false)
  })
})
