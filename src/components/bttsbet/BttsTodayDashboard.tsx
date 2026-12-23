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
import { useLanguage } from './LanguageSwitcher'
import type { Locale } from '@/lib/i18n'
import { getDakarDateString, getDakarMatchStatus, getDakarDayDiff } from '@/lib/dakar-date'
import { getDakarDateOffset } from '@/lib/public-calendar'
import { buildBttsTodayDashboardData, type BttsTodayDashboardData, type BttsTodayMatchData as MatchData, type BttsTodayScheduleFixture as ScheduleFixture } from '@/lib/btts-today-dashboard-data'
import BookmakerCardLinks from './BookmakerCardLinks'
import { matchLevelCopy, type FixtureLevel } from '@/lib/match-levels'
import ConceptCMatchCard from './ConceptCMatchCard'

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
type CardStatus = 'live' | 'scheduled' | 'finished'

// ─── Helpers ────────────────────────────────────────────────────────────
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

function formatDayLabel(offset: number, locale: Locale, now: number): string {
  const dateStr = getDakarDateOffset(offset, new Date(now))
  if (!dateStr) return ''
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : locale === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn', {
    timeZone: 'Africa/Dakar', weekday: 'short', day: 'numeric', month: 'short',
  }).format(new Date(`${dateStr}T12:00:00Z`))
}



// Compte à rebours avant le coup d'envoi (fuseau Dakar = GMT) : géré par
// ConceptCMatchCard — voir src/components/bttsbet/ConceptCMatchCard.tsx.

// ─── MatchCard — carte Concept C (design "Minimaliste Data Terminal") ───────
// La carte est rendue par ConceptCMatchCard (src/components/bttsbet/),
// adaptateur des MÊMES données de production que l'ancienne carte
// PredictionCardV2 : sélections/probabilités aiPicks, cotes réelles, marchés
// étendus aiExtendedMarkets, analyse localisée repliable + partage,
// provenance, états live/terminé, compte à rebours, VIP teaser, lien match.
// Fonctionnalités conservées à l'identique — zéro donnée inventée.
function MatchCard({ match, index, status, lang, now }: {
  match: MatchData
  index: number
  status: CardStatus
  lang: Locale
  now: number
}) {
  return <ConceptCMatchCard match={match} index={index} status={status} lang={lang} now={now} />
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
  const [selectedDayOffset, setSelectedDayOffset] = useState(0)
  const [levelFilter, setLevelFilter] = useState<'all' | 'validated' | FixtureLevel>('all')
  const [leagueFilter, setLeagueFilter] = useState('')
  const [search, setSearch] = useState('')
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

  const selectedDate = getDakarDateOffset(selectedDayOffset, new Date(now)) || getDakarDateString(new Date(now))
  const selectedDayMatches = useMemo(
    () => selectedDayOffset === 0 ? todayMatches : matches.filter(m => m.date === selectedDate),
    [selectedDayOffset, todayMatches, matches, selectedDate],
  )
  const finishedTodayMatches = useMemo(
    () => selectedDayMatches.filter(m => getDakarMatchStatus(m.date, m.time, new Date(now)) === 'finished'),
    [selectedDayMatches, now],
  )
  const liveTodayMatches = useMemo(
    () => selectedDayMatches.filter(m => getDakarMatchStatus(m.date, m.time, new Date(now)) === 'live'),
    [selectedDayMatches, now],
  )
  const scheduledTodayMatches = useMemo(
    () => selectedDayMatches.filter(m => getDakarMatchStatus(m.date, m.time, new Date(now)) === 'upcoming'),
    [selectedDayMatches, now],
  )

  // ─── Filtres : dates seulement (demande Prophete 2026-12-21) ───
  // Filtres marchés BTTS / Over 2.5 retirés de la page pronostics, toutes langues.
  const visibleTodayMatches = [...liveTodayMatches, ...scheduledTodayMatches]
  const visibleFinishedMatches = finishedTodayMatches
  const visibleUpcomingMatches = selectedDayOffset === 0 ? upcomingMatches : []
  // Count only prediction cards currently rendered; schedule-only fixture rows are intentionally excluded.
  const hasVisibleMatches = visibleTodayMatches.length + visibleFinishedMatches.length + visibleUpcomingMatches.length > 0
  const todayDate = selectedDate
  const dayFixtures = scheduleFixtures.filter(fixture => fixture.date === todayDate)
  const levelCopy = matchLevelCopy(lang)
  const validatedCount = visibleTodayMatches.length + visibleFinishedMatches.length
  const analysableCount = dayFixtures.filter(fixture => fixture.level === 'analysable').length
  const calendarCount = dayFixtures.filter(fixture => fixture.level === 'calendar').length
  const leagueOptions = Array.from(new Set([
    ...visibleTodayMatches.map(m => m.league),
    ...dayFixtures.map(fixture => fixture.league),
  ])).sort((a, b) => a.localeCompare(b))
  const matchesSearch = (home: string, away: string, league: string) => {
    if (leagueFilter && league !== leagueFilter) return false
    const q = search.trim().toLowerCase()
    return !q || `${home} ${away} ${league}`.toLowerCase().includes(q)
  }
  const showValidated = levelFilter === 'all' || levelFilter === 'validated'
  const visibleFixtures = dayFixtures.filter(fixture =>
    (levelFilter === 'all' || fixture.level === levelFilter) && matchesSearch(fixture.home, fixture.away, fixture.league))
  const analysableFixtures = visibleFixtures.filter(fixture => fixture.level === 'analysable')
  const calendarFixtures = visibleFixtures.filter(fixture => fixture.level === 'calendar')
  const hasVisibleContent = (showValidated && hasVisibleMatches) || visibleFixtures.length > 0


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
  }, [loading, selectedDayOffset, liveTodayMatches, scheduledTodayMatches, finishedTodayMatches, upcomingMatches, now])

  // ─── Render ───────────────────────────────────────────────────────────
  return (
    <section id="btts-today-dashboard" ref={sectionRef} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className="fi-today-dashboard max-w-[1200px] mx-auto px-3 sm:px-4 py-3 sm:py-4">

      {/* ─── HERO : tableau de sélection, sans jargon générique ─── */}
      <header className="btx-hero btx-hero--editorial btx-rev mb-4" style={{ ['--d' as string]: '0ms' }}>
        <div className="btx-hero__topline">
          <span className="btx-eyebrow"><span className="btx-eyebrow-dot" aria-hidden="true" />BTTSPredict</span>
        </div>
        <div className="btx-hero__body">
          <div className="btx-hero__heading">
            <h2 className="btx-title">{lang === 'fr' ? <>Pronostics <em>du jour</em></> : lang === 'en' ? <>Today’s <em>predictions</em></> : <>توقعات <em>اليوم</em></>}</h2>
          </div>
        </div>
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
      <div id="opportunities" className="btx-filters btx-filters--dates btx-rev mb-2" role="group" aria-label={lang === 'fr' ? 'Date des pronostics' : lang === 'ar' ? 'تاريخ التوقعات' : 'Prediction date'}>
        {[0, 1, 2, 3, 4, 5, 6].map(offset => <button key={offset} type="button" className={`btx-filter btx-filter--date${selectedDayOffset === offset ? ' is-active' : ''}`} aria-pressed={selectedDayOffset === offset} onClick={() => { setSelectedDayOffset(offset) }}>{formatDayLabel(offset, lang, now)}</button>)}
      </div>
      <div className="btx-filters btx-rev mb-2" role="group" aria-label={levelCopy.validated} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
        {([
          ['all', levelCopy.all, validatedCount + analysableCount + calendarCount],
          ['validated', levelCopy.validated, validatedCount],
          ['analysable', levelCopy.analysable, analysableCount],
          ['calendar', levelCopy.calendar, calendarCount],
        ] as const).map(([value, label, count]) => (
          <button key={value} type="button" className={`btx-filter${levelFilter === value ? ' is-active' : ''}`} aria-pressed={levelFilter === value} onClick={() => setLevelFilter(value)}>
            {label} · {count}
          </button>
        ))}
        <select aria-label={levelCopy.allLeagues} value={leagueFilter} onChange={event => setLeagueFilter(event.target.value)} className="btx-filter" style={{ maxWidth: 180 }}>
          <option value="">{levelCopy.allLeagues}</option>
          {leagueOptions.map(league => <option key={league} value={league}>{league}</option>)}
        </select>
        <input type="search" aria-label={levelCopy.searchPlaceholder} placeholder={levelCopy.searchPlaceholder} value={search} onChange={event => setSearch(event.target.value)} className="btx-filter" style={{ minWidth: 140, flex: '1 1 140px' }} />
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
          {showValidated && (<div className="mb-7">
            <h3 className="btx-section-title">
              {formatDayLabel(selectedDayOffset, lang, now)}
              <span className={`btx-count-pill${visibleTodayMatches.length > 0 ? ' btx-count-pill--green' : ' btx-count-pill--muted'}`}>
                {visibleTodayMatches.length}
              </span>
            </h3>
            {visibleTodayMatches.length === 0 && liveTodayMatches.length + scheduledTodayMatches.length === 0 && (visibleUpcomingMatches.length > 0 || visibleFixtures.some(fixture => fixture.date === todayDate)) ? (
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
                      now={now}
                    />
                ))}
              </div>
            ) : null}
          </div>)}

          {showValidated && visibleFinishedMatches.length > 0 && (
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
                    now={now}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ─── À venir (autres jours) ─── */}
          {showValidated && visibleUpcomingMatches.length > 0 && (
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
                        now={now}
                      />
                  ))}
                </div>
              </FixturesCollapsible>
            </div>
          )}

          {([
            ['analysable', levelCopy.analysable, levelCopy.analysableReason, analysableFixtures],
            ['calendar', levelCopy.calendar, levelCopy.calendarReason, calendarFixtures],
          ] as const).map(([level, title, reason, fixtures]) => fixtures.length > 0 && (
            <section key={level} className="mb-7" aria-labelledby={`btx-fixtures-${level}-title`}>
              <h3 id={`btx-fixtures-${level}-title`} className="btx-section-title">
                {title}
                <span className="btx-count-pill btx-count-pill--muted">{fixtures.length}</span>
              </h3>
              <p className="mb-3 text-xs" style={{ color: C.textSec }}>{reason}</p>
              <FixturesCollapsible count={fixtures.length} lang={lang}>
                <div className="btx-grid">
                  {fixtures.map(fixture => (
                    <article key={fixture.key} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 14 }}>
                      <p style={{ color: C.text, fontWeight: 800 }}>{fixture.home} <span style={{ color: C.textSec }}>vs</span> {fixture.away}</p>
                      <p className="mt-1 text-xs" style={{ color: C.textSec }}>{fixture.league}</p>
                      <time className="mt-2 block text-xs" style={{ color: C.textMute }} dateTime={fixture.time ? `${fixture.date}T${fixture.time}` : fixture.date}>
                        {fmtFixtureDate(fixture.date, lang, new Date(now))}{fixture.time ? ` · ${fixture.time}` : ''}
                      </time>
                      <p className="mt-2 text-xs" style={{ color: C.textMute }}>{reason}</p>
                    </article>
                  ))}
                </div>
              </FixturesCollapsible>
            </section>
          ))}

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
