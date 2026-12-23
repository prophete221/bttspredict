import { describe, expect, it } from 'vitest'
import { mapOpenLigaDbFixtures, openLigaSeasonStartYear } from '../scripts/openligadb-calendar.mjs'
import { brierScore, logLoss, promotionGate } from '../scripts/shadow-africa-calibration.mjs'
import { classifyFixtureLevel } from '../src/lib/match-levels'
import fs from 'node:fs'

describe('coverage expansion', () => {
  it('maps only dated unfinished OpenLigaDB fixtures inside horizon', () => {
    const rows = [
      { matchDateTimeUTC: '2026-12-26T14:00:00Z', matchIsFinished: false, team1: { teamName: 'A' }, team2: { teamName: 'B' } },
      { matchDateTimeUTC: '2026-12-26T14:00:00Z', matchIsFinished: true, team1: { teamName: 'C' }, team2: { teamName: 'D' } },
      { matchDateTimeUTC: '2027-01-10T14:00:00Z', matchIsFinished: false, team1: { teamName: 'E' }, team2: { teamName: 'F' } },
    ]
    expect(mapOpenLigaDbFixtures(rows, { today: '2026-12-23', label: 'Germany 3. Liga · OpenLigaDB (ODbL)' })).toEqual([
      { match: 'A vs B', home: 'A', away: 'B', league: 'Germany 3. Liga · OpenLigaDB (ODbL)', date: '2026-12-26', time: '14:00' },
    ])
    expect(openLigaSeasonStartYear(new Date('2026-12-23T00:00:00Z'))).toBe(2026)
    expect(classifyFixtureLevel('Germany 3. Liga · OpenLigaDB (ODbL)', 'A', 'B')).toBe('calendar')
  })

  it('calibration metrics and promotion gate require licence and owner decision', () => {
    const rows = [{ probability: 0.8, outcome: 1 }, { probability: 0.2, outcome: 0 }]
    expect(brierScore(rows)).toBeCloseTo(0.04)
    expect(logLoss(rows)).toBeCloseTo(0.2231, 3)
    const base = { days: 30, settledPerMarket: 100, fixtureCompleteness: 0.95, resultCompleteness: 0.98, identityErrors: 0, licenceWritten: true, ownerDecision: true }
    expect(promotionGate(base)).toBe(true)
    expect(promotionGate({ ...base, licenceWritten: false })).toBe(false)
    expect(promotionGate({ ...base, ownerDecision: false })).toBe(false)
  })

  it('date filters expose the full J0-J+6 horizon', () => {
    for (const file of ['BttsTodayDashboard.tsx', 'FreePredictions.tsx', 'CompetitionPageContent.tsx', 'MatchCenter.tsx']) {
      const source = fs.readFileSync(`src/components/bttsbet/${file}`, 'utf8')
      expect(source).toContain('0, 1, 2, 3, 4, 5, 6')
    }
  })
})
