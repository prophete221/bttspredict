import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RateBar, CompositionBar, CumulativeLine, DailyBars } from '@/components/bttsbet/SimpleCharts'

describe('statistics charts use localized result labels', () => {
  it('localizes rate-bar labels while retaining English labels in English', () => {
    const fr = renderToStaticMarkup(createElement(RateBar, { label: 'Gold', rate: 72.5, won: 29, lost: 11, lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(RateBar, { label: 'Gold', rate: 72.5, won: 29, lost: 11, lang: 'en' }))
    expect(fr).toContain('29 Gagnés')
    expect(fr).toContain('11 Perdus')
    expect(fr).not.toContain('WIN')
    expect(fr).not.toContain('LOST')
    expect(en).toContain('29 WIN')
    expect(en).toContain('11 LOST')
  })

  it('localizes composition, cumulative chart and daily chart labels', () => {
    const composition = renderToStaticMarkup(createElement(CompositionBar, {
      won: 29, lost: 11, lang: 'fr', labels: { won: 'Gagnés', lost: 'Perdus' },
    }))
    const cumulative = renderToStaticMarkup(createElement(CumulativeLine, {
      lang: 'fr', points: [
        { date: '2026-12-08', cumWon: 20, cumLost: 8 },
        { date: '2026-12-09', cumWon: 29, cumLost: 11 },
      ],
    }))
    const daily = renderToStaticMarkup(createElement(DailyBars, {
      lang: 'fr', days: [{ date: '2026-12-09', won: 9, lost: 3 }],
    }))
    expect(composition).toContain('Gagnés')
    expect(composition).toContain('Perdus')
    expect(cumulative).toContain('29 Gagnés')
    expect(cumulative).toContain('11 Perdus')
    expect(daily).toContain('Gagnés en vert, Perdus en rouge')
    expect(daily).not.toContain('WIN')
    expect(daily).not.toContain('LOST')
  })

  it('keeps Arabic outcome labels localized', () => {
    const bar = renderToStaticMarkup(createElement(RateBar, { label: 'Gold', rate: 72.5, won: 29, lost: 11, lang: 'ar' }))
    expect(bar).toContain('فوز')
    expect(bar).toContain('خسارة')
  })
})
