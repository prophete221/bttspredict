import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Btts221PromoClient from '@/components/bttsbet/Btts221PromoClient'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n'
import { buildPromoFaqJsonLd } from '@/lib/promo-faq'
import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'
import { promoSeoTitle, promoSeoDescription } from '@/lib/promo-seo'
import { PROMO_PUBLISHED_DATE, PROMO_REVIEW_DATE } from '@/lib/promo-build-date.generated'

const SITE_URL = 'https://bttspredict.com'
const SLUG = 'bonus-888starz-btts221'
const FR_URL = `${SITE_URL}/${SLUG}`
const EN_URL = `${SITE_URL}/en/${SLUG}`
const AR_URL = `${SITE_URL}/ar/${SLUG}`
type LocalizedLang = 'en' | 'ar'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/bonus-888starz-btts221')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isEnglish = locale === 'en'
  if (!isEnglish && locale !== 'ar') notFound()
  const title = isEnglish ? promoSeoTitle('888starz', 'en', 'tutorial') : promoSeoTitle('888starz', 'ar', 'tutorial')
  const description = isEnglish ? promoSeoDescription('888starz', 'en', 'tutorial') : promoSeoDescription('888starz', 'ar', 'tutorial')
  return {
    title,
    description,
    alternates: {
      canonical: isEnglish ? EN_URL : AR_URL,
      languages: { fr: FR_URL, en: EN_URL, ar: AR_URL, 'x-default': FR_URL },
    },
    openGraph: {
      title,
      description,
      url: isEnglish ? EN_URL : AR_URL,
      siteName: 'BTTSPredict',
      type: 'article',
      locale: isEnglish ? 'en_US' : 'ar',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
    robots: { index: true, follow: true },
  }
}

function localizedStructuredData(lang: LocalizedLang) {
  const pageUrl = lang === 'en' ? EN_URL : AR_URL
  const title = lang === 'en' ? promoSeoTitle('888starz', 'en', 'tutorial') : promoSeoTitle('888starz', 'ar', 'tutorial')
  const description = lang === 'en' ? promoSeoDescription('888starz', 'en', 'tutorial') : promoSeoDescription('888starz', 'ar', 'tutorial')
  const faq = buildPromoFaqJsonLd('888starz', lang)
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      url: pageUrl,
      author: { '@type': 'Organization', name: 'BTTSPredict', url: SITE_URL },
      publisher: { '@type': 'Organization', name: 'BTTSPredict', url: SITE_URL },
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      datePublished: PROMO_PUBLISHED_DATE,
    dateModified: PROMO_REVIEW_DATE,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'الرئيسية', item: `${SITE_URL}/en` },
        { '@type': 'ListItem', position: 2, name: title, item: pageUrl },
      ],
    },
    faq,
  ]
}

export default async function LocalizedBtts221Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!SUPPORTED_LOCALES.includes(locale as Locale) || locale === 'fr') notFound()
  const lang = locale as LocalizedLang
  return (
    <>
      {localizedStructuredData(lang).map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
      <Btts221PromoClient lang={lang} />
      <PromoValueContent bookmaker="888starz" lang={lang} />
      <PromoRelatedLinks bookmaker="888starz-tutorial" lang={lang} />
    </>
  )
}
