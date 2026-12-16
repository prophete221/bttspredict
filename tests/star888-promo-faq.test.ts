import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Star888PromoClient from '@/components/bttsbet/Star888PromoClient'
import { getPromoFaq, type PromoLang } from '@/lib/promo-faq'

const languages: PromoLang[] = ['fr', 'en', 'ar']
const variants = ['general', 'code', 'main'] as const

describe('FAQ visibles des pages promotionnelles 888Starz', () => {
  for (const variant of variants) {
    it.each(languages)('rend les questions et réponses de la source JSON-LD - ' + variant + ' / %s', (lang) => {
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
  it.each(languages)('affiche les conditions partenaires communes et le bonus 888Starz - %s', (lang) => {
    const html = renderToStaticMarkup(createElement(Star888PromoClient, { lang, variant: 'main' }))
    expect(html).toMatch(/btts221/)
    expect(html).toMatch(/300%|300 %/)
    expect(html).toMatch(/78,000|78 000/)
    expect(html).toMatch(/x5|خمسة أضعاف/)
    expect(html).toMatch(/1\.40|1,40/)
    expect(html).not.toMatch(/cashback|weekly bonus|free spins|bonus hebdomadaires/i)
    expect(html).not.toMatch(/every country worldwide|tous les pays du monde|جميع دول العالم/)
  })
})
