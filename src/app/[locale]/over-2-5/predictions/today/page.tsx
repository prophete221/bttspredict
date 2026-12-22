import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isLocale, LOCALE_META, type Locale, translationsFor } from '@/lib/i18n'
import { getInitialPredictionsSeed } from '@/lib/predictions-static-feed'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'

import AnimatedTitle from '@/components/bttsbet/HeroWordmark'
import VipButtons from '@/components/bttsbet/VipButtons'
import PromoCodeSection from '@/components/bttsbet/PromoCodeSection'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })
const MatchList = dynamic(() => import('@/components/bttsbet/MatchList'), { loading: () => null })

export const dynamicParams = false
export function generateStaticParams() {
  return getStaticLocaleParams('/over-2-5/predictions/today')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: value } = await params
  // LOT 1 (M1.1) : /ar/over-2-5/predictions/today restaurée.
  if (value === 'ar') {
    const meta = RESTORED_AR_META['/over-2-5/predictions/today']
    return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/over-2-5/predictions/today'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  }
  if (!isLocale(value) || value !== 'en') return {}
  const locale = value as Locale
  const url = `https://bttspredict.com/${locale}/over-2-5/predictions/today`
  const title = 'Over 2.5 Predictions Today — Goal Analysis'
  const description = 'Upcoming Over 2.5 picks are shown only after passing the publication checks. No future outcome is guaranteed. 18+.'
  return {
    title, description,
    alternates: { canonical: url, languages: { fr: 'https://bttspredict.com/over-2-5/predictions/today', en: 'https://bttspredict.com/en/over-2-5/predictions/today', 'x-default': 'https://bttspredict.com/over-2-5/predictions/today' } },
    openGraph: { title, description, url, siteName: 'BTTSPredict', type: 'website', locale: LOCALE_META[locale].htmlLang },
  }
}

export default async function LocalizedOver25TodayPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params
  // LOT 1 : l'AR est servi (translationsFor + FreePredictions rendent déjà l'AR).
  if (!isLocale(value) || (value !== 'en' && value !== 'ar')) notFound()
  const t = translationsFor(value)
  const isAr = false
  return (
    <div className="page-design page-design--over25 min-h-screen bg-[#0B0F14] flex flex-col text-[#F2F6FA]">
      <Navbar />
      <main id="main-content" className="flex-1" style={{ paddingBottom: 'calc(140px + env(safe-area-inset-bottom, 0px))' }}>
        <nav aria-label={t.common.home} className="text-xs text-[#9DABBB] mb-4 max-w-5xl mx-auto px-4 pt-8">
          <Link href={`/${value}`} className="hover:text-[#2F7DFF]">{t.common.home}</Link><span className="mx-1">/</span><span>Over 2.5 Today</span>
        </nav>
        <section className="over25-intro-section page-design__hero-wrap max-w-5xl mx-auto px-4 pt-4 pb-6">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-4" style={{ backgroundColor: 'rgba(91, 169, 255, 0.12)', color: '#2F7DFF', border: '1px solid rgba(91, 169, 255, 0.25)' }}>Over 2.5 · Total goals</span>
          <AnimatedTitle as="h1" text={isAr ? 'توقعات Over 2.5 اليوم' : 'Over 2.5 Predictions Today'} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }} />
          <p className="text-base sm:text-lg text-[#9DABBB] leading-relaxed mb-3 max-w-3xl mx-auto">{isAr ? 'المباريات القادمة التي يتوفر لها اختيار Over 2.5 اجتاز التحقق؛ أي ثلاثة أهداف على الأقل. لا نعرض مباراة بلا اختيار لهذا السوق.' : 'Upcoming matches with a validated Over 2.5 pick. Matches without a pick for this market are excluded.'}</p>
          <p className="text-sm text-[#9DABBB] leading-relaxed max-w-3xl mx-auto">{t.legal.noGuarantee} {t.legal.eighteen}</p>
          <div className="mt-5 flex justify-center">
            <VipButtons locale={value as Locale} />
          </div>
        </section>

        <section className="over25-results-section page-design__feed max-w-5xl mx-auto px-4 pb-12">
          <MatchList variant="free" initialLocale={value as Locale} marketFilter="over25" initialSeedFeed={getInitialPredictionsSeed()} />
        </section>

        <PromoCodeSection lang="en" />
      </main>
      <Footer />
    </div>
  )
}
