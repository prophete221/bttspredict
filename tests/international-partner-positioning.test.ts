import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { PARTNER_SCOPE_POLICY } from '@/lib/constants'

describe('règle permanente des partenariats bookmakers', () => {
  it('déclare les quatre partenariats comme internationaux', () => {
    expect(PARTNER_SCOPE_POLICY.scope).toBe('international')
    expect(PARTNER_SCOPE_POLICY.partners).toEqual(['1xbet', 'linebet', 'melbet', '888starz'])
    expect(PARTNER_SCOPE_POLICY.neverInferWorldwideAvailability).toBe(true)
    expect(PARTNER_SCOPE_POLICY.verifyMarketTermsPerAccount).toBe(true)
  })

  it('identifie 1xBet Global et n’utilise pas de domaine national dans les pages partagées', () => {
    const constants = readFileSync('src/lib/constants.ts', 'utf8')
    const value = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    const client = readFileSync('src/components/bttsbet/LocalizedPromoClient.tsx', 'utf8')
    expect(constants).toContain("name: '1xBet Global'")
    expect(value).toContain('1xBet Global')
    expect(client).toContain("brand: '1xBet Global'")
    expect(value).not.toContain('1xbet.sn')
    expect(value).not.toContain('melbet-sn.com')
  })

  it('ne présente pas les partenariats comme régionaux ni les offres comme valables partout', () => {
    const sources = [
      'src/app/codes-promo/page.tsx',
      'src/app/en/promo-codes/page.tsx',
      'src/components/bttsbet/LocalizedPromoClient.tsx',
      'src/components/bttsbet/LinebetInternationalGuide.tsx',
      'src/components/bttsbet/PromoValueContent.tsx',
      'src/components/bttsbet/Star888PromoClient.tsx',
      'src/lib/promo-faq.ts',
      'src/lib/promo-seo.ts',
    ].map((path) => readFileSync(path, 'utf8'))
    const all = sources.join('\n')
    expect(all).toMatch(/partenariat international|international partnership|شراكة دولية/i)
    expect(all).not.toMatch(/usable in every country worldwide|usable in all countries|utilisable dans tous les pays du monde|يصلح للاستخدام في جميع دول العالم/i)
    expect(all).not.toMatch(/African markets|marchés africains|الأسواق الأفريقية/i)
    expect(all).not.toMatch(/300% bonus, cashback|bonus de 300 %, cashback|مكافأة 300%، واسترداد نقدي/i)
  })

  it('distingue partenariat international et disponibilité légale locale', () => {
    const value = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    const faq = readFileSync('src/lib/promo-faq.ts', 'utf8')
    expect(value).toMatch(/peuvent varier selon le pays|may vary by country|قد تختلف بحسب البلد/i)
    expect(faq).toMatch(/international|دولية/i)
    expect(faq).toMatch(/country|pays|البلد/i)
  })
})
