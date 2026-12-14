'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useAnimations'
import { resolveTeamLogo } from '@/lib/teamLogos'
import BookmakerCardLinks from './BookmakerCardLinks'
import ConceptCMatchCard from './ConceptCMatchCard'
import type { BttsTodayMatchData, BttsTodayExtendedMarkets } from '@/lib/btts-today-dashboard-data'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import { trackAffiliateAction } from '@/lib/affiliateTracking'
import { getDakarDayDiff, getDakarMatchStatus, parseDakarDateTime } from '@/lib/dakar-date'
import { getDakarDateOffset, publicFixtureKey, selectCalendarItemsForDakarDay, selectFixtureOnlyItems, type PublicCalendarItem } from '@/lib/public-calendar'
import { getGeminiPicks, mergeGeminiMarketPicks, type GeminiPrediction } from '@/lib/gemini-predictions'
import { filterPredictionsByMarket, type PredictionMarketFilter } from '@/lib/prediction-market-filter'
import { projectGeminiKeyFact } from '@/lib/match-fact-projection'

// ─── Helpers ────────────────────────────────────────────────────────────
function getMatchStatus(date: string, time?: string, now = new Date()): 'live' | 'upcoming' | 'past' {
  const status = getDakarMatchStatus(date, time, now)
  return status === 'finished' ? 'past' : status
}

function formatDateShort(dateStr: string, lang: 'fr' | 'en' | 'ar' = 'fr') {
  if (!dateStr) return ''
  try {
    const d = new Date(`${dateStr}T12:00:00Z`)
    const day = new Intl.DateTimeFormat('en-GB', { day: '2-digit', timeZone: 'Africa/Dakar' }).format(d)
    const month = new Intl.DateTimeFormat('en-GB', { month: '2-digit', timeZone: 'Africa/Dakar' }).format(d)
    const diffDays = getDakarDayDiff(dateStr)
    const labels = lang === 'en' ? { today: 'Today', tomorrow: 'Tomorrow', weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] } : lang === 'ar' ? { today: 'اليوم', tomorrow: 'غداً', weekdays: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] } : { today: "Aujourd'hui", tomorrow: 'Demain', weekdays: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'] }
    if (diffDays === 0) return labels.today
    if (diffDays === 1) return labels.tomorrow
    return `${labels.weekdays[d.getUTCDay()]} ${day}/${month}`
  } catch { return dateStr }
}

interface Prediction {
  type: string
  market?: 'BTTS' | 'O2.5'
  prediction: string
  proba?: number
  confidence?: number
}

interface ExtraMarketPick {
  selection: string
  line?: number | null
  probability: number
  confidence?: string
  reason?: string
  sample_size?: number
}

interface ExtendedMarketAnalysis {
  team_goals?: { home?: Record<string, ExtraMarketPick>; away?: Record<string, ExtraMarketPick> }
  corners?: { home?: ExtraMarketPick; away?: ExtraMarketPick; total?: ExtraMarketPick }
  cards?: { home?: ExtraMarketPick; away?: ExtraMarketPick; total?: ExtraMarketPick }
  possible_scorers?: Array<{ name: string; team: string; goals_recent: number; probability: number; confidence?: string; reason?: string; lineup_confirmed?: boolean }>
  exact_score?: { score: string; probability: number; confidence?: string; reason?: string; sample_size?: number }
}

interface MatchData {
  match: string
  league: string
  date: string
  time: string
  homeLogo: string
  awayLogo: string
  predictions: Prediction[]
  aiKeyFact?: string
  aiAnalysis?: string
  aiFormSummary?: string
  aiAbsences?: string
  aiOddsInsight?: string
  // Traductions anglaises générées par le pipeline; ne pas afficher le français à défaut.
  aiKeyFactEn?: string
  aiAnalysisEn?: string
  aiFormSummaryEn?: string
  aiAbsencesEn?: string
  aiOddsInsightEn?: string
  odds?: { provider?: string; home?: number | null; draw?: number | null; away?: number | null; over25?: number | null; under25?: number | null } | null
  matchCountHome?: number
  matchCountAway?: number
  formHome?: { goalsFor?: number; goalsAgainst?: number; count?: number; last5String?: string; bttsRate?: number; over25Rate?: number }
  formAway?: { goalsFor?: number; goalsAgainst?: number; count?: number; last5String?: string; bttsRate?: number; over25Rate?: number }
  aiReasons?: string[]
  aiReasonsEn?: string[]
  aiExtendedMarkets?: ExtendedMarketAnalysis
}

interface FixtureData {
  match: string
  home: string
  away: string
  league: string
  date: string
  time: string
}

import buildTimePredictions from '../../../public/predictions.json'

/** Parse payload → MatchData[] (shared by SSR seed + client refresh). */
export function parseMatchesPayload(data: { free?: unknown[]; predictions?: unknown[]; date?: string; fixtures?: unknown[] } | null | undefined, now = new Date(), dayOffset = 0): MatchData[] {
  const rawPredictions = [
    ...(Array.isArray(data?.free) ? data.free : []),
    ...(Array.isArray(data?.predictions) ? data.predictions : []),
  ] as Array<Record<string, unknown>>
  if (!rawPredictions.length) return []
  const matchMap = new Map<string, MatchData>()
  for (const p of rawPredictions) {
    const preds = getGeminiPicks(p)
    if (preds.length === 0) continue
    const isGeminiResponse = p.ai_source === 'gemini-stats-v1'
    const key = publicFixtureKey({ match: p.match, home: p.home, away: p.away, league: p.league, date: p.date, time: p.time })
    if (!key) continue
    const existing = matchMap.get(key)
    if (existing) {
      existing.predictions = mergeGeminiMarketPicks(existing.predictions as GeminiPrediction[], preds)
      if (!existing.aiExtendedMarkets && isGeminiResponse && p.ai_extended_markets && typeof p.ai_extended_markets === 'object') {
        existing.aiExtendedMarkets = p.ai_extended_markets as ExtendedMarketAnalysis
      }
      continue
    }
    const matchLabel = String(p.match || `${p.home || ''} vs ${p.away || ''}`).trim()
    if (!matchLabel) continue
    matchMap.set(key, {
      match: matchLabel,
      league: String(p.league || ''),
      date: String(p.date || ''),
      time: String(p.time || '--:--'),
      homeLogo: String(p.homeLogo || ''),
      awayLogo: String(p.awayLogo || ''),
      predictions: preds,
      matchCountHome: typeof p.matchCountHome === 'number' ? p.matchCountHome : undefined,
      matchCountAway: typeof p.matchCountAway === 'number' ? p.matchCountAway : undefined,
      formHome: p.formHome && typeof p.formHome === 'object' ? p.formHome as MatchData['formHome'] : undefined,
      formAway: p.formAway && typeof p.formAway === 'object' ? p.formAway as MatchData['formAway'] : undefined,
      aiReasons: Array.isArray(p.ai_reasons) ? p.ai_reasons.filter((value): value is string => typeof value === 'string') : undefined,
      aiReasonsEn: Array.isArray(p.ai_reasons_en) ? p.ai_reasons_en.filter((value): value is string => typeof value === 'string') : undefined,
      aiExtendedMarkets: isGeminiResponse && p.ai_extended_markets && typeof p.ai_extended_markets === 'object'
        ? p.ai_extended_markets as ExtendedMarketAnalysis
        : undefined,
      aiKeyFact: isGeminiResponse ? projectGeminiKeyFact(p, 'fr') : undefined,
      aiAnalysis: isGeminiResponse ? p.ai_analysis as string | undefined : undefined,
      aiFormSummary: isGeminiResponse ? p.ai_form_summary as string | undefined : undefined,
      aiAbsences: isGeminiResponse ? p.ai_absences as string | undefined : undefined,
      aiOddsInsight: isGeminiResponse ? p.ai_odds_insight as string | undefined : undefined,
      aiKeyFactEn: isGeminiResponse ? projectGeminiKeyFact(p, 'en') : undefined,
      aiAnalysisEn: isGeminiResponse ? p.ai_analysis_en as string | undefined : undefined,
      aiFormSummaryEn: isGeminiResponse ? p.ai_form_summary_en as string | undefined : undefined,
      aiAbsencesEn: isGeminiResponse ? p.ai_absences_en as string | undefined : undefined,
      aiOddsInsightEn: isGeminiResponse ? p.ai_odds_insight_en as string | undefined : undefined,
      odds: (p.odds as MatchData['odds']) || null,
    })
  }
  const all = [...matchMap.values()].filter(match => match.predictions.length > 0).sort((a, b) => {
    const sa = getMatchStatus(a.date, a.time)
    const sb = getMatchStatus(b.date, b.time)
    if (sa === 'live' && sb !== 'live') return -1
    if (sb === 'live' && sa !== 'live') return 1
    return `${a.date}T${a.time || '23:59'}`.localeCompare(`${b.date}T${b.time || '23:59'}`)
  })
  if (dayOffset !== 0) return selectCalendarItemsForDakarDay(all, dayOffset, now)
  const today = getDakarDateOffset(0, now)
  if (!today) return []
  const todayMatches = selectCalendarItemsForDakarDay(all, 0, now).filter(match => {
    const kickoff = parseDakarDateTime(match.date, match.time)
    return kickoff !== null && kickoff.getTime() > now.getTime()
  })
  return [...todayMatches, ...all.filter(match => match.date > today)]
}

type PublicFeedPayload = { free?: unknown[]; predictions?: unknown[]; fixtures?: unknown[] }

function parseFixturesPayload(data: PublicFeedPayload | null | undefined, now = new Date(), dayOffset = 0): FixtureData[] {
  const rawFixtures = Array.isArray(data?.fixtures) ? data.fixtures as PublicCalendarItem[] : []
  const rawPicks = [
    ...(Array.isArray(data?.free) ? data.free : []),
    ...(Array.isArray(data?.predictions) ? data.predictions : []),
  ].filter(row => getGeminiPicks(row).length > 0) as PublicCalendarItem[]
  const startDate = getDakarDateOffset(dayOffset, now) || undefined
  return selectFixtureOnlyItems(rawFixtures, rawPicks, now, startDate).flatMap(row => {
    const home = String(row.home || '').trim()
    const away = String(row.away || '').trim()
    const league = String(row.league || '').trim()
    const date = String(row.date || '')
    if (!home || !away || !league) return []
    return [{ match: String(row.match || `${home} vs ${away}`), home, away, league, date, time: String(row.time || '') }]
  })
}

function seedMatchesFromBuild(dayOffset = 0): MatchData[] {
  try {
    return parseMatchesPayload(buildTimePredictions as { free?: unknown[]; predictions?: unknown[] }, new Date(), dayOffset)
  } catch {
    return []
  }
}

function seedFixturesFromBuild(dayOffset = 0): FixtureData[] {
  try {
    return parseFixturesPayload(buildTimePredictions as PublicFeedPayload, new Date(), dayOffset)
  } catch {
    return []
  }
}


// ─── Probability Bar — Gemini probability attached to a validated pick ───
function ProbabilityBar({ value, prediction, color = 'green' }: { value: number; prediction: string; color?: 'green' | 'gold' }) {
  const percentage = Math.round(value * 100)
  const isPositive = prediction === 'Oui'
  const fillColor = color === 'gold' ? 'var(--color-gold)' : 'var(--color-success)'

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className={`font-bold ${isPositive ? 'text-success-light' : 'text-cendre'}`}>
          {prediction}
        </span>
        <span className="text-cendre tabular-nums mono font-semibold">{percentage}%</span>
      </div>
      <div className="relative h-2 bg-dark-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: fillColor }}
        />
      </div>
    </div>
  )
}

// ─── Team Logo ──────────────────────────────────────────────────────────
function TeamLogo({ src, name, size = 48 }: { src?: string; name: string; size?: number }) {
  const [imgError, setImgError] = useState(false)
  const initials = name?.slice(0, 3).toUpperCase() || '?'

  if (!src || imgError) {
    return (
      <div
        className="rounded-xl bg-gradient-to-br from-papier to-papier border border-edge flex items-center justify-center text-success font-bold flex-shrink-0"
        style={{ width: size, height: size, fontSize: size * 0.28 }}
      >
        {initials}
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={`${name} logo`}
      className="rounded-xl object-contain flex-shrink-0 border border-edge bg-dark-800 p-1"
      style={{ width: size, height: size }}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setImgError(true)}
    />
  )
}

// ─── PredictionCard ──────────────────────────────────────────────────────
function PredictionCard({ match, index, initialLocale }: { match: MatchData; index: number; initialLocale?: Locale; initialExpanded?: boolean; editorial?: boolean }) {
  const { lang: detectedLang } = useLanguage()
  const lang = initialLocale ?? detectedLang
  const teams = match.match.split(/\s+vs?\s+/i)
  const home = teams[0]?.trim() || ''
  const away = teams[1]?.trim() || ''
  const matchDate = (match.date || '').slice(0, 10)
  const key = publicFixtureKey({ match: match.match, home, away, league: match.league, date: matchDate, time: match.time }) || `${matchDate}|${match.time}|${match.league}|${home}|${away}`
  const aiPicks = match.predictions as GeminiPrediction[]
  const cardData: BttsTodayMatchData = {
    key,
    home,
    away,
    league: match.league,
    date: matchDate,
    time: match.time || '--:--',
    homeLogo: match.homeLogo || resolveTeamLogo(home),
    awayLogo: match.awayLogo || resolveTeamLogo(away),
    aiPicks,
    aiKeyFact: match.aiKeyFact,
    aiAnalysis: match.aiAnalysis,
    aiFormSummary: match.aiFormSummary,
    aiAbsences: match.aiAbsences,
    aiOddsInsight: match.aiOddsInsight,
    aiKeyFactEn: match.aiKeyFactEn,
    aiAnalysisEn: match.aiAnalysisEn,
    aiFormSummaryEn: match.aiFormSummaryEn,
    aiAbsencesEn: match.aiAbsencesEn,
    aiOddsInsightEn: match.aiOddsInsightEn,
    odds: match.odds,
    matchCountHome: match.matchCountHome,
    matchCountAway: match.matchCountAway,
    aiExtendedMarkets: match.aiExtendedMarkets as BttsTodayExtendedMarkets | undefined,
  }
  const reasonRows = (lang === 'en' ? match.aiReasonsEn : match.aiReasons) || []
  const marketNotes: Array<{ key: string; label: string; note: string; pending?: boolean }> = []
  const addMarketNote = (key: string, label: string, pick?: ExtraMarketPick) => {
    if (!pick) return
    const parts = [
      pick.reason,
      typeof pick.sample_size === 'number' ? `${pick.sample_size} ${lang === 'en' ? 'observations' : lang === 'ar' ? 'ملاحظة' : 'observations'}` : undefined,
      pick.confidence,
    ].filter((part): part is string => Boolean(part))
    if (parts.length) marketNotes.push({ key, label, note: parts.join(' · ') })
  }
  for (const [side, team] of [['home', home], ['away', away]] as const) {
    const picks = match.aiExtendedMarkets?.team_goals?.[side]
    if (picks) for (const [key, pick] of Object.entries(picks)) {
      addMarketNote(`goals-${side}-${key}`, `${team} · ${pick.selection} ${pick.line ?? key}`, pick)
    }
  }
  for (const market of ['corners', 'cards'] as const) {
    for (const side of ['home', 'away', 'total'] as const) {
      const pick = match.aiExtendedMarkets?.[market]?.[side]
      const owner = side === 'home' ? home : side === 'away' ? away : (lang === 'en' ? 'Match total' : lang === 'ar' ? 'إجمالي المباراة' : 'Total du match')
      if (pick) addMarketNote(`${market}-${side}`, `${market} · ${owner} · ${pick.selection} ${pick.line ?? ''}`, pick)
    }
  }
  if (match.aiExtendedMarkets?.exact_score?.reason) {
    marketNotes.push({ key: 'exact-score', label: match.aiExtendedMarkets.exact_score.score, note: match.aiExtendedMarkets.exact_score.reason })
  }
  for (const player of match.aiExtendedMarkets?.possible_scorers || []) {
    const details = [
      typeof player.goals_recent === 'number' ? `${player.goals_recent} ${lang === 'en' ? 'recent goals' : lang === 'ar' ? 'أهداف حديثة' : 'buts récents'}` : undefined,
      player.lineup_confirmed === false ? (lang === 'en' ? 'Starting status not confirmed' : lang === 'ar' ? 'لم يتم تأكيد التشكيلة الأساسية' : 'Titularisation non confirmée') : undefined,
      player.reason,
      player.confidence,
    ].filter((part): part is string => Boolean(part))
    if (details.length) marketNotes.push({ key: `scorer-${player.team}-${player.name}`, label: player.name, note: details.join(' · '), pending: player.lineup_confirmed === false })
  }
  const additionalAnalysis = (reasonRows.length > 0 || match.formHome || match.formAway || marketNotes.length > 0) ? (
    <div className="space-y-3">
      {reasonRows.length > 0 && (
        <section className="rounded-xl border border-white/10 bg-white/[0.025] p-3">
          <h4 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-cendre">
            {lang === 'en' ? 'Why this pick?' : lang === 'ar' ? 'لماذا هذا الاختيار؟' : 'Pourquoi cette sélection ?'}
          </h4>
          <ul className="space-y-2">
            {reasonRows.map((reason, reasonIndex) => (
              <li key={reasonIndex} className="flex gap-2 text-xs leading-relaxed text-[#C8D2DC]">
                <span className="text-[var(--at-lav-bright)]">•</span><span>{reason}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {marketNotes.length > 0 && (
        <section className="rounded-xl border border-white/10 bg-white/[0.025] p-3">
          <h4 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-cendre">
            {lang === 'en' ? 'Market details' : lang === 'ar' ? 'تفاصيل الأسواق' : 'Détails des marchés'}
          </h4>
          <ul className="space-y-2">
            {marketNotes.map(note => (
              <li key={note.key} className="text-xs leading-relaxed text-[#C8D2DC]">
                <strong className="text-papier">{note.label}</strong>
                <p className={`mt-0.5 ${note.pending ? 'text-[var(--at-pending)]' : 'text-[#91A2B5]'}`}>{note.note}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {(match.formHome || match.formAway) && (
        <div className="grid grid-cols-2 gap-2">
          {([['home', match.formHome], ['away', match.formAway]] as const).map(([side, form]) => form && (
            <section key={side} className="rounded-xl border border-white/10 bg-white/[0.025] p-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-cendre">{side === 'home' ? home : away}</p>
              <p className="mt-1 text-sm font-bold text-papier">
                {form.goalsFor ?? '—'} <span className="text-cendre">GF</span> · {form.goalsAgainst ?? '—'} <span className="text-cendre">GA</span>
              </p>
              {typeof form.bttsRate === 'number' && <p className="mt-1 text-[11px] text-cendre">BTTS {Math.round(form.bttsRate * 100)}%</p>}
              {typeof form.over25Rate === 'number' && <p className="text-[11px] text-cendre">Over 2.5 {Math.round(form.over25Rate * 100)}%</p>}
            </section>
          ))}
        </div>
      )}
    </div>
  ) : undefined
  const rawStatus = getMatchStatus(matchDate, match.time)
  const status = rawStatus === 'past' ? 'finished' : rawStatus === 'live' ? 'live' : 'scheduled'

  return (
    <ConceptCMatchCard
      match={cardData}
      index={index}
      status={status}
      lang={lang}
      now={Date.now()}
      additionalAnalysis={additionalAnalysis}
      onAnalysisOpen={() => {
        trackAffiliateAction('platform', 'prediction_view', `card-expand:${window.location.pathname}`, {
          match: match.match,
          market: 'BTTS',
          lang,
        })
      }}
    />
  )
}

// ─── Main Component ─────────────────────────────────────────────────────
export default function FreePredictions({ initialLocale, dayOffset = 0, marketFilter = 'all', presentation = 'default' }: { initialLocale?: Locale; dayOffset?: number; marketFilter?: PredictionMarketFilter; presentation?: 'default' | 'editorial' } = {}) {
  const [ref, isVisible] = useScrollAnimation()
  const { lang: detectedLang } = useLanguage()
  const lang = initialLocale ?? detectedLang

  // Vue du feed de prédictions (1×/session et par page) — funnel : PRÉDICTION.
  useEffect(() => {
    if (typeof window === 'undefined') return
    trackAffiliateAction('platform', 'prediction_view', `feed:${window.location.pathname}`, { lang })
  }, [lang])
  const t = translationsFor(lang)
  const intelligenceTitle = marketFilter === 'combined'
    ? lang === 'en' ? 'BTTS + Over 2.5 picks' : lang === 'ar' ? 'اختيارات BTTS وOver 2.5 معاً' : 'Sélections BTTS + Over 2,5'
    : marketFilter === 'btts'
      ? lang === 'en' ? 'BTTS picks' : lang === 'ar' ? 'اختيارات BTTS' : 'Sélections BTTS'
      : marketFilter === 'over25'
        ? lang === 'en' ? 'Over 2.5 picks' : lang === 'ar' ? 'اختيارات Over 2.5' : 'Sélections Over 2,5'
        : dayOffset === 1
          ? lang === 'en' ? "Tomorrow's picks" : lang === 'ar' ? 'اختيارات الغد' : 'Sélections de demain'
          : lang === 'en' ? "Today's and upcoming picks" : lang === 'ar' ? 'اختيارات اليوم والمباريات القادمة' : 'Sélections du jour et à venir'
  const intelligenceSubtitle = marketFilter === 'combined'
    ? lang === 'en' ? 'Only matches with a validated pick for both markets.' : lang === 'ar' ? 'تظهر فقط المباريات التي لديها اختيار موثّق في السوقين.' : 'Uniquement les matchs avec des sélections validées sur les deux marchés.'
    : marketFilter === 'btts'
      ? lang === 'en' ? 'Upcoming BTTS picks that passed the public validation checks.' : lang === 'ar' ? 'اختيارات BTTS القادمة بعد اجتياز ضوابط التحقق.' : 'Picks BTTS à venir, vérifiés avant publication.'
      : marketFilter === 'over25'
        ? lang === 'en' ? 'Upcoming Over 2.5 picks that passed the public validation checks.' : lang === 'ar' ? 'اختيارات Over 2.5 القادمة بعد اجتياز ضوابط التحقق.' : 'Picks Over 2,5 à venir, vérifiés avant publication.'
        : lang === 'en' ? 'Public picks and match analysis; no future outcome is guaranteed.' : lang === 'ar' ? 'الاختيارات العامة وتحليل المباريات؛ لا توجد نتيجة مستقبلية مضمونة.' : 'Sélections publiques et analyses de matchs ; aucun résultat futur n’est garanti.'
  const fixturesTitle = lang === 'en' ? 'Schedule — fixtures without a pick' : lang === 'ar' ? 'الجدول — مباريات بلا توقع' : 'Calendrier — matchs sans pronostic'
  const fixturesNote = lang === 'en' ? 'These are scheduled matches only; no prediction is available.' : lang === 'ar' ? 'هذه مباريات مجدولة فقط؛ لا يوجد توقع متاح.' : 'Ce sont des rencontres programmées : aucun pronostic n’est disponible.'
  // Seed build-time: le HTML statique contient déjà les matchs (crawlers / IA).
  // Le fetch client rafraîchit ensuite avec le predictions.json live.
  const [matches, setMatches] = useState<MatchData[]>(() => seedMatchesFromBuild(dayOffset))
  const [fixtures, setFixtures] = useState<FixtureData[]>(() => seedFixturesFromBuild(dayOffset))
  const [loading, setLoading] = useState(() => seedMatchesFromBuild(dayOffset).length === 0)
  const filteredMatches = useMemo(() => filterPredictionsByMarket(matches, marketFilter), [matches, marketFilter])
  const visibleFixtures = marketFilter === 'all' ? fixtures : []

  useEffect(() => {
    fetch('/predictions.json')
      .then(r => r.json())
      .then(data => {
        const next = parseMatchesPayload(data as PublicFeedPayload, new Date(), dayOffset)
        setMatches(next)
        setFixtures(parseFixturesPayload(data as PublicFeedPayload, new Date(), dayOffset))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [dayOffset])

  const stats = useMemo(() => ({
    total: filteredMatches.length,
    btts: filteredMatches.filter(m => m.predictions.some(p => p.type === 'BTTS')).length,
    o25: filteredMatches.filter(m => m.predictions.some(p => p.type.includes('Over'))).length,
    live: filteredMatches.filter(m => getMatchStatus(m.date, m.time) === 'live').length,
  }), [filteredMatches])

  return (
    <>
      {/* JSON-LD + liste lisible machines : les IA voient les matchs sans exécuter JS */}
      {filteredMatches.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              name: intelligenceTitle,
              numberOfItems: filteredMatches.length,
              itemListElement: filteredMatches.map((m, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: m.match,
                description: `${m.league} · ${m.date} ${m.time} · BTTS ${m.predictions.find(p => p.type === 'BTTS')?.prediction || '—'} · Over 2.5 ${m.predictions.find(p => p.type.includes('Over'))?.prediction || '—'}`,
              })),
            }),
          }}
        />
      )}
      <div className="sr-only" data-ai-match-list aria-hidden="false">
        <h2>{intelligenceTitle}</h2>
        <ul>
          {filteredMatches.map((m) => (
            <li key={`ai-${m.match}-${m.date}`}>
              {m.match} — {m.league} — {m.date} {m.time} — BTTS: {m.predictions.find(p => p.type === 'BTTS')?.prediction || '—'} — Over 2.5: {m.predictions.find(p => p.type.includes('Over'))?.prediction || '—'}
            </li>
          ))}
        </ul>
      </div>
    <section ref={ref} id="free-predictions" data-presentation={presentation} className={`section-pad overflow-x-hidden ${presentation === 'editorial' ? 'bg-[#080D14]' : ''}`} style={{ paddingTop: 'clamp(1.5rem, 4vw, 3rem)', paddingBottom: 'clamp(2rem, 5vw, 4rem)' }}>
      <div className={`mx-auto px-4 sm:px-6 ${presentation === 'editorial' ? 'max-w-[1120px]' : 'max-w-[980px]'}`}>
        <div className="prediction-section-heading mb-5 flex items-end justify-between gap-4">
          <div>
            <span className="prediction-section-heading__eyebrow">{t.hero.liveData}</span>
            <h2 className="prediction-section-heading__title">{intelligenceTitle}</h2>
            <p className="prediction-section-heading__subtitle">{intelligenceSubtitle}</p>
          </div>
          <span className="prediction-section-heading__count hidden sm:inline-flex">{stats.total} {lang === 'en' ? 'matches' : lang === 'ar' ? 'مباريات' : 'matchs'}</span>
        </div>

        {/* Cartes de matchs réels du jour */}
        {loading ? (
          <div className="grid sm:grid-cols-2 gap-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="squircle-lg h-72 animate-pulse" />
            ))}
          </div>
        ) : filteredMatches.length === 0 ? (
          <div className="squircle-xl p-10 text-center">
            <div className="w-14 h-14 bg-dark-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-edge">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2F7DFF" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>
            <p className="text-papier text-sm font-bold mb-2">{marketFilter === 'combined'
              ? lang === 'en' ? 'No upcoming match has validated picks for both markets yet.' : lang === 'ar' ? 'لا توجد حالياً مباراة قادمة باختيارات موثّقة في السوقين.' : 'Aucun match à venir n’a encore de picks validés sur les deux marchés.'
              : marketFilter === 'over25'
                ? lang === 'en' ? 'No upcoming Over 2.5 pick is available right now.' : lang === 'ar' ? 'لا يتوفر حالياً اختيار Over 2.5 قادم.' : 'Aucun pick Over 2,5 à venir n’est disponible pour le moment.'
                : marketFilter === 'btts'
                  ? lang === 'en' ? 'No upcoming BTTS pick is available right now.' : lang === 'ar' ? 'لا يتوفر حالياً اختيار BTTS قادم.' : 'Aucun pick BTTS à venir n’est disponible pour le moment.'
                  : t.predictions.noMatches}</p>
            <p className="text-cendre text-xs">{lang === 'ar' ? 'جرّب فلترًا آخر أو عد لاحقاً.' : lang === 'en' ? 'Try another filter or come back later.' : 'Essaie un autre filtre ou reviens plus tard.'}</p>
          </div>
        ) : (
          <div className={`grid gap-4 ${presentation === 'editorial' ? 'lg:grid-cols-2' : 'md:grid-cols-2'}`}>
            {filteredMatches.map((m, i) => (
              <PredictionCard key={`${m.match}-${m.date}-${m.time}`} match={m} index={i} initialLocale={lang} editorial={presentation === 'editorial'} />
            ))}
          </div>
        )}

        {visibleFixtures.length > 0 && (
          <section className="mt-8" aria-labelledby="calendar-fixtures-heading">
            <div className="mb-3">
              <h3 id="calendar-fixtures-heading" className="text-lg font-bold text-papier">{fixturesTitle}</h3>
              <p className="mt-1 text-xs leading-relaxed text-cendre">{fixturesNote}</p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {visibleFixtures.map(fixture => (
                <li key={`${fixture.date}|${fixture.league}|${fixture.home}|${fixture.away}`} className="flex items-center justify-between gap-3 rounded-xl border border-edge bg-dark-900 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-papier">{fixture.home} <span className="text-cendre">vs</span> {fixture.away}</p>
                    <p className="mt-1 truncate text-[11px] uppercase tracking-wide text-cendre">{fixture.league}</p>
                  </div>
                  <time dateTime={fixture.time ? `${fixture.date}T${fixture.time}` : fixture.date} className="shrink-0 text-right text-xs text-cendre">
                    {formatDateShort(fixture.date, lang)}{fixture.time ? ` · ${fixture.time}` : ''}
                  </time>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="text-center text-sm text-cendre mt-6">
          {lang === 'ar' ? 'الاختيارات العامة لا تُعرض إلا بعد التحقق منها. لا توجد نتيجة مستقبلية مضمونة. 18+' : lang === 'en' ? 'Public picks are shown only after validation. No future outcome is guaranteed. 18+.' : 'Les sélections publiques ne sont affichées qu’après validation. Aucun résultat futur n’est garanti. 18+'}
        </p>

        {/* CTA — Voir tous les pronostics du jour (page dédiée) */}
        <div className="text-center mt-5">
          <a
            href={localizedPath('/btts/predictions/today', lang)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold transition-all"
            style={{
              background: 'linear-gradient(135deg, #2F7DFF, #2F7DFF)',
              color: '#FFFFFF',
              boxShadow: '0 4px 16px rgba(127, 162, 198, 0.30)',
            }}
          >
            {t.predictions.seeAll} →
          </a>
        </div>
      </div>
        <div className="mt-6" aria-label={lang === 'fr' ? 'Partenaires' : lang === 'en' ? 'Partners' : 'الشركاء'}>
          <BookmakerCardLinks locale={lang} placement="free-predictions-partner-rail" compact />
        </div>
    </section>
    </>
  )
}
