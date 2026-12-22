import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import { isLocale, LOCALE_META, type Locale } from '@/lib/i18n'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'
import PromoCodeSection from '@/components/bttsbet/PromoCodeSection'
import { readPublicPredictionsPayload } from '@/lib/predictions-static-feed'
import { buildBttsTodayDashboardData } from '@/lib/btts-today-dashboard-data'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })
const MatchList = dynamic(() => import('@/components/bttsbet/MatchList'), { loading: () => null, ssr: true })

export const dynamicParams = false
export function generateStaticParams() {
  return getStaticLocaleParams('/btts/predictions/today')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: value } = await params
  // LOT 1 (M1.1) : page AR restaurée — canonical = URL historique /ar/btts/predictions/today.
  if (value === 'ar') {
    const meta = RESTORED_AR_META['/btts/predictions/today']
    return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/btts/predictions/today'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  }
  if (!isLocale(value) || value !== 'en') return {}
  const locale = value as Locale
  const url = `https://bttspredict.com/${locale}/btts/predictions/today`
  const title = 'BTTS Predictions Today — Free Football Picks'
  const description = 'Free BTTS predictions for international football matches, with statistical data, public history and responsible betting information. 18+.'
  return {
    title, description,
    alternates: { canonical: url, languages: { fr: 'https://bttspredict.com/btts/predictions/today', en: 'https://bttspredict.com/en/btts/predictions/today', 'x-default': 'https://bttspredict.com/btts/predictions/today' } },
    openGraph: { title, description, url, siteName: 'BTTSPredict', type: 'website', locale: LOCALE_META[locale].htmlLang, images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] },
  }
}

export default async function LocalizedBttsTodayPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params
  // LOT 1 : l'AR est servi sur cette route restaurée (contenu déjà bilingue).
  if (!isLocale(value) || (value !== 'en' && value !== 'ar')) notFound()

  // Seed the static HTML with the same strict, validated public feed used by the client.
  // This makes match names and picks available before JavaScript executes (search/AI crawlers).
  const initialNow = Date.now()
  const initialDashboard = buildBttsTodayDashboardData(readPublicPredictionsPayload(), new Date(initialNow))
  const predictionList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BTTS Predictions Today — validated public football picks',
    numberOfItems: initialDashboard.matches.length,
    itemListElement: initialDashboard.matches.map((match, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${match.home} vs ${match.away}`,
      description: `${match.league} · ${match.date} ${match.time} · BTTS: ${match.aiPicks.find(pick => pick.market === 'BTTS')?.prediction || '—'} · Over 2.5: ${match.aiPicks.find(pick => pick.market === 'O2.5')?.prediction || '—'}`,
    })),
  }

  return (
    <div className="page-design page-design--btts min-h-screen bg-[#0B0F14] flex flex-col text-[#F2F6FA]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <h1 className="sr-only">BTTS Predictions Today</h1>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(predictionList).replace(/</g, '\\u003c') }} />
        <MatchList variant="dashboard" initialLocale={value as Locale} initialDashboard={initialDashboard} initialNow={initialNow} />
        <PromoCodeSection lang={value as Locale} />
      </main>
      <Footer />
    </div>
  )
}
