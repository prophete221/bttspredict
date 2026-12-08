import { describe, expect, it } from 'vitest'
import { empiricalRate, extractGoalScorers, extractTeamSummaryStats } from '../scripts/quick-update-predictions.mjs'

describe('ESPN historical match evidence parser', () => {
  it('does not invent empirical probabilities when one team rate is missing', () => {
    expect(empiricalRate(0.62, null)).toBeNull()
    expect(empiricalRate(0.62, undefined)).toBeNull()
    expect(empiricalRate(0.62, 0.58)).toBeCloseTo(0.60)
  })

  const summary = {
    boxscore: {
      teams: [
        {
          team: { id: '101' },
          statistics: [
            { name: 'wonCorners', value: 6, displayValue: '6' },
            { name: 'yellowCards', value: 2, displayValue: '2' },
            { name: 'redCards', value: 1, displayValue: '1' },
          ],
        },
        {
          team: { id: '202' },
          statistics: [
            { name: 'cornerKicks', value: 4, displayValue: '4' },
            { name: 'yellowCards', value: 3, displayValue: '3' },
            { name: 'redCards', value: 0, displayValue: '0' },
          ],
        },
      ],
    },
    keyEvents: [
      { type: { text: 'Goal' }, team: { id: '101' }, athlete: { id: 'p1', displayName: 'Home Striker', team: { id: '101' } } },
      { type: { text: 'Goal' }, team: { id: '202' }, athlete: { id: 'p2', displayName: 'Away Striker', team: { id: '202' } } },
      { type: { text: 'Yellow Card' }, team: { id: '101' }, athlete: { id: 'p3', displayName: 'Home Defender', team: { id: '101' } } },
    ],
  }

  it('reads team corners and cards only from the matching ESPN team statistics', () => {
    expect(extractTeamSummaryStats(summary, '101')).toEqual({
      corners: 6, yellowCards: 2, redCards: 1, cards: 3,
    })
    expect(extractTeamSummaryStats(summary, '202')).toEqual({
      corners: 4, yellowCards: 3, redCards: 0, cards: 3,
    })
    expect(extractTeamSummaryStats(summary, '999')).toBeNull()
  })

  it('does not treat missing red-card data as zero cards and falls through to non-empty event data', () => {
    const partial = {
      boxscore: {
        teams: [{ team: { id: '101' }, statistics: [
          { name: 'yellowCards', value: 2 },
          { name: 'wonCorners', value: 5 },
        ] }],
      },
      keyEvents: [],
      key_events: [
        { type: { text: 'Goal' }, team: { id: '101' }, athlete: { id: 'p4', displayName: 'Fallback Scorer', team: { id: '101' } } },
      ],
    }
    expect(extractTeamSummaryStats(partial, '101')).toEqual({
      corners: 5, yellowCards: 2, redCards: null, cards: null,
    })
    expect(extractGoalScorers(partial, '101')).toEqual([
      { id: 'p4', name: 'Fallback Scorer', goals: 1 },
    ])
  })

  it('extracts only goal events and attributes scorers to the matching team', () => {
    expect(extractGoalScorers(summary, '101')).toEqual([
      { id: 'p1', name: 'Home Striker', goals: 1 },
    ])
    expect(extractGoalScorers(summary, '202')).toEqual([
      { id: 'p2', name: 'Away Striker', goals: 1 },
    ])
  })
})
