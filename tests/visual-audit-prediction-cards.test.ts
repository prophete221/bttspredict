import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { COMPETITION_PAGES } from '@/lib/competition-pages'
import { RESTORED_AR_PATHS } from '@/lib/arabic-restored-routes'
import {
  COMPETITION_DEFINITIONS,
  COMPETITION_FIXTURE,
  buildCompetitionFixtureFeed,
  eligibleCompetitions,
  failureAnnotation,
  hasEligibleGeminiPick,
  pickInteractionCardIndex,
  selectCompetitionRoutes,
} from '../scripts/visual-audit-prediction-cards-lib.mjs'

const realFeed = JSON.parse(readFileSync('public/predictions.json', 'utf8'))
const auditClock = `${realFeed.date}T08:00:00.000Z`

function geminiRow(overrides: Record<string, unknown> = {}) {
  return {
    home: 'Home FC',
    away: 'Away FC',
    league: 'Serie A',
    date: '2026-12-20',
    time: '20:45',
    type: 'BTTS',
    dataSource: 'ESPN_TEAM_SCHEDULE',
    ai_source: 'gemini-stats-v1',
    ai_abstain: false,
    ai_model: 'gemini-3.5-flash-lite',
    ai_response_status: 'pick',
    modelEngine: 'gemini-stats-v1',
    ai_market: 'BTTS',
    prediction: 'Oui',
    proba: 0.62,
    predictions: [{
      type: 'BTTS',
      prediction: 'Oui',
      proba: 0.62,
      confidence: 62,
      modelEngine: 'gemini-3.5-flash-lite',
    }],
    ...overrides,
  }
}

describe('audit visuel cartes : sélection compétition selon le flux du jour', () => {
  it('le miroir des compétitions ne dérive pas des sources du site', () => {
    expect(COMPETITION_DEFINITIONS.map((definition: { slug: string }) => definition.slug))
      .toEqual(COMPETITION_PAGES.map(page => page.slug))
    expect(COMPETITION_DEFINITIONS.map((definition: { name: string }) => definition.name))
      .toEqual(COMPETITION_PAGES.map(page => page.name))
    for (const definition of COMPETITION_DEFINITIONS) {
      expect(definition.arAvailable, definition.slug)
        .toBe((RESTORED_AR_PATHS as readonly string[]).includes(`/competitions/${definition.slug}`))
    }
  })

  it('données réelles du jour : 3 routes compétition éligibles, jamais une ligue absente', () => {
    const selection = selectCompetitionRoutes(realFeed, auditClock)
    expect(selection.routes).toHaveLength(3)
    if (selection.mode === 'real-feed') {
      expect(selection.eligible.length).toBeGreaterThan(0)
      const eligibleSlugs = selection.eligible.map((entry: { slug: string }) => entry.slug)
      for (const route of selection.routes) {
        const slug = route.route.split('/').pop()
        expect(eligibleSlugs).toContain(slug)
      }
    } else {
      // Fixture explicite seulement quand le flux du jour ne peut pas
      // prouver les routes/états ; jamais un périmètre réduit.
      expect(selection.mode).toBe('fixture')
      expect(selection.reason).toBeTruthy()
      expect(selection.routes[0].route).toBe(`/competitions/${COMPETITION_FIXTURE.slug}`)
    }
    // Régression 2026-12-19 : aucun match de Serie A dans le flux, donc
    // aucune route Serie A ne doit être exigée ce jour-là.
    const serieAInFeed = [...(realFeed.free ?? []), ...(realFeed.predictions ?? [])]
      .some((row: { league?: string }) => row.league === 'Serie A')
    if (!serieAInFeed && selection.mode === 'real-feed') {
      expect(selection.routes.map((route: { route: string }) => route.route).join(' '))
        .not.toContain('serie-a')
    }
  })

  it('préfère une compétition du jour avec page arabe, en FR/EN/AR', () => {
    const feed = {
      date: '2026-12-19',
      free: [
        geminiRow({ league: 'Liga Portugal', date: '2026-12-19', time: '18:45' }),
        geminiRow({ league: 'Premier League', date: '2026-12-19', time: '17:30', home: 'Brighton & Hove Albion', away: 'Wolverhampton Wanderers' }),
        geminiRow({ league: 'Scottish Premiership', date: '2026-12-21', time: '20:45' }),
      ],
    }
    const selection = selectCompetitionRoutes(feed, '2026-12-19T08:00:00.000Z')
    expect(selection.routes.map((route: { route: string }) => route.route)).toEqual([
      '/competitions/premier-league',
      '/en/competitions/premier-league',
      '/ar/competitions/premier-league',
    ])
  })

  it('sans compétition arabe éligible, garde 3 routes via deux compétitions', () => {
    const feed = {
      date: '2026-12-19',
      free: [
        geminiRow({ league: 'Liga Portugal', date: '2026-12-19', time: '18:45', home: 'Brighton & Hove Albion', away: 'Wolverhampton Wanderers' }),
        geminiRow({ league: 'Jupiler Pro League', date: '2026-12-19', time: '20:45' }),
      ],
    }
    const selection = selectCompetitionRoutes(feed, '2026-12-19T08:00:00.000Z')
    expect(selection.mode).toBe('real-feed')
    expect(selection.routes.map((route: { route: string }) => route.route)).toEqual([
      '/competitions/liga-portugal',
      '/en/competitions/liga-portugal',
      '/competitions/jupiler-pro-league',
    ])
  })

  it('fixture explicite quand aucune compétition éligible affichable n’existe', () => {
    const feed = {
      date: '2026-12-19',
      free: [
        geminiRow({ date: '2026-12-18' }), // passé à l’horloge d’audit
        geminiRow({ league: 'Championship' }), // pas de page compétition
        geminiRow({ ai_abstain: true }), // abstention, pas un pick publié
        geminiRow({ dataSource: 'unverified' }),
      ],
    }
    expect(eligibleCompetitions(feed, '2026-12-19T08:00:00.000Z')).toEqual([])
    const selection = selectCompetitionRoutes(feed, '2026-12-19T08:00:00.000Z')
    expect(selection.mode).toBe('fixture')
    expect(selection.reason).toMatch(/no eligible competition/)
    expect(selection.routes).toHaveLength(3)
    expect(selection.routes.map((route: { route: string }) => route.route)).toEqual([
      '/competitions/austrian-bundesliga',
      '/en/competitions/austrian-bundesliga',
      '/ar/competitions/austrian-bundesliga',
    ])
  })

  it('régression 2026-12-21 : Premier League à +6 hors fenêtre page, fixture, pas de route PL', () => {
    // Feed exact de main b660736 : seul match compétition éligible le
    // 2026-12-27, page compétition limitée aux onglets +0/+1/+2.
    const feed = {
      date: '2026-12-21',
      free: [geminiRow({
        league: 'Premier League', date: '2026-12-27', time: '19:00',
        home: 'Crystal Palace', away: 'Arsenal',
      })],
    }
    expect(eligibleCompetitions(feed, '2026-12-21T08:00:00.000Z')).toEqual([])
    const selection = selectCompetitionRoutes(feed, '2026-12-21T08:00:00.000Z')
    expect(selection.mode).toBe('fixture')
    expect(selection.routes.map((route: { route: string }) => route.route).join(' '))
      .not.toContain('premier-league')
  })

  it('match à +1/+2 : route réelle avec dayOffset pour cliquer le bon onglet date', () => {
    const feed = {
      date: '2026-12-19',
      free: [
        geminiRow({
          league: 'Premier League', date: '2026-12-21', time: '17:30',
          home: 'Brighton & Hove Albion', away: 'Wolverhampton Wanderers',
        }),
        geminiRow({ league: 'Scottish Premiership', date: '2026-12-21', time: '20:45' }),
      ],
    }
    const selection = selectCompetitionRoutes(feed, '2026-12-19T08:00:00.000Z')
    expect(selection.mode).toBe('real-feed')
    expect(selection.routes[0]).toMatchObject({ route: '/competitions/premier-league', dayOffset: 2 })
  })

  it('fixture : lignes valides au gate Gemini, noms longs équipe et ligue', () => {
    const fixture = buildCompetitionFixtureFeed('2026-12-21T08:00:00.000Z')
    expect(fixture.date).toBe('2026-12-21')
    expect(fixture.free).toHaveLength(2)
    for (const row of fixture.free) expect(hasEligibleGeminiPick(row)).toBe(true)
    expect(COMPETITION_FIXTURE.home.length).toBeGreaterThanOrEqual(18)
    expect(COMPETITION_FIXTURE.league.length).toBeGreaterThanOrEqual(18)
    expect(eligibleCompetitions(fixture, '2026-12-21T08:00:00.000Z')[0])
      .toMatchObject({ slug: 'austrian-bundesliga', dayOffset: 0 })
  })

  it('fixture plutôt que périmètre réduit avec une seule compétition sans arabe', () => {
    const feed = { date: '2026-12-19', free: [geminiRow({ league: 'Liga Portugal', date: '2026-12-19' })] }
    const selection = selectCompetitionRoutes(feed, '2026-12-19T08:00:00.000Z')
    expect(selection.mode).toBe('fixture')
    expect(selection.routes).toHaveLength(3)
  })
})

describe('audit visuel cartes : carte d’interaction', () => {
  it('saute une première carte à un seul marché et prend la première carte complète', () => {
    expect(pickInteractionCardIndex([
      { marketCount: 1, hasAnalysis: true, hasCopy: true },
      { marketCount: 2, hasAnalysis: false, hasCopy: true },
      { marketCount: 2, hasAnalysis: true, hasCopy: true },
    ])).toBe(2)
  })

  it('retourne -1 quand aucune carte ne peut prouver les interactions', () => {
    expect(pickInteractionCardIndex([
      { marketCount: 1, hasAnalysis: true, hasCopy: true },
      { marketCount: 2, hasAnalysis: true, hasCopy: false },
    ])).toBe(-1)
    expect(pickInteractionCardIndex([])).toBe(-1)
  })
})

describe('audit visuel cartes : diagnostic CI', () => {
  it('émet une annotation GitHub lisible sans authentification, échappée', () => {
    expect(failureAnnotation({ route: '/competitions/premier-league', viewport: 'mobile-390', message: 'overflow 100%\nligne2' }))
      .toBe('::error title=Visual card audit::/competitions/premier-league mobile-390: overflow 100%25%0Aligne2')
  })
})

describe('audit visuel cartes : page score exact anglaise', () => {
  it('vérifie le vrai markup EN en contrôle auxiliaire sans modifier les 16 routes et 88 captures', () => {
    const script = readFileSync('scripts/visual-audit-prediction-cards.mjs', 'utf8')
    expect(script).toContain('const route = "/en/ai-correct-score-predictions"')
    expect(script).toContain('.correct-score-card__score')
    expect(script).toContain('.correct-score-card')
    expect(script).toContain('VISUAL_CARD_AUXILIARY_CHECK')
    expect(script).toContain('exactScorePattern')
    expect(script).toContain('/(?<!\\d)\\d{1,2}\\s*[-–]\\s*\\d{1,2}(?!\\d)/')
    const exactScorePattern = /(?<!\d)\d{1,2}\s*[-–]\s*\d{1,2}(?!\d)/
    expect(exactScorePattern.test('Score 2-1')).toBe(true)
    expect(exactScorePattern.test('Score 2–1')).toBe(true)
    expect(exactScorePattern.test('Kick-off 17:30')).toBe(false)
    expect(script).toContain('auxiliaryChecks: []')
    expect(script).toContain('const expectedCaptures = ROUTES.length * VIEWPORTS.length * 2')
  })
})

describe('audit visuel cartes : horloge déterministe', () => {
  it('gèle l’horloge sur home/btts/correct-score/competition, pas sur over/combined (hydratation)', () => {
    const script = readFileSync('scripts/visual-audit-prediction-cards.mjs', 'utf8')
    expect(script).toContain('["competition", "home", "btts", "correct-score"].includes(item.kind) ? AUDIT_CLOCK_ISO : null')
    expect(script).toContain('longLeagueNames')
    expect(script).toContain('predictions-competitions.json')
    expect(script).toContain('competitionSelection.mode === "fixture"')
    expect(script).toContain('item.dayOffset > 0')
  })
})
