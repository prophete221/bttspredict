import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
const feed = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/CorrectScoreFeed.tsx'), 'utf8')
const css = readFileSync(resolve(process.cwd(), 'src/app/art-2026.css'), 'utf8')
const conceptC = readFileSync(resolve(process.cwd(), 'src/components/design/ConceptC/concept-c.css'), 'utf8')
const compactCard = readFileSync(resolve(process.cwd(), 'src/components/design/ConceptC/PredictionCardCompact.tsx'), 'utf8')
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
  it('uses the shared Concept C card shell with real crests and an exact-score variant', () => {
    expect(feed).toContain("import TeamLogo from './TeamLogo'")
    expect(feed).toContain('PredictionCardCompact')
    expect(feed).toContain('src={pick.homeLogo}')
    expect(feed).toContain('src={pick.awayLogo}')
    expect(feed).toContain('correct-score-feed__grid')
    expect(feed).toContain("selection: pick.score")
    expect(feed).toContain('vipTeaserSlot={<VipMarketTeaser locale={locale} />}')
    expect(feed).toContain('analysisPanel={pick.reason ?')
    expect(compactCard).toContain('cc3-card')
    expect(compactCard).toContain('cc3-xstrip')
    expect(conceptC).toContain('.cc3-card')
    expect(conceptC).toContain('.cc3-xstrip')
    expect(css).toContain('.correct-score-feed__grid')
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
  it('uses the shared bounded team-name structure without clipping long club names', () => {
    expect(feed).toContain('homeLogoSlot={<span className="cc3-logoslot"><TeamLogo src={pick.homeLogo} name={pick.home} /></span>}')
    expect(feed).toContain('awayLogoSlot={<span className="cc3-logoslot"><TeamLogo src={pick.awayLogo} name={pick.away} /></span>}')
    expect(conceptC).toMatch(/\.cc3-tname\{[^}]*overflow-wrap:anywhere/)
    expect(compactCard).toContain('cc3-tname')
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
