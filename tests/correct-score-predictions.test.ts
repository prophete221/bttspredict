import { describe, expect, it } from 'vitest'
import { extractCorrectScorePicks, filterUpcomingCorrectScorePicks } from '@/lib/correctScorePredictions'

const base = {
  id: 'fixture-1', home: 'Home FC', away: 'Away FC', homeLogo: 'https://example.com/home.png', awayLogo: 'https://example.com/away.png', league: 'Test League',
  date: '2026-12-12', time: '15:00', dataSource: 'ESPN_TEAM_SCHEDULE',
  matchCountHome: 8, matchCountAway: 7,
  ai_source: 'gemini-stats-v1', ai_model: 'gemini-3.5-flash-lite',
  ai_prompt_version: 'gemini-market-expansion-v2',
  ai_response_status: 'pick', ai_abstain: false,
  ai_extended_markets: { exact_score: { score: '2-1', probability: 0.52, sample_size: 5 } },
}

describe('extractCorrectScorePicks', () => {
  const now = new Date('2026-12-11T08:00:00.000Z')

  it('publishes upcoming picks locked, without any exact score', () => {
    const picks = extractCorrectScorePicks({ free: [base] }, now)
    expect(picks).toEqual([{
      id: 'fixture-1', home: 'Home FC', away: 'Away FC', homeLogo: 'https://example.com/home.png', awayLogo: 'https://example.com/away.png', league: 'Test League',
      date: '2026-12-12', time: '15:00', locked: true,
    }])
    expect(JSON.stringify(picks)).not.toContain('"2-1"')
    expect(picks[0]).not.toHaveProperty('score')
    expect(picks[0]).not.toHaveProperty('reason')
  })

  it('accepts the sanitized locked marker and excludes VIP rows', () => {
    const marker = { ...base, ai_extended_markets: { exact_score: { locked: true } } }
    expect(extractCorrectScorePicks({ free: [marker] }, now)).toHaveLength(1)
    expect(extractCorrectScorePicks({ free: [{ ...base, vip: true }, { ...marker, tier: 'VIP' }] }, now)).toEqual([])
  })

  it('deduplicates the same fixture repeated for different markets', () => {
    expect(extractCorrectScorePicks({ free: [base, { ...base, type: 'Over 2.5' }] }, now)).toHaveLength(1)
  })

  it('rejects unsupported provenance, weak samples, invalid scores and out-of-range probabilities', () => {
    const invalid = [
      { ...base, ai_source: 'local-model' },
      { ...base, matchCountHome: 2 },
      { ...base, ai_extended_markets: { exact_score: { score: 'home win', probability: 0.52, sample_size: 5 } } },
      { ...base, ai_extended_markets: { exact_score: { score: '1-0', probability: 0.91, sample_size: 5 } } },
      { ...base, ai_abstain: true },
    ]
    expect(extractCorrectScorePicks({ free: invalid }, now)).toEqual([])
  })

  it('does not show fixtures whose kick-off has passed in Dakar time', () => {
    const started = { ...base, date: '2026-12-11', time: '07:30' }
    expect(extractCorrectScorePicks({ free: [started] }, now)).toEqual([])
  })
})


describe('filterUpcomingCorrectScorePicks', () => {
  it('removes fixtures that have kicked off since the static feed was generated', () => {
    const now = new Date('2026-12-12T16:00:00.000Z')
    const picks = [
      { id: 'past', date: '2026-12-12', time: '15:00' },
      { id: 'future', date: '2026-12-12', time: '18:00' },
      { id: 'tomorrow', date: '2026-12-13', time: '09:00' },
    ]
    expect(filterUpcomingCorrectScorePicks(picks, now).map(pick => pick.id)).toEqual(['future', 'tomorrow'])
  })

  it('returns an empty list for a malformed feed', () => {
    expect(filterUpcomingCorrectScorePicks(null)).toEqual([])
    expect(filterUpcomingCorrectScorePicks({ picks: [] })).toEqual([])
  })
})
