'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useLanguage } from '@/components/bttsbet/LanguageSwitcher'
import { translationsFor, localizedPath } from '@/lib/i18n'
import AnimatedTitle from '@/components/bttsbet/HeroWordmark'
import BookmakerCardLinks from '@/components/bttsbet/BookmakerCardLinks'
import CorrectScoreFeed from '@/components/bttsbet/CorrectScoreFeed'
import type { CorrectScorePick } from '@/lib/correctScorePredictions'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })

export function AICorrectScorePageClient({ initialPicks }: { initialPicks?: CorrectScorePick[] } = {}) {
  const { lang } = useLanguage()
  const t = translationsFor(lang)
  const home = localizedPath('/', lang)
  const copy = lang === 'fr'
    ? {
        title: 'Prédictions de score exact par IA',
        badge: 'Scores exacts · Prochains matchs',
        description: 'Découvrez les scores exacts estimés pour les prochaines rencontres, à partir des données récentes des équipes et des contrôles de publication BTTSPredict.',
        btts: 'Pronostics BTTS',
        over: 'Pronostics Plus de 2,5 buts',
      }
    : lang === 'en'
      ? {
          title: 'AI Correct Score Predictions',
          badge: 'Exact scores · Upcoming matches',
          description: 'Explore estimated exact scores for upcoming fixtures, based on recent team data and BTTSPredict publication checks.',
          btts: 'BTTS predictions',
          over: 'Over 2.5 predictions',
        }
      : {
          title: 'توقعات النتيجة الدقيقة بالذكاء الاصطناعي',
          badge: 'النتائج الدقيقة · المباريات القادمة',
          description: 'اكتشف توقعات النتائج الدقيقة للمباريات القادمة، استناداً إلى بيانات الفرق الحديثة وفحوصات النشر في BTTSPredict.',
          btts: 'توقعات BTTS',
          over: 'توقعات أكثر من 2.5',
        }

  return (
    <div className="min-h-screen flex flex-col text-papier page-design page-design--score-exact">
      <Navbar />
      <main id="main-content" className="flex-1">
        <nav aria-label={lang === 'en' ? 'Breadcrumb' : lang === 'ar' ? 'مسار التنقل' : "Fil d'Ariane"} className="text-xs text-cendre mb-2 max-w-5xl mx-auto px-4 pt-4">
          <Link href={home} className="hover:text-primary">{t.common.home}</Link>
          <span className="mx-1">/</span>
          <span>{lang === 'fr' ? 'Score exact IA' : lang === 'ar' ? 'النتيجة الدقيقة بالذكاء الاصطناعي' : 'AI Correct Score'}</span>
        </nav>

        <section className="max-w-5xl mx-auto px-4 pt-2 pb-4">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2 border border-edge bg-panel text-primary">
            {copy.badge}
          </span>
          <AnimatedTitle as="h1" text={copy.title} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }} />
          <p className="max-w-3xl text-sm leading-6 text-cendre">{copy.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={localizedPath('/btts/predictions/today', lang)} className="inline-flex min-h-10 items-center justify-center rounded-xl border border-edge px-3 py-2 text-sm font-semibold text-papier hover:border-primary">{copy.btts}</Link>
            <Link href={localizedPath('/over-2-5/predictions/today', lang)} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-edge px-4 py-2 text-sm font-semibold text-papier hover:border-primary">{copy.over}</Link>
          </div>
        </section>

        <CorrectScoreFeed locale={lang} initialPicks={initialPicks} />

        <div className="max-w-5xl mx-auto px-4 py-5" aria-label={lang === 'fr' ? 'Partenaires' : lang === 'en' ? 'Partners' : 'الشركاء'}>
          <BookmakerCardLinks locale={lang} placement="exact-score-partner-rail" compact />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function AICorrectScorePage() {
  return <AICorrectScorePageClient />
}
