import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { buildPromoFaqJsonLd } from '@/lib/promo-faq'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'
import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'
import { promoSeoTitle, promoSeoDescription } from '@/lib/promo-seo'
import { PROMO_PUBLISHED_DATE, PROMO_REVIEW_DATE } from '@/lib/promo-build-date.generated'

const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })
const Btts221PromoClient = dynamic(() => import('@/components/bttsbet/Btts221PromoClient'), { loading: () => null })

const SITE_URL = 'https://bttspredict.com'
const SLUG = 'bonus-888starz-btts221'
const PAGE_URL = `${SITE_URL}/${SLUG}`
const TITLE = promoSeoTitle('888starz', 'fr', 'tutorial')
const DESCRIPTION = promoSeoDescription('888starz', 'fr', 'tutorial')
const OPEN_GRAPH_TITLE = TITLE
const OPEN_GRAPH_DESCRIPTION = DESCRIPTION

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
    datePublished: PROMO_PUBLISHED_DATE,
    dateModified: PROMO_REVIEW_DATE,
  }
}

function breadcrumbJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Tutoriel 888Starz : code btts221', item: PAGE_URL },
    ],
  }
}

export default function Bonus888StarzBtts221Page() {
  const faq = buildPromoFaqJsonLd('888starz', 'fr')
  return (
    <div className="min-h-screen bg-dark-800 text-papier">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <a href="#star888-title" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-emerald focus:text-dark-900 focus:font-bold focus:rounded-lg">Aller directement au code 888Starz btts221</a>
      <main id="main-content">
      <nav aria-label="Navigation de cette page" className="mx-auto max-w-5xl px-5 pt-5">
        <a href="/bonus-888starz" className="text-emerald underline underline-offset-4">Vous cherchez la page 888Starz ? Consultez la fiche du code partenaire et ses conditions de vérification.</a>
      </nav>
      <Btts221PromoClient lang="fr" />
      <PromoValueContent bookmaker="888starz" lang="fr" />
      <PromoRelatedLinks bookmaker="888starz-tutorial" lang="fr" />
      </main>
      <Footer />
    </div>
  )
}
