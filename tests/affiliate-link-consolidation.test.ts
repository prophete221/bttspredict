import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const source = (path: string) => readFileSync(path, 'utf8')

describe('affiliate link consolidation', () => {
  it('keeps one dashboard rail and removes per-match affiliate rows', () => {
    const dashboard = source('src/components/bttsbet/BttsTodayDashboard.tsx')
    expect(dashboard).toContain('placement="dashboard-partner-rail"')
    expect(dashboard).not.toContain('placement="dashboard-match-card"')

    const matchCenter = source('src/components/bttsbet/MatchCenter.tsx')
    expect(matchCenter).toContain('placement="match-center-partner-rail"')
    expect(matchCenter).not.toContain('placement="home-match-card"')

    const predictions = source('src/components/bttsbet/FreePredictions.tsx')
    expect(predictions).toContain('placement="free-predictions-partner-rail"')
    expect(predictions).not.toContain('placement="free-prediction-card"')

    const exactScores = source('src/app/ai-correct-score-predictions/page.tsx')
    expect(exactScores).toContain('placement="exact-score-partner-rail"')
    expect(exactScores).not.toContain('placement="exact-score-card"')
  })

  it('uses an internal guide rather than repeating affiliate buttons in the widget', () => {
    const widget = source('src/components/bttsbet/FreePredictionsWidget.tsx')
    expect(widget).toContain("localizedPath('/code-promo-1xbet', locale)")
    expect(widget).not.toContain('BookmakerCardLinks')
  })

  it('uses the current Telegram-reviewed VIP application flow for bookmaker selection', () => {
    const modal = source('src/app/vip/VipJourneyModal.tsx')
    expect(modal).toContain('BOOKMAKERS.map')
    expect(modal).toContain('item.logoFull')
    expect(modal).toContain('telegramUsername')
    expect(modal).not.toContain('wa.me/')
  })

  it('shows both the partner logo and Google Play icon in APK CTAs', () => {
    const sharedPromo = source('src/components/bttsbet/PromoCodeActions.tsx')
    expect(sharedPromo).toContain('<img src={p.logo}')
    expect(sharedPromo).toContain('src="/logos/google-play.svg"')

    const star888 = source('src/components/bttsbet/Star888PromoClient.tsx')
    const starActions = source('src/components/bttsbet/Star888PromoActions.tsx')
    expect(star888).toContain('<Image src={LOGO}')
    expect(starActions).toContain('src="/logos/google-play.svg"')
    expect(starActions).toContain('<Image src={p.logo}')
  })
})
