import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'

describe('partner code verification panel', () => {
  it('keeps the worldwide benefits visible with concise operator checks', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: '1xbet', lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'ar' }))
    const star = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: '888starz', lang: 'fr' }))
    expect(fr).toContain('VISION221')
    expect(fr).toContain('Avant de valider le code')
    expect(fr).toContain('Code utilisable dans tous les pays du monde')
    expect(fr).toContain('bonus de 300 %, cashback, bonus hebdomadaires et free spins')
    expect(fr).toContain('Vérifiez le code')
    expect(fr).toContain('Contrôlez l’offre affichée')
    expect(fr).toContain('Lisez les conditions')
    expect(fr).toContain('Règles officielles · Linebet')
    expect(en).toContain('vipbtts')
    expect(en).toContain('Usable in every country worldwide')
    expect(en).toContain('300% bonus, cashback, weekly bonuses and free spins')
    expect(ar).toContain('Bttswin')
    expect(ar).toContain('في جميع دول العالم')
    expect(ar).toContain('مكافأة 300%')
    expect(star).toContain('btts221')
    expect(star).toContain('data-promo-worldwide="true"')
  })

  it('renders the correct language direction and verified official terms destinations', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'ar' }))
    expect(fr).toContain('dir="ltr"')
    expect(fr).toContain('https://guidebook.melbet.com/terms-and-conditions/')
    expect(en).toContain('Official rules · Melbet')
    expect(en).toContain('Review the offer in your account')
    expect(ar).toContain('dir="rtl"')
    expect(ar).toContain('القواعد الرسمية · Melbet')
    expect(ar).toContain('<bdi dir="ltr">Bttswin</bdi>')
    expect(ar).toContain('href="/en/resultats-verifies"')
    expect(ar).not.toContain('href="/ar/resultats-verifies"')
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
    expect(source).toContain('data-promo-worldwide="true"')
    expect(source).not.toContain('#63D471')
    expect(source).not.toContain('#303030')
    expect(source).not.toContain('<table')
  })
})
