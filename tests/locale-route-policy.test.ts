import { describe, expect, it } from 'vitest'
import { ARABIC_PROMO_PATHS } from '@/lib/arabic-promo-routes'
import { RESTORED_AR_PATHS } from '@/lib/arabic-restored-routes'
import { getAvailableLocales, getStaticLocaleParams, getStaticLocalesForPath, isVipAvailable } from '@/lib/locale-route-policy'

describe('politique des routes localisées', () => {
  it('autorise Arabic only on the exact five promotional routes', () => {
    expect(ARABIC_PROMO_PATHS).toEqual([
      '/code-promo-1xbet',
      '/code-promo-linebet',
      '/code-promo-melbet',
      '/bonus-888starz',
      '/bonus-888starz-btts221',
    ])
    for (const path of ARABIC_PROMO_PATHS) {
      expect(getAvailableLocales(`/ar${path}`)).toEqual(['fr', 'en', 'ar'])
      expect(getStaticLocalesForPath(path)).toEqual(['en', 'ar'])
      expect(getStaticLocaleParams(path)).toEqual([{ locale: 'en' }, { locale: 'ar' }])
    }
  })

  it('LOT 1 : les routes restaurées (URL historiques GSC exactes) servent fr+en+ar', () => {
    expect(RESTORED_AR_PATHS).toHaveLength(19)
    for (const path of RESTORED_AR_PATHS) {
      expect(getAvailableLocales(`/ar${path === '/' ? '' : path}`)).toEqual(['fr', 'en', 'ar'])
      expect(getStaticLocalesForPath(path)).toEqual(['en', 'ar'])
      expect(getStaticLocaleParams(path)).toEqual([{ locale: 'en' }, { locale: 'ar' }])
    }
  })

  it('seuls les 8 slugs de compétition historiques reçoivent l\'AR (aucune URL nouvelle)', () => {
    expect(getStaticLocalesForPath('/competitions/laliga')).toEqual(['en', 'ar'])
    expect(getStaticLocalesForPath('/competitions/serie-a')).toEqual(['en', 'ar'])
    // Slugs jamais indexés en AR : pas de page AR générée.
    for (const slug of ['/competitions/ligue-1', '/competitions/liga-portugal', '/competitions/jupiler-pro-league']) {
      expect(getStaticLocalesForPath(slug)).toEqual(['en'])
    }
  })

  it('generates no Arabic locale segment for routes outside promos and restored set', () => {
    for (const path of [
      '/historique',
      '/resultats-verifies',
      '/btts-c-est-quoi',
      '/cgu',
      '/mentions-legales',
      '/politique-confidentialite',
      '/match/[slug]',
      '/code-promo-1xbet/nested',
      '/competitions/ligue-1',
    ]) {
      expect(getAvailableLocales(`/ar${path === '/' ? '' : path}`)).toEqual(['fr', 'en'])
      expect(getStaticLocalesForPath(path)).toEqual(['en'])
      expect(getStaticLocaleParams(path)).toEqual([{ locale: 'en' }])
    }
  })

  it('les fiches match AR ne sont pas restaurées (données expirées, plan LOT 1 §1.b)', () => {
    expect(getStaticLocalesForPath('/match/[slug]')).toEqual(['en'])
    expect(getAvailableLocales('/ar/match/lens-vs-marseille-2026-11-08')).toEqual(['fr', 'en'])
  })

  it('réserve la navigation VIP (groupes navbar) au français et à l’anglais', () => {
    expect(isVipAvailable('fr')).toBe(true)
    expect(isVipAvailable('en')).toBe(true)
    // LOT 1 : la PAGE /ar/vip est restaurée, mais les groupes VIP de la navbar
    // restent masqués en AR (comportement inchangé — isVipAvailable intact).
    expect(isVipAvailable('ar')).toBe(false)
    for (const path of ['/vip', '/en/vip', '/ar/vip']) {
      expect(getAvailableLocales(path)).toEqual(['fr', 'en', 'ar'])
    }
  })
})
