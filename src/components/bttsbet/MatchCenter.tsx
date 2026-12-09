'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import { generateMatchSlug } from '@/lib/match-slug'
import { getDakarDateString, getDakarDayDiff, getDakarMatchStatus, isDakarKickoffUpcomingOrUnscheduled, parseDakarDateTime } from '@/lib/dakar-date'
import { KICKOFF_I18N } from '@/lib/i18n-extras'
import BookmakerCardLinks from './BookmakerCardLinks'
import { getGeminiPicks } from '@/lib/gemini-predictions'
import { groupGeminiItemsByDakarDay, prioritizeMatchCenterItems, selectUpcomingGeminiItems } from '@/lib/match-center-window'
import { resolveMatchPageLogos } from '@/lib/matchPageLogos'
import { resolveTeamLogoSrc } from '@/lib/teamLogoOverrides'
import PredictionCardV2, { type PredictionCardV2ExtendedMarkets } from './PredictionCardV2'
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
  aiExtendedMarkets?: PredictionCardV2ExtendedMarkets
  type?: string
  prediction?: string
  ai_source?: string
  ai_abstain?: boolean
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

/** Unités locales du compte à rebours (jours / heures / minutes). */
const CD_UNITS: Record<Locale, [string, string, string]> = {
  fr: ['j', 'h', 'min'],
  en: ['d', 'h', 'min'],
  ar: ['ي', 'س', 'د'],
}

/** « Commence dans 45 min » — delta lisible vers le prochain coup d'envoi Dakar. */
function formatCountdown(ms: number, lang: Locale): string {
  const [du, hu, mu] = CD_UNITS[lang] ?? CD_UNITS.fr
  const mins = Math.max(0, Math.floor(ms / 60_000))
  const d = Math.floor(mins / 1440)
  const h = Math.floor((mins % 1440) / 60)
  const m = mins % 60
  if (d >= 1) return `${d} ${du} ${h} ${hu}`
  if (h >= 1) return `${h} ${hu} ${m} ${mu}`
  return `${m} ${mu}`
}

function formatCardDate(dateStr: string, lang: Locale): string {
  try {
    const loc = lang === 'en' ? 'en-GB' : lang === 'ar' ? 'ar' : 'fr-FR'
    const d = new Date(dateStr + 'T12:00:00Z')
    return new Intl.DateTimeFormat(loc, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Dakar' }).format(d)
  } catch { return dateStr }
}

export default function MatchCenter({ initialLocale }: { initialLocale?: Locale } = {}) {
  const { lang: detectedLang } = useLanguage()
  const lang = initialLocale ?? detectedLang
  const t = translationsFor(lang)

  const [items, setItems] = useState<FeedItem[]>([])
  const [results, setResults] = useState<Map<string, HistoryRecord>>(new Map())
  const [loading, setLoading] = useState(true)
  const [dataDate, setDataDate] = useState('')
  const dakarToday = getDakarDateString()
  // Horloge partagée du compte à rebours — cadence 30 s, synchronisée sur l'horloge du navigateur.
  // pour l'ensemble des cartes (évite 44 intervalles individuels).
  const [nowTs, setNowTs] = useState<number>(() => Date.now())
  const gridRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let cancelled = false
    Promise.all([
      fetch('/predictions.json').then(r => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/win-history.json').then(r => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([pred, hist]) => {
      if (cancelled) return
      const raw: FeedItem[] = [
        ...(Array.isArray(pred?.free) ? pred.free : []),
        ...(Array.isArray(pred?.predictions) ? pred.predictions : []),
      ]
      const normalizedItems: FeedItem[] = raw.map(item => ({
        ...item,
        predictions: getGeminiPicks(item),
      }))
      setItems(normalizedItems)
      if (pred?.lastUpdated) setDataDate(String(pred.lastUpdated).slice(0, 10))
      const map = new Map<string, HistoryRecord>()
      const recs: HistoryRecord[] = hist?.geminiOnly === true ? hist.history || [] : []
      for (const rec of recs) map.set(`${rec.match}|${rec.date}`, rec)
      setResults(map)
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [])

  // Compte à rebours temps réel — cadence 30 s, synchronisée sur l'horloge du navigateur.
  useEffect(() => {
    const id = window.setInterval(() => setNowTs(Date.now()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  // Tous les picks Gemini à venir restent visibles; la date Dakar retire les
  // matches expirés au passage du jour local, sans limite de dates futures.
  const filteredPicks = useMemo(() => {
    const validated = selectUpcomingGeminiItems(items, date => getDakarDayDiff(date, new Date(nowTs)))
    return validated.filter(item => isDakarKickoffUpcomingOrUnscheduled(item.date, item.time, new Date(nowTs)))
  }, [items, nowTs])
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

    grid.classList.add('mc3d')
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
            <p className="hp-brand-line" aria-label="Brand">
              {lang === 'en' ? 'PUBLIC PICKS · VERIFIED RESULTS' : lang === 'ar' ? 'اختيارات عامة · نتائج قابلة للتحقق' : 'SÉLECTIONS PUBLIQUES · RÉSULTATS VÉRIFIÉS'}
            </p>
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

        <p className="hp-mc-note">
          {lang === 'en'
            ? 'Pick percentages come from validated selections; recent form and odds are context data, not guarantees.'
            : lang === 'ar'
              ? 'نسب الاختيارات مصدرها الاختيارات المعتمدة؛ الأداء الحديث والأسعار بيانات سياقية وليست ضماناً.'
              : 'Les pourcentages proviennent des picks validés ; la forme récente et les cotes sont des indicateurs de contexte, pas des garanties.'}
        </p>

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

// ─── Carte de match V2 — nouveau langage (cahier des charges refonte §5) ────
// En-tête (compétition + statut + résultat vérifié) → affiche (équipes,
// heure/score local) → point focal (marché + sélection + probabilité) →
// marché complémentaire → méta source → accès détail. Pipeline de données
// public inchangé (picks Gemini validés, historique joint, logos ESPN).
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

  // Indicateur temps réel : statut du coup d'envoi + libellé « Commence dans … ».
  // Recalculé à chaque tick de l'horloge partagée (nowTs, toutes les 30 s).
  const matchStatus = getDakarMatchStatus(m.date, m.time, new Date(nowTs))
  const kickoffMs = useMemo(() => {
    const kickoff = parseDakarDateTime(m.date, m.time)
    return kickoff ? kickoff.getTime() : null
  }, [m.date, m.time])
  const countdown = kickoffMs !== null && nowTs < kickoffMs
    ? formatCountdown(kickoffMs - nowTs, lang)
    : null

  const picks: MarketPick[] = (Array.isArray(m.predictions) ? m.predictions : []).slice(0, 3)
  // Pronostic principal : premier pick publié ; les picks supplémentaires
  // passent en tuile complémentaire.
  const heroPick = picks[0] ?? null
  const extraPick = picks[1] ?? null

  const matchHref = m.home && m.away && m.date
    ? localizedPath(`/match/${generateMatchSlug(m.home, m.away, m.date)}`, lang)
    : ''
  const matchSlug = m.home && m.away && m.date ? generateMatchSlug(m.home, m.away, m.date) : ''
  const resolvedLogos = resolveMatchPageLogos(matchSlug, m)
  const homeLogo = resolveTeamLogoSrc(resolvedLogos?.homeLogo ?? m.homeLogo)
  const awayLogo = resolveTeamLogoSrc(resolvedLogos?.awayLogo ?? m.awayLogo)

  const statusLabel = isFinished
    ? won ? t.home2.mcWon : lost ? t.home2.mcLost : (lang === 'en' ? 'Finished' : lang === 'ar' ? 'منتهية' : 'Terminé')
    : matchStatus === 'live'
      ? KICKOFF_I18N[lang].live
      : matchStatus === 'finished'
        ? t.home2.mcVerifying
        : (lang === 'en' ? 'Upcoming' : lang === 'ar' ? 'قادمة' : 'À venir')

  // Badge résultat vérifié (couleur sémantique + libellé — jamais la couleur seule).
  const resultBadge = isFinished
    ? { status: (won ? 'won' : lost ? 'lost' : 'verifying') as 'won' | 'lost' | 'verifying', label: statusLabel, score: hasResult ? record?.finalScore : undefined }
    : null

  const cardStatus: 'scheduled' | 'live' | 'finished' = isFinished
    ? 'finished'
    : matchStatus === 'live' ? 'live' : 'scheduled'

  const toV2Pick = (p: MarketPick | null) => {
    if (!p) return null
    const typeUp = (p.type || '').toUpperCase()
    const isBtts = p.market === 'BTTS' || typeUp.includes('BTTS') || typeUp.includes('BOTH')
    const isOver = p.market === 'O2.5' || typeUp.includes('OVER') || typeUp.includes('2.5')
    if (!isBtts && !isOver) return null
    return {
      market: (isBtts ? 'BTTS' : 'O2.5') as 'BTTS' | 'O2.5',
      prediction: (p.prediction === 'Non' ? 'Non' : 'Oui') as 'Oui' | 'Non',
      proba: typeof p.proba === 'number' && p.proba >= 0 && p.proba <= 1 ? p.proba : 0,
    }
  }

  const sourceLabel = m.odds?.provider || null

  return (
    <PredictionCardV2
      home={m.home}
      away={m.away}
      homeLogo={homeLogo}
      awayLogo={awayLogo}
      league={m.league}
      date={m.date}
      time={m.time}
      status={cardStatus}
      heroPick={toV2Pick(heroPick)}
      otherPick={toV2Pick(extraPick)}
      extendedMarkets={m.aiExtendedMarkets}
      showVipTeaser
      odds={m.odds ?? null}
      sourceLabel={sourceLabel ?? undefined}
      countdown={countdown && matchStatus !== 'live' && !isFinished ? `${KICKOFF_I18N[lang].startsSoon} ${countdown}` : null}
      matchPath={matchHref || null}
      lang={lang}
      ariaLabel={`${m.home} ${lang === 'ar' ? 'ضد' : 'vs'} ${m.away} — ${m.league}`}
      dimmed={isFinished}
      resultBadge={resultBadge}
      dataAttributes={{ 'data-match': m.match, 'data-match-date': m.date, 'data-match-league': m.league }}
    />
  )
}
