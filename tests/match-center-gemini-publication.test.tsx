import { readFileSync } from 'node:fs'
import { cleanup, render, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import MatchCenter from '@/components/bttsbet/MatchCenter'
import { getDakarDateString, getDakarDayDiff } from '@/lib/dakar-date'
import { GEMINI_MODEL_ID, getGeminiPicks, type GeminiPrediction } from '@/lib/gemini-predictions'
import { generateMatchSlug } from '@/lib/match-slug'
import { getDynamicMatchSlugs } from '@/lib/match-page-ssg'
import { addValidatedMatchPicks, loadAllMatches } from '@/lib/matches'
import { selectUpcomingGeminiItems } from '@/lib/match-center-window'
import { getInitialMatchCenterSeed } from '@/lib/predictions-static-feed'

vi.mock('@/components/bttsbet/LanguageSwitcher', () => ({
  useLanguage: () => ({ lang: 'fr' }),
}))
vi.mock('@/components/bttsbet/BookmakerCardLinks', () => ({ default: () => null }))

// Synthetic records only: these test validation, never generate production picks.
function testPick(home: string, league: string, time: string, date = getDakarDateString()) {
  return {
    home,
    away: 'Test Away',
    match: `${home} vs Test Away`,
    date,
    time,
    league,
    xgTotal: 2.1,
    homeLambda: 1.1,
    ai_source: 'gemini-stats-v1',
    ai_abstain: false,
    ai_model: GEMINI_MODEL_ID,
    ai_response_status: 'pick',
    ai_market: 'BTTS',
    modelEngine: 'gemini-stats-v1',
    type: 'BTTS',
    prediction: 'Oui',
    proba: 0.63,
    predictions: [{ type: 'BTTS', prediction: 'Oui', proba: 0.63, modelEngine: GEMINI_MODEL_ID }],
  }
}

function futureDakarKickoff(minutesAhead: number) {
  // Kickoff du JOUR Dakar courant, borné à 23:59 : l'ancienne version
  // (Date.now() + N heures) franchissait minuit Dakar quand le run passait
  // dans les ~2 h précédant minuit — dayDiff passait à 1/2 et la vue par
  // défaut (offset 0) ne montrait plus aucune carte. Correctif de
  // déterminisme du test (aucune assertion métier modifiée).
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Dakar', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).format(new Date()).split(':')
  const nowMinutes = Number(parts[0]) * 60 + Number(parts[1])
  const total = Math.min(nowMinutes + minutesAhead, 23 * 60 + 59)
  return {
    date: getDakarDateString(),
    time: `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`,
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('Match Center Gemini-only publication', () => {
  it('keeps complementary markets and permanently withholds a conflicting pick on match pages', () => {
    const selected = new Map<GeminiPrediction['market'], GeminiPrediction>()
    const conflicts = new Set<GeminiPrediction['market']>()
    const btts = getGeminiPicks(testPick('Test Home', 'Test League', '12:00'))
    const over = getGeminiPicks({
      ...testPick('Test Home', 'Test League', '12:00'),
      ai_market: 'O2.5',
      type: 'Over 2.5',
      predictions: [{ type: 'Over 2.5', prediction: 'Oui', proba: 0.58, modelEngine: GEMINI_MODEL_ID }],
      proba: 0.58,
    })
    const conflictingBtts = getGeminiPicks({
      ...testPick('Test Home', 'Test League', '12:00'),
      prediction: 'Non',
      proba: 0.52,
      predictions: [{ type: 'BTTS', prediction: 'Non', proba: 0.52, modelEngine: GEMINI_MODEL_ID }],
    })

    addValidatedMatchPicks(selected, conflicts, btts)
    addValidatedMatchPicks(selected, conflicts, over)
    addValidatedMatchPicks(selected, conflicts, conflictingBtts)
    addValidatedMatchPicks(selected, conflicts, btts)

    expect([...selected.keys()]).toEqual(['O2.5'])
    expect(conflicts.has('BTTS')).toBe(true)
  })

  it.each(['fr', 'en'] as const)('renders only genuine-source picks in priority order on %s, never a fixture-only analysis link', async locale => {
    // Meme heure de coup d'envoi : seul l'ordre de priorite des ligues
    // decide. Avec +30/+90, le boost "match imminent" inversait l'ordre
    // selon l'heure du run CI (echec 2026-12-23 06:22 GMT, hors lot).
    const clubKickoff = futureDakarKickoff(90)
    const internationalKickoff = futureDakarKickoff(90)
    const clubPick = testPick('Test Club', 'Club Friendly', clubKickoff.time, clubKickoff.date)
    const internationalPick = testPick('Test National', 'International Friendly', internationalKickoff.time, internationalKickoff.date)
    const abstention = {
      ...testPick('Test Abstention', 'UEFA Champions League', '16:00'),
      ai_abstain: true,
      ai_response_status: 'abstain',
    }
    const unsourced = {
      ...testPick('Test Unsourced', 'UEFA Champions League', '15:00'),
      ai_source: 'local-empirical-v1',
    }
    const fixtureOnly = {
      home: 'Barcelona', away: 'Arsenal', match: 'Barcelona vs Arsenal',
      date: getDakarDateString(), time: '17:45', league: "UEFA Women's Champions League",
      predictions: [],
    }
    vi.stubGlobal('fetch', vi.fn(async (url: string) => ({
      ok: true,
      json: async () => url === '/predictions.json'
        ? { free: [clubPick, abstention, unsourced, internationalPick, fixtureOnly], fixtures: [fixtureOnly, abstention] }
        : { history: [] },
    })))

    // Graine d'horloge comme en production (accueil SSR) : sans elle,
    // nowTs démarre à 0, dakarToday vaut 1970 et la priorité compétition
    // ne s'applique qu'après le premier requestAnimationFrame — course
    // entre l'assertion et l'horloge qui a fait échouer le run 3306
    // (2026-12-29) sous charge CI. Aucune assertion métier modifiée.
    const { container } = render(
      <MatchCenter initialLocale={locale} initialFeed={{ nowTs: Date.now(), free: [] }} />,
    )
    await waitFor(() => expect(container.querySelectorAll('article')).toHaveLength(2))
    const cards = Array.from(container.querySelectorAll('article'))
    const expectedOrder = clubKickoff.date === getDakarDateString() && internationalKickoff.date === getDakarDateString()
      ? [internationalPick.match, clubPick.match]
      : [clubPick.match, internationalPick.match]
    expect(cards.map(card => card.getAttribute('data-match'))).toEqual(expectedOrder)
    for (const card of cards) {
      expect(card.querySelector('.cc3-side--on')?.textContent).toContain(locale === 'en' ? 'Yes' : 'Oui')
      expect(card.querySelector('a.cc3-btn--solid')?.getAttribute('href')).toMatch(
        locale === 'en' ? /^\/en\/match\// : /^\/match\//,
      )
    }
    expect(container.textContent).not.toContain('Barcelona')
    expect(container.textContent).not.toContain('Test Abstention')
    expect(container.textContent).not.toContain('Test Unsourced')
    expect(container.textContent).not.toContain('no prediction available')
    expect(container.textContent).not.toContain('aucun pronostic disponible')
    expect(container.textContent).not.toContain('xG')
    expect(container.textContent).not.toContain('λ')
    expect(container.querySelector('a[href*="barcelona-vs-arsenal"]')).toBeNull()
  })

  it('pairs the server seed with the exact build-time clock used to filter it', () => {
    const buildTime = new Date()
    const seed = getInitialMatchCenterSeed(buildTime)
    expect(seed.nowTs).toBe(buildTime.getTime())
  })

  it('shows a valid pick more than two days ahead by default on the homepage', () => {
    const kickoffDate = new Date(`${getDakarDateString()}T12:00:00.000Z`)
    kickoffDate.setUTCDate(kickoffDate.getUTCDate() + 4)
    const futurePick = testPick('Far Future Home', 'Premier League', '12:00', kickoffDate.toISOString().slice(0, 10))
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))

    const { container } = render(
      <MatchCenter initialLocale="fr" initialFeed={{ nowTs: Date.now(), free: [futurePick] }} />,
    )

    expect(container.querySelectorAll('article')).toHaveLength(1)
    expect(container.textContent).toContain('Far Future Home')
    expect(container.textContent).toContain('Tous les prochains')
  })

  it('renders the compact server seed before either client request resolves', () => {
    const kickoff = futureDakarKickoff(45)
    const seededPick = testPick('SSR Seed Home', 'Premier League', kickoff.time, kickoff.date)
    const initialNowTs = Date.now()
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})))

    const { container } = render(
      <MatchCenter
        initialLocale="fr"
        initialFeed={{ date: kickoff.date, nowTs: initialNowTs, free: [seededPick] }}
      />,
    )

    expect(container.querySelectorAll('article').length).toBeGreaterThan(0)
    expect(container.textContent).toContain('SSR Seed Home')
    expect(container.textContent).toContain('Test Away')
  })

  it('respects a valid empty public feed instead of keeping stale SSR picks', async () => {
    const kickoff = futureDakarKickoff(45)
    const staleSeed = testPick('Stale Seed Home', 'Premier League', kickoff.time, kickoff.date)
    const fetchMock = vi.fn((url: string) => {
      if (url === '/predictions.json') {
        return Promise.resolve({ ok: true, json: async () => ({ free: [], predictions: [] }) })
      }
      return new Promise(() => {})
    })
    vi.stubGlobal('fetch', fetchMock)

    const { container } = render(
      <MatchCenter
        initialLocale="fr"
        initialFeed={{ nowTs: Date.now(), free: [staleSeed] }}
      />,
    )

    await waitFor(() => expect(container.querySelectorAll('article')).toHaveLength(0))
    expect(container.textContent).not.toContain('Stale Seed Home')
  })

  it('renders the refreshed prediction feed while win history is still pending', async () => {
    const kickoff = futureDakarKickoff(60)
    const livePick = testPick('Feed First Home', 'Premier League', kickoff.time, kickoff.date)
    const fetchMock = vi.fn((url: string) => {
      if (url === '/predictions.json') {
        return Promise.resolve({ ok: true, json: async () => ({ free: [livePick] }) })
      }
      return new Promise(() => {})
    })
    vi.stubGlobal('fetch', fetchMock)

    const { container } = render(
      <MatchCenter initialLocale="fr" initialFeed={{ nowTs: Date.now(), free: [] }} />,
    )

    await waitFor(() => expect(container.querySelectorAll('article')).toHaveLength(1))
    expect(container.textContent).toContain('Feed First Home')
    expect(fetchMock).toHaveBeenCalledWith('/win-history-public.json')
  })

  it('covers every current public-feed Gemini card with a generated FR/EN Match route', () => {
    const feed = JSON.parse(readFileSync('public/predictions.json', 'utf8'))
    const raw: Array<Record<string, unknown>> = Array.isArray(feed.free) ? feed.free : Array.isArray(feed.predictions) ? feed.predictions : []
    const normalized = raw.map((row: Record<string, unknown>) => ({
      ...row,
      date: String(row.date || ''),
      home: String(row.home || ''),
      away: String(row.away || ''),
      predictions: getGeminiPicks(row),
    }))
    const published = selectUpcomingGeminiItems(normalized, date => getDakarDayDiff(date))
    const builtSlugs = new Set(getDynamicMatchSlugs([...loadAllMatches().values()]))
    for (const row of published) {
      expect(row.predictions.length).toBeGreaterThan(0)
      const slug = generateMatchSlug(row.home, row.away, row.date)
      expect(builtSlugs.has(slug), `Missing generated FR/EN analysis route: ${slug}`).toBe(true)
    }
  })
})
