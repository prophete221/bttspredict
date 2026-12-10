import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Star888PromoClient from '@/components/bttsbet/Star888PromoClient'
import { getPromoFaq, type PromoLang } from '@/lib/promo-faq'

const languages: PromoLang[] = ['fr', 'en', 'ar']
const variants = ['general', 'code', 'main'] as const

describe('FAQ visibles des pages promotionnelles 888Starz', () => {
  for (const variant of variants) {
    it.each(languages)(`rend les questions et réponses de la source JSON-LD — ${variant} / %s`, (lang) => {
      const html = renderToStaticMarkup(createElement(Star888PromoClient, { lang, variant }))
      expect(html).toContain('data-promo-faq')
      for (const item of getPromoFaq('888starz', lang)) {
        expect(html).toContain(item.q)
        expect(html).toContain(item.a)
      }
    })
  }
})


describe('hiérarchie mobile 888Starz', () => {
  it('place le titre principal avant le bloc code sur mobile', () => {
    const html = renderToStaticMarkup(createElement(Star888PromoClient, { lang: 'fr', variant: 'main' }))
    const title = html.indexOf('id="star888-title"')
    const code = html.indexOf('Code partenaire</p>')
    expect(title).toBeGreaterThan(-1)
    expect(code).toBeGreaterThan(title)
    expect(html).toContain('order-1')
    expect(html).toContain('order-2')
  })
  it.each(languages)('ne présente pas un bonus non confirmé comme avantage acquis — %s', (lang) => {
    const html = renderToStaticMarkup(createElement(Star888PromoClient, { lang, variant: 'main' }))
    expect(html).not.toMatch(/Bonus jusqu.?à 300|Bonuses up to 300|مكافأة تصل إلى 300/i)
    expect(html).toMatch(/non confirm|not been independently confirmed|لم يتم تأكيد/i)
  })
})
