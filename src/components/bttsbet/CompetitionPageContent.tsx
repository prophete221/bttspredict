'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, CalendarDays, Trophy } from 'lucide-react'
import { localizedPath, type Locale } from '@/lib/i18n'
import { formatCompetitionDate, type CompetitionFeedSnapshot, type CompetitionMatch, type CompetitionPageData } from '@/lib/competition-pages'
import { useCompetitionFeed } from './useCompetitionFeed'
import ConceptCMatchCard from './ConceptCMatchCard'
import { resolveTeamLogo } from '@/lib/teamLogos'
import { formatCompactDayOffsetLabel } from '@/lib/dakar-date'
import type { BttsTodayMatchData } from '@/lib/btts-today-dashboard-data'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })
const COPY = {
  fr: {
    eyebrow: 'Prochains matchs · Flux public', subtitle: 'Les prochaines rencontres disponibles sur BTTSPredict pour cette compétition.',
    updated: 'Données publiées le', count: (n: number) => `${n} rencontre${n > 1 ? 's' : ''} à venir`, time: 'GMT', scheduled: 'À venir', source: 'Calendrier ESPN',
    h1Qualifier: 'Pronostics et prochains matchs',
    note: 'Cette liste reprend le flux public actuel, pas l’intégralité du calendrier de la ligue. Les coups d’envoi passés et les analyses non validées sont retirés. Les sélections affichées sont celles déjà publiées sur BTTSPredict (Pronostics du jour) ; aucun pronostic n’est calculé localement sur cette page.',
    index: 'Toutes les compétitions', center: 'Voir les pronostics', loading: 'Chargement du flux public…', error: 'Le flux public est temporairement indisponible. Aucun ancien calendrier n’est affiché à sa place.',
    empty: 'Aucune prochaine rencontre avec pronostic disponible dans le flux public pour cette compétition. Consulte le calendrier ESPN pour les autres rencontres.', yes: 'Oui', no: 'Non',
  },
  en: {
    eyebrow: 'Upcoming matches · Public feed', subtitle: 'Upcoming matches available on BTTSPredict for this competition.',
    updated: 'Data published on', count: (n: number) => `${n} upcoming ${n === 1 ? 'match' : 'matches'}`, time: 'GMT', scheduled: 'Upcoming', source: 'ESPN fixtures',
    h1Qualifier: 'Predictions and upcoming matches',
    note: 'This list reads the current public feed, not the complete league schedule. Past kickoffs and unvalidated analyses are removed. Picks shown here are the ones already published on BTTSPredict (today’s predictions); none are calculated on this page.',
    index: 'All competitions', center: 'View predictions', loading: 'Loading the public feed…', error: 'The public feed is temporarily unavailable. No old schedule is displayed in its place.',
    empty: 'No upcoming match with a prediction is available in the public feed for this competition. See ESPN for other fixtures.', yes: 'Yes', no: 'No',
  },
  ar: {
    eyebrow: 'المباريات المقبلة · البيانات العامة', subtitle: 'المباريات المقبلة المتاحة على BTTSPredict لهذه البطولة.',
    updated: 'نُشرت البيانات في', count: (n: number) => `${n} مباريات مقبلة`, time: 'GMT', scheduled: 'مقبلة', source: 'جدول مباريات ESPN',
    h1Qualifier: 'التوقعات والمباريات المقبلة',
    note: 'تعرض القائمة البيانات العامة الحالية وليس الجدول الكامل للبطولة. تُحذف المباريات التي مر موعدها والتحليلات غير المعتمدة. الاختيارات المعروضة هي نفسها المنشورة على BTTSPredict (توقعات اليوم)، ولا تُحسب التوقعات محلياً في هذه الصفحة.',
    index: 'جميع البطولات', center: 'عرض التوقعات', loading: 'جار تحميل البيانات العامة…', error: 'البيانات العامة غير متاحة مؤقتاً. لن يُعرض جدول قديم بدلاً منها.',
    empty: 'لا توجد مباراة مقبلة مع توقع متاح في البيانات العامة لهذه البطولة. راجع ESPN للمباريات الأخرى.', yes: 'نعم', no: 'لا',
  },
}

export default function CompetitionPageContent({ competition, locale, initialFeed }: { competition: CompetitionPageData; locale: Locale; initialFeed?: CompetitionFeedSnapshot }) {
  const copy = COPY[locale]
  const feed = useCompetitionFeed(initialFeed)
  const matches = feed.matches[competition.slug] || []
  const [selectedDayOffset, setSelectedDayOffset] = useState(0)
  const [nowTs, setNowTs] = useState<number>(() => {
    const parsed = initialFeed?.lastUpdated ? Date.parse(initialFeed.lastUpdated) : NaN
    return Number.isFinite(parsed) ? parsed : 0
  })
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setNowTs(Date.now()))
    const timer = window.setInterval(() => setNowTs(Date.now()), 60_000)
    return () => { window.cancelAnimationFrame(frame); window.clearInterval(timer) }
  }, [])
  const dateParts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Abidjan', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(nowTs))
  const todayIso = `${dateParts.find(part => part.type === 'year')?.value}-${dateParts.find(part => part.type === 'month')?.value}-${dateParts.find(part => part.type === 'day')?.value}`
  const selectedDateObject = new Date(`${todayIso}T12:00:00.000Z`)
  selectedDateObject.setUTCDate(selectedDateObject.getUTCDate() + selectedDayOffset)
  const selectedDate = selectedDateObject.toISOString().slice(0, 10)
  const visibleMatches = matches.filter(match => match.date === selectedDate)
  const updated = feed.lastUpdated ? formatCompetitionDate(feed.lastUpdated.slice(0, 10), locale) : null
  const name = competition.displayName[locale]
  return (
    <div className="min-h-screen flex flex-col bg-[var(--at-bg)] text-[var(--at-text-1)]" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar />
      <main id="main-content" className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-9 pb-12">
          <nav aria-label={locale === 'fr' ? 'Fil d’Ariane' : locale === 'en' ? 'Breadcrumb' : 'مسار التنقل'} className="mb-5 text-xs text-[var(--at-text-3)]">
            <Link href={localizedPath('/competitions', locale)} className="hover:text-[var(--at-accent-bright)]">{copy.index}</Link><span className="mx-2" aria-hidden="true">/</span><span>{name}</span>
          </nav>
          <section className="relative overflow-hidden rounded-3xl border p-5 sm:p-8 md:p-10" style={{ background: 'radial-gradient(ellipse at 90% 5%, rgba(101,185,232,.12), transparent 42%), linear-gradient(145deg,var(--at-surface-2),var(--at-surface-1) 65%)', borderColor: 'var(--at-line-strong)' }}>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--at-accent-bright)]"><Trophy size={14} aria-hidden="true" />{copy.eyebrow}</p>
            <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">{name} <span className="block text-lg sm:text-xl md:text-2xl font-semibold text-[var(--at-text-2)] mt-2">{copy.h1Qualifier}</span></h1>
            <p className="mt-3 text-sm sm:text-base leading-7 text-[var(--at-text-2)]">{copy.subtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[var(--at-text-2)]">
              {updated && <span className="inline-flex items-center gap-2"><CalendarDays size={14} aria-hidden="true" />{copy.updated}: <time dateTime={feed.lastUpdated || undefined}>{updated}</time></span>}
              {feed.status === 'ready' && <span role="status" className="inline-flex min-h-8 items-center rounded-full border border-[var(--at-accent-line)] bg-[var(--at-accent-soft)] px-3 py-1 font-semibold text-[var(--at-accent-bright)]">{copy.count(visibleMatches.length)}</span>}
            </div>
          </section>
          <div className="mt-5 flex flex-wrap items-start justify-between gap-4 rounded-2xl border px-4 py-3.5 text-xs leading-6 text-[var(--at-text-2)]" style={{ borderColor: 'var(--at-line)', backgroundColor: 'var(--at-surface-1)' }}>
            <p className="max-w-3xl">{copy.note}</p>
            <a href={competition.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-[var(--at-accent-bright)]">{copy.source}<ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          <section className="mt-8" aria-labelledby="competition-fixtures-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><h2 id="competition-fixtures-heading" className="text-xl sm:text-2xl font-bold">{copy.scheduled}</h2><span className="text-xs text-[var(--at-text-3)]">{copy.time}</span></div>
            <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={locale === 'fr' ? 'Date des pronostics' : locale === 'en' ? 'Prediction date' : 'تاريخ التوقعات'}>
              {[0, 1, 2, 3, 4, 5, 6].map(offset => <button key={offset} type="button" onClick={() => setSelectedDayOffset(offset)} aria-pressed={selectedDayOffset === offset} className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${selectedDayOffset === offset ? 'border-[var(--at-accent-bright)] bg-[var(--at-accent-bright)] text-[#08111B]' : 'border-[var(--at-line-strong)] bg-[var(--at-surface-1)] text-[var(--at-text-2)]'}`}>{formatCompactDayOffsetLabel(locale, offset, new Date(nowTs))}</button>)}
            </div>
            {feed.status !== 'ready' ? <p role="status" className="rounded-2xl border border-[var(--at-line)] bg-[var(--at-surface-1)] p-6 text-sm text-[var(--at-text-2)]">{feed.status === 'loading' ? copy.loading : copy.error}</p>  : visibleMatches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{visibleMatches.map((match, index) => <MatchCard key={`${match.date}|${match.home}|${match.away}`} match={match} locale={locale} index={index} />)}</div>
            ) : <p role="status" aria-live="polite" className="rounded-2xl border border-[var(--at-line)] bg-[var(--at-surface-1)] p-6 text-sm text-[var(--at-text-2)]">{copy.empty}</p>}
          </section>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={localizedPath('/competitions', locale)} className="inline-flex min-h-11 items-center rounded-xl border border-[var(--at-line-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--at-text-2)] hover:border-[var(--at-accent-line)] hover:text-[var(--at-text-1)]">{copy.index}</Link>
            <Link href={localizedPath('/btts/predictions/today', locale)} className="inline-flex min-h-11 items-center rounded-xl bg-[var(--at-accent)] px-4 py-2.5 text-sm font-bold text-[#0B1017] hover:bg-[var(--at-accent-bright)]">{copy.center}</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
function MatchCard({ match, locale, index }: { match: CompetitionMatch; locale: Locale; index: number }) {
  const cardData: BttsTodayMatchData = {
    key: match.id,
    home: match.home,
    away: match.away,
    league: match.league,
    date: match.date,
    time: match.time,
    homeLogo: resolveTeamLogo(match.home),
    awayLogo: resolveTeamLogo(match.away),
    aiPicks: match.predictions,
    dataSource: 'ESPN',
  }
  return (
    <ConceptCMatchCard
      match={cardData}
      index={index}
      status="scheduled"
      lang={locale}
      dataAttributes={{
        'data-match': `${match.home} vs ${match.away}`,
        'data-match-date': match.date,
        'data-match-league': match.league,
        'data-kickoff': match.kickoffAt,
      }}
    />
  )
}
