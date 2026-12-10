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
const FR_URL = `${SITE_URL}/code-promo-linebet`
const EN_URL = `${SITE_URL}/en/code-promo-linebet`
const AR_URL = `${SITE_URL}/ar/code-promo-linebet`
const TITLE_EN = 'Linebet promo code VISION221: sign-up and bonus terms'
const TITLE_AR = 'رمز Linebet الترويجي VISION221: التسجيل وشروط المكافأة'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/code-promo-linebet')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isEnglish = locale === 'en'
  if (!isEnglish && locale !== 'ar') return {}
  const title = isEnglish ? TITLE_EN : TITLE_AR
  const description = isEnglish
    ? 'Linebet promo code VISION221: where to enter it, how to sign up and how to check the offer available for your country before depositing. 18+.'
    : 'رمز Linebet الترويجي VISION221: أين تدخله وكيف تسجل وتتحقق من العرض المتاح في بلدك قبل الإيداع. +18.'
  const url = isEnglish ? EN_URL : AR_URL
  return {
    title,
    description,
    alternates: {
      canonical: isEnglish ? EN_URL : AR_URL,
      languages: { fr: FR_URL, en: EN_URL, ar: AR_URL, 'x-default': FR_URL },
    },
    openGraph: { title, description, url, siteName: 'BTTSPredict', type: 'article', locale: isEnglish ? 'en_US' : 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
    robots: { index: true, follow: true },
  }
}

export default async function LocalizedLinebetPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!SUPPORTED_LOCALES.includes(locale as Locale) || locale === 'fr') notFound()
  const lang = locale === 'ar' ? 'ar' : 'en'
  const faqLd = buildPromoFaqJsonLd('linebet', lang)
  const articleUrl = locale === 'en' ? EN_URL : AR_URL
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: locale === 'en' ? TITLE_EN : TITLE_AR,
    description: locale === 'en'
      ? 'Linebet promo code VISION221: sign-up, code entry and country-specific offer checks.'
      : 'رمز Linebet الترويجي VISION221: التسجيل وإدخال الرمز والتحقق من العرض حسب البلد.',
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
      { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Linebet promo code VISION221' : 'رمز Linebet الترويجي VISION221', item: articleUrl },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <LocalizedPromoClient bookmaker="linebet" />
      <PromoVerificationGuide bookmaker="linebet" lang={lang} />
      <PromoValueContent bookmaker="linebet" lang={lang} />
      <PromoRelatedLinks bookmaker="linebet" lang={lang} />
    </>
  )
}
