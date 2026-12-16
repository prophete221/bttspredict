import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import LocalizedPromoClient from '@/components/bttsbet/LocalizedPromoClient'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'
import { buildPromoFaqJsonLd } from '@/lib/promo-faq'
import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'
import { promoSeoTitle, promoSeoDescription } from '@/lib/promo-seo'
import { PROMO_REVIEW_DATE } from '@/lib/promo-build-date.generated'

const SITE_URL = 'https://bttspredict.com'
const FR_URL = `${SITE_URL}/code-promo-linebet`
const EN_URL = `${SITE_URL}/en/code-promo-linebet`
const TITLE_EN = promoSeoTitle('linebet', 'en')

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/code-promo-linebet-senegal')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (locale !== 'en') return {}
  const description = promoSeoDescription('linebet', 'en')
  return {
    title: TITLE_EN,
    description,
    alternates: {
      canonical: EN_URL,
      languages: { fr: FR_URL, en: EN_URL, 'x-default': FR_URL },
    },
    openGraph: {
      title: TITLE_EN,
      description,
      url: EN_URL,
      siteName: 'BTTSPredict',
      type: 'article',
      locale: 'en_US',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: TITLE_EN }],
    },
    twitter: { card: 'summary_large_image', title: TITLE_EN, description, images: ['/og-image.png'] },
    robots: { index: false, follow: true },
  }
}

export default async function LegacyLocalizedLinebetPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== 'en') notFound()
  const lang = 'en' as const
  const faqLd = buildPromoFaqJsonLd('linebet', lang)
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE_EN,
    description: promoSeoDescription('linebet', 'en'),
    url: EN_URL,
    author: { '@type': 'Organization', name: 'BTTSPredict', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'BTTSPredict', url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': EN_URL },
    dateModified: PROMO_REVIEW_DATE,
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Linebet promo code VISION221', item: EN_URL },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <LocalizedPromoClient bookmaker="linebet" />
      <PromoValueContent bookmaker="linebet" lang={lang} />
      <PromoRelatedLinks bookmaker="linebet" lang={lang} />
    </>
  )
}
