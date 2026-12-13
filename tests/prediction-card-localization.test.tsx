import { createElement } from 'react'
import { readFileSync } from 'node:fs'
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
  it('uses the shared compact two-column market geometry', () => {
    const css = readFileSync('src/app/art-2026.css', 'utf8')
    const canonical = css.slice(css.lastIndexOf('Canonical compact match-card layout'))
    expect(canonical).toContain('grid-template-columns: repeat(2, minmax(0, 1fr)) !important')
    expect(canonical).toContain('min-height: 0 !important')
    expect(canonical).toContain('height: auto !important')
    expect(canonical).toContain('@media (max-width: 359px)')
  })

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

  it('renders BTTS and Over 2.5 as two distinct market panels', () => {
    const html = renderToStaticMarkup(createElement(PredictionCardV2, {
      ...props,
      lang: 'fr',
      heroPick: { market: 'BTTS', prediction: 'Oui', proba: 0.71 },
      otherPick: { market: 'O2.5', prediction: 'Oui', proba: 0.64 },
      odds: { home: 1.9, draw: 3.2, away: 4.1, over25: 1.8, provider: 'Verified source' },
      showVipTeaser: true,
    }))
    expect(html).toContain('pcv2__markets')
    expect(html).toContain('pcv2__focus')
    expect(html).toContain('data-market="O2.5"')
    expect(html).toContain('BTTS — Les deux équipes marquent')
    expect(html).toContain('Over 2.5 buts')
    expect(html).toContain('pcv2__odds-strip')
    expect(html).toContain('pcv2__vip-slot')
  })

  it('keeps the shared Glacier Data card structure', () => {
    const fr = renderToStaticMarkup(createElement(PredictionCardV2, { ...props, lang: 'fr' }))
    expect(fr).toContain('pcv2__head')
    expect(fr).toContain('pcv2__fixture')
    expect(fr).toContain('pcv2__focus')
    expect(fr).toContain('pcv2__market-strip')
  })
})
