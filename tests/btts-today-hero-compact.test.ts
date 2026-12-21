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

  it('doublons retirés (validation Prophete 2026-12-21) : ni mini-calendrier ni pastilles marchés, filtres dates seuls, marchés BTTS/Over retirés', () => {
    expect(dashboard).not.toContain('btx-mini-calendar')
    expect(dashboard).not.toContain('btx-hero__market')
    expect(dashboard).not.toContain('formatCurrentDateLabel')
    expect(dashboard).toContain('btx-filters--dates')
    expect(dashboard).not.toContain('btx-filters--markets')
    expect(dashboard).not.toContain("id: 'all'")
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
