'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useAnimations'
import { resolveTeamLogo } from '@/lib/teamLogos'
import BookmakerCardLinks from './BookmakerCardLinks'
import ConceptCMatchCard from './ConceptCMatchCard'
import type { BttsTodayMatchData, BttsTodayExtendedMarkets } from '@/lib/btts-today-dashboard-data'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import { generateMatchSlug } from '@/lib/match-slug'
import { trackAffiliateAction } from '@/lib/affiliateTracking'
import { analysisHeading } from '@/lib/predictionPresentation'
import { formatCompactDayOffsetLabel, getDakarDayDiff, getDakarMatchStatus, parseDakarDateTime } from '@/lib/dakar-date'
import { getDakarDateOffset, publicFixtureKey, selectCalendarItemsForDakarDay, selectFixtureOnlyItems, type PublicCalendarItem } from '@/lib/public-calendar'
import MissingMarketVipLink from './MissingMarketVipLink'
import VipMarketTeaser from './VipMarketTeaser'
import { getGeminiPicks, mergeGeminiMarketPicks, type GeminiPrediction } from '@/lib/gemini-predictions'
import { filterPredictionsByMarket, type PredictionMarketFilter } from '@/lib/prediction-market-filter'
import { projectGeminiKeyFact } from '@/lib/match-fact-projection'
import { selectLocalizedAnalysis } from '@/lib/localized-analysis'
import PremiumIcon from './PremiumIcon'
import { classifyFixtureLevel, matchLevelCopy, type FixtureLevel } from '@/lib/match-levels'

// ─── Helpers ────────────────────────────────────────────────────────────
function getMatchStatus(date: string, time?: string, now = new Date()): 'live' | 'upcoming' | 'past' {
  const status = getDakarMatchStatus(date, time, now)
  return status === 'finished' ? 'past' : status
}

function getTimeUntil(date: string, time?: string, nowTs = Date.now()): { value: string; label: string } | null {
  if (!date || !time || time === '--:--' || !/^\d{2}:\d{2}$/.test(time)) return null
  try {
    const matchDateTime = parseDakarDateTime(date, time)
    if (!matchDateTime) return null
    const diffMs = matchDateTime.getTime() - nowTs
    if (diffMs < 0) return null
    const diffMin = Math.floor(diffMs / (1000 * 60))
    const diffHours = Math.floor(diffMin / 60)
    const diffDays = Math.floor(diffHours / 24)
    if (diffDays > 0) return { value: `J-${diffDays}j`, label: 'dans' }
    if (diffHours > 0) return { value: `${diffHours}h${diffMin % 60 ? ` ${diffMin % 60}m` : ''}`, label: 'dans' }
    return { value: `${diffMin}min`, label: 'dans' }
  } catch { return null }
}

function formatDateShort(dateStr: string, lang: 'fr' | 'en' | 'ar' = 'fr', now = new Date()) {
  if (!dateStr) return ''
  try {
    const d = new Date(`${dateStr}T12:00:00Z`)
    const day = new Intl.DateTimeFormat('en-GB', { day: '2-digit', timeZone: 'Africa/Dakar' }).format(d)
    const month = new Intl.DateTimeFormat('en-GB', { month: '2-digit', timeZone: 'Africa/Dakar' }).format(d)
    const diffDays = getDakarDayDiff(dateStr, now)
    const labels = lang === 'en' ? { today: 'Today', tomorrow: 'Tomorrow', weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] } : lang === 'ar' ? { today: 'اليوم', tomorrow: 'غداً', weekdays: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] } : { today: "Aujourd'hui", tomorrow: 'Demain', weekdays: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'] }
    if (diffDays === 0) return labels.today
    if (diffDays === 1) return labels.tomorrow
    return `${labels.weekdays[d.getUTCDay()]} ${day}/${month}`
  } catch { return dateStr }
}

function observedMatchCountLabel(homeCount: number | undefined, awayCount: number | undefined, lang: Locale): string {
  const locale = lang === 'en' ? 'en-GB' : lang === 'ar' ? 'ar' : 'fr-FR'
  const format = (count: number | undefined) => typeof count === 'number' && Number.isInteger(count) && count >= 0
    ? new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(count)
    : '—'
  const counts = `${format(homeCount)} + ${format(awayCount)}`
  return lang === 'en' ? `Observed matches: ${counts}`
    : lang === 'ar' ? `المباريات المرصودة: ${counts}`
      : `Matchs observés : ${counts}`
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
  exact_score?: { locked?: boolean; score?: string; probability?: number; confidence?: string; reason?: string; sample_size?: number }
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
  level: FixtureLevel
}

/** LOT 3 (M3.5) : plus aucun import statique de predictions.json dans le bundle —
 * la graine build-time arrive en props depuis les pages serveur (graine projetée
 * identique, contenu HTML statique inchangé) et le client rafraîchit via le flux
 * compact /predictions-day-feed.json. */


/** Score exact verrouillé dès l'entrée du parseur : sélection, probabilité et
 * raison ne survivent jamais côté visiteur, même sur un flux brut. Marqueur
 * uniquement si le pick passait les contrôles de publication du flux dédié. */
function sanitizeExtendedMarkets(value: unknown): ExtendedMarketAnalysis | undefined {
  if (!value || typeof value !== 'object') return undefined
  const markets = value as ExtendedMarketAnalysis
  const exact = markets.exact_score
  if (!exact || typeof exact !== 'object') return markets
  if (exact.locked === true) {
    const { exact_score: _dropped, ...rest } = markets
    return { ...rest, exact_score: { locked: true } }
  }
  const valid = typeof exact.score === 'string' && /^\d{1,2}-\d{1,2}$/.test(exact.score) &&
    typeof exact.probability === 'number' && Number.isFinite(exact.probability) &&
    exact.probability >= 0.4 && exact.probability <= 0.9 &&
    typeof exact.sample_size === 'number' && Number.isInteger(exact.sample_size) && exact.sample_size >= 5
  const { exact_score: _dropped, ...rest } = markets
  return valid ? { ...rest, exact_score: { locked: true } } : rest
}

function cleanPublicNarrative(value: unknown, locale: 'fr' | 'en'): string | undefined {
  if (typeof value !== 'string') return undefined
  const labels = locale === 'en'
    ? { empirical_btts: 'observed BTTS rate', empirical_over25: 'observed Over 2.5 rate', btts_rate: 'BTTS rate', over25_rate: 'Over 2.5 rate' }
    : { empirical_btts: 'taux BTTS observé', empirical_over25: 'taux Over 2,5 observé', btts_rate: 'taux BTTS', over25_rate: 'taux Over 2,5' }
  return value
    .replace(/\((?:empirical_btts|empirical_over25|btts_rate|over25_rate)\)/g, '')
    .replace(/\b(empirical_btts|empirical_over25|btts_rate|over25_rate)\b/g, (key) => labels[key as keyof typeof labels])
    .replace(/\btaux de taux\b/gi, 'taux')
    .replace(/\bL['’]taux\b/g, 'Le taux')
    .replace(/\bl['’]taux\b/g, 'le taux')
    .replace(/ {2,}/g, ' ')
    .trim()
}

/** Parse payload → MatchData[] (shared by SSR seed + client refresh). */
export function parseMatchesPayload(data: { free?: unknown[]; predictions?: unknown[]; date?: string | null; fixtures?: unknown[] } | null | undefined, now = new Date(), dayOffset = 0): MatchData[] {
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
        existing.aiExtendedMarkets = sanitizeExtendedMarkets(p.ai_extended_markets)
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
      aiReasons: Array.isArray(p.ai_reasons) ? p.ai_reasons.map(value => cleanPublicNarrative(value, 'fr')).filter((value): value is string => Boolean(value)) : undefined,
      aiReasonsEn: Array.isArray(p.ai_reasons_en) ? p.ai_reasons_en.map(value => cleanPublicNarrative(value, 'en')).filter((value): value is string => Boolean(value)) : undefined,
      aiExtendedMarkets: isGeminiResponse ? sanitizeExtendedMarkets(p.ai_extended_markets) : undefined,
      aiKeyFact: isGeminiResponse ? cleanPublicNarrative(projectGeminiKeyFact(p, 'fr'), 'fr') : undefined,
      aiAnalysis: isGeminiResponse ? cleanPublicNarrative(p.ai_analysis, 'fr') : undefined,
      aiFormSummary: isGeminiResponse ? cleanPublicNarrative(p.ai_form_summary, 'fr') : undefined,
      aiAbsences: isGeminiResponse ? cleanPublicNarrative(p.ai_absences, 'fr') : undefined,
      aiOddsInsight: isGeminiResponse ? cleanPublicNarrative(p.ai_odds_insight, 'fr') : undefined,
      aiKeyFactEn: isGeminiResponse ? cleanPublicNarrative(projectGeminiKeyFact(p, 'en'), 'en') : undefined,
      aiAnalysisEn: isGeminiResponse ? cleanPublicNarrative(p.ai_analysis_en, 'en') : undefined,
      aiFormSummaryEn: isGeminiResponse ? cleanPublicNarrative(p.ai_form_summary_en, 'en') : undefined,
      aiAbsencesEn: isGeminiResponse ? cleanPublicNarrative(p.ai_absences_en, 'en') : undefined,
      aiOddsInsightEn: isGeminiResponse ? cleanPublicNarrative(p.ai_odds_insight_en, 'en') : undefined,
      odds: (p.odds as MatchData['odds']) || null,
    })
  }
  const all = [...matchMap.values()].filter(match => match.predictions.length > 0).sort((a, b) => {
    const sa = getMatchStatus(a.date, a.time, now)
    const sb = getMatchStatus(b.date, b.time, now)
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

type PublicFeedPayload = { date?: string | null; lastUpdated?: string | null; nowTs?: number; free?: unknown[]; predictions?: unknown[]; fixtures?: unknown[] }

function seedNow(seedFeed: PublicFeedPayload | null | undefined): Date {
  if (typeof seedFeed?.nowTs === 'number' && Number.isFinite(seedFeed.nowTs) && seedFeed.nowTs > 0) return new Date(seedFeed.nowTs)
  const parsed = seedFeed?.lastUpdated ? Date.parse(seedFeed.lastUpdated) : NaN
  return Number.isFinite(parsed) ? new Date(parsed) : new Date(0)
}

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
    return [{ match: String(row.match || `${home} vs ${away}`), home, away, league, date, time: String(row.time || ''), level: classifyFixtureLevel(league, home, away) }]
  })
}

function seedMatchesFromFeed(seedFeed: PublicFeedPayload | null | undefined, dayOffset = 0): MatchData[] {
  try {
    if (!seedFeed) return []
    return parseMatchesPayload(seedFeed as { free?: unknown[]; predictions?: unknown[] }, seedNow(seedFeed), dayOffset)
  } catch {
    return []
  }
}

function seedFixturesFromFeed(seedFeed: PublicFeedPayload | null | undefined, dayOffset = 0): FixtureData[] {
  try {
    if (!seedFeed) return []
    return parseFixturesPayload(seedFeed as PublicFeedPayload, seedNow(seedFeed), dayOffset)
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
function ExtendedMarketPanel({ data, home, away, lang }: { data?: ExtendedMarketAnalysis; home: string; away: string; lang: Locale }) {
  const labels = lang === 'en'
    ? { title: 'Additional markets', goals: 'Team goals', corners: 'Corners', cards: 'Cards', total: 'Match total', scorer: 'Possible scorer', score: 'Possible exact score', over: 'Over', under: 'Under', goalsRecent: 'recent goals', lineup: 'Starting status not confirmed' }
    : lang === 'ar'
      ? { title: 'أسواق إضافية', goals: 'أهداف الفريق', corners: 'الركنيات', cards: 'البطاقات', total: 'إجمالي المباراة', scorer: 'الهداف المحتمل', score: 'النتيجة الدقيقة المحتملة', over: 'أكثر من', under: 'أقل من', goalsRecent: 'أهداف حديثة', lineup: 'لم يتم تأكيد التشكيلة الأساسية' }
      : { title: 'Marchés complémentaires', goals: 'Buts par équipe', corners: 'Corners', cards: 'Cartons', total: 'Total du match', scorer: 'Buteur possible', score: 'Score exact possible', over: 'Plus de', under: 'Moins de', goalsRecent: 'buts récents', lineup: 'Titularisation non confirmée' }

  const rows: Array<{ key: string; icon: string; label: string; pick: ExtraMarketPick }> = []
  for (const [side, team] of [['home', home], ['away', away]] as const) {
    const picks = data?.team_goals?.[side]
    if (!picks) continue
    for (const [key, pick] of Object.entries(picks)) {
      if (pick && typeof pick.probability === 'number') rows.push({ key: 'goals-' + side + '-' + key, icon: 'ball', label: labels.goals + ' · ' + team + ' · ' + String(pick.line ?? key.replace('over_', '').replace('_', '.')), pick })
    }
  }
  for (const market of ['corners', 'cards'] as const) {
    const picks = data?.[market]
    const icon = market === 'corners' ? 'flag' : 'card'
    const marketLabel = market === 'corners' ? labels.corners : labels.cards
    for (const side of ['home', 'away', 'total'] as const) {
      const pick = picks?.[side]
      if (pick && typeof pick.probability === 'number') {
        const teamLabel = side === 'home' ? home : side === 'away' ? away : labels.total
        rows.push({ key: market + '-' + side, icon, label: marketLabel + ' · ' + teamLabel, pick })
      }
    }
  }
  const scorers = (data?.possible_scorers || []).filter(player => player?.name && player?.team)
  const exact = data?.exact_score
  const exactLocked = Boolean(exact && (exact.locked === true || exact.score))
  if (!rows.length && !scorers.length && !exactLocked) return null

  return (
    <section className="mt-3 rounded-xl border border-white/10 bg-[#0B1420] p-3 sm:p-4" aria-label={labels.title}>
      <h4 className="mb-3 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--at-lav-bright)]">{labels.title}</h4>
      {exactLocked && (
        <div className="mb-2 flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[var(--at-lav-line)] bg-[var(--at-lav-soft)] p-3">
          <div className="min-w-0"><p className="flex items-center gap-1.5 text-xs font-bold text-[var(--at-lav-bright)]"><PremiumIcon name="target" size={14} />{labels.score}</p></div>
          <div className="shrink-0 text-right"><strong className="whitespace-nowrap text-2xl font-black tabular-nums text-[var(--at-lav-bright)]" aria-label={`${labels.score} · VIP`}><span aria-hidden="true" className="inline-flex items-center gap-1"><PremiumIcon name="lock" size={15} />•-•</span></strong></div>
        </div>
      )}
      {rows.length > 0 && <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{rows.map(row => (
        <div key={row.key} className="min-w-0 rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
          <p className="flex items-center gap-1.5 truncate text-[10px] font-semibold text-[#93A4B7]"><PremiumIcon name={row.icon as never} size={13} />{row.label}</p>
          <div className="mt-1 flex items-center justify-between gap-2"><strong className="text-sm text-[#F1F5F9]">{row.pick.selection === 'Over' ? labels.over : labels.under} {row.pick.line ?? ''}</strong><span className="shrink-0 text-xs font-bold tabular-nums text-[var(--at-lav-bright)]">{Math.round(row.pick.probability * 100)}%</span></div>
          {lang === 'fr' && row.pick.reason && <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-[#8192A6]">{row.pick.reason}</p>}
        </div>
      ))}</div>}
      {scorers.length > 0 && <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">{scorers.map(player => (
        <div key={player.team + '-' + player.name} className="min-w-0 rounded-lg border border-[#2F7DFF]/20 bg-[#2F7DFF]/[0.05] p-3">
          <p className="flex items-center gap-1.5 truncate text-[10px] font-semibold text-[#93A4B7]"><PremiumIcon name="goal" size={13} />{labels.scorer} · {player.team}</p>
          <div className="mt-1 flex items-center justify-between gap-2"><strong className="truncate text-sm text-white">{player.name}</strong><span className="shrink-0 text-xs font-bold text-[#9FC3FF]">{Math.round(player.probability * 100)}%</span></div>
          <p className="mt-1 text-[10px] text-[#8192A6]">{player.goals_recent} {labels.goalsRecent}</p>
          {!player.lineup_confirmed && <p className="mt-1 text-[9px] text-[var(--at-pending)]">{labels.lineup}</p>}
        </div>
      ))}</div>}
    </section>
  )
}
function PredictionCard({ match, index, initialLocale, initialExpanded = false, editorial = false, legacyCard = false, nowTs = 0 }: { match: MatchData; index: number; initialLocale?: Locale; initialExpanded?: boolean; editorial?: boolean; legacyCard?: boolean; nowTs?: number }) {
  const [expanded, setExpanded] = useState(initialExpanded)
  const { lang: detectedLang } = useLanguage()
  const lang = initialLocale ?? detectedLang
  const t = translationsFor(lang)
  const teams = match.match.split(/\s+vs?\s+/i)
  const home = teams[0]?.trim() || ''
  const away = teams[1]?.trim() || ''
  const homeLogo = match.homeLogo || resolveTeamLogo(home)
  const awayLogo = match.awayLogo || resolveTeamLogo(away)
  // Slug officiel partagé avec le SSG de /match/[slug] (src/lib/match-slug.ts)
  // — garantit un lien interne sans 404, préfixé par la locale courante.
  const matchDate = (match.date || '').slice(0, 10)
  const matchHref = home && away && matchDate ? localizedPath(`/match/${generateMatchSlug(home, away, matchDate)}`, lang) : ''

  // N’afficher que le texte disponible dans la langue de l’interface.
  const pick = (fr?: string, en?: string) => selectLocalizedAnalysis(fr, en, lang)
  const vKeyFact = pick(match.aiKeyFact, match.aiKeyFactEn)
  const vAnalysis = pick(match.aiAnalysis, match.aiAnalysisEn)
  const vFormSummary = pick(match.aiFormSummary, match.aiFormSummaryEn)
  const vAbsences = pick(match.aiAbsences, match.aiAbsencesEn)
  const vOddsInsight = pick(match.aiOddsInsight, match.aiOddsInsightEn)
  const hasLocalizedDetails = Boolean(vKeyFact || vAnalysis || vFormSummary || vAbsences || vOddsInsight || match.formHome || match.formAway || (lang === 'en' ? match.aiReasonsEn?.length : match.aiReasons?.length))
  const hasSourceDetails = Boolean(match.aiKeyFact || match.aiAnalysis || match.aiFormSummary || match.aiAbsences || match.aiOddsInsight || match.aiKeyFactEn || match.aiAnalysisEn || match.aiFormSummaryEn || match.aiAbsencesEn || match.aiOddsInsightEn)

  const status = getMatchStatus(match.date, match.time, new Date(nowTs))
  const timeUntil = getTimeUntil(match.date, match.time, nowTs)
  const dateLabel = formatDateShort(match.date, lang, new Date(nowTs))

  // Current market picks are accepted only from authenticated Gemini rows.
  const rawBtts = match.predictions.find(p => p.type === 'BTTS')
  const rawOver25 = match.predictions.find(p => p.type === 'Over 2.5')
  const bttsPred = rawBtts ?? null
  const over25Pred = rawOver25 ?? null
  const hasGeminiPick = Boolean(bttsPred || over25Pred)

  // Les pages non protégées utilisent le shell universel Concept C.
  // Les pages SEO protégées gardent le renderer historique et leurs libellés exacts.
  if (!editorial && !legacyCard) {
    const key = publicFixtureKey({ match: match.match, home, away, league: match.league, date: matchDate, time: match.time }) || `${matchDate}|${match.time}|${match.league}|${home}|${away}`
    const aiPicks = match.predictions as GeminiPrediction[]
    const cardData: BttsTodayMatchData = {
      key, home, away, league: match.league, date: matchDate, time: match.time || '--:--',
      homeLogo, awayLogo, aiPicks,
      aiKeyFact: match.aiKeyFact, aiAnalysis: match.aiAnalysis, aiFormSummary: match.aiFormSummary,
      aiAbsences: match.aiAbsences, aiOddsInsight: match.aiOddsInsight,
      aiKeyFactEn: match.aiKeyFactEn, aiAnalysisEn: match.aiAnalysisEn, aiFormSummaryEn: match.aiFormSummaryEn,
      aiAbsencesEn: match.aiAbsencesEn, aiOddsInsightEn: match.aiOddsInsightEn,
      odds: match.odds, matchCountHome: match.matchCountHome, matchCountAway: match.matchCountAway,
      aiExtendedMarkets: match.aiExtendedMarkets as BttsTodayExtendedMarkets | undefined,
      homeForm: match.formHome?.last5String || undefined,
      awayForm: match.formAway?.last5String || undefined,
    }
    const reasonRows = (lang === 'en' ? match.aiReasonsEn : match.aiReasons) || []
    const marketNotes: Array<{ key: string; label: string; note: string; pending?: boolean }> = []
    const addMarketNote = (noteKey: string, label: string, pick?: ExtraMarketPick) => {
      if (!pick) return
      const parts = [
        lang === 'fr' ? pick.reason : undefined,
        typeof pick.sample_size === 'number' ? `${pick.sample_size} ${lang === 'en' ? 'observations' : lang === 'ar' ? 'ملاحظة' : 'observations'}` : undefined,
        lang === 'fr' ? pick.confidence : undefined,
      ].filter((part): part is string => Boolean(part))
      if (parts.length) marketNotes.push({ key: noteKey, label, note: parts.join(' · ') })
    }
    for (const [side, team] of [['home', home], ['away', away]] as const) {
      const picks = match.aiExtendedMarkets?.team_goals?.[side]
      if (picks) for (const [marketKey, pick] of Object.entries(picks)) {
        addMarketNote(`goals-${side}-${marketKey}`, `${team} · ${pick.selection} ${pick.line ?? marketKey}`, pick)
      }
    }
    for (const market of ['corners', 'cards'] as const) {
      for (const side of ['home', 'away', 'total'] as const) {
        const pick = match.aiExtendedMarkets?.[market]?.[side]
        const owner = side === 'home' ? home : side === 'away' ? away : (lang === 'en' ? 'Match total' : lang === 'ar' ? 'إجمالي المباراة' : 'Total du match')
        if (pick) addMarketNote(`${market}-${side}`, `${market} · ${owner} · ${pick.selection} ${pick.line ?? ''}`, pick)
      }
    }
    // Score exact verrouillé : ni sélection ni justification côté visiteur.
    for (const player of match.aiExtendedMarkets?.possible_scorers || []) {
      const details = [
        typeof player.goals_recent === 'number' ? `${player.goals_recent} ${lang === 'en' ? 'recent goals' : lang === 'ar' ? 'أهداف حديثة' : 'buts récents'}` : undefined,
        player.lineup_confirmed === false ? (lang === 'en' ? 'Starting status not confirmed' : lang === 'ar' ? 'لم يتم تأكيد التشكيلة الأساسية' : 'Titularisation non confirmée') : undefined,
        lang === 'fr' ? player.reason : undefined, lang === 'fr' ? player.confidence : undefined,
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
    const cardStatus = status === 'past' ? 'finished' : status === 'live' ? 'live' : 'scheduled'
    return (
      <ConceptCMatchCard
        match={cardData}
        index={index}
        status={cardStatus}
        lang={lang}
        additionalAnalysis={additionalAnalysis}
        dataAttributes={{ 'data-match': match.match, 'data-match-date': matchDate, 'data-match-league': match.league }}
        onAnalysisOpen={() => {
          trackAffiliateAction('platform', 'prediction_view', `card-expand:${window.location.pathname}`, {
            match: match.match, market: 'BTTS', lang,
          })
        }}
      />
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.2) }}
      className={`prediction-match-card bp-prediction-card ${editorial ? 'prediction-match-card--editorial' : 'prediction-match-card--compact'} overflow-hidden transition-all`}
    >
      {/* Top accent line */}
      <div className="prediction-match-card__accent h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />

      <div className="prediction-match-card__body p-4 sm:p-5">
        {/* Header row: status + league */}
        <div className="prediction-match-card__meta flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 min-w-0">
            {status === 'live' && (
              <span className="badge badge-live">
                <span className="v31-ticker-dot live" /> <span className="live-text">LIVE</span>
              </span>
            )}
            {status === 'upcoming' && (
              <span className="text-xs text-cendre mono tabular-nums">{match.time || '--:--'}</span>
            )}
            {status === 'past' && (
              <span className="text-xs text-cendre mono tabular-nums">{match.time || '--:--'}</span>
            )}
            <span className="text-xs text-cendre uppercase tracking-widest font-semibold break-words">
              {match.league}
            </span>
          </div>
          <span className="text-xs text-cendre mono whitespace-nowrap">{dateLabel}</span>
        </div>

        {/* Teams */}
        <div className="prediction-match-card__teams grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 mb-4">
          {/* Home */}
          <div className="prediction-match-card__team flex flex-col items-center text-center gap-2">
            <TeamLogo src={homeLogo} name={home} size={40} />
            <span className="text-sm font-semibold text-papier max-w-full leading-tight break-words [overflow-wrap:anywhere]">{home}</span>
          </div>

          {/* VS */}
          <div className="flex flex-col items-center">
            <span className="text-sm font-bold text-tertiary-muted mono tabular-nums" style={{ color: '#6B7A8C' }}>VS</span>
          </div>

          {/* Away */}
          <div className="prediction-match-card__team flex flex-col items-center text-center gap-2">
            <TeamLogo src={awayLogo} name={away} size={40} />
            <span className="text-sm font-semibold text-papier max-w-full leading-tight break-words [overflow-wrap:anywhere]">{away}</span>
          </div>
        </div>

        {/* ═══ UNIFIED PREDICTION — BTTS + Over 2.5 in ONE block (Oui/Non only) ═══ */}
        <div className="prediction-match-card__analysis bg-dark-900 border border-edge rounded-lg p-3 sm:p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded bg-success/15 border border-success/30 flex items-center justify-center">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#2F7DFF" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                  <line x1="9" y1="9" x2="9.01" y2="9" />
                  <line x1="15" y1="9" x2="15.01" y2="9" />
                </svg>
              </div>
              {/* Libellé humain de la section d'analyse */}
              <span className="text-xs uppercase tracking-widest font-semibold text-cendre">{analysisHeading(lang)}</span>
            </div>
            <span className="text-xs text-cendre">BTTS + Over 2.5</span>
          </div>

          {/* Two markets side by side — Oui/Non only */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {/* BTTS column */}
            <div className="prediction-market space-y-2 text-center" data-market="BTTS">
              <div className="prediction-market__label text-xs uppercase tracking-widest font-semibold text-primary">BTTS</div>
              <div className="prediction-market__selection text-2xl sm:text-3xl font-bold" data-prediction={bttsPred?.prediction === 'Oui' ? 'yes' : bttsPred ? 'no' : 'missing'} style={{ color: bttsPred?.prediction === 'Oui' ? 'var(--at-accent)' : 'var(--at-text-2)' }}>
                {bttsPred ? (bttsPred.prediction === 'Oui' ? t.predictions.bttsYes : t.predictions.bttsNo) : <MissingMarketVipLink locale={lang} market="BTTS" />}
              </div>
            </div>

            {/* Over 2.5 column */}
            <div className="prediction-market space-y-2 text-center border-l border-[#223041] pl-3 sm:pl-4" data-market="O2.5">
              <div className="prediction-market__label text-xs uppercase tracking-widest font-semibold text-primary">Over 2.5</div>
              <div className="prediction-market__selection text-2xl sm:text-3xl font-bold" data-prediction={over25Pred?.prediction === 'Oui' ? 'yes' : over25Pred ? 'no' : 'missing'} style={{ color: over25Pred?.prediction === 'Oui' ? 'var(--at-lav)' : 'var(--at-text-2)' }}>
                {over25Pred ? (over25Pred.prediction === 'Oui' ? t.predictions.bttsYes : t.predictions.bttsNo) : <MissingMarketVipLink locale={lang} market="Over 2.5" />}
              </div>
            </div>
          </div>

          {hasGeminiPick && (
            <p className="text-[11px] text-cendre mt-2 text-center">
              {observedMatchCountLabel(match.matchCountHome, match.matchCountAway, lang)}
            </p>
          )}
        </div>
        <VipMarketTeaser locale={lang} />
        {/* Expandable analysis section */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-edge space-y-3">
                <ExtendedMarketPanel data={match.aiExtendedMarkets} home={home} away={away} lang={lang} />
                {/* Enrichissement — libellé humain */}
                {hasLocalizedDetails && (
                  <div className="bg-[#2F7DFF]/5 rounded-lg p-3 border border-[#2F7DFF]/20">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2F7DFF" strokeWidth="2">
                          <path d="M12 2L2 7l10 5 10-5-10-5z" />
                          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                        <span className="text-xs uppercase tracking-widest font-semibold text-[#4A90FF]">{lang === 'en' ? 'Match analysis' : lang === 'ar' ? 'تحليل المباراة' : 'Analyse du match'}</span>
                      </div>
                    </div>

                    {vKeyFact && (
                      <p className="text-sm text-[#F2F6FA] font-semibold mb-2"><PremiumIcon name="chart" size={14} /> {vKeyFact}</p>
                    )}

                    {/* Forme récente des deux équipes */}
                    {vFormSummary && (
                      <div className="rounded-lg p-2.5 mb-2 border border-white/5" style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                        <div className="text-[10px] uppercase tracking-widest text-cendre mb-1">{lang === 'en' ? 'Recent form' : lang === 'ar' ? 'الفورمة الأخيرة' : 'Forme récente (5 derniers matchs)'}</div>
                        <p className="text-[12px] text-[#C8D2DC] leading-relaxed"><PremiumIcon name="trend" size={14} /> {vFormSummary}</p>
                      </div>
                    )}

                    {/* Cotes réelles du marché (sans clé API — ESPN/bookmaker) */}
                    {match.odds && (match.odds.home || match.odds.away) && (
                      <div className="rounded-lg p-2.5 mb-2 border border-[#2F7DFF]/15" style={{ backgroundColor: 'rgba(47,125,255,0.06)' }}>
                        <div className="text-[10px] uppercase tracking-widest text-cendre mb-1.5">
                          {lang === 'en' ? 'Market odds' : lang === 'ar' ? 'أودز السوق' : 'Cotes marché'}{match.odds.provider ? ` · ${match.odds.provider}` : ''}
                        </div>
                        <div className="flex items-center gap-2 text-center">
                          <div className="flex-1 rounded p-1" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
                            <div className="text-[9px] uppercase text-cendre">1</div>
                            <div className="text-[13px] font-bold text-[#F2F6FA] font-mono">{match.odds.home ?? '—'}</div>
                          </div>
                          <div className="flex-1 rounded p-1" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
                            <div className="text-[9px] uppercase text-cendre">N</div>
                            <div className="text-[13px] font-bold text-[#F2F6FA] font-mono">{match.odds.draw ?? '—'}</div>
                          </div>
                          <div className="flex-1 rounded p-1" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
                            <div className="text-[9px] uppercase text-cendre">2</div>
                            <div className="text-[13px] font-bold text-[#F2F6FA] font-mono">{match.odds.away ?? '—'}</div>
                          </div>
                          {match.odds.over25 && (
                            <div className="flex-1 rounded p-1" style={{ backgroundColor: 'var(--at-lav-soft)' }}>
                              <div className="text-[9px] uppercase text-cendre">O2.5</div>
                              <div className="text-[13px] font-bold text-[var(--at-text-1)] font-mono">{match.odds.over25}</div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {vAnalysis && (
                      <p className="text-[13px] text-[#9DABBB] leading-relaxed mb-2">{vAnalysis}</p>
                    )}

                    {/* Lecture des cotes par l'IA */}
                    {vOddsInsight && (
                      <p className="text-[12px] text-[#8FA3B8] leading-relaxed mb-1.5"><PremiumIcon name="money" size={14} /> {vOddsInsight}</p>
                    )}

                    {/* Disponibilités / absents */}
                    {vAbsences && (
                      <p className="text-[12px] text-[#8FA3B8] leading-relaxed"><PremiumIcon name="bandage" size={14} /> {vAbsences}</p>
                    )}
                    {(lang === 'en' ? match.aiReasonsEn : match.aiReasons)?.length ? (
                      <div className="rounded-lg border border-white/5 bg-white/[0.025] p-3">
                        <h4 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-cendre">{lang === 'en' ? 'Why this pick?' : lang === 'ar' ? 'لماذا هذا الاختيار؟' : 'Pourquoi cette sélection ?'}</h4>
                        <ul className="space-y-2">
                          {(lang === 'en' ? match.aiReasonsEn : match.aiReasons)?.map((reason, reasonIndex) => <li key={reasonIndex} className="flex gap-2 text-xs leading-relaxed text-[#C8D2DC]"><span className="text-[var(--at-lav-bright)]">•</span><span>{reason}</span></li>)}
                        </ul>
                      </div>
                    ) : null}
                    {(match.formHome || match.formAway) && (
                      <div className="grid grid-cols-2 gap-2">
                        {([['home', match.formHome], ['away', match.formAway]] as const).map(([side, form]) => form && (
                          <div key={side} className="rounded-lg border border-white/5 bg-white/[0.025] p-3">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-cendre">{side === 'home' ? home : away}</p>
                            <p className="mt-1 text-sm font-bold text-papier">{form.goalsFor ?? '—'} <span className="text-cendre">GF</span> · {form.goalsAgainst ?? '—'} <span className="text-cendre">GA</span></p>
                            {typeof form.bttsRate === 'number' && <p className="mt-1 text-[11px] text-cendre">BTTS {Math.round(form.bttsRate * 100)}%</p>}
                            {typeof form.over25Rate === 'number' && <p className="text-[11px] text-cendre">Over 2.5 {Math.round(form.over25Rate * 100)}%</p>}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {!hasLocalizedDetails && hasSourceDetails && (
                  <p className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-[#C8D2DC]">
                    {lang === 'en' ? 'Match analysis text is not available in English for this fixture yet.' : lang === 'ar' ? 'تحليل المباراة غير متاح بهذه اللغة حالياً.' : 'Le texte d’analyse n’est pas disponible pour ce match.'}
                  </p>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer toggle — CTA contextualisé avec noms d'équipes */}
        <div className="prediction-match-card__footer flex items-stretch gap-2 mt-3 pt-3 border-t border-edge">
          <button
            onClick={() => {
              const opening = !expanded
              setExpanded(e => !e)
              if (opening) {
                trackAffiliateAction('platform', 'prediction_view', `card-expand:${window.location.pathname}`, {
                  match: match.match,
                  market: 'BTTS',
                  lang,
                })
              }
            }}
            className="flex-1 flex items-center justify-center gap-1.5 text-[13px] text-cendre hover:text-success transition-colors"
            aria-expanded={expanded}
            aria-label={expanded ? (lang === 'en' ? `Show less analysis for ${home} – ${away}` : lang === 'ar' ? `عرض تحليل أقل لـ ${home} – ${away}` : `Voir moins d'analyse pour ${home} – ${away}`) : (lang === 'en' ? `View analysis for ${home} – ${away}` : lang === 'ar' ? `عرض التحليل ${home} – ${away}` : `Voir l'analyse ${home} – ${away}`)}
          >
            {expanded ? (
              <>{t.predictions.analysis} <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="18 15 12 9 6 15" /></svg></>
            ) : (
              <>{lang === 'en' ? 'View full analysis' : lang === 'ar' ? 'عرض التحليل الكامل' : 'Voir toute l’analyse'} <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9" /></svg></>
            )}
          </button>
          {/* Lien vers la page d'analyse détaillée du match (tunnel PRÉDICTION → ANALYSE) */}
          {matchHref && (
            <a
              href={matchHref}
              className="flex items-center gap-1 px-3 text-[11px] font-semibold text-[var(--at-accent)] hover:text-[var(--at-accent-bright)] transition-colors whitespace-nowrap"
              aria-label={lang === 'en' ? `Detailed analysis ${home} – ${away}` : lang === 'ar' ? `تحليل مفصل ${home} – ${away}` : `Analyse détaillée ${home} – ${away}`}
            >
              {t.predictions.matchPage || 'Match'} <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 6 15 12 9 18" /></svg>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Main Component ─────────────────────────────────────────────────────
export default function FreePredictions({ initialLocale, dayOffset = 0, marketFilter = 'all', presentation = 'default', legacyCard = false, initialSeedFeed }: { initialLocale?: Locale; dayOffset?: number; marketFilter?: PredictionMarketFilter; presentation?: 'default' | 'editorial'; legacyCard?: boolean; initialSeedFeed?: PublicFeedPayload } = {}) {
  const [ref, isVisible] = useScrollAnimation()
  const { lang: detectedLang } = useLanguage()
  const lang = initialLocale ?? detectedLang
  const [activeDayOffset, setActiveDayOffset] = useState(dayOffset)
  const [nowTs, setNowTs] = useState<number>(() => seedNow(initialSeedFeed).getTime())
  const dayFilterLabels = [0, 1, 2, 3, 4, 5, 6].map(offset => formatCompactDayOffsetLabel(lang, offset, new Date(nowTs)))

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
        : activeDayOffset === 1
          ? lang === 'en' ? "Tomorrow's picks" : lang === 'ar' ? 'اختيارات الغد' : 'Sélections de demain'
          : activeDayOffset === 2
            ? lang === 'en' ? "Day after tomorrow's picks" : lang === 'ar' ? 'اختيارات بعد غد' : 'Sélections d’après-demain'
            : lang === 'en' ? "Today's picks" : lang === 'ar' ? 'اختيارات اليوم' : 'Sélections du jour'
  const intelligenceSubtitle = marketFilter === 'combined'
    ? lang === 'en' ? 'Only matches with a validated pick for both markets.' : lang === 'ar' ? 'تظهر فقط المباريات التي لديها اختيار موثّق في السوقين.' : 'Uniquement les matchs avec des sélections validées sur les deux marchés.'
    : marketFilter === 'btts'
      ? lang === 'en' ? 'Upcoming BTTS picks that passed the public validation checks.' : lang === 'ar' ? 'اختيارات BTTS القادمة بعد اجتياز ضوابط التحقق.' : 'Picks BTTS à venir, vérifiés avant publication.'
      : marketFilter === 'over25'
        ? lang === 'en' ? 'Upcoming Over 2.5 picks that passed the public validation checks.' : lang === 'ar' ? 'اختيارات Over 2.5 القادمة بعد اجتياز ضوابط التحقق.' : 'Picks Over 2,5 à venir, vérifiés avant publication.'
        : lang === 'en' ? 'Public picks and match analysis; no future outcome is guaranteed.' : lang === 'ar' ? 'الاختيارات العامة وتحليل المباريات؛ لا توجد نتيجة مستقبلية مضمونة.' : 'Sélections publiques et analyses de matchs ; aucun résultat futur n’est garanti.'
  const fixturesTitle = lang === 'en' ? 'Schedule — fixtures without a pick' : lang === 'ar' ? 'الجدول — مباريات بلا توقع' : 'Calendrier — matchs sans pronostic'
  const fixturesNote = lang === 'en' ? 'These are scheduled matches only; no prediction is available.' : lang === 'ar' ? 'هذه مباريات مجدولة فقط؛ لا يوجد توقع متاح.' : 'Ce sont des rencontres programmées : aucun pronostic n’est disponible.'
  // Seed build-time : la graine projetée arrive des pages serveur (props) — le
  // HTML statique contient les mêmes matchs/JSON-LD qu'avant, sans JSON dans le
  // bundle. Le fetch client rafraîchit ensuite avec le flux compact live.
  const [matches, setMatches] = useState<MatchData[]>(() => seedMatchesFromFeed(initialSeedFeed, activeDayOffset))
  const [fixtures, setFixtures] = useState<FixtureData[]>(() => seedFixturesFromFeed(initialSeedFeed, activeDayOffset))
  const [loading, setLoading] = useState(() => seedMatchesFromFeed(initialSeedFeed, activeDayOffset).length === 0)
  const filteredMatches = useMemo(() => filterPredictionsByMarket(matches, marketFilter), [matches, marketFilter])
  const selectedDateForLevels = getDakarDateOffset(activeDayOffset, new Date(nowTs))
  const [levelFilter, setLevelFilter] = useState<'all' | 'validated' | FixtureLevel>('all')
  const [leagueFilter, setLeagueFilter] = useState('')
  const [search, setSearch] = useState('')
  const levelCopy = matchLevelCopy(lang)
  const dayFixtures = fixtures.filter(fixture => !selectedDateForLevels || fixture.date === selectedDateForLevels)
  const analysableCount = dayFixtures.filter(fixture => fixture.level === 'analysable').length
  const calendarCount = dayFixtures.filter(fixture => fixture.level === 'calendar').length
  const leagueOptions = Array.from(new Set([...filteredMatches.map(m => m.league), ...dayFixtures.map(fixture => fixture.league)])).sort((a, b) => a.localeCompare(b))
  const matchesSearch = (home: string, away: string, league: string) => {
    if (leagueFilter && league !== leagueFilter) return false
    const q = search.trim().toLowerCase()
    return !q || `${home} ${away} ${league}`.toLowerCase().includes(q)
  }
  const visibleFixtures = dayFixtures.filter(fixture =>
    (levelFilter === 'all' || fixture.level === levelFilter) && matchesSearch(fixture.home, fixture.away, fixture.league))
  const analysableFixtures = visibleFixtures.filter(fixture => fixture.level === 'analysable')
  const calendarFixtures = visibleFixtures.filter(fixture => fixture.level === 'calendar')
  const showValidated = levelFilter === 'all' || levelFilter === 'validated'
  const singleMarketToday = marketFilter === 'combined' && selectedDateForLevels
    ? matches.filter(m => m.date === selectedDateForLevels && m.predictions.length === 1)
    : []
  const combinedToday = marketFilter === 'combined' && selectedDateForLevels
    ? filteredMatches.filter(m => m.date === selectedDateForLevels)
    : []
  const selectedDate = getDakarDateOffset(activeDayOffset, new Date(nowTs))
  const showsOnlyLaterMatches = !loading && filteredMatches.length > 0 && !!selectedDate && filteredMatches.every(match => match.date > selectedDate)
  const laterMatchesNotice = lang === 'en'
    ? 'No validated match for the selected day yet — showing the next validated matches.'
    : lang === 'ar'
      ? 'لا توجد مباراة موثّقة لليوم المحدد بعد — نعرض المباريات الموثّقة التالية.'
      : 'Aucun match validé pour le jour sélectionné pour le moment — prochains matchs validés affichés.'

  useEffect(() => {
    // LOT 3 : flux compact par usage (projection publique du même flux, ~2× plus
    // léger et précompressé) — aucune donnée ni sélection modifiée.
    fetch('/predictions-day-feed.json')
      .then(r => r.json())
      .then(data => {
        const next = parseMatchesPayload(data as PublicFeedPayload, new Date(), activeDayOffset)
        setMatches(next)
        setFixtures(parseFixturesPayload(data as PublicFeedPayload, new Date(), activeDayOffset))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [activeDayOffset])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setNowTs(Date.now()))
    const timer = window.setInterval(() => setNowTs(Date.now()), 60_000)
    return () => { window.cancelAnimationFrame(frame); window.clearInterval(timer) }
  }, [])

  const stats = useMemo(() => ({
    total: filteredMatches.length,
    btts: filteredMatches.filter(m => m.predictions.some(p => p.type === 'BTTS')).length,
    o25: filteredMatches.filter(m => m.predictions.some(p => p.type.includes('Over'))).length,
    live: filteredMatches.filter(m => getMatchStatus(m.date, m.time, new Date(nowTs)) === 'live').length,
  }), [filteredMatches, nowTs])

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

        {showsOnlyLaterMatches && <p role="status" className="mb-3 text-xs font-semibold text-[#C8D2DC]">{laterMatchesNotice}</p>}
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={lang === 'en' ? 'Prediction date' : lang === 'ar' ? 'تاريخ التوقعات' : 'Date des pronostics'}>
          {dayFilterLabels.map((label, offset) => <button key={offset} type="button" onClick={() => setActiveDayOffset(offset)} aria-pressed={activeDayOffset === offset} className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${activeDayOffset === offset ? 'border-[#8EBBFF] bg-[#DCEBFF] text-[#08111B]' : 'border-white/15 bg-white/[0.04] text-[#C8D2DC] hover:border-white/30'}`}>{label}</button>)}
        </div>
        <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label={levelCopy.validated}>
          {([
            ['all', levelCopy.all, filteredMatches.length + analysableCount + calendarCount],
            ['validated', levelCopy.validated, filteredMatches.length],
            ['analysable', levelCopy.analysable, analysableCount],
            ['calendar', levelCopy.calendar, calendarCount],
          ] as const).map(([value, label, count]) => (
            <button key={value} type="button" onClick={() => setLevelFilter(value)} aria-pressed={levelFilter === value} className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${levelFilter === value ? 'border-[#8EBBFF] bg-[#DCEBFF] text-[#08111B]' : 'border-white/15 bg-white/[0.04] text-[#C8D2DC] hover:border-white/30'}`}>{label} · {count}</button>
          ))}
          <select aria-label={levelCopy.allLeagues} value={leagueFilter} onChange={event => setLeagueFilter(event.target.value)} className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-[#C8D2DC]" style={{ maxWidth: 180 }}>
            <option value="">{levelCopy.allLeagues}</option>
            {leagueOptions.map(league => <option key={league} value={league}>{league}</option>)}
          </select>
          <input type="search" aria-label={levelCopy.searchPlaceholder} placeholder={levelCopy.searchPlaceholder} value={search} onChange={event => setSearch(event.target.value)} className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-[#C8D2DC]" style={{ minWidth: 140, flex: '1 1 140px' }} />
        </div>

        {/* Cartes de matchs réels du jour */}
        {!showValidated ? null : loading ? (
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
              <PredictionCard key={`${m.match}-${m.date}-${m.time}`} match={m} index={i} initialLocale={lang} editorial={presentation === 'editorial'} legacyCard={legacyCard} nowTs={nowTs} />
            ))}
          </div>
        )}

        {showValidated && marketFilter === 'combined' && combinedToday.length === 0 && singleMarketToday.length > 0 && (
          <section className="mt-8" aria-labelledby="single-market-heading">
            <div className="mb-3">
              <h3 id="single-market-heading" className="text-lg font-bold text-papier">{lang === 'en' ? 'One validated market today' : lang === 'ar' ? 'سوق واحد موثّق اليوم' : 'Un seul marché validé aujourd’hui'} · {singleMarketToday.length}</h3>
              <p className="mt-1 text-xs leading-relaxed text-cendre">{lang === 'en' ? 'No combined BTTS + Over 2.5 pick today; these matches have one validated market only.' : lang === 'ar' ? 'لا يوجد اختيار مدمج اليوم؛ لهذه المباريات سوق واحد موثّق فقط.' : 'Aucun combiné BTTS + Over 2,5 aujourd’hui ; ces matchs n’ont qu’un seul marché validé.'}</p>
            </div>
            <div className={`grid gap-4 ${presentation === 'editorial' ? 'lg:grid-cols-2' : 'md:grid-cols-2'}`}>
              {singleMarketToday.map((m, i) => (
                <PredictionCard key={`single-${m.match}-${m.date}-${m.time}`} match={m} index={i} initialLocale={lang} editorial={presentation === 'editorial'} legacyCard={legacyCard} nowTs={nowTs} />
              ))}
            </div>
          </section>
        )}

        {([
          ['analysable', levelCopy.analysable, levelCopy.analysableReason, analysableFixtures],
          ['calendar', levelCopy.calendar, levelCopy.calendarReason, calendarFixtures],
        ] as const).map(([level, title, reason, fixtures]) => fixtures.length > 0 && (
          <section key={level} className="mt-8" aria-labelledby={`calendar-fixtures-${level}-heading`}>
            <div className="mb-3">
              <h3 id={`calendar-fixtures-${level}-heading`} className="text-lg font-bold text-papier">{title} · {fixtures.length}</h3>
              <p className="mt-1 text-xs leading-relaxed text-cendre">{reason}</p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {fixtures.map(fixture => (
                <li key={`${fixture.date}|${fixture.league}|${fixture.home}|${fixture.away}`} className="flex items-center justify-between gap-3 rounded-xl border border-edge bg-dark-900 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-papier">{fixture.home} <span className="text-cendre">vs</span> {fixture.away}</p>
                    <p className="mt-1 truncate text-[11px] uppercase tracking-wide text-cendre">{fixture.league}</p>
                    <p className="mt-1 text-[11px] text-cendre">{reason}</p>
                  </div>
                  <time dateTime={fixture.time ? `${fixture.date}T${fixture.time}` : fixture.date} className="shrink-0 text-right text-xs text-cendre">
                    {formatDateShort(fixture.date, lang, new Date(nowTs))}{fixture.time ? ` · ${fixture.time}` : ''}
                  </time>
                </li>
              ))}
            </ul>
          </section>
        ))}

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
