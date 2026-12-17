import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import PromoRefonte, { type PromoRefonteBrand, type PromoRefonteLang } from '@/components/bttsbet/PromoRefonte'
import { AFFILIATE } from '@/lib/constants'

const CASES: { brand: PromoRefonteBrand; code: string; signup: string; download: string }[] = [
  { brand: 'melbet', code: 'Bttswin', signup: AFFILIATE.melbet, download: AFFILIATE.melbetDownload },
  { brand: 'linebet', code: 'VISION221', signup: AFFILIATE.linebet, download: AFFILIATE.linebetDownload },
  { brand: '888starz', code: 'btts221', signup: AFFILIATE.star888, download: AFFILIATE.star888Download },
]
const LANGS: PromoRefonteLang[] = ['fr', 'en', 'ar']

describe('refonte pages promotionnelles MelBet / LineBet / 888Starz', () => {
  it.each(CASES)('$brand : code exact, liens affiliés inchangés, divulgation, RTL', ({ brand, code, signup, download }) => {
    for (const lang of LANGS) {
      const html = renderToStaticMarkup(createElement(PromoRefonte, { brand, lang }))
      expect(html).toContain(code)
      expect(html).toContain(`href="${signup.replace(/&/g, '&amp;')}"`)
      expect(html).toContain(`href="${download.replace(/&/g, '&amp;')}"`)
      expect(html).toContain('rel="sponsored nofollow noopener noreferrer"')
      expect(html).toContain('data-affiliate-disclosure="operator"')
      expect(html).toContain(lang === 'ar' ? 'dir="rtl"' : 'dir="ltr"')
      expect(html).not.toMatch(/manager|code partenaire|partenariat/i)
    }
  })

  it('MelBet : 100 % à 300 % selon le pays, exclusions présentes', () => {
    const fr = renderToStaticMarkup(createElement(PromoRefonte, { brand: 'melbet', lang: 'fr' }))
    expect(fr).toContain('100 % à 300 %')
    expect(fr).toContain('data-country-bonus-table="melbet"')
    expect(fr).toContain('Côte d’Ivoire')
    expect(fr).toContain('Royaume-Uni')
    expect(fr).not.toMatch(/78 000|wagering x5|cashback/i)
  })

  it('LineBet : bonus 100 % à 300 % selon le pays, tableau 99 marchés', () => {
    for (const lang of LANGS) {
      const html = renderToStaticMarkup(createElement(PromoRefonte, { brand: 'linebet', lang }))
      expect(html).toMatch(/100\s?%/)
      expect(html).toMatch(/300\s?%/)
      expect(html).toContain('data-country-bonus-table="linebet"')
      expect(html).not.toMatch(/cashback|free spins|tours gratuits/i)
    }
  })

  it('888Starz : quatre niveaux 100 % à 300 %, jamais cashback ni tours gratuits', () => {
    for (const lang of LANGS) {
      const html = renderToStaticMarkup(createElement(PromoRefonte, { brand: '888starz', lang }))
      expect(html).toMatch(/300\s?%/)
      expect(html).toContain('data-country-bonus-table="888starz"')
      expect(html).not.toMatch(/cashback|free spins|tours gratuits/i)
    }
  })
})
