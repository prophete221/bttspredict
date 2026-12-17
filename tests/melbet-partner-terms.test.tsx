import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import MelbetPartnerConditions from '@/components/bttsbet/MelbetPartnerConditions'
import { promoSeoTitle, promoSeoDescription } from '@/lib/promo-seo'

describe('Melbet Bttswin country-specific terms', () => {
  it('renders all twelve country amounts exactly as supplied in French', () => {
    const html = renderToStaticMarkup(createElement(MelbetPartnerConditions, { lang: 'fr' }))
    for (const value of [
      '130 KES', '25 700 KES', '38 550 KES',
      '455 NGN', '320 000 NGN', '480 000 NGN',
      '4 400 UGX', '880 000 UGX', '1 320 000 UGX',
      '2 780 TZS', '500 000 TZS', '750 000 TZS',
      '600 XAF', '130 000 XAF', '195 000 XAF',
      '7 GHS', '3 100 GHS', '4 650 GHS',
      '20 MAD', '2 000 MAD', '3 000 MAD',
      '10 000 GNF', '2 000 000 GNF', '3 000 000 GNF',
      '50 ETB', '24 100 ETB', '36 150 ETB',
      '2 375 CDF', '570 000 CDF', '855 000 CDF',
      '1 000 BIF', '1 400 000 BIF', '2 100 000 BIF',
    ]) expect(html).toContain(value)
    expect(html).toContain('Cameroun')
    expect(html).toContain('République centrafricaine')
    expect(html).toContain('République démocratique du Congo')
  })

  it('does not invent Senegal amounts and states the current geographic exclusions', () => {
    const html = renderToStaticMarkup(createElement(MelbetPartnerConditions, { lang: 'fr' }))
    expect(html).toContain('Sénégal : code actif, conditions selon l’offre locale')
    expect(html).toContain('Les montants du tableau sont indiqués dans la devise locale.')
    expect(html).not.toContain('Bttswin fonctionne dans les pays où MelBet est présent. Le bonus de bienvenue est de 200 %')
    expect(html).toContain('Côte d’Ivoire')
    expect(html).toContain('Royaume-Uni')
    expect(html).toContain('dépôt minimum et les plafonds applicables')
    expect(html).not.toContain('600 XOF')
    expect(html).not.toContain('130 000 XOF')
  })

  it('provides equivalent English and Arabic content with RTL and official sources', () => {
    const en = renderToStaticMarkup(createElement(MelbetPartnerConditions, { lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(MelbetPartnerConditions, { lang: 'ar' }))
    expect(en).toContain('dir="ltr"')
    expect(en).toContain('Code status')
    expect(en).toContain('Côte d’Ivoire')
    expect(ar).toContain('dir="rtl"')
    expect(ar).toContain('السنغال')
    expect(ar).toContain('Bttswin')
    expect(ar).toContain('<bdi dir="ltr" class="inline-block">38 550 KES</bdi>')
    expect(ar).toContain('<bdi dir="ltr" class="inline-block">25 700 KES</bdi>')
    expect(ar).not.toContain('KES 550 38')
    expect(ar).toContain('تُعرض مبالغ الجدول بالعملة المحلية لكل بلد')
    for (const html of [en, ar]) {
      expect(html).toContain('https://melbet.org/bonus/rules/1st')
      expect(html.match(/https:\/\/melbet\.org\/bonus\/rules\/1st/g)).toHaveLength(1)
    }
  })

  it('uses MelBet-specific metadata aligned with Arabic Search Console intent', () => {
    const title = promoSeoTitle('melbet', 'ar')
    const description = promoSeoDescription('melbet', 'ar')
    expect(title).toContain('برومو كود Melbet')
    expect(title).toContain('Bttswin')
    expect(title).toContain('200%')
    expect(description).toContain('برومو كود MelBet Bttswin')
    expect(description).toContain('12 دولة')
    expect(description).toContain('السنغال')
    expect(description).toContain('مكافأة الترحيب 200% موضحة لـ12 دولة في الجدول')
    expect(description).toContain('تُحدد شروط السنغال حسب العرض المحلي')
    expect(description).not.toContain('300%')
    expect(description).not.toContain('جميع الدول')
    expect(promoSeoTitle('melbet', 'fr')).not.toContain('300 %')
    expect(promoSeoDescription('melbet', 'en')).not.toContain('every country')
  })
})
