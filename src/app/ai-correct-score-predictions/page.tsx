'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useLanguage } from '@/components/bttsbet/LanguageSwitcher'
import { translationsFor, localizedPath } from '@/lib/i18n'
import AnimatedTitle from '@/components/bttsbet/HeroWordmark'
import BookmakerCardLinks from '@/components/bttsbet/BookmakerCardLinks'
import PromoCodeSection from '@/components/bttsbet/PromoCodeSection'
import CorrectScoreFeed from '@/components/bttsbet/CorrectScoreFeed'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })

export default function AICorrectScorePage() {
  const { lang } = useLanguage()
  const t = translationsFor(lang)
  const home = lang === 'fr' ? '/' : `/${lang}`
  const copy = lang === 'fr'
    ? {
        title: 'Prédictions de score exact par IA',
        badge: 'Scores exacts · Sélections du modèle',
        intro: 'Découvrez les scores exacts estimés pour les prochaines rencontres, à partir des données récentes des équipes et des contrôles de publication BTTSPredict.',
        warning: 'Chaque probabilité représente une estimation du modèle. Elle ne constitue ni une certitude ni une garantie de résultat. 18+.',
        btts: 'Pronostics BTTS',
        over: 'Pronostics Plus de 2,5 buts',
      }
    : lang === 'en'
      ? {
          title: 'AI Correct Score Predictions',
          badge: 'Exact scores · Model selections',
          intro: 'Explore estimated exact scores for upcoming fixtures, based on recent team data and BTTSPredict publication checks.',
          warning: 'Each probability is a model estimate, not a certainty or a guarantee of the result. 18+.',
          btts: 'BTTS predictions',
          over: 'Over 2.5 predictions',
        }
      : {
          title: 'توقعات النتيجة الدقيقة بالذكاء الاصطناعي',
          badge: 'النتائج الدقيقة · اختيارات النموذج',
          intro: 'اكتشف النتائج الدقيقة المقدّرة للمباريات القادمة اعتماداً على بيانات الفرق الحديثة وفحوصات النشر في BTTSPredict.',
          warning: 'كل احتمال هو تقدير للنموذج وليس يقيناً أو ضماناً للنتيجة. 18+.',
          btts: 'توقعات BTTS',
          over: 'توقعات أكثر من 2.5',
        }

  return (
    <div className="min-h-screen flex flex-col text-papier page-design page-design--score-exact">
      <Navbar />
      <main id="main-content" className="flex-1">
        <nav aria-label={lang === 'en' ? 'Breadcrumb' : lang === 'ar' ? 'مسار التنقل' : "Fil d'Ariane"} className="text-xs text-cendre mb-4 max-w-5xl mx-auto px-4 pt-8">
          <Link href={home} className="hover:text-primary">{t.common.home}</Link>
          <span className="mx-1">/</span>
          <span>{lang === 'fr' ? 'Score exact IA' : lang === 'ar' ? 'النتيجة الدقيقة بالذكاء الاصطناعي' : 'AI Correct Score'}</span>
        </nav>

        <section className="max-w-5xl mx-auto px-4 pt-4 pb-7">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-4 border border-edge bg-panel text-primary">
            {copy.badge}
          </span>
          <AnimatedTitle as="h1" text={copy.title} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }} />
          <p className="text-base sm:text-lg text-cendre leading-relaxed max-w-3xl">{copy.intro}</p>
          <p className="text-sm text-cendre leading-relaxed max-w-3xl mt-3">{copy.warning}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={localizedPath('/btts/predictions/today', lang)} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-edge px-4 py-2 text-sm font-semibold text-papier hover:border-primary">{copy.btts}</Link>
            <Link href={localizedPath('/over-2-5/predictions/today', lang)} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-edge px-4 py-2 text-sm font-semibold text-papier hover:border-primary">{copy.over}</Link>
          </div>
        </section>

        <CorrectScoreFeed locale={lang} />

        <div className="max-w-5xl mx-auto px-4 py-5" aria-label={lang === 'fr' ? 'Partenaires' : lang === 'en' ? 'Partners' : 'الشركاء'}>
          <BookmakerCardLinks locale={lang} placement="exact-score-partner-rail" compact />
        </div>
        <PromoCodeSection lang={lang} />
      </main>
      <Footer />
    </div>
  )
}
