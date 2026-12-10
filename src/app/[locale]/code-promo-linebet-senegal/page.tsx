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
const SLUG = 'code-promo-linebet-senegal'
const FR_URL = `${SITE_URL}/${SLUG}`
const EN_URL = `${SITE_URL}/en/${SLUG}`
const AR_URL = `${SITE_URL}/ar/${SLUG}`
const TITLE_EN = 'Linebet Promo Code VISION221: Up to 300% Bonus (December 2026)'
const TITLE_AR = 'برومو كود Linebet VISION221: مكافأة حتى 300% (ديسمبر 2026)'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/code-promo-linebet-senegal')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isEnglish = locale === 'en'
  if (!isEnglish && locale !== 'ar') return {}
  const title = isEnglish ? TITLE_EN : TITLE_AR
  const description = isEnglish
    ? 'Linebet promo code VISION221, international: advertised deposit bonus up to 300%, cashback and weekly bonuses. Four-step activation guide and checks before depositing. 18+.'
    : 'برومو كود Linebet الدولي VISION221: مكافأة إيداع معلنة تصل إلى 300% واسترداد نقدي ومكافآت أسبوعية. دليل التفعيل في 4 خطوات والتحقق من الشروط قبل الإيداع. +18.'
  return {
    title,
    description,
    alternates: {
      canonical: isEnglish ? EN_URL : AR_URL,
      // NB : pas d'alternate ar — /ar/code-promo-linebet-senegal n'est pas
      // publié (politique AR : cinq routes promo). L'ar affiché ci-dessous
      // reste pour le canonical de la branche morte jamais générée.
      languages: isEnglish
        ? { fr: FR_URL, en: EN_URL, 'x-default': FR_URL }
        : { ar: AR_URL, 'x-default': FR_URL },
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
      { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Linebet promo code Senegal VISION221' : 'رمز Linebet الترويجي للسنغال VISION221', item: articleUrl },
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
      <PromoRelatedLinks bookmaker="linebet-senegal" lang={lang} />
    </>
  )
}
