import { getDakarDateString, parseDakarDateTime } from './dakar-date'
import { getGeminiPicks, getGeminiProbability, mergeGeminiMarketPicks, type GeminiPrediction } from './gemini-predictions'
import { publicFixtureKey, selectFixtureOnlyItems, type PublicCalendarItem } from './public-calendar'
import { classifyFixtureLevel, type FixtureLevel } from './match-levels'

interface RawExtendedMarketPick {
  selection: string
  line?: number | null
  probability: number
  confidence?: string
  reason?: string
  sample_size?: number
}
export interface BttsTodayExtendedMarkets {
  team_goals?: { home?: Record<string, RawExtendedMarketPick>; away?: Record<string, RawExtendedMarketPick> }
  corners?: { home?: RawExtendedMarketPick; away?: RawExtendedMarketPick; total?: RawExtendedMarketPick }
  cards?: { home?: RawExtendedMarketPick; away?: RawExtendedMarketPick; total?: RawExtendedMarketPick }
  possible_scorers?: Array<{ name: string; team: string; goals_recent: number; probability: number; confidence?: string; reason?: string; lineup_confirmed?: boolean }>
  exact_score?: { locked?: boolean; score?: string; probability?: number; confidence?: string; reason?: string; sample_size?: number }
}

interface RawPrediction extends PublicCalendarItem {
  match?: string
  home?: string
  away?: string
  league?: string
  date?: string
  time?: string
  homeLogo?: string
  awayLogo?: string
  ai_source?: string
  ai_abstain?: boolean
  dataSource?: string
  matchCountHome?: number
  matchCountAway?: number
  ai_key_fact?: string
  ai_analysis?: string
  ai_form_summary?: string
  ai_absences?: string
  ai_odds_insight?: string
  ai_key_fact_en?: string
  ai_analysis_en?: string
  ai_form_summary_en?: string
  ai_absences_en?: string
  ai_odds_insight_en?: string
  odds?: { provider?: string; home?: number | null; draw?: number | null; away?: number | null; over25?: number | null; under25?: number | null } | null
  aiExtendedMarkets?: BttsTodayExtendedMarkets
  formHome?: { last5String?: string }
  formAway?: { last5String?: string }
}

export interface BttsTodayMatchData {
  key: string
  home: string
  away: string
  league: string
  date: string
  time: string
  homeLogo?: string
  awayLogo?: string
  bttsProb?: number
  over25Prob?: number
  aiPicks: GeminiPrediction[]
  aiSource?: string
  aiAbstain?: boolean
  dataSource?: string
  matchCountHome?: number
  matchCountAway?: number
  aiKeyFact?: string
  aiAnalysis?: string
  aiFormSummary?: string
  aiAbsences?: string
  aiOddsInsight?: string
  aiKeyFactEn?: string
  aiAnalysisEn?: string
  aiFormSummaryEn?: string
  aiAbsencesEn?: string
  aiOddsInsightEn?: string
  odds?: { provider?: string; home?: number | null; draw?: number | null; away?: number | null; over25?: number | null; under25?: number | null } | null
  aiExtendedMarkets?: BttsTodayExtendedMarkets
  /** Forme réelle publiée (ex. "V-N-D-V-V"), telle quelle — présentation seulement. */
  homeForm?: string
  awayForm?: string
}

export interface BttsTodayScheduleFixture {
  key: string
  home: string
  away: string
  league: string
  date: string
  time: string
  level: FixtureLevel
}

export interface BttsTodayDashboardData {
  matches: BttsTodayMatchData[]
  todayMatches: BttsTodayMatchData[]
  upcomingMatches: BttsTodayMatchData[]
  scheduleFixtures: BttsTodayScheduleFixture[]
  generationDate: string | null
}

/** Build the exact read-only dashboard rows from the public predictions payload. */
export function buildBttsTodayDashboardData(payload: unknown, now = new Date()): BttsTodayDashboardData {
  const data = payload && typeof payload === 'object'
    ? payload as { free?: unknown; predictions?: unknown; fixtures?: unknown; date?: unknown }
    : {}
  const raw: RawPrediction[] = [
    ...(Array.isArray(data.free) ? data.free : []),
    ...(Array.isArray(data.predictions) ? data.predictions : []),
  ] as RawPrediction[]
  const rawFixtures = Array.isArray(data.fixtures) ? data.fixtures as PublicCalendarItem[] : []
  const validatedRows = raw.filter(row => getGeminiPicks(row).length > 0)
  const fixtureRows = selectFixtureOnlyItems(rawFixtures, validatedRows as PublicCalendarItem[], now)
  const scheduleFixtures = fixtureRows.flatMap(fixture => {
    const home = String(fixture.home || '').trim()
    const away = String(fixture.away || '').trim()
    const league = String(fixture.league || '').trim()
    const date = String(fixture.date || '')
    if (!home || !away || !league) return []
    return [{ key: `${date}|${String(fixture.time || '')}|${league}|${home}|${away}`, home, away, league, date, time: String(fixture.time || ''), level: classifyFixtureLevel(league, home, away) }]
  })

  // Today's date in Africa/Dakar (Senegal timezone = UTC+0 / GMT).
  const todayStr = getDakarDateString(now)
  const map = new Map<string, BttsTodayMatchData>()
  for (const p of raw) {
    const aiPicks = getGeminiPicks(p)
    if (aiPicks.length === 0) continue
    const key = publicFixtureKey(p)
    if (!key) continue
    const isGeminiResponse = p.ai_source === 'gemini-stats-v1'
    if (!map.has(key)) {
      map.set(key, {
        key,
        home: p.home || '',
        away: p.away || '',
        league: p.league || '—',
        date: p.date || '',
        time: p.time || '--:--',
        homeLogo: p.homeLogo,
        awayLogo: p.awayLogo,
        bttsProb: getGeminiProbability(aiPicks, 'BTTS'),
        over25Prob: getGeminiProbability(aiPicks, 'O2.5'),
        aiPicks,
        aiSource: isGeminiResponse ? p.ai_source : undefined,
        aiAbstain: p.ai_abstain,
        dataSource: p.dataSource,
        matchCountHome: p.matchCountHome,
        matchCountAway: p.matchCountAway,
        aiKeyFact: isGeminiResponse ? p.ai_key_fact : undefined,
        aiAnalysis: isGeminiResponse ? p.ai_analysis : undefined,
        aiFormSummary: isGeminiResponse ? p.ai_form_summary : undefined,
        aiAbsences: isGeminiResponse ? p.ai_absences : undefined,
        aiOddsInsight: isGeminiResponse ? p.ai_odds_insight : undefined,
        aiKeyFactEn: isGeminiResponse ? p.ai_key_fact_en : undefined,
        aiAnalysisEn: isGeminiResponse ? p.ai_analysis_en : undefined,
        aiFormSummaryEn: isGeminiResponse ? p.ai_form_summary_en : undefined,
        aiAbsencesEn: isGeminiResponse ? p.ai_absences_en : undefined,
        aiOddsInsightEn: isGeminiResponse ? p.ai_odds_insight_en : undefined,
        odds: p.odds || null,
        aiExtendedMarkets: isGeminiResponse ? p.aiExtendedMarkets : undefined,
        homeForm: typeof p.formHome?.last5String === 'string' && p.formHome.last5String ? p.formHome.last5String : undefined,
        awayForm: typeof p.formAway?.last5String === 'string' && p.formAway.last5String ? p.formAway.last5String : undefined,
      })
    } else {
      // Merge only Gemini markets from sibling rows; empirical/local rate fields stay ignored.
      const existing = map.get(key)!
      existing.aiPicks = mergeGeminiMarketPicks(existing.aiPicks, aiPicks)
      existing.bttsProb = getGeminiProbability(existing.aiPicks, 'BTTS')
      existing.over25Prob = getGeminiProbability(existing.aiPicks, 'O2.5')
      if (!existing.aiSource && isGeminiResponse) existing.aiSource = p.ai_source
      if (existing.aiAbstain !== false) existing.aiAbstain = p.ai_abstain
      if (existing.dataSource == null && p.dataSource != null) existing.dataSource = p.dataSource
      if (existing.matchCountHome == null && p.matchCountHome != null) existing.matchCountHome = p.matchCountHome
      if (existing.matchCountAway == null && p.matchCountAway != null) existing.matchCountAway = p.matchCountAway
      if (isGeminiResponse && existing.aiKeyFact == null && p.ai_key_fact != null) existing.aiKeyFact = p.ai_key_fact
      if (isGeminiResponse && existing.aiAnalysis == null && p.ai_analysis != null) existing.aiAnalysis = p.ai_analysis
      if (isGeminiResponse && existing.aiFormSummary == null && p.ai_form_summary != null) existing.aiFormSummary = p.ai_form_summary
      if (isGeminiResponse && existing.aiAbsences == null && p.ai_absences != null) existing.aiAbsences = p.ai_absences
      if (isGeminiResponse && existing.aiOddsInsight == null && p.ai_odds_insight != null) existing.aiOddsInsight = p.ai_odds_insight
      if (isGeminiResponse && existing.aiKeyFactEn == null && p.ai_key_fact_en != null) existing.aiKeyFactEn = p.ai_key_fact_en
      if (isGeminiResponse && existing.aiAnalysisEn == null && p.ai_analysis_en != null) existing.aiAnalysisEn = p.ai_analysis_en
      if (isGeminiResponse && existing.aiFormSummaryEn == null && p.ai_form_summary_en != null) existing.aiFormSummaryEn = p.ai_form_summary_en
      if (isGeminiResponse && existing.aiAbsencesEn == null && p.ai_absences_en != null) existing.aiAbsencesEn = p.ai_absences_en
      if (isGeminiResponse && existing.aiOddsInsightEn == null && p.ai_odds_insight_en != null) existing.aiOddsInsightEn = p.ai_odds_insight_en
      if (existing.odds == null && p.odds != null) existing.odds = p.odds
      if (existing.homeForm == null && p.formHome?.last5String) existing.homeForm = p.formHome.last5String
      if (existing.awayForm == null && p.formAway?.last5String) existing.awayForm = p.formAway.last5String
      if (isGeminiResponse && existing.aiExtendedMarkets == null && p.aiExtendedMarkets != null) existing.aiExtendedMarkets = p.aiExtendedMarkets
    }
  }

  const matches = [...map.values()]
    .filter(match => {
      if (match.date < todayStr || match.aiPicks.length === 0) return false
      if (match.date > todayStr) return true
      const kickoff = parseDakarDateTime(match.date, match.time)
      return kickoff !== null && kickoff.getTime() > now.getTime()
    })
    .sort((a, b) => `${a.date}T${a.time || '23:59'}`.localeCompare(`${b.date}T${b.time || '23:59'}`))
  return {
    matches,
    todayMatches: matches.filter(match => match.date === todayStr),
    upcomingMatches: matches.filter(match => match.date > todayStr),
    scheduleFixtures,
    generationDate: typeof data.date === 'string' && data.date.length > 0 ? data.date : null,
  }
}
