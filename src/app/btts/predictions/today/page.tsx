import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import MatchList from '@/components/bttsbet/MatchList'
import PromoCodeSection from '@/components/bttsbet/PromoCodeSection'
import { buildBttsTodayDashboardData } from '@/lib/btts-today-dashboard-data'
import { readPublicPredictionsPayload } from '@/lib/predictions-static-feed'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })

const TITLE = 'Pronostics BTTS du jour — Sélections gratuites'
const DESCRIPTION = 'Sélections BTTS publiques affichées après validation pour les matchs à venir. Aucun résultat futur n’est garanti. 18+.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://bttspredict.com/btts/predictions/today',
    languages: {
      fr: 'https://bttspredict.com/btts/predictions/today',
      en: 'https://bttspredict.com/en/btts/predictions/today',
      'x-default': 'https://bttspredict.com/btts/predictions/today',
    },
  },
  robots: process.env.NODE_ENV === 'development'
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://bttspredict.com/btts/predictions/today',
    siteName: 'BTTSPredict',
    type: 'website',
    locale: 'fr_FR',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }],
  },
}

export default function BTTSPredictionsTodayPage() {
  const initialNow = Date.now()
  const initialDashboard = buildBttsTodayDashboardData(readPublicPredictionsPayload(), new Date(initialNow))
  const predictionList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Pronostics BTTS du jour — sélections publiques validées',
    numberOfItems: initialDashboard.matches.length,
    itemListElement: initialDashboard.matches.map((match, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: match.home + ' vs ' + match.away,
      description: match.league + ' · ' + match.date + ' ' + match.time +
        ' · BTTS : ' + (match.aiPicks.find(pick => pick.market === 'BTTS')?.prediction || '—') +
        ' · Over 2,5 : ' + (match.aiPicks.find(pick => pick.market === 'O2.5')?.prediction || '—'),
    })),
  }
  return (
    <div className="page-design page-design--btts min-h-screen bg-[#0B0F14] flex flex-col text-[#F2F6FA]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <h1 className="sr-only">Pronostics BTTS du jour</h1>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(predictionList).replace(/</g, '\\u003c') }} />
        <MatchList variant="dashboard" initialDashboard={initialDashboard} initialNow={initialNow} />
        <PromoCodeSection lang="fr" />
      </main>
      <Footer />
    </div>
  )
}
