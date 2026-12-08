// Page-specific conversion layout; SEO metadata remains owned by the route module.
'use client'

import Link from 'next/link'
import { Navbar, Footer, FreePredictions } from '@/components/bttsbet'
import { useLanguage } from './LanguageSwitcher'
import VipButtons from './VipButtons'
import PromoCodeSection from './PromoCodeSection'

export default function LocalizedCombinedPredictionsClient() {
  const { lang } = useLanguage()
  const en = lang === 'en'
  const ar = lang === 'ar'
  const path = (value: string) => lang === 'fr' ? value : `/${lang}${value}`
  const copy = en ? {
    eyebrow: 'DAILY MATCH INTELLIGENCE',
    title: 'BTTS and Over 2.5 Predictions Today',
    intro: 'Explore today’s selected matches, the two goal markets, recent team form and the reasoning behind each available pick.',
    live: 'TODAY’S MATCH BOARD',
    publicHistory: 'Public results history',
    vipHistory: 'VIP results history',
    vipTitle: 'Go beyond the public picks',
    vipText: 'Compare the public tracking with the VIP winning record, then explore the private analysis and additional selections available to members.',
    methodology: 'How our analysis works',
    scoreNote: 'Score projections are indicative estimates from recent goals data, not guaranteed exact scores.',
    responsible: 'Predictions are estimates, not guarantees. Check the match data and make your own decisions. 18+.',
  } : ar ? {
    eyebrow: 'تحليل المباريات اليومي',
    title: 'توقعات BTTS وأكثر من 2.5 اليوم',
    intro: 'اكتشف مباريات اليوم المختارة وأسواق الأهداف وحالة الفريقين الأخيرة وأسباب كل اختيار متاح.',
    live: 'مباريات اليوم',
    publicHistory: 'سجل النتائج العام',
    vipHistory: 'سجل نتائج VIP',
    vipTitle: 'اكتشف ما وراء الاختيارات العامة',
    vipText: 'قارن سجل النتائج العامة بسجل انتصارات VIP، ثم اكتشف التحليلات والاختيارات الإضافية للأعضاء.',
    methodology: 'كيف نحلل المباريات',
    scoreNote: 'النتيجة التقديرية مبنية على بيانات الأهداف الأخيرة وليست نتيجة دقيقة مضمونة.',
    responsible: 'التوقعات تقديرية وليست مضمونة. راجع البيانات واتخذ قراراتك بنفسك. 18+.',
  } : {
    eyebrow: 'ANALYSE FOOTBALL QUOTIDIENNE',
    title: 'Prédictions BTTS et Over 2.5 du jour',
    intro: 'Retrouvez les matchs sélectionnés, les deux marchés de buts, la forme récente des équipes et les éléments qui expliquent chaque sélection disponible.',
    live: 'TABLEAU DES MATCHS DU JOUR',
    publicHistory: 'Historique public des résultats',
    vipHistory: 'Historique des résultats VIP',
    vipTitle: 'Allez plus loin que les pronostics publics',
    vipText: 'Comparez le suivi public avec les victoires affichées dans l’historique VIP, puis découvrez les analyses privées et les sélections supplémentaires réservées aux membres.',
    methodology: 'Notre méthode d’analyse',
    scoreNote: 'Les projections de score sont des estimations indicatives fondées sur les buts récents, pas des scores exacts garantis.',
    responsible: 'Les pronostics restent des estimations, jamais des garanties. Vérifiez les données et gardez votre jugement. 18+.',
  }

  return (
    <div lang={lang} dir={ar ? 'rtl' : 'ltr'} className="bp-content-page min-h-screen bg-[#080D14] text-[#F2F6FA]">
      <Navbar />
      <main id="main-content" className="bp-content-page__main !max-w-none !px-0">
        <header className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_rgba(47,125,255,0.18),_transparent_58%),linear-gradient(180deg,#101A29_0%,#080D14_100%)]">
          <div className="mx-auto max-w-[1120px] px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-12">
            <p className="mb-3 text-[10px] font-black tracking-[0.24em] text-[#8FB8FF]">{copy.eyebrow}</p>
            <h1 className="max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">{copy.title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#B6C3D2] sm:text-base">{copy.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={path('/historique')} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10">{copy.publicHistory}</Link>
              <Link href={`${path('/vip')}#historique-vip`} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#D7B875]/50 bg-[#D7B875]/10 px-4 py-3 text-sm font-bold text-[#F2D49A] transition hover:bg-[#D7B875]/20">{copy.vipHistory}</Link>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-[1120px] px-4 pt-7 sm:px-6 sm:pt-9" aria-label={copy.live}>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-black tracking-[0.2em] text-[#6FA4FF]">BTTSPREDICT · MATCH CENTER</p>
              <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">{copy.live}</h2>
            </div>
            <Link href={path('/methodologie')} className="text-xs font-semibold text-[#91B9FF] underline-offset-4 hover:underline">{copy.methodology} ↗</Link>
          </div>
        </section>
        <FreePredictions marketFilter="combined" presentation="editorial" />

        <section className="mx-auto max-w-[1120px] px-4 pb-8 sm:px-6">
          <div className="grid gap-4 rounded-2xl border border-[#D7B875]/25 bg-[linear-gradient(135deg,rgba(215,184,117,0.10),rgba(16,26,41,0.75))] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
            <div>
              <p className="text-[10px] font-black tracking-[0.2em] text-[#D7B875]">BTTSPREDICT VIP</p>
              <h2 className="mt-2 text-xl font-black sm:text-2xl">{copy.vipTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#B6C3D2]">{copy.vipText}</p>
            </div>
            <div className="flex flex-col gap-2">
              <VipButtons locale={lang} />
              <Link href={`${path('/vip')}#historique-vip`} className="text-center text-xs font-semibold text-[#F2D49A] underline underline-offset-4">{copy.vipHistory}</Link>
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] leading-5 text-[#8291A3]">{copy.scoreNote} {copy.responsible}</p>
        </section>

        <div className="mx-auto max-w-[1120px] px-4 pb-8 sm:px-6">
          <PromoCodeSection lang={lang} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
