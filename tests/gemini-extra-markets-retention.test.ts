import { describe, expect, it } from 'vitest'
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { finalizeArchive } from '../scripts/finalize-predictions.mjs'

describe('supplemental Gemini market retention', () => {
  it('refreshes the market-specific narrative when the published core selection is unchanged', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'btts-same-pick-'))
    const archiveDir = path.join(root, 'archive')
    const predictionsFile = path.join(root, 'predictions.json')
    mkdirSync(archiveDir, { recursive: true })
    const first = {
      match: 'Home FC vs Away FC', home: 'Home FC', away: 'Away FC',
      league: 'Test League', date: '2026-12-08', time: '18:00',
      ai_source: 'gemini-stats-v1', ai_model: 'gemini-3.5-flash-lite',
      ai_market: 'BTTS', ai_response_status: 'pick', ai_abstain: false,
      modelEngine: 'gemini-stats-v1', type: 'BTTS', prediction: 'Oui', proba: 0.62,
      matchCountHome: 5, matchCountAway: 5,
      predictions: [{ type: 'BTTS', prediction: 'Oui', proba: 0.62, modelEngine: 'gemini-3.5-flash-lite' }],
      ai_prompt_version: 'gemini-market-expansion-v1',
      ai_extended_markets_version: 'gemini-market-expansion-v1',
      ai_analysis: 'First analysis',
    }
    const current = {
      ...first,
      ai_prompt_version: 'gemini-market-expansion-v2',
      ai_extended_markets_version: 'gemini-market-expansion-v2',
      ai_analysis: 'Refreshed analysis for the same pick',
      ai_extended_markets: { cards: { total: { selection: 'Over', line: 3.5, probability: 0.59, sample_size: 3 } } },
    }
    try {
      writeFileSync(path.join(archiveDir, '2026-12-08.json'), JSON.stringify({
        date: '2026-12-08', free: [first], predictions: [first], vipPreview: [],
      }))
      writeFileSync(predictionsFile, JSON.stringify({
        date: '2026-12-08', free: [current], predictions: [current], vipPreview: [],
      }))
      finalizeArchive({ predictionsFile, archiveDir })
      const live = JSON.parse(readFileSync(predictionsFile, 'utf8'))
      expect(live.free[0].prediction).toBe('Oui')
      expect(live.free[0].ai_analysis).toBe('Refreshed analysis for the same pick')
      expect(live.free[0].ai_prompt_version).toBe('gemini-market-expansion-v2')
      expect(live.free[0].ai_extended_markets).toEqual(current.ai_extended_markets)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('refreshes versioned extra markets without changing the first published core pick', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'btts-extra-markets-'))
    const archiveDir = path.join(root, 'archive')
    const predictionsFile = path.join(root, 'predictions.json')
    mkdirSync(archiveDir, { recursive: true })

    const first = {
      match: 'Home FC vs Away FC',
      home: 'Home FC',
      away: 'Away FC',
      league: 'Test League',
      date: '2026-12-08',
      time: '18:00',
      ai_source: 'gemini-stats-v1',
      ai_model: 'gemini-3.5-flash-lite',
      ai_market: 'BTTS',
      ai_response_status: 'pick',
      ai_abstain: false,
      modelEngine: 'gemini-stats-v1',
      type: 'BTTS',
      predictions: [{ type: 'BTTS', prediction: 'Oui', proba: 0.62, modelEngine: 'gemini-3.5-flash-lite' }],
      ai_analysis: 'Old analysis',
      ai_analysis_en: 'Old English analysis',
      prediction: 'Oui',
      proba: 0.62,
      matchCountHome: 5,
      matchCountAway: 5,
      ai_prompt_version: 'gemini-market-expansion-v1',
      ai_extended_markets_version: 'gemini-market-expansion-v1',
      ai_extended_markets: { team_goals: { home: { over_1_5: { selection: 'Over', line: 1.5, probability: 0.55 } } } },
    }
    const current = {
      ...first,
      prediction: 'Non',
      proba: 0.74,
      predictions: [{ type: 'BTTS', prediction: 'Non', proba: 0.74, modelEngine: 'gemini-3.5-flash-lite' }],
      ai_analysis: 'Fresh v2 analysis',
      ai_analysis_en: 'Fresh v2 English analysis',
      ai_prompt_version: 'gemini-market-expansion-v2',
      ai_extended_markets_version: 'gemini-market-expansion-v2',
      ai_extended_markets: {
        corners: { total: { selection: 'Over', line: 9.5, probability: 0.61, sample_size: 3 } },
        cards: { total: { selection: 'Under', line: 3.5, probability: 0.57, sample_size: 3 } },
      },
    }

    try {
      writeFileSync(path.join(archiveDir, '2026-12-08.json'), JSON.stringify({
        date: '2026-12-08', free: [first], predictions: [first], vipPreview: [],
      }))
      writeFileSync(predictionsFile, JSON.stringify({
        date: '2026-12-08', free: [current], predictions: [current], vipPreview: [],
      }))

      finalizeArchive({ predictionsFile, archiveDir })

      const live = JSON.parse(readFileSync(predictionsFile, 'utf8'))
      const archive = JSON.parse(readFileSync(path.join(archiveDir, '2026-12-08.json'), 'utf8'))
      expect(live.free[0].prediction).toBe('Oui')
      expect(live.free[0].proba).toBe(0.62)
      expect(live.free[0].ai_prompt_version).toBe('gemini-market-expansion-v1')
      expect(live.free[0].ai_extended_markets_version).toBe('gemini-market-expansion-v2')
      expect(live.free[0].ai_extended_markets).toEqual(current.ai_extended_markets)
      expect(live.free[0].ai_analysis).toBe('Old analysis')
      expect(live.free[0].ai_analysis_en).toBe('Old English analysis')
      expect(archive.free[0].prediction).toBe('Oui')
      expect(archive.free[0].ai_extended_markets).toEqual(current.ai_extended_markets)
      expect(archive.free[0].ai_analysis).toBe('Old analysis')
      expect(archive.free[0].ai_prompt_version).toBe('gemini-market-expansion-v1')
      expect(archive.free[0].ai_extended_markets_version).toBe('gemini-market-expansion-v2')
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })
})
