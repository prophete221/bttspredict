import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const component = readFileSync('src/components/bttsbet/MatchCenter.tsx', 'utf8')
const cardAdapter = readFileSync('src/components/bttsbet/ConceptCMatchCard.tsx', 'utf8')
const compactCard = readFileSync('src/components/design/ConceptC/PredictionCardCompact.tsx', 'utf8')
const styles = readFileSync('src/app/globals.css', 'utf8')
const artStyles = readFileSync('src/app/art-2026.css', 'utf8')
const conceptCStyles = readFileSync('src/components/design/ConceptC/concept-c.css', 'utf8')

describe('homepage Match Center — universal Concept C card', () => {
  it('keeps Today and Upcoming groups and renders the shared match-card adapter', () => {
    expect(component).toContain('data-match-group="today"')
    expect(component).toContain('data-match-group="upcoming"')
    expect(component).toContain("import ConceptCMatchCard from './ConceptCMatchCard'")
    expect(component).toContain('<ConceptCMatchCard')
    expect(cardAdapter).toContain('<PredictionCardCompact')
    expect(compactCard).toContain('cc3-top')
    expect(compactCard).toContain('cc3-teams')
    expect(compactCard).toContain('cc3-markets')
  })

  it('keeps kickoff, live and finished states visible without moving the match identity', () => {
    expect(cardAdapter).toContain('countdownValue')
    expect(cardAdapter).toContain('formatCountdown')
    expect(cardAdapter).toContain('countdownLabel')
    expect(cardAdapter).toContain('dayLabelFor')
    expect(compactCard).toContain('cc3-countdown')
    expect(compactCard).toContain('cc3-badge--live')
    expect(compactCard).toContain('cc3-badge--done')
    expect(compactCard).toContain('cc3-tname')
  })

  it('allows long team names to wrap instead of clipping on narrow screens', () => {
    expect(conceptCStyles).toMatch(/\.cc3-tname\{[^}]*white-space:normal[^}]*overflow-wrap:anywhere/)
    expect(artStyles).toContain('font-variant-numeric: tabular-nums')
  })

  it('keeps public verified predictions and the approved ESPN logo overrides', () => {
    expect(component).toContain("fetch('/predictions.json')")
    expect(component).toContain('predictions: getGeminiPicks(item)')
    expect(component).toContain('resolveMatchPageLogos(matchSlug, m)')
    expect(component).toContain('resolveTeamLogoSrc(resolvedLogos?.homeLogo ?? m.homeLogo)')
    expect(component).toContain('resolveTeamLogoSrc(resolvedLogos?.awayLogo ?? m.awayLogo)')
  })

  it('publishes only Gemini picks and preserves the existing date-priority rules', () => {
    expect(component).toContain('predictions: getGeminiPicks(item)')
    expect(component).toContain('selectUpcomingGeminiItems(items, date => getDakarDayDiff(date, new Date(nowTs)))')
    expect(component).toContain("if (lang !== 'fr' && lang !== 'en') return filteredPicks")
    expect(component).toContain('prioritizeMatchCenterItems(filteredPicks, dakarToday)')
    expect(component).not.toContain('pred?.fixtures')
    expect(component).not.toContain('isFixtureOnly')
    expect(component).not.toContain('no prediction available')
    expect(component).not.toContain('aucun pronostic disponible')
    expect(component).not.toContain('m.xgTotal')
    expect(component).not.toContain('Total xG')
  })

  it('keeps supplemental markets, real odds and the VIP fallback in the shared card', () => {
    expect(component).toContain('aiExtendedMarkets?: BttsTodayExtendedMarkets')
    expect(component).toContain('aiExtendedMarkets: m.aiExtendedMarkets')
    expect(cardAdapter).toContain('buildExtraMarketRows')
    expect(cardAdapter).toContain('buildOddsTiles')
    expect(cardAdapter).toContain('vipTeaserSlot={<VipMarketTeaser locale={lang} />}')
    expect(cardAdapter).toContain('missingMarketSlot={otherMissingMarket')
    expect(compactCard).toContain('cc3-xstrip')
    expect(compactCard).toContain('cc3-mmrow')
    expect(conceptCStyles).toContain('.cc3-xstrip')
  })

  it('keeps verified results, result labels and tracking attributes', () => {
    expect(component).toContain('record?.status')
    expect(component).toContain('dataAttributes={{')
    expect(component).toContain("probabilityLabel: 'estimated probability'")
    expect(component).toContain("marketNamesOverride={lang === 'fr'")
    expect(component).toContain('primaryMarket={aiPicks[0]?.market}')
    expect(cardAdapter).toContain('buildVerifiedResult')
    expect(cardAdapter).toContain('statusLabel')
    expect(cardAdapter).toContain('dataAttributes')
    expect(compactCard).toContain('cc3-result')
    expect(compactCard).toContain('data-match-id')
  })

  it('keeps the existing Match Center style scope', () => {
    expect(styles).toContain('#matchs .hp-mc-card--approved')
  })
})
