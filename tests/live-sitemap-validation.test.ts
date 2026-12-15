import { describe, expect, it } from 'vitest'
import { fetchAndValidateSitemap, validateSitemap } from '../scripts/verify-live-sitemap.mjs'

const promoSlugs = [
  '/code-promo-linebet',
  '/code-promo-1xbet',
  '/code-promo-melbet',
  '/bonus-888starz',
  '/bonus-888starz-btts221',
]

function sitemap(locations: string[], alternates: string[] = []) {
  const urls = locations.map(path => `<url><loc>https://bttspredict.com${path}</loc></url>`).join('')
  const links = alternates.map(path => `<xhtml:link rel="alternate" hreflang="ar" href="https://bttspredict.com${path}" />`).join('')
  return `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}${links}</urlset>`
}

describe('validation du sitemap en production', () => {
  it('accepte les 15 pages promo FR/EN/AR et les routes publiques', () => {
    const locations = ['/', '/en', ...promoSlugs, ...promoSlugs.map(path => `/en${path}`), ...promoSlugs.map(path => `/ar${path}`)]
    const result = validateSitemap(sitemap(locations))
    expect(result.urlCount).toBe(17)
    expect(result.promoRouteCount).toBe(15)
    expect(result.errors).toEqual([])
  })

  it('accepte les routes AR restaurées (LOT 1) et rejette les AR non restaurées + alternates Match', () => {
    const locations = [
      '/',
      ...promoSlugs,
      ...promoSlugs.map(path => `/en${path}`),
      ...promoSlugs.map(path => `/ar${path}`),
      '/ar',
      '/ar/vip',
      '/ar/methodologie',
      '/ar/competitions/bundesliga',
      '/ar/btts-c-est-quoi',
    ]
    const result = validateSitemap(sitemap(locations, ['/ar/mentions-legales', '/en/match/old-match']))
    expect(result.errors).toContain('URL arabe hors allowlist: https://bttspredict.com/ar/btts-c-est-quoi')
    expect(result.errors).toContain('Alternate arabe hors allowlist: https://bttspredict.com/ar/mentions-legales')
    expect(result.errors).toContain('Alternate Match interdit: https://bttspredict.com/en/match/old-match')
    expect(result.errors.filter(error => error.includes('/ar/vip'))).toEqual([])
    expect(result.errors.filter(error => error.includes('/ar/methodologie'))).toEqual([])
    expect(result.errors.filter(error => error.includes('bttspredict.com/ar"') || error.endsWith('/ar</loc>'))).toEqual([])
  })

  it('signale les doublons et les URLs hors domaine canonique', () => {
    const locations = ['/', '/', ...promoSlugs, ...promoSlugs.map(path => `/en${path}`), ...promoSlugs.map(path => `/ar${path}`)]
    const xml = sitemap(locations).replace('</urlset>', '<url><loc>https://www.bttspredict.com/</loc></url></urlset>')
    const result = validateSitemap(xml)
    expect(result.errors.some(error => error.includes('URL en doublon'))).toBe(true)
    expect(result.errors.some(error => error.includes('hors domaine canonique'))).toBe(true)
  })

  it('vérifie le code HTTP du sitemap en direct', async () => {
    const result = await fetchAndValidateSitemap(async () => new Response('<urlset></urlset>', { status: 503 }))
    expect(result.httpStatus).toBe(503)
    expect(result.errors).toContain('sitemap.xml répond HTTP 503')
  })
})
