import type { Metadata } from 'next'
import { Navbar, Footer } from '@/components/bttsbet'
import MelbetClient from './MelbetClient'
import PromoVerificationGuide from '@/components/bttsbet/PromoVerificationGuide'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'
import { buildPromoFaqJsonLd } from '@/lib/promo-faq'
import { getDakarDateString } from '@/lib/dakar-date'
import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'

const SITE_URL = 'https://bttspredict.com'
const SLUG = 'code-promo-melbet'
const PAGE_URL = `${SITE_URL}/${SLUG}`
const TITLE = 'Code promo Melbet Bttswin : jusqu’à 300 % de bonus (décembre 2026)'
const DESCRIPTION = 'Code Melbet Bttswin (B majuscule) : bonus de dépôt annoncé jusqu’à 300 %, cashback et bonus hebdomadaires. Guide d’utilisation en 4 étapes et vérifications avant dépôt. 18+.'
const OPEN_GRAPH_TITLE = TITLE
const OPEN_GRAPH_DESCRIPTION = 'Code Melbet Bttswin : bonus de dépôt annoncé à 300 %, cashback et bonus hebdomadaires. Vérifiez les conditions applicables à votre pays et votre compte chez Melbet. 18+.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      fr: PAGE_URL,
      en: `${SITE_URL}/en/${SLUG}`,
      ar: `${SITE_URL}/ar/${SLUG}`,
      'x-default': PAGE_URL,
    },
  },
  robots: { index: true, follow: true },
  openGraph: { title: OPEN_GRAPH_TITLE, description: OPEN_GRAPH_DESCRIPTION, url: PAGE_URL, siteName: 'BTTSPredict', type: 'article', locale: 'fr_FR', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: OPEN_GRAPH_TITLE }] },
  twitter: { card: 'summary_large_image', title: OPEN_GRAPH_TITLE, description: OPEN_GRAPH_DESCRIPTION, images: ['/og-image.png'] },
}

function articleJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    author: { '@type': 'Organization', name: 'BTTSPredict', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'BTTSPredict', url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
    dateModified: getDakarDateString(),
  }
}

function breadcrumbJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Code promo Melbet Bttswin', item: PAGE_URL },
    ],
  }
}

export default function CodePromoMelbetPage() {
  const faq = buildPromoFaqJsonLd('melbet', 'fr')
  return (
    <div className="mel min-h-screen bg-dark-800 flex flex-col text-papier">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-emerald focus:text-dark-900 focus:font-bold focus:rounded-lg">Aller au contenu principal</a>
      <Navbar />
      <main id="main-content" className="flex-1 relative z-10" style={{ paddingBottom: 'calc(80px + env(safe-area-inset-bottom, 0px))' }}>
        <MelbetClient />
        <PromoVerificationGuide bookmaker="melbet" lang="fr" />
        <PromoValueContent bookmaker="melbet" lang="fr" />
        <PromoRelatedLinks bookmaker="melbet" lang="fr" />
      </main>
      <Footer />
    </div>
  )
}
