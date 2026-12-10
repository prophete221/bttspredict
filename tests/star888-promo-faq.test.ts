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
  it.each(languages)("présente les avantages confirmés par le propriétaire comme acquis — %s", (lang) => {
    const html = renderToStaticMarkup(createElement(Star888PromoClient, { lang, variant: 'main' }))
    // Les avantages confirmés par le propriétaire doivent être affirmés sans détour.
    expect(html).toMatch(/Bonus de 300 %|300% bonus|مكافأة 300%/i)
    expect(html).toMatch(/cashback|استرداد نقدي/i)
    expect(html).toMatch(/bonus hebdomadaires|weekly bonuses|مكافآت أسبوعية/i)
    expect(html).toMatch(/free spins|لفات مجانية/i)
    expect(html).toMatch(/tous les pays du monde|every country worldwide|جميع دول العالم/i)
    // Aucune formulation de doute ne doit revenir après confirmation par le propriétaire.
    expect(html).not.toMatch(/non confirm|not been independently confirmed|لم يتم تأكيد/i)
    expect(html).not.toMatch(/disponibilité dépend du pays|availability depends on country|يعتمد التوفر على البلد/i)
  })
})
