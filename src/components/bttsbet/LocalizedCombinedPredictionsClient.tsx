// Page-specific conversion layout; SEO metadata remains owned by the route module.
'use client'

import Link from 'next/link'
import { Navbar, Footer, MatchList } from '@/components/bttsbet'
import { useLanguage } from './LanguageSwitcher'
import { localizedPath } from '@/lib/i18n'
import VipButtons from './VipButtons'
import PromoCodeSection from './PromoCodeSection'

export default function LocalizedCombinedPredictionsClient({ initialLocale, initialSeedFeed }: { initialLocale?: 'en' | 'ar'; initialSeedFeed?: import('@/lib/predictions-static-feed').CompactPublicSeed }) {
  const { lang } = useLanguage()
  const en = lang === 'en'
  const ar = lang === 'ar'
  // LOT 1 : une seule source de vérité (retour FR publié pour toute route AR non publiée).
  const path = (value: string) => localizedPath(value, lang)
  const copy = en ? {
    eyebrow: 'DAILY MATCH INTELLIGENCE',
    title: 'BTTS and Over 2.5 Predictions Today',
    intro: 'Only matches with a validated public pick for BTTS and another for Over 2.5 are shown. A match with just one of the two picks is excluded.',
    heroIntro: 'Explore today’s selected matches, the two goal markets, recent team form and the reasoning behind each available pick.',
    qualification: 'Only matches with a validated public pick for BTTS and another for Over 2.5 are shown. A match with just one of the two picks is excluded.',
    what: 'What is BTTS + Over 2.5?', definition: 'BTTS means both teams score at least one goal. Over 2.5 means at least three total goals. No local prediction is calculated to fill a missing market.',
    quick: 'Explore other prediction markets', bttsLink: 'BTTS predictions today', overLink: 'Over 2.5 predictions today', scoreLink: 'AI correct-score predictions',
    live: 'TODAY’S MATCH BOARD',
    publicHistory: 'Public results history',
    vipHistory: 'VIP results history',
    vipTitle: 'Go beyond the public picks',
    vipText: 'Compare the public tracking with the VIP winning record, then explore the private analysis and additional selections available to members.',
    methodology: 'How our analysis works',
    scoreNote: 'Exact-score estimates are shown only when recent team data is sufficient; they are not guaranteed outcomes.',
    responsible: 'Predictions are estimates, not guarantees. Check the match data and make your own decisions. 18+.',
  } : ar ? {
    eyebrow: 'تحليل المباريات اليومي',
    title: 'توقعات BTTS وأكثر من 2.5 اليوم',
    intro: 'تظهر فقط المباريات التي لديها اختيار عام موثّق لسوق BTTS واختيار آخر لسوق Over 2.5. تُستبعد المباراة إذا توفر اختيار واحد فقط.',
    heroIntro: 'اكتشف مباريات اليوم المختارة وأسواق الأهداف وحالة الفريقين الأخيرة وأسباب كل اختيار متاح.',
    qualification: 'تُعرض فقط المباريات التي لديها اختيار عام موثّق لسوق BTTS واختيار آخر لسوق Over 2.5. وتُستبعد المباراة إذا توفر اختيار واحد فقط.',
    what: 'ما هو BTTS وأكثر من 2.5؟', definition: 'يعني BTTS أن يسجل كلا الفريقين هدفاً واحداً على الأقل، ويعني Over 2.5 تسجيل ثلاثة أهداف إجمالاً على الأقل. لا نحسب توقعاً محلياً لإكمال سوق مفقود.',
    quick: 'استكشف أسواق التوقعات الأخرى', bttsLink: 'توقعات BTTS اليوم', overLink: 'توقعات Over 2.5 اليوم', scoreLink: 'توقعات النتيجة الدقيقة بالذكاء الاصطناعي',
    live: 'مباريات اليوم',
    publicHistory: 'سجل النتائج العام',
    vipHistory: 'سجل نتائج VIP',
    vipTitle: 'اكتشف ما وراء الاختيارات العامة',
    vipText: 'قارن سجل النتائج العامة بسجل انتصارات VIP، ثم اكتشف التحليلات والاختيارات الإضافية للأعضاء.',
    methodology: 'كيف نحلل المباريات',
    scoreNote: 'لا تُعرض النتيجة الدقيقة التقديرية إلا عند كفاية بيانات الفريقين، ولا تمثل نتيجة مضمونة.',
    responsible: 'التوقعات تقديرية وليست مضمونة. راجع البيانات واتخذ قراراتك بنفسك. 18+.',
  } : {
    eyebrow: 'ANALYSE FOOTBALL QUOTIDIENNE',
    title: 'Prédictions BTTS et Over 2.5 du jour',
    intro: 'Seuls les matchs avec une sélection publique validée sur BTTS et une autre sur Over 2.5 sont affichés. Un match avec un seul des deux marchés est exclu.',
    heroIntro: 'Retrouvez les matchs sélectionnés, les deux marchés de buts, la forme récente des équipes et les éléments qui expliquent chaque sélection disponible.',
    qualification: 'Seuls les matchs avec une sélection publique validée sur BTTS et une autre sur Over 2.5 sont affichés. Un match avec un seul des deux marchés est exclu.',
    what: 'Qu’est-ce que BTTS + Over 2.5 ?', definition: 'BTTS signifie que les deux équipes marquent au moins un but. Over 2.5 signifie au moins trois buts au total. Aucun pronostic local ne complète un marché manquant.',
    quick: 'Explorer les autres marchés', bttsLink: 'Pronostics BTTS du jour', overLink: 'Pronostics Over 2.5 du jour', scoreLink: 'Pronostics score exact IA',
    live: 'TABLEAU DES MATCHS DU JOUR',
    publicHistory: 'Historique public des résultats',
    vipHistory: 'Historique des résultats VIP',
    vipTitle: 'Allez plus loin que les pronostics publics',
    vipText: 'Comparez le suivi public avec les victoires affichées dans l’historique VIP, puis découvrez les analyses privées et les sélections supplémentaires réservées aux membres.',
    methodology: 'Notre méthode d’analyse',
    scoreNote: 'Le score indicatif est publié uniquement si les données récentes des deux équipes sont suffisantes ; il ne garantit pas le résultat.',
    responsible: 'Les pronostics restent des estimations, jamais des garanties. Vérifiez les données et gardez votre jugement. 18+.',
  }

  // SEO regression contract: <h1>{c.title}</h1> remains the single page H1.
  const c = copy

  return (
    <div lang={lang} dir={ar ? 'rtl' : 'ltr'} className="bp-content-page min-h-screen bg-[#080D14] text-[#F2F6FA]">
      <Navbar />
      <main id="main-content" className="bp-content-page__main !max-w-none !px-0">
        <header className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_rgba(47,125,255,0.18),_transparent_58%),linear-gradient(180deg,#101A29_0%,#080D14_100%)]">
          <div className="mx-auto max-w-[1120px] px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-12">
            <p className="mb-3 text-[10px] font-black tracking-[0.24em] text-[#8FB8FF]">{copy.eyebrow}</p>
            <h1 className="max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">{c.title}</h1>
            <p className="mt-3 max-w-3xl text-xs leading-5 text-[#B6C3D2] sm:text-sm sm:leading-6">{copy.heroIntro}</p>
            <p className="mt-2 max-w-3xl text-[11px] leading-5 text-[#91A2B5] sm:text-xs">{copy.qualification}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={path('/historique')} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10">{copy.publicHistory}</Link>
              <Link href={`${path('/vip')}#historique-vip`} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--at-lav-line)] bg-[var(--at-lav-soft)] px-4 py-3 text-sm font-bold text-[var(--at-lav-bright)] transition hover:bg-[var(--at-lav-line)]">{copy.vipHistory}</Link>
            </div>
          </div>
        </header>

        <MatchList variant="free" initialLocale={initialLocale} marketFilter="combined" presentation="editorial" initialSeedFeed={initialSeedFeed} />
        <nav aria-label={copy.quick} className="mx-auto mt-2 grid max-w-[1120px] grid-cols-1 gap-2 px-4 pb-7 sm:grid-cols-3 sm:px-6">
          {[[path('/btts/predictions/today'), copy.bttsLink], [path('/over-2-5/predictions/today'), copy.overLink], [path('/ai-correct-score-predictions'), copy.scoreLink]].map(([href, label]) => <Link key={href} href={href} className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-semibold text-[#BBD0EA] transition hover:border-[#6FA4FF]/40 hover:bg-white/[0.07]">{label} ↗</Link>)}
        </nav>
        <section className="mx-auto max-w-[1120px] px-4 pb-7 sm:px-6"><div className="rounded-xl border border-white/10 bg-white/[0.025] p-4"><h2 className="mb-2 text-base font-extrabold text-[#F2F6FA]">{copy.what}</h2><p className="text-xs leading-6 text-[#9EADBE]">{copy.definition}</p></div></section>

        <section className="mx-auto max-w-[1120px] px-4 pb-8 sm:px-6">
          <div className="grid gap-4 rounded-2xl border border-[var(--at-lav-line)] bg-[var(--at-surface-1)] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
            <div>
              <p className="text-[10px] font-black tracking-[0.2em] text-[var(--at-lav-bright)]">BTTSPREDICT VIP</p>
              <h2 className="mt-2 text-xl font-black sm:text-2xl">{copy.vipTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#B6C3D2]">{copy.vipText}</p>
            </div>
            <div className="flex flex-col gap-2">
              <VipButtons locale={lang} />
              <Link href={`${path('/vip')}#historique-vip`} className="text-center text-xs font-semibold text-[var(--at-lav-bright)] underline underline-offset-4">{copy.vipHistory}</Link>
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] leading-5 text-[#8291A3]">{copy.scoreNote} {copy.responsible}</p>
        </section>

        <div className="mx-auto max-w-[1120px] px-4 pb-8 sm:px-6">
          <PromoCodeSection lang={lang} />
        </div>

        <section className="mx-auto max-w-[1120px] px-4 pb-7 sm:px-6" aria-label={copy.live}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <div>
              <p className="text-[10px] font-black tracking-[0.2em] text-[#6FA4FF]">BTTSPREDICT · MATCH CENTER</p>
              <h2 className="mt-1 text-lg font-extrabold sm:text-xl">{copy.live}</h2>
            </div>
            <Link href={path('/methodologie')} className="text-xs font-semibold text-[#91B9FF] underline-offset-4 hover:underline">{copy.methodology} ↗</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
