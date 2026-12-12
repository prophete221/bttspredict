'use client'

/**
 * BttsTodayDashboard — premium predictions dashboard for /btts/predictions/today
 *
 * Dashboard public mobile-first : marchés Gemini validés, filtres explicites,
 * cartes compactes et reveal progressif respectant reduced-motion.
 * Motion design 100% CSS/IO — reduced-motion : tout est désactivé et visible.
 * NOT a blog article.
 *
 * Data sources (read-only):
 *   - public/predictions.json (validated Gemini picks and fixture context)
 *
 * Current picks are read only from rows tagged as Gemini; empirical form data
 * remains context and is never turned into a frontend selection.
 * Fields consumed:
 *   match, league, date, time, homeLogo, awayLogo,
 *   home, away,
 *   bttsProb, over25Prob,                  ← validated Gemini market probabilities (0..1)
 *   dataSource,                            ← source label for match context
 *   matchCountHome, matchCountAway,        ← descriptive counts of observed matches per team
 *   ai_key_fact, ai_analysis               ← Gemini short text
 */

import { useEffect, useMemo, useRef, useState, type ReactNode, Children, isValidElement, cloneElement } from 'react'
import { trackAffiliateAction } from '@/lib/affiliateTracking'
import Link from 'next/link'
import { generateMatchSlug } from '@/lib/match-slug'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import { getDakarDateString, getDakarMatchStatus, getDakarDayDiff, parseDakarDateTime } from '@/lib/dakar-date'
import { buildBttsTodayDashboardData, type BttsTodayDashboardData, type BttsTodayMatchData as MatchData, type BttsTodayScheduleFixture as ScheduleFixture } from '@/lib/btts-today-dashboard-data'
import { summarizeVisibleBttsPredictions } from '@/lib/btts-today-dashboard-stats'
import { selectLocalizedAnalysis } from '@/lib/localized-analysis'
import BookmakerCardLinks from './BookmakerCardLinks'
import ShareAnalysisButton from './ShareAnalysisButton'
import PredictionCardV2 from './PredictionCardV2'

// ─── FixturesCollapsible — page légère : n'affiche que les premières affiches ──
// Présentation uniquement : les données, textes, liens et le compteur restent inchangés.
const FIXTURES_PREVIEW_COUNT = 8
function FixturesCollapsible({ count, lang, preview: previewCount = FIXTURES_PREVIEW_COUNT, children }: { count: number; lang: Locale; preview?: number; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false)
  if (expanded) return <>{children}</>
  const preview = Children.map(children, child => {
    if (!isValidElement(child)) return child
    const arrayChildren = Children.toArray((child.props as { children?: ReactNode }).children)
    return cloneElement(child, {}, arrayChildren.slice(0, previewCount))
  })
  const remaining = count - previewCount
  const moreLabel = lang === 'fr' ? `Voir les ${count} affiches` : lang === 'en' ? `View all ${count} fixtures` : `عرض جميع المباريات (${count})`
  return (
    <>
      {preview}
      {remaining > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="btx-filter"
          aria-expanded={false}
          style={{ width: '100%', marginTop: 12, justifyContent: 'center' }}
        >
          {moreLabel}
        </button>
      )}
    </>
  )
}

// ─── Palette (V3 — bleu analyse, sémantique WIN/LOST/PENDING) ────────────────
const C = {
  bg:       '#0B0F14',
  surface:  '#141C25',
  surface2: '#0B0F14',
  border:   '#223041',
  text:     '#F2F6FA',
  textSec:  '#9DABBB',
  textMute: '#6B7A8C',
  success:  '#5B9CF0',
  warning:  '#D9A548',
  data:     '#2F7DFF',
  gold:     '#9B9DEB',
  danger:   '#F87171',
}

// ─── Types ──────────────────────────────────────────────────────────────
interface DashboardLabels {
  source: string
  matches: string
  aiAnalysis: string
  openMatch: string
}

type FilterType = 'all' | 'BTTS' | 'O2.5'

type QuickFilter = 'all' | 'today'

type CardStatus = 'live' | 'scheduled' | 'finished'

// ─── Helpers ────────────────────────────────────────────────────────────
function fmtPct(p: number | undefined, locale: Locale = 'fr'): string {
  if (p == null || !Number.isFinite(p)) return '—'
  return new Intl.NumberFormat(locale === 'en' ? 'en-GB' : locale === 'ar' ? 'ar' : 'fr-FR', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(p)
}

function fmtInt(n?: number): string {
  if (n == null || !Number.isFinite(n)) return '—'
  return String(Math.round(n))
}

function fmtFixtureDate(dateStr: string, locale: Locale, now = new Date()): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr
  const diff = getDakarDayDiff(dateStr, now)
  if (diff === 0) return locale === 'en' ? 'Today' : locale === 'ar' ? 'اليوم' : 'Aujourd’hui'
  if (diff === 1) return locale === 'en' ? 'Tomorrow' : locale === 'ar' ? 'غداً' : 'Demain'
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : locale === 'ar' ? 'ar' : 'fr-FR', {
    timeZone: 'Africa/Dakar', day: '2-digit', month: 'short',
  }).format(new Date(`${dateStr}T12:00:00Z`))
}

function passesFilter(match: MatchData, activeFilter: FilterType): boolean {
  if (activeFilter === 'BTTS') return match.aiPicks.some(pick => pick.market === 'BTTS')
  if (activeFilter === 'O2.5') return match.aiPicks.some(pick => pick.market === 'O2.5')
  return true
}

function normalizeDataSource(s: string | undefined, locale: Locale): string {
  if (!s) return '—'
  if (s === 'ESPN_TEAM_SCHEDULE') return 'ESPN'
  if (s === 'LEAGUE_FALLBACK') return locale === 'en' ? 'League data' : locale === 'ar' ? 'بيانات البطولة' : 'Données de la ligue'
  return s
}

// Compte à rebours avant le coup d'envoi (fuseau Dakar = GMT).
function countdownValue(date: string, time: string, now: number): { days: number; hours: number; minutes: number } | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time || '')) return null
  try {
    const kickoff = parseDakarDateTime(date, time)
    if (!kickoff) return null
    const diffMs = kickoff.getTime() - now
    if (diffMs <= 0) return null
    const totalMin = Math.floor(diffMs / 60000)
    return {
      days: Math.floor(totalMin / 1440),
      hours: Math.floor((totalMin % 1440) / 60),
      minutes: totalMin % 60,
    }
  } catch { return null }
}

function formatCountdown({ days, hours, minutes }: { days: number; hours: number; minutes: number }, lang: Locale): string {
  if (days > 0) return lang === 'en' ? `${days}d ${hours}h` : `${days} j ${hours} h`
  if (hours > 0) return lang === 'en' ? `${hours}h ${minutes}min` : `${hours} h ${minutes} min`
  return lang === 'en' ? `${minutes}min` : `${minutes} min`
}

// ─── useCountUp — compteur animé (reduced-motion aware) ─────────────────
function useCountUp(target: number, active: boolean, duration = 900): number {
  const [value, setValue] = useState(() => Number.isFinite(target) ? target : 0)
  const skippedInitialAnimation = useRef(false)
  useEffect(() => {
    if (!active || !Number.isFinite(target)) return
    if (!skippedInitialAnimation.current) {
      skippedInitialAnimation.current = true
      const id = requestAnimationFrame(() => setValue(target))
      return () => cancelAnimationFrame(id)
    }
    let reduce = false
    try {
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      /* no-op */
    }
    if (reduce) {
      /* Valeur finale sans animation — différé d'un frame pour éviter un
         setState synchrone dans l'effet (cascade de rendus). */
      const id = requestAnimationFrame(() => setValue(target))
      return () => cancelAnimationFrame(id)
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active, duration])
  return Number.isFinite(target) ? value : 0
}

// ─── MatchCard V2 — nouveau langage de cartes (cahier des charges §5) ────────
// Composition : en-tête compétition/statut → affiche → point focal (marché,
// sélection, probabilité numérotée) → marché complémentaire → détails
// maîtrisés (analyse, forme, cotes réelles) → méta fraîcheur → accès détail.
// Données, liens, SEO et honnêteté éditoriale inchangés — zéro donnée inventée.
function MatchCard({ match, index, status, lang, labels, now }: {
  match: MatchData
  index: number
  status: CardStatus
  lang: Locale
  labels: DashboardLabels
  now: number
}) {
  // N’afficher que les textes disponibles dans la langue de l’interface.
  const localized = (fr?: string, en?: string) => selectLocalizedAnalysis(fr, en, lang)
  const vKeyFact = localized(match.aiKeyFact, match.aiKeyFactEn)
  const vAnalysis = localized(match.aiAnalysis, match.aiAnalysisEn)
  const vFormSummary = localized(match.aiFormSummary, match.aiFormSummaryEn)
  const vAbsences = localized(match.aiAbsences, match.aiAbsencesEn)
  const vOddsInsight = localized(match.aiOddsInsight, match.aiOddsInsightEn)

  // Statut fin pour les cartes « programmées » d'aujourd'hui : un match dont
  // l'heure est passée bascule en live/terminé via getDakarMatchStatus.
  const fine: CardStatus = useMemo(() => {
    if (status === 'finished') return 'finished'
    const s = getDakarMatchStatus(match.date, match.time, new Date(now))
    if (s === 'live') return 'live'
    if (s === 'finished') return 'finished'
    return 'scheduled'
  }, [status, match.date, match.time, now])

  const dataSourceLabel = normalizeDataSource(match.dataSource, lang)
  const bttsPick = match.aiPicks.find(pick => pick.market === 'BTTS')
  const over25Pick = match.aiPicks.find(pick => pick.market === 'O2.5')
  // Pronostic principal : le pick publié ; si les deux marchés sont publiés,
  // le plus probable est mis en avant (présentation uniquement — le second
  // marché reste affiché en tuile complémentaire).
  const heroPick = bttsPick && over25Pick
    ? (over25Pick.proba >= bttsPick.proba ? over25Pick : bttsPick)
    : bttsPick ?? over25Pick ?? null
  const otherPick = heroPick
    ? (heroPick.market === 'BTTS' ? over25Pick : bttsPick)
    : null
  // Marché complémentaire absent → fallback VIP explicite (aucune donnée inventée).
  const otherMissingMarket: 'BTTS' | 'Over 2.5' | undefined = heroPick
    ? (heroPick.market === 'BTTS'
        ? (!over25Pick ? 'Over 2.5' : undefined)
        : (!bttsPick ? 'BTTS' : undefined))
    : undefined

  const matchPath = localizedPath(`/match/${generateMatchSlug(match.home, match.away, match.date)}`, lang)

  // Ligne de provenance — véridique : bookmaker des cotes, source des
  // données et échantillon observés tels qu'ils sortent du pipeline public.
  // (Aucune mention de fournisseur d'analyse IA n'est affichée — décision produit.)
  const observedCount = typeof match.matchCountHome === 'number' && typeof match.matchCountAway === 'number'
    ? match.matchCountHome + match.matchCountAway
    : null
  const countdown = fine === 'scheduled' ? countdownValue(match.date, match.time, now) : null
  const countdownLabel = fine === 'live'
    ? (lang === 'fr' ? 'Match en cours' : lang === 'en' ? 'Match in progress' : 'المباراة جارية')
    : countdown
      ? (lang === 'fr'
          ? `Commence dans ${formatCountdown(countdown, lang)}`
          : lang === 'en'
            ? `Starts in ${formatCountdown(countdown, lang)}`
            : `يبدأ بعد ${formatCountdown(countdown, lang)}`)
      : null

  // Analyse longue → panneau repliable de la carte (hors zone scannable).
  const analysisBits: ReactNode[] = []
  if (vAnalysis) analysisBits.push(<span key="a">{vAnalysis}</span>)
  if (vOddsInsight) analysisBits.push(<span key="o">{vOddsInsight}</span>)
  if (vAbsences) analysisBits.push(<span key="ab">{vAbsences}</span>)

  const detailsExtra = (
    <>
      <div className="pcv2__details-actions">
        <ShareAnalysisButton
          home={match.home}
          away={match.away}
          league={match.league}
          date={match.date}
          time={match.time}
          bttsProbability={fmtPct(match.bttsProb, lang)}
          over25Probability={fmtPct(match.over25Prob, lang)}
          path={matchPath}
          locale={lang}
        />
      </div>
    </>
  )

  return (
    <div className="btx-rev" style={{ ['--d' as string]: `${Math.min(index, 8) * 40}ms` }}>
      <PredictionCardV2
        home={match.home}
        away={match.away}
        homeLogo={match.homeLogo}
        awayLogo={match.awayLogo}
        league={match.league}
        date={match.date}
        time={match.time}
        status={fine}
        heroPick={heroPick ? { market: heroPick.market, prediction: heroPick.prediction, proba: heroPick.proba } : null}
        otherPick={otherPick ? { market: otherPick.market, prediction: otherPick.prediction, proba: otherPick.proba } : null}
        otherMissingMarket={otherMissingMarket}
        extendedMarkets={match.aiExtendedMarkets}
        showVipTeaser
        odds={match.odds ?? null}
        sourceLabel={match.odds?.provider ?? (match.dataSource ? dataSourceLabel : undefined)}
        observedMatches={observedCount}
        countdown={countdownLabel}
        keyFact={vKeyFact}
        formSummary={vFormSummary}
        analysis={analysisBits.length > 0 ? <>{analysisBits.reduce<ReactNode[]>((acc, node, i) => (i === 0 ? [node] : [...acc, ' ', node]), [])}</> : null}
        detailsExtra={detailsExtra}
        matchPath={matchPath}
        lang={lang}
        ariaLabel={`${match.home} vs ${match.away} — ${match.league}`}
        dimmed={fine === 'finished'}
      />
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────
export default function BttsTodayDashboard({
  initialLocale,
  initialDashboard,
  initialNow,
}: { initialLocale?: Locale; initialDashboard?: BttsTodayDashboardData; initialNow?: number } = {}) {
  const { lang: detectedLang } = useLanguage()
  // Sur /en|/ar, la locale de l'URL gagne (immunise contre un ancien
  // localStorage 'bttsbet-lang' qui re-franciserait la page).
  const lang = initialLocale ?? detectedLang
  const t = translationsFor(lang)
  const sectionRef = useRef<HTMLElement | null>(null)

  // Vue du dashboard de prédictions (1×/session) — funnel : PRÉDICTION.
  useEffect(() => {
    trackAffiliateAction('platform', 'prediction_view', `dashboard:${window.location.pathname}`, { lang })
  }, [lang])
  const [dashboardData, setDashboardData] = useState<BttsTodayDashboardData>(() => initialDashboard ?? {
    matches: [], todayMatches: [], upcomingMatches: [], scheduleFixtures: [], generationDate: null,
  })
  const { matches, todayMatches, upcomingMatches, scheduleFixtures } = dashboardData
  const [loading, setLoading] = useState(!initialDashboard)
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all')
  const selectMetric = (metric: QuickFilter) => {
    setActiveFilter('all')
    setQuickFilter(current => current === metric ? 'all' : metric)
    window.requestAnimationFrame(() => {
      const target = document.getElementById('btx-dashboard-grid')
      if (!target) return
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    })
  }
  const [now, setNow] = useState<number>(() => initialNow ?? Date.now())

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setNow(Date.now()))
    const timer = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    fetch('/predictions.json')
      .then(r => r.json())
      .then(data => {
        // Replace the complete snapshot; never append it to the server-rendered rows.
        setDashboardData(buildBttsTodayDashboardData(data, new Date()))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const finishedTodayMatches = useMemo(
    () => todayMatches.filter(m => getDakarMatchStatus(m.date, m.time, new Date(now)) === 'finished'),
    [todayMatches, now],
  )
  const liveTodayMatches = useMemo(
    () => todayMatches.filter(m => getDakarMatchStatus(m.date, m.time, new Date(now)) === 'live'),
    [todayMatches, now],
  )
  const scheduledTodayMatches = useMemo(
    () => todayMatches.filter(m => getDakarMatchStatus(m.date, m.time, new Date(now)) === 'upcoming'),
    [todayMatches, now],
  )

  // ─── Filtres ──────────────────────────────────────────────────────────
  const filters: { id: FilterType; label: string }[] = [
    { id: 'all', label: t.predictions.all },
    { id: 'BTTS', label: 'BTTS' },
    { id: 'O2.5', label: 'Over 2.5' },
  ]

  const passesDashboardFilters = (match: MatchData) => passesFilter(match, activeFilter)
  const visibleTodayMatches = [...liveTodayMatches, ...scheduledTodayMatches].filter(passesDashboardFilters)
  const visibleFinishedMatches = quickFilter === 'today' ? [] : finishedTodayMatches.filter(passesDashboardFilters)
  const visibleUpcomingMatches = quickFilter === 'today' ? [] : upcomingMatches.filter(passesDashboardFilters)
  const displayedPredictionMatches = [...visibleTodayMatches, ...visibleFinishedMatches, ...visibleUpcomingMatches]
  // Count only prediction cards currently rendered; schedule-only fixture rows are intentionally excluded.
  const stats = summarizeVisibleBttsPredictions(displayedPredictionMatches)
  const hasVisibleMatches = visibleTodayMatches.length + visibleFinishedMatches.length + visibleUpcomingMatches.length > 0
  const todayDate = getDakarDateString(new Date(now))
  const visibleFixtures = activeFilter === 'all' && (quickFilter === 'all' || quickFilter === 'today')
    ? scheduleFixtures.filter(fixture => quickFilter !== 'today' || fixture.date === todayDate)
    : []
  const hasVisibleContent = hasVisibleMatches || visibleFixtures.length > 0

  const filteredMatches = useMemo(() => matches.filter(m => passesFilter(m, activeFilter)), [matches, activeFilter])

  const labels: DashboardLabels = lang === 'fr'
    ? { source: 'Source', matches: 'matchs récents', aiAnalysis: 'Analyse du match', openMatch: 'Ouvrir la page du match' }
    : lang === 'en'
      ? { source: 'Source', matches: 'recent matches', aiAnalysis: 'Match analysis', openMatch: 'Open match page' }
      : { source: 'المصدر', matches: 'مباريات حديثة', aiAnalysis: 'تحليل المباراة', openMatch: 'فتح صفحة المباراة' }

  // ─── Révélation au scroll (IntersectionObserver) ─────────────────────
  // Sans JS : cartes toujours visibles (progressive enhancement).
  // reduced-motion : tout est révélé immédiatement.
  useEffect(() => {
    const section = sectionRef.current
    if (!section || loading) return
    const cards = Array.from(section.querySelectorAll<HTMLElement>('.btx-rev:not(.is-revealed)'))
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

    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          el.classList.add('is-revealed')
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    )
    cards.forEach(c => io.observe(c))
    return () => io.disconnect()
  }, [loading, activeFilter, quickFilter, filteredMatches, liveTodayMatches, scheduledTodayMatches, finishedTodayMatches, upcomingMatches, now])

  // ─── Compteurs animés du header ────────────────────────────────────────
  const animCount = useCountUp(stats.total, !loading)
  const countLabel = quickFilter === 'today'
    ? lang === 'fr' ? 'Rencontres du jour' : lang === 'en' ? 'Today’s fixtures' : 'مباريات اليوم'
    : quickFilter === 'all' && activeFilter === 'all'
      ? lang === 'fr' ? 'Sélections publiées' : lang === 'en' ? 'Published picks' : 'الاختيارات المنشورة'
      : lang === 'fr' ? 'Sélections affichées' : lang === 'en' ? 'Picks shown' : 'الاختيارات المعروضة'
  const countAriaLabel = lang === 'fr'
    ? quickFilter === 'today'
      ? `${animCount} matchs du jour affichés. Touchez pour revenir à tous les matchs avec pronostic.`
      : `${animCount} sélections affichées. Touchez pour voir les rencontres du jour.`
    : lang === 'en'
      ? quickFilter === 'today'
        ? `${animCount} matches today. Activate to show all prediction matches.`
        : `${animCount} published picks shown. Activate to view today’s fixtures.`
      : quickFilter === 'today'
        ? `${animCount} مباراة اليوم. اضغط لعرض جميع المباريات ذات التوقعات.`
        : `${animCount} اختيار معروض. اضغط لعرض مباريات اليوم.`

  // ─── Render ───────────────────────────────────────────────────────────
  return (
    <section id="btts-today-dashboard" ref={sectionRef} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className="fi-today-dashboard max-w-[1200px] mx-auto px-3 sm:px-4 py-4 sm:py-6">

      {/* ─── HERO : tableau de sélection, sans jargon générique ─── */}
      <header className="btx-hero btx-hero--editorial btx-rev mb-4" style={{ ['--d' as string]: '0ms' }}>
        <div className="btx-hero__topline">
          <span className="btx-eyebrow"><span className="btx-eyebrow-dot" aria-hidden="true" />BTTSPredict · {lang === 'fr' ? 'Marchés suivis' : lang === 'en' ? 'Tracked markets' : 'الأسواق المتابعة'}</span>
          <span className="btx-hero__live"><i aria-hidden="true" />{lang === 'fr' ? 'Flux public' : lang === 'en' ? 'Public feed' : 'البيانات العامة'}</span>
        </div>
        <div className="btx-hero__body">
          <div className="btx-hero__heading">
            <p className="btx-hero__kicker">FOOTBALL · BTTS · OVER 2.5</p>
            <h2 className="btx-title">{lang === 'fr' ? <>Les sélections <em>du jour</em></> : lang === 'en' ? <>Today’s <em>selections</em></> : <>اختيارات <em>اليوم</em></>}</h2>
            <p className="btx-sub">{lang === 'fr' ? 'Les choix publiés apparaissent après validation. Chaque marché est présenté séparément.' : lang === 'en' ? 'Published picks appear after validation. Each market is shown separately.' : 'تظهر الاختيارات المنشورة بعد التحقق، مع عرض كل سوق على حدة.'}</p>
          </div>
          <button type="button" className={`btx-stat btx-hero__count${quickFilter === 'today' ? ' is-selected' : ''}`} aria-pressed={quickFilter === 'today'} aria-controls="btx-dashboard-grid" aria-describedby="btx-metric-help" aria-label={countAriaLabel} onClick={() => selectMetric('today')}>
            <span className="btx-stat__label">{countLabel}</span>
            <strong className="btx-stat__value">{animCount}</strong>
            <span className="btx-hero__count-foot">{lang === 'fr' ? 'Rencontres du jour' : lang === 'en' ? 'Today’s fixtures' : 'مباريات اليوم'}</span>
          </button>
        </div>
        <div className="btx-hero__markets" aria-label={lang === 'fr' ? 'Marchés couverts' : lang === 'en' ? 'Markets covered' : 'الأسواق المتاحة'}>
          <span className="btx-hero__market btx-hero__market--btts">BTTS <small>{lang === 'fr' ? 'Les deux équipes marquent' : lang === 'en' ? 'Both teams to score' : 'يسجل الفريقان'}</small></span>
          <span className="btx-hero__market btx-hero__market--over">Over 2.5 <small>{lang === 'fr' ? 'Au moins 3 buts' : lang === 'en' ? 'At least 3 goals' : '3 أهداف على الأقل'}</small></span>
        </div>
        <p id="btx-metric-help" className="btx-period-note">{lang === 'fr' ? 'Touchez le compteur pour afficher uniquement les rencontres du jour.' : lang === 'en' ? 'Tap the counter to show today’s fixtures only.' : 'اضغط على العداد لعرض مباريات اليوم فقط.'}</p>
      </header>

      <div id="btx-dashboard-grid" className="btx-dashboard-grid">
        <aside className="btx-dashboard-insights">
      <section
        className="btx-partner-rail btx-rev mb-4"
        aria-label={lang === 'fr' ? 'Partenaires' : lang === 'en' ? 'Partners' : 'الشركاء'}
        style={{ ['--d' as string]: '80ms' }}
      >
        <div className="btx-partner-rail__copy">
          <span className="btx-partner-rail__eyebrow">{lang === 'fr' ? 'Partenaires' : lang === 'en' ? 'Partners' : 'الشركاء'}</span>
          <p>
            {lang === 'fr'
              ? 'Liens partenaires — vérifiez les conditions et la disponibilité auprès de chaque opérateur.'
              : lang === 'en'
                ? 'Partner links — check each operator’s terms and availability.'
                : 'روابط الشركاء — تحقق من الشروط والتوافر لدى كل مشغّل.'}
          </p>
        </div>
        <BookmakerCardLinks locale={lang} placement="dashboard-partner-rail" compact />
      </section>

        </aside>
        <aside className="btx-dashboard-filters">
      {/* ─── FILTRES ─── */}
      <div id="opportunities" className="btx-filters btx-rev mb-4" role="group" aria-label={lang === 'fr' ? 'Filtres de pronostics' : lang === 'ar' ? 'مرشحات التوقعات' : 'Prediction filters'} style={{ ['--d' as string]: '90ms', scrollMarginTop: '84px' }}>
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => { setQuickFilter('all'); setActiveFilter(f.id) }}
            aria-pressed={activeFilter === f.id}
            className={`btx-filter${activeFilter === f.id ? ' is-active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>
        </aside>
        <div className="btx-dashboard-feed">
      {/* ─── SECTIONS MATCHS ─── */}
      {loading ? (
        <div className="btx-grid">
          {[1, 2, 3, 4].map(i => <div key={i} className="btx-skel" aria-hidden="true" />)}
        </div>
      ) : (
        <>
          {/* ─── Aujourd'hui (live + à venir) ─── */}
          <div className="mb-7">
            <h3 className="btx-section-title">
              {lang === 'fr' ? 'Aujourd’hui' : lang === 'en' ? 'Today' : 'اليوم'}
              <span className={`btx-count-pill${visibleTodayMatches.length > 0 ? ' btx-count-pill--green' : ' btx-count-pill--muted'}`}>
                {visibleTodayMatches.length}
              </span>
            </h3>
            {visibleTodayMatches.length === 0 && quickFilter === 'all' && activeFilter === 'all' && liveTodayMatches.length + scheduledTodayMatches.length === 0 && (visibleUpcomingMatches.length > 0 || visibleFixtures.some(fixture => fixture.date === todayDate)) ? (
              <div className="btx-empty">
                <p className="btx-empty__title">{visibleFixtures.some(fixture => fixture.date === todayDate)
                  ? lang === 'fr' ? 'Aucun pronostic disponible aujourd’hui' : lang === 'en' ? 'No prediction available today' : 'لا يوجد توقع متاح اليوم'
                  : lang === 'fr' ? 'Aucun match disponible aujourd’hui' : lang === 'en' ? 'No match available today' : 'لا توجد مباريات متاحة اليوم'}</p>
                <p className="btx-empty__sub">{visibleFixtures.some(fixture => fixture.date === todayDate)
                  ? lang === 'fr' ? 'Les rencontres sans pronostic sont listées séparément plus bas.' : lang === 'en' ? 'Matches without a pick are listed separately below.' : 'تُعرض المباريات بلا توقع في قسم منفصل أدناه.'
                  : lang === 'fr' ? 'Revenez plus tard ou consultez les matchs à venir ci-dessous.' : lang === 'en' ? 'Come back later or check the upcoming matches below.' : 'عد لاحقاً أو راجع المباريات القادمة أدناه.'}</p>
              </div>
            ) : visibleTodayMatches.length > 0 ? (
              <div className="btx-grid">
                {visibleTodayMatches.map((m, i) => (
                    <MatchCard
                      key={`today-${m.key}`}
                      match={m}
                      index={i}
                      status="scheduled"
                      lang={lang}
                      labels={labels}
                      now={now}
                    />
                ))}
              </div>
            ) : null}
          </div>

          {visibleFinishedMatches.length > 0 && (
            <div className="mb-7">
              <h3 className="btx-section-title" style={{ color: C.textSec }}>
                {/* Conservé pour cohérence i18n et tests d'acceptance */}
                {lang === 'fr' ? 'Terminés aujourd’hui' : lang === 'en' ? 'Finished today' : 'انتهت اليوم'}
                <span className="btx-count-pill btx-count-pill--muted">{visibleFinishedMatches.length}</span>
              </h3>
              <div className="btx-grid" style={{ opacity: 0.82 }}>
                {visibleFinishedMatches.map((m, i) => (
                  <MatchCard
                    key={`finished-${m.key}`}
                    match={m}
                    index={i}
                    status="finished"
                    lang={lang}
                    labels={labels}
                    now={now}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ─── À venir (autres jours) ─── */}
          {visibleUpcomingMatches.length > 0 && (
            <div className="mb-7">
              <h3 className="btx-section-title">
                {lang === 'fr' ? 'À venir' : lang === 'en' ? 'Upcoming' : 'القادمة'}
                <span className="btx-count-pill">{visibleUpcomingMatches.length}</span>
              </h3>
              {/* Page légère : aperçu de 6 cartes, le reste via « Voir tout » (présentation uniquement). */}
              <FixturesCollapsible count={visibleUpcomingMatches.length} lang={lang} preview={6}>
                <div className="btx-grid">
                  {visibleUpcomingMatches.map((m, i) => (
                      <MatchCard
                        key={`upcoming-${m.key}`}
                        match={m}
                        index={i}
                        status="scheduled"
                        lang={lang}
                        labels={labels}
                        now={now}
                      />
                  ))}
                </div>
              </FixturesCollapsible>
            </div>
          )}

          {visibleFixtures.length > 0 && (
            <section className="mb-7" aria-labelledby="btx-fixtures-title">
              <h3 id="btx-fixtures-title" className="btx-section-title">
                {lang === 'fr' ? 'Fixtures sans pronostic' : lang === 'en' ? 'Fixtures without a pick' : 'مباريات بلا توقع'}
                <span className="btx-count-pill btx-count-pill--muted">{visibleFixtures.length}</span>
              </h3>
              <p className="mb-3 text-xs" style={{ color: C.textSec }}>
                {lang === 'fr' ? 'Rencontres programmées par ESPN ; aucun pronostic n’est affiché.' : lang === 'en' ? 'ESPN-scheduled matches with no prediction available.' : 'مباريات مجدولة من ESPN؛ لا يتم عرض أي توقع.'}
              </p>
              {/* Page légère : seules les 8 premières affiches sont rendues,
                  le reste reste accessible via « Voir tout » (présentation uniquement —
                  aucune donnée, texte, lien ou SEO modifié). */}
              <FixturesCollapsible count={visibleFixtures.length} lang={lang}>
                <div className="btx-grid">
                  {visibleFixtures.map(fixture => (
                    <article key={fixture.key} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 14 }}>
                      <p style={{ color: C.text, fontWeight: 800 }}>{fixture.home} <span style={{ color: C.textSec }}>vs</span> {fixture.away}</p>
                      <p className="mt-1 text-xs" style={{ color: C.textSec }}>{fixture.league}</p>
                      <time className="mt-2 block text-xs" style={{ color: C.textMute }} dateTime={fixture.time ? `${fixture.date}T${fixture.time}` : fixture.date}>
                        {fmtFixtureDate(fixture.date, lang, new Date(now))}{fixture.time ? ` · ${fixture.time}` : ''}
                      </time>
                    </article>
                  ))}
                </div>
              </FixturesCollapsible>
            </section>
          )}

          {/* Empty state when both sections are empty under current filter */}
          {!hasVisibleContent && (
            <div className="btx-empty">
              <p className="btx-empty__title">{lang === 'fr' ? 'Aucun match sous ce filtre' : lang === 'en' ? 'No matches under this filter' : 'لا توجد مباريات ضمن هذا الفلتر'}</p>
              <p className="btx-empty__sub">{lang === 'fr' ? 'Essayez un autre filtre ou revenez plus tard.' : lang === 'en' ? 'Try another filter or come back later.' : 'جرّب فلترًا آخر أو عد لاحقاً.'}</p>
            </div>
          )}
        </>
      )}
        </div>
      </div>

      {/* ─── Footer disclaimer ─── */}
      <p className="btx-disclaimer">
        {lang === 'fr' ? 'Les sélections publiques affichées passent les contrôles de validation avant publication. Aucun résultat futur n’est garanti. 18+.' : lang === 'en' ? 'The public picks shown here pass the publication checks. No future outcome is guaranteed. 18+.' : 'الاختيارات العامة المعروضة هنا تجتاز ضوابط التحقق قبل النشر. لا توجد نتيجة مستقبلية مضمونة. 18+'}
      </p>
    </section>
  )
}
