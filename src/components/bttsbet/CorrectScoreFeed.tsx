'use client'

import { useEffect, useState } from 'react'
import { extractCorrectScorePicks, type CorrectScorePick } from '@/lib/correctScorePredictions'

type Locale = 'fr' | 'en' | 'ar'
const COPY = {
  fr: { heading: 'Scores exacts à venir', sub: 'Sélections issues du modèle et filtrées sur la qualité des données disponibles.', loading: 'Chargement des pronostics…', empty: 'Les prochaines affiches sont en cours de traitement. Les sélections apparaîtront après les contrôles des données.', error: 'Les données des matchs sont momentanément indisponibles.', estimate: 'Estimation du modèle', sample: 'Matchs récents analysés', kickoff: 'Coup d’envoi', source: 'Données match : ESPN', disclaimer: 'Les probabilités sont des estimations du modèle, pas des garanties. Les scores exacts restent des événements à faible fréquence. 18+.' },
  en: { heading: 'Upcoming exact scores', sub: 'Model selections filtered against the quality of available match data.', loading: 'Loading predictions…', empty: 'Upcoming fixtures are being processed. Selections will appear after the data checks are complete.', error: 'Match data is temporarily unavailable.', estimate: 'Model estimate', sample: 'Recent matches analysed', kickoff: 'Kick-off', source: 'Match data: ESPN', disclaimer: 'Probabilities are model estimates, not guarantees. Exact scores remain low-frequency outcomes. 18+.' },
  ar: { heading: 'توقعات النتائج الدقيقة القادمة', sub: 'اختيارات النموذج بعد التحقق من جودة بيانات المباريات المتاحة.', loading: 'جارٍ تحميل التوقعات…', empty: 'تتم معالجة المباريات القادمة. ستظهر الاختيارات بعد اكتمال فحوصات البيانات.', error: 'بيانات المباريات غير متاحة مؤقتاً.', estimate: 'تقدير النموذج', sample: 'المباريات الأخيرة التي تم تحليلها', kickoff: 'موعد البداية', source: 'بيانات المباراة: ESPN', disclaimer: 'الاحتمالات تقديرات للنموذج وليست ضمانات. النتائج الدقيقة أحداث منخفضة التكرار. 18+.' },
} as const

export default function CorrectScoreFeed({ locale }: { locale: Locale }) {
  const [picks, setPicks] = useState<CorrectScorePick[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const copy = COPY[locale]

  useEffect(() => {
    let active = true
    fetch('/predictions.json', { cache: 'no-store' })
      .then(response => {
        if (!response.ok) throw new Error('Prediction feed unavailable')
        return response.json()
      })
      .then(payload => {
        if (active) setPicks(extractCorrectScorePicks(payload))
      })
      .catch(() => { if (active) setFailed(true) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const dateLabel = (date: string, time: string) => new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : locale === 'en' ? 'en-GB' : 'fr-FR', {
    timeZone: 'Africa/Dakar', weekday: 'short', day: 'numeric', month: 'short',
  }).format(new Date(`${date}T${time}:00Z`))

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-10" aria-live="polite" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-papier sm:text-3xl">{copy.heading}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-cendre">{copy.sub}</p>
        </div>
        <span className="rounded-full border border-edge bg-panel px-3 py-1.5 text-xs font-semibold text-primary">{picks.length} {locale === 'en' ? 'selections' : locale === 'ar' ? 'اختيارات' : 'sélections'}</span>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-edge bg-panel p-6 text-sm text-cendre">{copy.loading}</div>
      ) : failed ? (
        <div className="rounded-2xl border border-edge bg-panel p-6 text-sm text-cendre" role="status">{copy.error}</div>
      ) : picks.length === 0 ? (
        <div className="rounded-2xl border border-edge bg-panel p-6 text-sm leading-6 text-cendre" role="status">{copy.empty}</div>
      ) : (
        <div className="correct-score-feed__grid gap-4">
          {picks.map(pick => (
            <article key={pick.id} className="correct-score-card flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-edge bg-panel shadow-sm">
              <div className="correct-score-card__header flex min-h-12 items-center justify-between gap-3 border-b border-edge px-4 py-3">
                <span className="correct-score-card__league min-w-0 break-words text-xs font-semibold leading-4 text-cendre">{pick.league}</span>
                <span className="shrink-0 text-xs text-cendre">{dateLabel(pick.date, pick.time)} · {pick.time} GMT</span>
              </div>
              <div className="correct-score-card__match grid min-h-[104px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-4 py-5 sm:px-5">
                <span className="correct-score-card__team min-w-0 break-words text-center text-sm font-semibold leading-5 text-papier">{pick.home}</span>
                <div className="rounded-xl border border-primary/30 bg-black/30 px-4 py-2 text-2xl font-black tabular-nums tracking-wider text-primary" aria-label={`Exact score ${pick.score}`}>{pick.score}</div>
                <span className="min-w-0 break-words text-center text-sm font-semibold leading-5 text-papier">{pick.away}</span>
              </div>
              <div className="correct-score-card__metrics mx-4 mb-4 grid min-h-[88px] grid-cols-2 gap-2 sm:mx-5">
                <div className="correct-score-card__metric rounded-xl border border-edge bg-black/20 p-3">
                  <p className="correct-score-card__metric-label text-[11px] text-cendre">{copy.estimate}</p>
                  <p className="mt-1 text-xl font-bold tabular-nums text-papier">{Math.round(pick.probability * 100)}%</p>
                </div>
                <div className="rounded-xl border border-edge bg-black/20 p-3">
                  <p className="correct-score-card__metric-label text-[11px] text-cendre">{copy.sample}</p>
                  <p className="mt-1 text-xl font-bold tabular-nums text-papier">{pick.sampleSize}</p>
                </div>
              </div>
              <div className="correct-score-card__footer mt-auto flex min-h-12 flex-wrap items-center justify-between gap-2 border-t border-edge px-4 py-3 text-[11px] text-cendre sm:px-5">
                <span>{copy.source}</span>
                <span>{copy.kickoff}: {pick.time} GMT</span>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="mt-5 text-xs leading-5 text-cendre">{copy.disclaimer}</p>
    </section>
  )
}
