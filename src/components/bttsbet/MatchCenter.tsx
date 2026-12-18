'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import { generateMatchSlug } from '@/lib/match-slug'
import { getDakarDateString, getDakarDayDiff, getDakarMatchStatus, isDakarKickoffUpcomingOrUnscheduled } from '@/lib/dakar-date'
import BookmakerCardLinks from './BookmakerCardLinks'
import { getGeminiPicks } from '@/lib/gemini-predictions'
import { groupGeminiItemsByDakarDay, prioritizeMatchCenterItems, selectUpcomingGeminiItems } from '@/lib/match-center-window'
import { resolveMatchPageLogos } from '@/lib/matchPageLogos'
import { resolveTeamLogoSrc } from '@/lib/teamLogoOverrides'
import ConceptCMatchCard from './ConceptCMatchCard'
import type { BttsTodayMatchData, BttsTodayExtendedMarkets } from '@/lib/btts-today-dashboard-data'
import type { GeminiPrediction } from '@/lib/gemini-predictions'
// useLayoutEffect isomorphe (évite le warning SSR React)
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/**
 * MatchCenter — pronostics Gemini publics uniquement.
 *
 * 100% données réelles :
 *  - predictions.json  → picks futurs validés par Gemini
 *  - win-history.json   → jointure sur matchs terminés (score final, gagné/perdu)
 *
 * Les picks sont chronologiques; les matchs du jour sont priorisés par compétition.
 * Les fixtures sans pick Gemini, abstentions, dates passées, doublons et lignes
 * non validées sont exclus. Aucun badge « sûr »/« immanquable » ;
 * les pronostics perdants ne sont jamais cachés.
 * Squelettes de chargement, état vide professionnel, colonnes empilées <768px.
 */

interface MarketPick {
  type: string
  market?: 'BTTS' | 'O2.5'
  prediction: string
  confidence?: number
  proba?: number
}

interface FeedItem {
  match: string
  home: string
  away: string
  league: string
  date: string
  time: string
  homeLogo?: string
  awayLogo?: string
  formBTTS?: number
  odds?: { provider?: string; home?: number | null; draw?: number | null; away?: number | null; over25?: number | null; under25?: number | null } | null
  predictions?: MarketPick[]
  aiExtendedMarkets?: BttsTodayExtendedMarkets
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
  type?: string
  prediction?: string
  ai_source?: string
  ai_abstain?: boolean
  formHome?: { last5String?: string }
  formAway?: { last5String?: string }
}

interface HistoryRecord {
  date: string
  match: string
  market: string
  status: string
  finalScore?: string
}

const hasFinalResult = (record?: HistoryRecord) =>
  Boolean(record?.finalScore || record?.status === 'WON' || record?.status === 'LOST')

function formatCardDate(dateStr: string, lang: Locale): string {
  try {
    const loc = lang === 'en' ? 'en-GB' : lang === 'ar' ? 'ar' : 'fr-FR'
    const d = new Date(dateStr + 'T12:00:00Z')
    return new Intl.DateTimeFormat(loc, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Dakar' }).format(d)
  } catch { return dateStr }
}

export default function MatchCenter({ initialLocale, initialFeed }: { initialLocale?: Locale; initialFeed?: { date?: string | null; lastUpdated?: string | null; nowTs?: number; free?: Array<Record<string, unknown>> } } = {}) {
  const { lang: detectedLang } = useLanguage()
  const lang = initialLocale ?? detectedLang
  const t = translationsFor(lang)

  // LOT 3 (C4) : graine serveur (accueil FR/EN) — les cartes du jour sont
  // rendues dès l'hydratation, sans attendre le réseau. Le fetch reste le
  // rafraîchissement, jamais la première peinture.
  const normalizeFeedItems = (rows: Array<Record<string, unknown>>): FeedItem[] =>
    rows.map(item => ({
      ...item,
      predictions: getGeminiPicks(item),
    })) as FeedItem[]

  const [items, setItems] = useState<FeedItem[]>(() => normalizeFeedItems(initialFeed?.free ?? []))
  const [results, setResults] = useState<Map<string, HistoryRecord>>(new Map())
  const [loading, setLoading] = useState(() => (initialFeed?.free?.length ?? 0) === 0)
  const [dataDate, setDataDate] = useState(() => (initialFeed?.lastUpdated ? String(initialFeed.lastUpdated).slice(0, 10) : ''))
  const [selectedDayOffset, setSelectedDayOffset] = useState<number | 'all'>('all')
  // L'horodatage de build est transmis avec la graine SSR : serveur et première
  // hydratation appliquent exactement la même fenêtre Dakar, sans état « 1970 ».
  const initialNowTs = initialFeed?.nowTs ?? 0
  const [nowTs, setNowTs] = useState<number>(initialNowTs)
  const dakarToday = getDakarDateString(initialNowTs ? new Date(nowTs) : new Date())
  const gridRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let cancelled = false

    // Le flux public et l'historique sont indépendants : l'historique ne doit
    // jamais retarder la première liste de pronostics ni son rafraîchissement.
    fetch('/predictions.json')
      .then(response => (response.ok ? response.json() : null))
      .then(pred => {
        if (cancelled) return
        if (!pred || (!Array.isArray(pred.free) && !Array.isArray(pred.predictions))) {
          setLoading(false)
          return
        }
        const raw: FeedItem[] = [
          ...(Array.isArray(pred.free) ? pred.free : []),
          ...(Array.isArray(pred.predictions) ? pred.predictions : []),
        ]
        const normalizedItems: FeedItem[] = raw.map(item => ({
          ...item,
          predictions: getGeminiPicks(item),
        }))
        setItems(normalizedItems)
        if (pred.lastUpdated) setDataDate(String(pred.lastUpdated).slice(0, 10))
        setLoading(false)
      })
      .catch(() => {
        if (!cancelled) setLoading(false)
      })

    fetch('/win-history.json')
      .then(response => (response.ok ? response.json() : null))
      .then(hist => {
        if (cancelled || !hist) return
        const map = new Map<string, HistoryRecord>()
        const recs: HistoryRecord[] = hist.geminiOnly === true ? hist.history || [] : []
        for (const rec of recs) map.set(`${rec.match}|${rec.date}`, rec)
        setResults(map)
      })
      .catch(() => {
        // L'historique est complémentaire : son indisponibilité ne bloque pas les picks.
      })

    return () => { cancelled = true }
  }, [])

  // Compte à rebours temps réel — cadence 30 s, synchronisée sur l'horloge du navigateur.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setNowTs(Date.now()))
    const id = window.setInterval(() => setNowTs(Date.now()), 30_000)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearInterval(id)
    }
  }, [])

  // Tous les picks Gemini à venir restent visibles; la date Dakar retire les
  // matches expirés au passage du jour local, sans limite de dates futures.
  const filteredPicks = useMemo(() => {
    const validated = selectUpcomingGeminiItems(items, date => getDakarDayDiff(date, new Date(nowTs)))
    return validated.filter(item => (selectedDayOffset === 'all' || getDakarDayDiff(item.date, new Date(nowTs)) === selectedDayOffset) && isDakarKickoffUpcomingOrUnscheduled(item.date, item.time, new Date(nowTs)))
  }, [items, nowTs, selectedDayOffset])
  const filtered = useMemo(() => {
    if (lang !== 'fr' && lang !== 'en') return filteredPicks
    return prioritizeMatchCenterItems(filteredPicks, dakarToday)
  }, [filteredPicks, dakarToday, lang])
  const { today: todayItems, upcoming: upcomingItems } = useMemo(
    () => groupGeminiItemsByDakarDay(filtered, dakarToday),
    [filtered, dakarToday],
  )
  const matchWord = (count: number) => lang === 'en'
    ? count === 1 ? 'match' : 'matches'
    : lang === 'ar'
      ? count === 1 ? 'مباراة' : 'مباريات'
      : count === 1 ? 'match' : 'matchs'
  const matchCountSuffix = filtered.length === 1
    ? lang === 'en' ? 'match shown' : lang === 'ar' ? 'مباراة معروضة' : 'match affiché'
    : t.home2.mcCountSuffix

  // ═══ Révélation 3D au scroll ═══
  // Gate JS (.mc3d) : sans JS les cartes restent visibles (progressive enhancement).
  // Chaque carte entre en scène (opacity + rotateX + translateY, stagger via --d)
  // quand elle entre dans le viewport, puis le délai de transition est retiré
  // pour que le hover 3D reste instantané.
  useIsoLayoutEffect(() => {
    if (loading) return
    const grid = gridRef.current
    if (!grid) return
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.pcv2:not(.is-revealed), .btx-rev:not(.is-revealed)'))
    if (cards.length === 0) return

    let reduced = false
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      /* no-op */
    }
    if (reduced || typeof IntersectionObserver === 'undefined') {
      cards.forEach(c => c.classList.add('is-revealed'))
      return
    }

    // Les pronostics restent visibles dès leur rendu : pas de gate d'opacité au scroll.
    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          el.style.transitionDelay = el.style.getPropertyValue('--d') || '0ms'
          el.classList.add('is-revealed')
          io.unobserve(el)
          const done = (e: TransitionEvent) => {
            if (e.propertyName !== 'transform') return
            el.style.transitionDelay = ''
            el.removeEventListener('transitionend', done)
          }
          el.addEventListener('transitionend', done)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    cards.forEach(c => {
      if (!c.classList.contains('is-revealed')) io.observe(c)
    })
    return () => io.disconnect()
  }, [loading, filtered])

  return (
    <section id="matchs" className="hp-section" style={{ scrollMarginTop: '72px' }}>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* En-tête de section */}
        <div className="hp-sect-head">
          <div>
            <p className="hp-eyebrow">{t.home2.mcEyebrow}</p>
            <h2 className="hp-sect-title">
              {lang === 'en' ? 'Today’s picks and upcoming matches' : lang === 'ar' ? 'توقعات اليوم والمباريات القادمة' : 'Pronostics du jour et matchs à venir'}
            </h2>
          </div>
          <div className="hp-sect-meta">
            <span className="hp-counter" role="status">
              <strong>{loading ? '…' : filtered.length}</strong> {matchCountSuffix}
            </span>
            {dataDate && (
              <span className="hp-data-date">{t.home2.mcUpdated} {formatCardDate(dataDate, lang)}</span>
            )}
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={lang === 'fr' ? 'Date des pronostics' : lang === 'ar' ? 'تاريخ التوقعات' : 'Prediction date'}>
          {(['all', 0, 1, 2] as const).map(offset => <button key={offset} type="button" onClick={() => setSelectedDayOffset(offset)} aria-pressed={selectedDayOffset === offset} className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${selectedDayOffset === offset ? 'border-[#8EBBFF] bg-[#DCEBFF] text-[#08111B]' : 'border-white/15 bg-white/[0.04] text-[#C8D2DC] hover:border-white/30'}`}>{offset === 'all' ? (lang === 'fr' ? 'Tous les prochains' : lang === 'ar' ? 'كل التوقعات القادمة' : 'All upcoming') : lang === 'fr' ? ["Aujourd'hui", 'Demain', 'Après-demain'][offset] : lang === 'en' ? ['Today', 'Tomorrow', 'Day after tomorrow'][offset] : ['اليوم', 'غداً', 'بعد غد'][offset]}</button>)}
        </div>

        {/* Contenu */}
        {loading ? (
          <div className="hp-mc-grid" aria-hidden="true" ref={loading ? gridRef : undefined}>
            {[1, 2, 3, 4].map(i => <div key={i} className="pcv2-skel" aria-hidden="true" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="hp-empty">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <p className="hp-empty__title">{t.home2.mcEmptyTitle}</p>
            <p className="hp-empty__text">{t.home2.mcEmptyText}</p>
            <a href={localizedPath('/historique', lang)} className="hp-btn-ghost hp-btn-ghost--sm" data-cta="mc-empty-archives">
              {t.home2.mcEmptyCta}
            </a>
          </div>
        ) : (
          <div className="hp-mc-grid" ref={filtered.length > 0 ? gridRef : undefined}>
            {todayItems.length > 0 && (
              <h3 data-match-group="today" className="hp-mc-group">
                <span className="hp-mc-group__marker" aria-hidden="true" />
                <span className="hp-mc-group__title">
                  {lang === 'en' ? 'Today' : lang === 'ar' ? 'اليوم' : 'Aujourd’hui'}
                </span>
                <span className="hp-mc-group__count">
                  {todayItems.length} {matchWord(todayItems.length)}
                </span>
              </h3>
            )}
            {todayItems.map((m, i) => (
              <MatchCard key={`${m.match}-${m.date}-${m.time}`} m={m} lang={lang} results={results} nowTs={nowTs} />
            ))}
            {upcomingItems.length > 0 && (
              <h3 data-match-group="upcoming" className="hp-mc-group">
                <span className="hp-mc-group__marker" aria-hidden="true" />
                <span className="hp-mc-group__title">
                  {lang === 'en' ? 'Upcoming' : lang === 'ar' ? 'قادمة' : 'À venir'}
                </span>
                <span className="hp-mc-group__count">
                  {upcomingItems.length} {matchWord(upcomingItems.length)}
                </span>
              </h3>
            )}
            {upcomingItems.map((m, i) => (
              <MatchCard key={`${m.match}-${m.date}-${m.time}`} m={m} lang={lang} results={results} nowTs={nowTs} />
            ))}
          </div>
        )}
        <div className="mt-6" aria-label={lang === 'fr' ? 'Partenaires' : lang === 'en' ? 'Partners' : 'الشركاء'}>
          <BookmakerCardLinks locale={lang} placement="match-center-partner-rail" compact />
        </div>
      </div>
    </section>
  )
}

// ─── Carte de match universelle Concept C ────────────────────────────────
function MatchCard({ m, lang, results, nowTs }: {
  m: FeedItem
  lang: Locale
  results: Map<string, HistoryRecord>
  nowTs: number
}) {
  const t = translationsFor(lang)
  const record = results.get(`${m.match}|${m.date}`)
  const isFinished = hasFinalResult(record)
  const hasResult = Boolean(record?.finalScore)
  const won = record?.status === 'WON'
  const lost = record?.status === 'LOST'
  const resultBadge = isFinished ? {
    status: (won ? 'won' : lost ? 'lost' : 'verifying') as 'won' | 'lost' | 'verifying',
    label: won ? t.home2.mcWon : lost ? t.home2.mcLost : t.home2.mcVerifying,
    score: hasResult ? record?.finalScore : undefined,
  } : undefined
  const matchStatus = getDakarMatchStatus(m.date, m.time, new Date(nowTs))
  const cardStatus: 'scheduled' | 'live' | 'finished' = isFinished
    ? 'finished'
    : matchStatus === 'live' ? 'live' : 'scheduled'
  const matchSlug = m.home && m.away && m.date ? generateMatchSlug(m.home, m.away, m.date) : ''
  const resolvedLogos = resolveMatchPageLogos(matchSlug, m)
  const homeLogo = resolveTeamLogoSrc(resolvedLogos?.homeLogo ?? m.homeLogo)
  const awayLogo = resolveTeamLogoSrc(resolvedLogos?.awayLogo ?? m.awayLogo)
  const aiPicks: GeminiPrediction[] = (Array.isArray(m.predictions) ? m.predictions : [])
    .slice(0, 3)
    .flatMap(p => {
      const typeUp = (p.type || '').toUpperCase()
      const isBtts = p.market === 'BTTS' || typeUp.includes('BTTS') || typeUp.includes('BOTH')
      const isOver = p.market === 'O2.5' || typeUp.includes('OVER') || typeUp.includes('2.5')
      if ((!isBtts && !isOver) || (p.prediction !== 'Oui' && p.prediction !== 'Non')) return []
      if (typeof p.proba !== 'number' || !Number.isFinite(p.proba) || p.proba < 0 || p.proba > 1) return []
      return [{
        type: isBtts ? 'BTTS' : 'Over 2.5',
        market: isBtts ? 'BTTS' as const : 'O2.5' as const,
        prediction: p.prediction as 'Oui' | 'Non',
        proba: p.proba,
        ...(record?.status ? { status: record.status } : {}),
        ...(record?.finalScore ? { finalScore: record.finalScore } : {}),
      }]
    })
  const cardData: BttsTodayMatchData = {
    key: `${m.date}|${m.time}|${m.league}|${m.home}|${m.away}`,
    home: m.home,
    away: m.away,
    league: m.league,
    date: m.date,
    time: m.time || '--:--',
    homeLogo,
    awayLogo,
    aiPicks,
    odds: m.odds ?? null,
    aiExtendedMarkets: m.aiExtendedMarkets,
    dataSource: m.dataSource,
    matchCountHome: m.matchCountHome,
    matchCountAway: m.matchCountAway,
    aiKeyFact: m.ai_key_fact,
    aiAnalysis: m.ai_analysis,
    aiFormSummary: m.ai_form_summary,
    aiAbsences: m.ai_absences,
    aiOddsInsight: m.ai_odds_insight,
    aiKeyFactEn: m.ai_key_fact_en,
    aiAnalysisEn: m.ai_analysis_en,
    aiFormSummaryEn: m.ai_form_summary_en,
    aiAbsencesEn: m.ai_absences_en,
    aiOddsInsightEn: m.ai_odds_insight_en,
    homeForm: m.formHome?.last5String || undefined,
    awayForm: m.formAway?.last5String || undefined,
  }
  return (
    <ConceptCMatchCard
      match={cardData}
      index={0}
      status={cardStatus}
      lang={lang}
      labelsOverride={lang === 'fr' ? {
        analyse: 'Analyse et données',
        matchSheet: 'Fiche du match',
        soon: 'À venir',
        live: 'En direct',
        done: 'Terminé',
        yes: 'Oui',
        no: 'Non',
        extraMarketsAria: 'Marchés complémentaires du match',
        probabilityLabel: 'probabilité estimée',
      } : lang === 'en' ? {
        analyse: 'Analysis & data',
        matchSheet: 'Match details',
        soon: 'Upcoming',
        live: 'Live',
        done: 'Finished',
        yes: 'Yes',
        no: 'No',
        extraMarketsAria: 'Additional match markets',
        probabilityLabel: 'estimated probability',
      } : undefined}
      marketNamesOverride={lang === 'fr' ? {
        BTTS: 'BTTS — Les deux équipes marquent',
        'O2.5': 'Over 2.5 buts',
      } : lang === 'en' ? {
        BTTS: 'BTTS — Both teams to score',
        'O2.5': 'Over 2.5 goals',
      } : undefined}
      marketAriaNamesOverride={lang === 'fr' ? {
        BTTS: 'BTTS — Les deux équipes marquent',
        'O2.5': 'Over 2.5 buts',
      } : lang === 'en' ? {
        BTTS: 'BTTS — Both teams to score',
        'O2.5': 'Over 2.5 goals',
      } : undefined}
      includeExtraMarketIcons={lang === 'ar'}
      oddsHeadingOverride={lang === 'en' ? 'Odds' : lang === 'fr' ? 'Cotes' : undefined}
      primaryMarket={aiPicks[0]?.market}
      resultBadgeOverride={resultBadge}
      dimmed={isFinished}
      showMissingMarketLink={false}
      dataAttributes={{ 'data-match': m.match, 'data-match-date': m.date, 'data-match-league': m.league }}
    />
  )
}
