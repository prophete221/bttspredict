import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const dashboard = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/BttsTodayDashboard.tsx'), 'utf8')
const css = readFileSync(resolve(process.cwd(), 'src/app/art-2026.css'), 'utf8')

describe('BTTS today hero compact platform layout', () => {
  it('keeps a brand-led hero with no generic processing copy', () => {
    expect(dashboard).toContain('BTTSPredict</span>')
    expect(dashboard).toContain('Pronostics <em>du jour</em>')
    expect(dashboard).not.toContain('Flux public')
    expect(dashboard).not.toContain('Tracked markets')
    expect(dashboard).not.toContain('Les choix publiés apparaissent après validation')
    expect(dashboard).not.toContain('Published picks appear after validation')
    expect(dashboard).not.toContain('Touchez le compteur pour afficher')
    expect(dashboard).not.toContain('btx-hero__count-foot')
    expect(dashboard).not.toContain('btx-hero__kicker')
  })

  it('uses concrete match-count labels and keeps the filter button accessible', () => {
    expect(dashboard).toContain('Matchs avec pronostic')
    expect(dashboard).toContain('Matches with predictions')
    expect(dashboard).toContain('مباريات لها توقعات')
    expect(dashboard).toContain('aria-controls="btx-dashboard-grid"')
    expect(dashboard).toContain('aria-label={countAriaLabel}')
  })

  it('uses a compact title, count tile and market pills at all viewports', () => {
    expect(css).toContain('padding: clamp(12px, 1.8vw, 18px)')
    expect(css).toContain('grid-template-columns:minmax(0,1fr) 132px')
    expect(css).toContain('min-height:86px')
    expect(css).toContain('font-size:clamp(24px,3vw,32px)')
    expect(css).toContain('grid-template-columns:minmax(0,1fr) 88px')
    expect(css).toContain('grid-template-columns:minmax(0,1fr) 76px')
    expect(css).toContain('flex:0 1 auto')
  })
})
