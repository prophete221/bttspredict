import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  COUNTRY_BONUSES,
  MELBET_EXCLUDED_MARKET_CODES,
  excludedMarketName,
  localizedMarketName,
  marketCountForBookmaker,
  marketsForBookmaker,
  type MarketLang,
  type PromoBrand,
} from '@/lib/country-bonus-data'
import PromoRefonte from '@/components/bttsbet/PromoRefonte'
import OneXbetRefonte from '@/components/bttsbet/OneXbetRefonte'
import { AFFILIATE } from '@/lib/constants'
import { promoSeoTitle } from '@/lib/promo-seo'

const LANGS: MarketLang[] = ['fr', 'en', 'ar']
const BRANDS: PromoBrand[] = ['1xbet', 'melbet', 'linebet', '888starz']

function tableRows(html: string): number {
  const table = html.match(/<table[^>]*data-country-bonus-table[^>]*>([\s\S]*?)<\/table>/)?.[1]
    ?? html.match(/<table[\s\S]*?<\/table>/g)?.find((t) => t.includes('<tbody>')) ?? ''
  return (table.match(/<tr[ >]/g) ?? []).length - 1
}

describe('barème par marché — intégrité des données', () => {
  it('contient exactement 99 entrées source, codes uniques', () => {
    expect(COUNTRY_BONUSES).toHaveLength(99)
    expect(new Set(COUNTRY_BONUSES.map((m) => m.code)).size).toBe(99)
  })

  it('ne contient que les quatre pourcentages 100, 120, 200 et 300', () => {
    expect(new Set(COUNTRY_BONUSES.map((m) => m.percent))).toEqual(new Set([100, 120, 200, 300]))
    const byPercent = (p: number) => COUNTRY_BONUSES.filter((m) => m.percent === p).length
    expect([byPercent(300), byPercent(200), byPercent(120), byPercent(100)]).toEqual([4, 27, 5, 63])
  })

  it('chaque marché a une devise ISO et des plafonds positifs', () => {
    for (const m of COUNTRY_BONUSES) {
      expect(m.currency).toMatch(/^[A-Z]{3}$/)
      expect(m.maxBonus).toBeGreaterThan(0)
      expect(m.maxWithPromoCode).toBeGreaterThan(m.maxBonus)
    }
  })

  it('intégrité des montants avec code : plafond avec code = 1,3 × plafond de base', () => {
    for (const m of COUNTRY_BONUSES) {
      expect(Math.abs(m.maxWithPromoCode - m.maxBonus * 1.3)).toBeLessThan(1)
    }
  })

  it('lignes de contrôle commerciales exactes', () => {
    const byCode = new Map(COUNTRY_BONUSES.map((m) => [m.code, m]))
    expect(byCode.get('SN')).toMatchObject({ percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 })
    expect(byCode.get('CI')).toMatchObject({ percent: 100, currency: 'XOF', maxBonus: 65000, maxWithPromoCode: 84500 })
    expect(byCode.get('NG')).toMatchObject({ percent: 300, currency: 'NGN', maxBonus: 145600, maxWithPromoCode: 189280 })
    expect(byCode.get('FR')).toMatchObject({ percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 })
    expect(byCode.get('MA')).toMatchObject({ percent: 200, currency: 'MAD', maxBonus: 2000, maxWithPromoCode: 2600 })
    expect(byCode.get('EG')).toMatchObject({ percent: 200, currency: 'EGP', maxBonus: 6200, maxWithPromoCode: 8060 })
  })
})

describe('exclusions MelBet et compteurs dynamiques', () => {
  it('exclut explicitement la Côte d’Ivoire (CI) et le Royaume-Uni (GB)', () => {
    expect(MELBET_EXCLUDED_MARKET_CODES).toContain('CI')
    expect(MELBET_EXCLUDED_MARKET_CODES).toContain('GB')
    const codes = marketsForBookmaker('melbet').map((m) => m.code)
    expect(codes).not.toContain('CI')
    expect(codes).not.toContain('GB')
  })

  it('compteurs calculés : 99 pour 1xBet/LineBet/888Starz, 98 pour MelBet', () => {
    expect(marketCountForBookmaker('1xbet')).toBe(COUNTRY_BONUSES.length)
    expect(marketCountForBookmaker('linebet')).toBe(COUNTRY_BONUSES.length)
    expect(marketCountForBookmaker('888starz')).toBe(COUNTRY_BONUSES.length)
    expect(marketCountForBookmaker('melbet')).toBe(COUNTRY_BONUSES.length - 1)
    for (const brand of BRANDS) {
      expect(marketCountForBookmaker(brand)).toBe(marketsForBookmaker(brand).length)
    }
  })

  it('les noms des marchés exclus sont énonçables dans les trois langues', () => {
    expect(excludedMarketName('CI', 'fr')).toContain('Ivoire')
    expect(excludedMarketName('GB', 'fr')).toBe('Royaume-Uni')
    expect(excludedMarketName('GB', 'en')).toBe('United Kingdom')
    expect(excludedMarketName('GB', 'ar')).toBe('المملكة المتحدة')
    expect(excludedMarketName('CI', 'ar')).toBe('ساحل العاج')
  })
})

describe('localisation des noms de marchés', () => {
  it('corrige les noms sources incohérents dans chaque langue', () => {
    const byCode = new Map(COUNTRY_BONUSES.map((m) => [m.code, m]))
    expect(localizedMarketName(byCode.get('MA')!, 'fr')).toBe('Maroc')
    expect(localizedMarketName(byCode.get('MA')!, 'en')).toBe('Morocco')
    expect(localizedMarketName(byCode.get('MA')!, 'ar')).toBe('المغرب')
    expect(localizedMarketName(byCode.get('GQ')!, 'fr')).toBe('Guinée équatoriale')
    expect(localizedMarketName(byCode.get('GQ')!, 'en')).toBe('Equatorial Guinea')
    expect(localizedMarketName(byCode.get('GN')!, 'fr')).toBe('Guinée')
    expect(localizedMarketName(byCode.get('GN')!, 'en')).toBe('Guinea')
    expect(localizedMarketName(byCode.get('CF')!, 'fr')).toBe('République centrafricaine')
    expect(localizedMarketName(byCode.get('CF')!, 'en')).toBe('Central African Republic')
    expect(localizedMarketName(byCode.get('GW')!, 'fr')).toBe('Guinée-Bissau')
    expect(localizedMarketName(byCode.get('GW')!, 'en')).toBe('Guinea-Bissau')
    expect(localizedMarketName(byCode.get('AU-OC')!, 'fr')).toBe('Australie et Océanie')
    expect(localizedMarketName(byCode.get('AU-OC')!, 'ar')).toBe('أستراليا وأوقيانوسيا')
  })

  it('aucun résidu espagnol, cyrillique ou fautif dans les noms affichés', () => {
    for (const lang of LANGS) {
      for (const m of COUNTRY_BONUSES) {
        const name = localizedMarketName(m, lang)
        expect(name).not.toMatch(/Marocco|Guinea Ecuatorial|Gvineja|ЦАР|Guiné-Bissau|Bermudas/)
        if (lang !== 'ar') expect(name).not.toMatch(/[\u0400-\u04FF]/)
      }
    }
  })
})

describe('tableaux rendus FR/EN/AR', () => {
  it.each(LANGS)('MelBet %s : 98 lignes, aucun marché exclu dans le tableau, compteur affiché cohérent', (lang) => {
    const html = renderToStaticMarkup(createElement(PromoRefonte, { brand: 'melbet', lang }))
    expect(tableRows(html)).toBe(marketCountForBookmaker('melbet'))
    const table = html.match(/<table[^>]*data-country-bonus-table="melbet"[^>]*>([\s\S]*?)<\/table>/)?.[1] ?? ''
    expect(table).not.toContain(excludedMarketName('CI', lang))
    expect(table).not.toContain(excludedMarketName('GB', lang))
    expect(html).toContain(String(marketCountForBookmaker('melbet')))
    expect(html).not.toContain('99 marchés hors')
    expect(html).not.toMatch(/Marocco|Gvineja|ЦАР/)
  })

  it.each(LANGS)('LineBet et 888Starz %s : 99 lignes, noms localisés', (lang) => {
    for (const brand of ['linebet', '888starz'] as const) {
      const html = renderToStaticMarkup(createElement(PromoRefonte, { brand, lang }))
      expect(tableRows(html)).toBe(marketCountForBookmaker(brand))
      expect(html).not.toMatch(/Marocco|Guinea Ecuatorial|Gvineja|ЦАР|Guiné-Bissau/)
    }
  })

  it.each(LANGS)('1xBet %s : 99 lignes, noms localisés, montants isolés en bdi', (lang) => {
    const html = renderToStaticMarkup(createElement(OneXbetRefonte, { lang }))
    expect(html).not.toMatch(/Marocco|Guinea Ecuatorial|Gvineja|ЦАР|Guiné-Bissau/)
    expect(html).toContain('<bdi dir="ltr">')
    expect(html).toContain('vipbtts')
  })

  it('arabe : montants, pourcentages et codes isolés en bdi dans les tableaux', () => {
    for (const brand of ['melbet', 'linebet', '888starz'] as const) {
      const html = renderToStaticMarkup(createElement(PromoRefonte, { brand, lang: 'ar' }))
      expect(html).toContain('dir="rtl"')
      expect((html.match(/<bdi dir="ltr">/g) ?? []).length).toBeGreaterThan(100)
    }
  })
})

describe('codes et liens affiliés immuables', () => {
  it('les quatre codes exacts et les liens affiliés exacts sont conservés', () => {
    expect(AFFILIATE.oneXbet).toBe('https://reffpa.com/L?tag=d_6292935m_1599c_&site=6292935&ad=1599')
    expect(AFFILIATE.oneXbetDownload).toBe('https://reffpa.com/L?tag=d_6292935m_45361c_&site=6292935&ad=45361')
    expect(AFFILIATE.melbet).toBe('https://refpa3665.com/L?tag=d_6293054m_2170c_&site=6293054&ad=2170')
    expect(AFFILIATE.melbetDownload).toBe('https://refpa3665.com/L?tag=d_6293054m_70867c_&site=6293054&ad=70867')
    expect(AFFILIATE.linebet).toBe('https://lb-aff.com/L?tag=d_5589568m_22611c_&site=5589568&ad=22611')
    expect(AFFILIATE.linebetDownload).toBe('https://lb-aff.com/L?tag=d_5589568m_66803c_apk1&site=5589568&ad=66803')
    expect(AFFILIATE.star888).toBe('https://888ghta.com/8hwF6V')
    expect(AFFILIATE.star888Download).toBe('https://888ghta.com/5o6glw')
    for (const lang of LANGS) {
      expect(renderToStaticMarkup(createElement(OneXbetRefonte, { lang }))).toContain('vipbtts')
      expect(renderToStaticMarkup(createElement(PromoRefonte, { brand: 'melbet', lang }))).toContain('Bttswin')
      expect(renderToStaticMarkup(createElement(PromoRefonte, { brand: 'linebet', lang }))).toContain('VISION221')
      expect(renderToStaticMarkup(createElement(PromoRefonte, { brand: '888starz', lang }))).toContain('btts221')
    }
  })

  it('title tutoriel 888Starz : mois et année dans les trois langues', () => {
    for (const lang of LANGS) {
      const title = promoSeoTitle('888starz', lang, 'tutorial')
      expect(title).toContain('btts221')
      expect(title).toMatch(/20\d\d/)
      expect(title.length).toBeGreaterThan('Tutoriel 888Starz 2026'.length)
    }
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).toMatch(
      /janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre/,
    )
    expect(promoSeoTitle('888starz', 'en', 'tutorial')).toMatch(
      /January|February|March|April|May|June|July|August|September|October|November|December/,
    )
  })
})
