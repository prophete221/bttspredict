import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { PredictionCardCompact } from '@/components/design/ConceptC/PredictionCardCompact'
import { publicPredictionPayload } from '../scripts/public-predictions.mjs'
import { projectRow } from '../scripts/predictions-feed-projection.mjs'
import { parseMatchesPayload } from '@/components/bttsbet/FreePredictions'

const rawRow = {
  id: 'fixture-1', home: 'Home FC', away: 'Away FC', league: 'Test League',
  date: '2026-12-12', time: '15:00',
  ai_extended_markets: {
    corners: { total: { selection: 'Over', line: 9.5, probability: 0.64, sample_size: 3 } },
    exact_score: { score: '3-2', probability: 0.52, reason: 'Secret reason', sample_size: 5 },
  },
}

describe('score exact verrouillé — frontière publique', () => {
  it('le flux courant ne contient ni sélection, ni probabilité, ni raison du score exact', () => {
    const safe = publicPredictionPayload({ free: [rawRow] }, { retireLegacyAiNumbers: true })
    expect(safe.free[0].ai_extended_markets.exact_score).toEqual({ locked: true })
    const serialized = JSON.stringify(safe)
    expect(serialized).not.toContain('3-2')
    expect(serialized).not.toContain('Secret reason')
    expect(serialized).not.toContain('"probability":0.52')
    // Les autres marchés étendus restent publiés.
    expect(safe.free[0].ai_extended_markets.corners.total.selection).toBe('Over')
  })

  it('la sanitisation est idempotente (prebuild puis route/postbuild)', () => {
    const once = publicPredictionPayload({ free: [rawRow] }, { retireLegacyAiNumbers: true })
    const twice = publicPredictionPayload(once, { retireLegacyAiNumbers: true })
    expect(twice.free[0].ai_extended_markets.exact_score).toEqual({ locked: true })
  })

  it('un score exact non publiable est retiré, pas verrouillé', () => {
    const weak = { ...rawRow, ai_extended_markets: { exact_score: { score: '3-2', probability: 0.91, sample_size: 5 } } }
    const safe = publicPredictionPayload({ free: [weak] }, { retireLegacyAiNumbers: true })
    expect(safe.free[0].ai_extended_markets).not.toHaveProperty('exact_score')
  })

  it('les archives sans drapeau conservent leurs preuves', () => {
    const archived = publicPredictionPayload({ free: [rawRow] })
    expect(archived.free[0].ai_extended_markets.exact_score.score).toBe('3-2')
  })

  it('la projection compacte réduit aussi un marqueur verrouillé avec des champs résiduels', () => {
    const polluted = {
      ...rawRow,
      ai_extended_markets: {
        exact_score: {
          locked: true,
          probability: 0.52,
          reason: 'Secret reason',
          selection: '3-2',
        },
      },
    }
    const projected = projectRow(polluted)
    expect(projected.ai_extended_markets.exact_score).toEqual({ locked: true })
    expect(JSON.stringify(projected)).not.toContain('3-2')
    expect(JSON.stringify(projected)).not.toContain('Secret reason')
    expect(JSON.stringify(projected)).not.toContain('0.52')
  })

  it('la projection compacte/SSR verrouille même depuis une source brute', () => {
    const projected = projectRow(rawRow)
    expect(projected.ai_extended_markets.exact_score).toEqual({ locked: true })
    expect(JSON.stringify(projected)).not.toContain('3-2')
    expect(JSON.stringify(projected)).not.toContain('Secret reason')
  })

  it('le parseur client canonicalise aussi un marqueur verrouillé pollué', () => {
    const polluted = {
      home: 'Home FC', away: 'Away FC', league: 'Test League',
      date: '2026-12-20', time: '15:00',
      ai_source: 'gemini-stats-v1', ai_model: 'gemini-3.5-flash-lite',
      ai_response_status: 'pick', ai_abstain: false, modelEngine: 'gemini-stats-v1',
      ai_market: 'BTTS', type: 'BTTS', prediction: 'Oui', proba: 0.62,
      predictions: [{ type: 'BTTS', prediction: 'Oui', proba: 0.62, modelEngine: 'gemini-3.5-flash-lite' }],
      ai_extended_markets: {
        exact_score: { locked: true, selection: '3-2', probability: 0.52, reason: 'Secret reason' },
      },
    }
    const parsed = parseMatchesPayload({ free: [polluted] }, new Date('2026-12-19T08:00:00.000Z'))
    expect(parsed[0].aiExtendedMarkets?.exact_score).toEqual({ locked: true })
    const serialized = JSON.stringify(parsed)
    expect(serialized).not.toContain('3-2')
    expect(serialized).not.toContain('Secret reason')
    expect(serialized).not.toContain('0.52')
  })
})

describe('score exact verrouillé — carte', () => {
  it('un marché verrouillé seul ne crée aucun panneau dépliable et ne rend ni sélection ni probabilité', () => {
    const { container } = render(
      <PredictionCardCompact
        data={{
          id: 'fixture-1', league: 'Test League', kickoff: 'sam. 12 déc. · 15:00 GMT',
          status: 'upcoming', home: 'Home FC', away: 'Away FC', markets: [],
          matchUrl: '/match/home-fc-vs-away-fc-2026-12-12',
        }}
        labels={{ matchSheet: 'Fiche du match', extraMarketsAria: 'Pronostic de score exact' }}
        extraMarkets={[{ id: 'exact-score', label: '🎯 Score exact', locked: true, selection: '3-2', prob: 52 }]}
        showIdBadge={false}
      />,
    )
    expect(container.querySelector('details')).toBeNull()
    expect(container.textContent).not.toContain('Cote')
    expect(container.textContent).toContain('Score exact')
    expect(container.textContent).toContain('•-•')
    expect(container.textContent).not.toContain('3-2')
    expect(container.textContent).not.toContain('52%')
    const locked = container.querySelector('.cc3-xchip strong')
    expect(locked?.getAttribute('aria-label')).toContain('Score exact')
  })
})
