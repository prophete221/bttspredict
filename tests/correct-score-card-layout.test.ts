import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
const feed = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/CorrectScoreFeed.tsx'), 'utf8')
const css = readFileSync(resolve(process.cwd(), 'src/app/art-2026.css'), 'utf8')
const feedRoute = readFileSync(resolve(process.cwd(), 'src/app/correct-score-feed.json/route.ts'), 'utf8')
const feedData = readFileSync(resolve(process.cwd(), 'src/lib/correctScorePredictions.ts'), 'utf8')
const page = readFileSync(resolve(process.cwd(), 'src/app/ai-correct-score-predictions/page.tsx'), 'utf8')
describe('exact score card data loading', () => {
  it('uses a compact static feed instead of downloading the full predictions payload', () => {
    expect(feed).toContain("fetch('/correct-score-feed.json')")
    expect(feed).not.toContain("fetch('/predictions.json'")
    expect(feed).not.toContain("cache: 'no-store'")
    expect(feed).toContain('filterUpcomingCorrectScorePicks(payload?.picks)')
    expect(feedData).toContain('homeLogo: typeof row.homeLogo')
    expect(feedData).toContain('awayLogo: typeof row.awayLogo')
    expect(feedRoute).toContain('extractCorrectScorePicks')
    expect(feedRoute).toContain('publicPredictionPayload')
    expect(feedRoute).toContain('picks')
    expect(feedRoute).not.toContain('fixtures:')
    expect(feedRoute).not.toContain('stats:')
  })
})

describe('exact score card dimensions', () => {
  it('uses one fixed card height and equal implicit grid rows', () => {
    expect(feed).toContain("import TeamLogo from './TeamLogo'")
    expect(feed).toContain('src={pick.homeLogo}')
    expect(feed).toContain('src={pick.awayLogo}')
    expect(feed).toContain('correct-score-feed__grid')
    expect(feed).toContain('correct-score-card__score')
    expect(css).toContain('grid-auto-rows:216px !important')
    expect(css).toContain('height:216px !important')
    expect(css).toContain('grid-template-rows:44px minmax(0,1fr) !important')
    expect(css).toContain('@media (min-width:900px)')
  })
  it('removes all percentage and probability UI from exact-score cards', () => {
    expect(feed).not.toContain('pick.probability')
    expect(feed).not.toContain('Math.round(')
    expect(feed).not.toContain('correct-score-card__metrics')
    expect(feed).not.toContain('%</p>')
  })
  it('removes the recent matches analysed metric from every locale and card', () => {
    expect(feed).not.toContain('Recent matches analysed')
    expect(feed).not.toContain('Matchs récents analysés')
    expect(feed).not.toContain('المباريات الأخيرة التي تم تحليلها')
    expect(feed).not.toContain('copy.sample')
    expect(feed).not.toContain('pick.sampleSize')
  })
  it('uses the same bounded team-name and score structure on both sides', () => {
    expect(feed.match(/className="correct-score-card__team"/g)).toHaveLength(2)
    expect(css).toContain('.correct-score-card__team')
    expect(css).toContain('-webkit-line-clamp:2')
    expect(css).toContain('overflow-wrap:anywhere')
    expect(css).toContain('.correct-score-card__score')
  })
})


describe('exact score hero copy and compact layout', () => {
  it('keeps the page hero compact and removes generic model-processing copy', () => {
    expect(page).toContain('pt-2 pb-4')
    expect(page).toContain('text-2xl sm:text-3xl md:text-4xl')
    expect(page).not.toContain('copy.intro')
    expect(page).toContain('contrôles de publication BTTSPredict')
    expect(page).toContain('BTTSPredict publication checks')
    expect(page).toContain('فحوصات النشر في BTTSPredict')
    expect(page).not.toContain('Les prochaines affiches sont en cours de traitement')
    expect(page).not.toContain('Upcoming fixtures are being processed')
    expect(page).not.toContain('المباريات القادمة قيد المعالجة')
    expect(page).not.toContain('copy.warning')
  })
})
