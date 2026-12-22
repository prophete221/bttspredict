import type { ArchiveSummary } from '@/lib/archive-summary'

type Locale = 'fr' | 'en' | 'ar'

export default function ArchiveSummaryCards({ summary, lang }: { summary: ArchiveSummary | null; lang: Locale }) {
  if (!summary) return null
  const copy = lang === 'fr' ? {
    title: 'Bilan des archives',
    overall: 'Taux global', results: 'résultats retenus après exclusions de maintenance', won: 'W', lost: 'L',
  } : lang === 'en' ? {
    title: 'Archive summary',
    overall: 'Overall rate', results: 'retained results after maintenance exclusions', won: 'W', lost: 'L',
  } : {
    title: 'ملخص الأرشيف',
    overall: 'المعدل الإجمالي', results: 'نتيجة محتفظ بها بعد استبعادات الصيانة', won: 'ف', lost: 'خ',
  }
  const locale = lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar' : 'en-US'
  const rate = Math.max(0, Math.min(100, summary.rate))
  const arcLength = 251.33
  const wonShare = summary.total > 0 ? (summary.won / summary.total) * 100 : 0

  return (
    <section className="archive-summary max-w-5xl mx-auto px-4 pb-8" aria-label={copy.title} data-testid="archive-summary">
      <h2 className="text-xl font-bold mb-2">{copy.title}</h2>
      <div className="archive-summary__grid">
        <div data-site-card="true" className="archive-summary__card archive-summary__card--overall p-5 rounded-2xl" style={{ backgroundColor: '#141C25', border: '1px solid #223041' }}>
          <div className="archive-summary__label text-xs uppercase tracking-wider text-[#9DABBB] font-bold mb-2">{copy.overall}</div>
          <div className="archive-summary__gauge">
            <svg aria-hidden="true" viewBox="0 0 200 112" role="presentation" focusable="false">
              <defs>
                <linearGradient id="archive-gradient-overall" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="55%" stopColor="#9b9deb" />
                  <stop offset="100%" stopColor="#ffd166" />
                </linearGradient>
              </defs>
              <path className="archive-summary__arc-track" d="M20 100 A80 80 0 0 1 180 100" pathLength={arcLength} />
              <path
                className="archive-summary__arc-value"
                d="M20 100 A80 80 0 0 1 180 100"
                pathLength={arcLength}
                stroke="url(#archive-gradient-overall)"
                style={{ ['--archive-rate' as string]: rate, strokeDasharray: arcLength, strokeDashoffset: arcLength * (1 - rate / 100) }}
              />
            </svg>
            <div className="archive-summary__rate text-3xl font-bold text-[#F2F6FA]">{new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(summary.rate)} %</div>
          </div>
          <div className="archive-summary__bar" aria-hidden="true">
            <span className="archive-summary__bar-won" style={{ ['--archive-won' as string]: `${wonShare}%` }} />
            <span className="archive-summary__bar-lost" />
          </div>
          <div className="archive-summary__meta text-xs text-[#9DABBB] mt-1"><span className="tracking-win-text">{summary.won} {copy.won}</span> · <span className="tracking-loss-text">{summary.lost} {copy.lost}</span> · {summary.total} {copy.results}</div>
        </div>
      </div>
    </section>
  )
}
