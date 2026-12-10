import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PredictionCardV2 from '@/components/bttsbet/PredictionCardV2'

const props = {
  home: 'Team A',
  away: 'Team B',
  league: 'Test League',
  date: '2026-12-10',
  extendedMarkets: {
    corners: { total: { selection: 'Over', probability: 0.62 } },
    cards: { total: { selection: 'Under', probability: 0.52 } },
  },
}

describe('PredictionCardV2 market labels', () => {
  it('localizes corners and cards in French, English and Arabic', () => {
    const fr = renderToStaticMarkup(createElement(PredictionCardV2, { ...props, lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PredictionCardV2, { ...props, lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PredictionCardV2, { ...props, lang: 'ar' }))
    expect(fr).toContain('Corners')
    expect(fr).toContain('Cartons')
    expect(en).toContain('Cards')
    expect(en).toContain('Corners')
    expect(ar).toContain('الركنيات')
    expect(ar).toContain('البطاقات')
    expect(fr).not.toContain('Cards')
    expect(fr).not.toContain('Cartons · Match total')
  })

  it('keeps the shared Glacier Data card structure', () => {
    const fr = renderToStaticMarkup(createElement(PredictionCardV2, { ...props, lang: 'fr' }))
    expect(fr).toContain('pcv2__head')
    expect(fr).toContain('pcv2__fixture')
    expect(fr).toContain('pcv2__focus')
    expect(fr).toContain('pcv2__market-strip')
  })
})
