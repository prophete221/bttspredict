import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'

describe('partner offer summary', () => {
  it('identifies the bookmaker and keeps its offer wording qualified', () => {
    const linebet = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'fr' }))
    const star = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: '888starz', lang: 'fr' }))
    expect(linebet).toContain('Ce que l’offre de Linebet annonce')
    expect(linebet).toContain('Jusqu’à 300 % annoncé')
    expect(star).toContain('Ce que l’offre de 888Starz annonce')
    expect(star).toContain('300 % annoncé (portée mondiale annoncée)')
  })

  it('keeps one offer table and sends comparison intent to the dedicated hub', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'fr' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'ar' }))
    expect((fr.match(/<table/g) ?? []).length).toBe(1)
    expect(fr).not.toContain('Les quatre codes partenaires en un coup d’œil')
    expect(fr).toContain('href="/codes-promo"')
    expect(ar).not.toContain('href="/en/promo-codes"')
    expect(fr).toContain('aria-label="Avantages annoncés et vérifications"')
    expect(fr).toContain('tabindex="0"')
  })

  it('uses the shared Glacier Data tokens rather than the old green palette', () => {
    const source = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    expect(source).toContain('var(--at-surface-1)')
    expect(source).toContain('var(--at-accent-bright)')
    expect(source).not.toContain('#63D471')
    expect(source).not.toContain('#303030')
  })
})
