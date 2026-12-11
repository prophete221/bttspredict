import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
const feed = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/CorrectScoreFeed.tsx'), 'utf8')
const css = readFileSync(resolve(process.cwd(), 'src/app/art-2026.css'), 'utf8')
describe('exact score card dimensions', () => {
  it('uses equal grid rows and a fixed card structure', () => {
    expect(feed).toContain('correct-score-feed__grid')
    expect(feed).toContain('correct-score-card')
    expect(css).toContain('grid-auto-rows:320px')
    expect(css).toContain('height:320px; max-height:320px')
    expect(css).toContain('grid-template-rows:56px 112px 88px minmax(0,1fr)')
  })
  it('bounds long league and team names', () => {
    expect(feed).toContain('correct-score-card__league')
    expect(feed).toContain('correct-score-card__team')
    expect(css).toContain('-webkit-line-clamp:2')
  })
  it('keeps metrics and footer dimensions consistent', () => {
    expect(feed).toContain('correct-score-card__metrics')
    expect(feed).toContain('correct-score-card__footer')
    expect(css).toContain('correct-score-card__metrics { min-height:88px !important; max-height:88px; }')
  })
})
