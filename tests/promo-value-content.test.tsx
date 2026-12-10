import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'

describe('partner code status panel', () => {
  it('shows the exact partner code and does not invent an associated bonus', () => {
    const linebet = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'fr' }))
    const star = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: '888starz', lang: 'fr' }))
    expect(linebet).toContain('VISION221')
    expect(linebet).toContain('Nous ne confirmons pas qu’il active une promotion précise')
    expect(linebet).toContain('Aucun montant, cashback, bonus hebdomadaire ou pari gratuit n’est confirmé')
    expect(star).toContain('btts221')
    expect(star).toContain('Aucun montant, cashback, bonus hebdomadaire ou pari gratuit n’est confirmé')
    expect(linebet).not.toContain('300 %')
    expect(star).not.toContain('300 %')
  })

  it('renders the correct language direction and official terms link', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'ar' }))
    expect(fr).toContain('dir="ltr"')
    expect(fr).toContain('https://guidebook.melbet.com/terms-and-conditions/')
    expect(en).toContain('Read official terms')
    expect(ar).toContain('dir="rtl"')
    expect(ar).toContain('قراءة الشروط الرسمية')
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
    expect(source).not.toContain('#63D471')
    expect(source).not.toContain('#303030')
    expect(source).not.toContain('<table')
  })
})
