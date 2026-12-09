import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const component = readFileSync('src/components/bttsbet/MatchCenter.tsx', 'utf8')
const cardV2 = readFileSync('src/components/bttsbet/PredictionCardV2.tsx', 'utf8')
const styles = readFileSync('src/app/globals.css', 'utf8')
const artStyles = readFileSync('src/app/art-2026.css', 'utf8')

describe('homepage Match Center card design (système V2 « Glacier Data »)', () => {
  it('shows the Today and Upcoming groups with status, kickoff, teams and picks', () => {
    expect(component).toContain('data-match-group="today"')
    expect(component).toContain('data-match-group="upcoming"')
    // Nouvelle carte V2 : statut + résultat vérifié portés par des chips libellées
    expect(cardV2).toContain('pcv2__status-dot')
    expect(cardV2).toContain('pcv2__kick-time')
    expect(cardV2).toContain('pcv2__team-name')
    expect(cardV2).toContain('pcv2__selection')
    // La confiance est portée par une barre de probabilité avec valeur numérique
    expect(cardV2).toContain('pcv2__probval')
    expect(cardV2).toContain('role="img"')
  })

  it('keeps date and countdown out of the focal zone and pluralizes one match correctly', () => {
    expect(cardV2).toContain('pcv2__kick')
    expect(component).toContain("count === 1 ? 'match' : 'matches'")
    expect(artStyles).toContain('grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr)')
    expect(artStyles).toContain('font-variant-numeric: tabular-nums')
    expect(artStyles).toContain('white-space: nowrap;')
  })

  it('keeps both crests centered and long team names fully readable on every width', () => {
    expect(artStyles).toContain('overflow-wrap: anywhere;')
    expect(artStyles).toContain('.pcv2__fixture')
    expect(artStyles).toContain('@media (min-width: 640px)')
    // Les noms longs ne tronquent jamais de façon illisible (§8)
    expect(cardV2).not.toContain('truncate')
  })

  it('keeps public verified predictions and limits logo substitutions to approved match slugs', () => {
    expect(component).toContain("fetch('/predictions.json')")
    expect(component).toContain('predictions: getGeminiPicks(item)')
    expect(component).toContain('resolveMatchPageLogos(matchSlug, m)')
  })

  it('publishes only Gemini picks and prioritizes those picks on French and English homepages', () => {
    expect(component).toContain('predictions: getGeminiPicks(item)')
    expect(component).toContain('selectUpcomingGeminiItems(items, date => getDakarDayDiff(date, new Date(nowTs)))')
    expect(component).toContain("if (lang !== 'fr' && lang !== 'en') return filteredPicks")
    expect(component).toContain('prioritizeMatchCenterItems(filteredPicks, dakarToday)')
    expect(component).not.toContain('selectFixtureOnlyItems')
    expect(component).not.toContain('pred?.fixtures')
    expect(component).not.toContain('isFixtureOnly')
    expect(component).not.toContain('no prediction available')
    expect(component).not.toContain('aucun pronostic disponible')
    expect(component).not.toContain('m.xgTotal')
    expect(component).not.toContain('Total xG')
  })

  it('shows real supplemental markets discreetly and reserves a VIP entry point on homepage cards', () => {
    expect(component).toContain('aiExtendedMarkets?: PredictionCardV2ExtendedMarkets')
    expect(component).toContain('extendedMarkets={m.aiExtendedMarkets}')
    expect(component).toContain('showVipTeaser')
    expect(cardV2).toContain('pcv2__market-strip')
    expect(cardV2).toContain('pcv2__market-chip')
    expect(cardV2).toContain('<VipMarketTeaser locale={lang} />')
    expect(cardV2).toContain('validProbability')
    expect(artStyles).toContain('.pcv2__market-strip')
    expect(artStyles).toContain('.pcv2__vip-slot')
  })

  it('applies the validated ESPN logo override to both card crests', () => {
    expect(component).toContain("import { resolveTeamLogoSrc } from '@/lib/teamLogoOverrides'")
    expect(component).toContain('const homeLogo = resolveTeamLogoSrc(resolvedLogos?.homeLogo ?? m.homeLogo)')
    expect(component).toContain('const awayLogo = resolveTeamLogoSrc(resolvedLogos?.awayLogo ?? m.awayLogo)')
  })

  it('uses the shared V2 card language with verified result badges (never color-only)', () => {
    expect(component).toContain('import PredictionCardV2')
    expect(component).toContain('resultBadge')
    expect(cardV2).toContain("pcv2__status--${resultBadge.status}")
    expect(cardV2).toContain('resultBadge?.score')
    // Aucun tilt 3D décoratif ne subsiste (§12)
    expect(component).not.toContain('attachStadiumTilt')
    expect(artStyles).toContain('transform: none !important')
  })

  it('scopes the redesign styles to the home Match Center', () => {
    expect(styles).toContain('#matchs .hp-mc-card--approved')
  })
})
