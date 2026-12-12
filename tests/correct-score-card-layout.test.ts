import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
const feed = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/CorrectScoreFeed.tsx'), 'utf8')
const css = readFileSync(resolve(process.cwd(), 'src/app/art-2026.css'), 'utf8')
describe('exact score card dimensions', () => {
  it('uses compact equal-height cards and a tablet-friendly grid', () => {
    expect(feed).toContain('correct-score-feed__grid')
    expect(feed).toContain('correct-score-card')
    expect(css).toContain('grid-auto-rows:280px')
    expect(css).toContain('height:280px; max-height:280px')
    expect(css).toContain('grid-template-rows:44px 96px 80px minmax(48px,1fr)')
    expect(css).toContain('@media (min-width:900px)')
  })
  it('bounds long league and team names without changing the card geometry', () => {
    expect(feed).toContain('correct-score-card__league')
    expect(feed).toContain('correct-score-card__team')
    expect(css).toContain('-webkit-line-clamp:2')
    expect(css).toContain('overflow-wrap:anywhere')
  })
  it('keeps metric panels compact and the footer readable', () => {
    expect(feed).toContain('correct-score-card__metrics')
    expect(feed).toContain('correct-score-card__footer')
    expect(css).toContain('correct-score-card__metrics { min-height:80px !important; max-height:80px; }')
    expect(css).toContain('padding:8px !important')
    expect(css).toContain('.correct-score-card__footer { min-height:48px; overflow:hidden; }')
  })
})
