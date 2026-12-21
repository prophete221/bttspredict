import { describe, expect, it, vi } from 'vitest'
import { callCloudflareAi, fetchFootballData, fetchOddsApi, medianOdds, noVigProbability, summarizeOddsEvent } from '../scripts/free-sources.mjs'

describe('sources gratuites — aucun appel sans clé, aucune donnée inventée', () => {
  it('calcule la probabilité sans marge et rejette les cotes invalides', () => {
    expect(noVigProbability(2, 2)).toBe(0.5)
    expect(noVigProbability(1.8, 2.1)).toBeCloseTo(0.5385, 3)
    expect(noVigProbability(1, 2)).toBeNull()
    expect(noVigProbability(null, 2)).toBeNull()
    expect(noVigProbability('abc', 2)).toBeNull()
  })

  it('médiane multi-bookmakers robuste', () => {
    expect(medianOdds([1.9, 2.0, 2.1])).toBe(2)
    expect(medianOdds([1.9, 2.1])).toBe(2)
    expect(medianOdds([])).toBeNull()
    expect(medianOdds([0.5, null, 'x'])).toBeNull()
  })

  it('sans clé : football-data, Odds API et Cloudflare AI renvoient null sans appeler le réseau', async () => {
    const fetchFn = vi.fn()
    await expect(fetchFootballData('/competitions', { apiKey: '', fetchFn })).resolves.toBeNull()
    await expect(fetchOddsApi('soccer_epl', { apiKey: '', fetchFn })).resolves.toBeNull()
    await expect(callCloudflareAi('prompt', { accountId: '', apiToken: '', fetchFn })).resolves.toBeNull()
    expect(fetchFn).not.toHaveBeenCalled()
  })

  it('résume un événement Odds API en médianes + sans marge, null si vide', () => {
    const event = {
      bookmakers: [
        { markets: [
          { key: 'totals', outcomes: [{ name: 'Over', point: 2.5, price: 1.9 }, { name: 'Under', point: 2.5, price: 1.95 }] },
          { key: 'btts', outcomes: [{ name: 'Yes', price: 1.85 }, { name: 'No', price: 1.95 }] },
        ] },
        { markets: [
          { key: 'totals', outcomes: [{ name: 'Over', point: 2.5, price: 2.0 }, { name: 'Under', point: 2.5, price: 1.85 }] },
          { key: 'btts', outcomes: [{ name: 'Yes', price: 1.9 }, { name: 'No', price: 1.9 }] },
        ] },
      ],
    }
    const s = summarizeOddsEvent(event)
    expect(s!.over25).toBe(1.95)
    expect(s!.bttsYes).toBe(1.875)
    expect(s!.over25NoVig).toBeGreaterThan(0.45)
    expect(s!.over25NoVig).toBeLessThan(0.55)
    expect(s!.bttsYesNoVig).toBeGreaterThan(0.45)
    expect(summarizeOddsEvent({ bookmakers: [] })).toBeNull()
    expect(summarizeOddsEvent(null)).toBeNull()
  })
})
