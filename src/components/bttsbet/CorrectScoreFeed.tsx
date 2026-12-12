'use client'

import { useEffect, useState } from 'react'
import { filterUpcomingCorrectScorePicks, type CorrectScorePick } from '@/lib/correctScorePredictions'
import TeamLogo from './TeamLogo'

type Locale = 'fr' | 'en' | 'ar'
const COPY = {
  fr: { heading: 'Scores exacts à venir', sub: 'Sélections issues du modèle et filtrées sur la qualité des données disponibles.', loading: 'Chargement des pronostics…', empty: 'Les prochaines affiches sont en cours de traitement. Les sélections apparaîtront après les contrôles des données.', error: 'Les données des matchs sont momentanément indisponibles.', estimate: 'Estimation du modèle', kickoff: 'Coup d’envoi', source: 'Données match : ESPN', disclaimer: 'Les probabilités sont des estimations du modèle, pas des garanties. Les scores exacts restent des événements à faible fréquence. 18+.' },
  en: { heading: 'Upcoming exact scores', sub: 'Model selections filtered against the quality of available match data.', loading: 'Loading predictions…', empty: 'Upcoming fixtures are being processed. Selections will appear after the data checks are complete.', error: 'Match data is temporarily unavailable.', estimate: 'Model estimate', kickoff: 'Kick-off', source: 'Match data: ESPN', disclaimer: 'Probabilities are model estimates, not guarantees. Exact scores remain low-frequency outcomes. 18+.' },
  ar: { heading: 'توقعات النتائج الدقيقة القادمة', sub: 'اختيارات النموذج بعد التحقق من جودة بيانات المباريات المتاحة.', loading: 'جارٍ تحميل التوقعات…', empty: 'تتم معالجة المباريات القادمة. ستظهر الاختيارات بعد اكتمال فحوصات البيانات.', error: 'بيانات المباريات غير متاحة مؤقتاً.', estimate: 'تقدير النموذج', kickoff: 'موعد البداية', source: 'بيانات المباراة: ESPN', disclaimer: 'الاحتمالات تقديرات للنموذج وليست ضمانات. النتائج الدقيقة أحداث منخفضة التكرار. 18+.' },
} as const

export default function CorrectScoreFeed({ locale }: { locale: Locale }) {
  const [picks, setPicks] = useState<CorrectScorePick[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const copy = COPY[locale]

  useEffect(() => {
    let active = true
    fetch('/correct-score-feed.json')
      .then(response => {
        if (!response.ok) throw new Error('Prediction feed unavailable')
        return response.json()
      })
      .then(payload => {
        if (active) setPicks(filterUpcomingCorrectScorePicks(payload?.picks))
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
            <article key={pick.id} className="correct-score-card min-w-0 overflow-hidden rounded-2xl border border-edge bg-panel shadow-sm">
              <div className="correct-score-card__header">
                <span className="correct-score-card__league">{pick.league}</span>
                <span className="correct-score-card__date">{dateLabel(pick.date, pick.time)} · {pick.time} GMT</span>
              </div>
              <div className="correct-score-card__match">
                <div className="correct-score-card__team"><TeamLogo src={pick.homeLogo} name={pick.home} /><span>{pick.home}</span></div>
                <div className="correct-score-card__score" aria-label={`Exact score ${pick.score}`}>{pick.score}</div>
                <div className="correct-score-card__team"><TeamLogo src={pick.awayLogo} name={pick.away} /><span>{pick.away}</span></div>
              </div>
              <div className="correct-score-card__metrics">
                <div className="correct-score-card__metric">
                  <p className="correct-score-card__metric-label">{copy.estimate}</p>
                  <p className="correct-score-card__metric-value">{Math.round(pick.probability * 100)}%</p>
                </div>
              </div>
              <div className="correct-score-card__footer">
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
