import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'

describe('partner code status panel', () => {
  it('shows the exact partner code and partner-announced benefits with eligibility caveats', () => {
    const linebet = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'fr' }))
    const star = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: '888starz', lang: 'fr' }))
    expect(linebet).toContain('VISION221')
    expect(linebet).toContain('Avantages partenaires annoncés')
    expect(linebet).toContain('Les informations partenaires mentionnent un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine')
    expect(star).toContain('btts221')
    expect(star).toContain('Les informations partenaires mentionnent un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine')
    expect(linebet).toContain('usage international')
    expect(star).toContain('usage international')
    // Partner benefits are clearly presented as advertised, with operator eligibility caveats.
    expect(linebet).not.toContain('n’est pas confirmé')
    expect(star).not.toContain('n’est pas confirmé')
  })

  it('renders the correct language direction and official terms link', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'ar' }))
    expect(fr).toContain('dir="ltr"')
    expect(fr).toContain('https://guidebook.melbet.com/terms-and-conditions/')
    expect(en).toContain('Read official terms')
    expect(en).toContain('Partner information mentions a 300% bonus, cashback, weekly bonuses and free spins every week')
    expect(ar).toContain('dir="rtl"')
    expect(ar).toContain('قراءة الشروط الرسمية')
    expect(ar).toContain('مكافأة 300%')
    expect(ar).toContain('<bdi dir="ltr">Bttswin</bdi>')
  })

  it('links French and English visitors to their promo hub, without inventing an Arabic hub', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'ar' }))
    expect(fr).toContain('href="/codes-promo"')
    expect(en).toContain('href="/en/promo-codes"')
    expect(ar).not.toContain('href="/en/promo-codes"')
  })

  it('uses shared Glacier Data tokens and keeps the panel shrinkable on mobile', () => {
    const source = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    expect(source).toContain('var(--at-surface-1)')
    expect(source).toContain('var(--at-accent-bright)')
    expect(source).toContain('w-full min-w-0 max-w-4xl overflow-x-clip')
    expect(source).toContain('data-promo-worldwide')
    expect(source).not.toContain('#63D471')
    expect(source).not.toContain('#303030')
    expect(source).not.toContain('<table')
  })
})
