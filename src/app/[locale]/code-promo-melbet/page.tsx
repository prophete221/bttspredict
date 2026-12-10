import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import LocalizedPromoClient from '@/components/bttsbet/LocalizedPromoClient'
import PromoVerificationGuide from '@/components/bttsbet/PromoVerificationGuide'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n'
import { buildPromoFaqJsonLd } from '@/lib/promo-faq'
import { getDakarDateString } from '@/lib/dakar-date'
import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'

const SITE_URL = 'https://bttspredict.com'
const SLUG = 'code-promo-melbet'
const FR_URL = `${SITE_URL}/${SLUG}`
const EN_URL = `${SITE_URL}/en/${SLUG}`
const AR_URL = `${SITE_URL}/ar/${SLUG}`
const TITLE_EN = 'Melbet Promo Code Bttswin: Up to 300% Bonus (December 2026)'
const TITLE_AR = 'برومو كود Melbet Bttswin: مكافأة حتى 300% (ديسمبر 2026)'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/code-promo-melbet')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isEnglish = locale === 'en'
  if (!isEnglish && locale !== 'ar') return {}
  const title = isEnglish ? TITLE_EN : TITLE_AR
  const description = isEnglish
    ? 'Melbet promo code Bttswin (capital B): advertised deposit bonus up to 300%, cashback and weekly bonuses. Four-step usage guide and checks before depositing. 18+.'
    : 'برومو كود Melbet هو Bttswin بحرف B كبير: مكافأة إيداع معلنة تصل إلى 300% واسترداد نقدي ومكافآت أسبوعية. دليل الاستخدام في 4 خطوات وما يجب التحقق منه قبل الإيداع. +18.'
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

export default async function LocalizedMelbetPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!SUPPORTED_LOCALES.includes(locale as Locale) || locale === 'fr') notFound()
  const lang = locale === 'ar' ? 'ar' : 'en'
  const faqLd = buildPromoFaqJsonLd('melbet', lang)
  const articleUrl = locale === 'en' ? EN_URL : AR_URL
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: locale === 'en' ? TITLE_EN : TITLE_AR,
    url: articleUrl,
    author: { '@type': 'Organization', name: 'BTTSPredict', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'BTTSPredict', url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    dateModified: getDakarDateString(),
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'الرئيسية', item: 'https://bttspredict.com/' },
      { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Melbet promo code Bttswin' : 'برومو كود Melbet Bttswin', item: articleUrl },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <LocalizedPromoClient bookmaker="melbet" />
      <PromoVerificationGuide bookmaker="melbet" lang={lang} />
      <PromoValueContent bookmaker="melbet" lang={lang} />
      <PromoRelatedLinks bookmaker="melbet" lang={lang} />
    </>
  )
}
