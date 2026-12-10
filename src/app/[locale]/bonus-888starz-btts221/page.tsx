import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Btts221PromoClient from '@/components/bttsbet/Btts221PromoClient'
import PromoVerificationGuide from '@/components/bttsbet/PromoVerificationGuide'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n'
import { buildPromoFaqJsonLd } from '@/lib/promo-faq'
import { getDakarDateString } from '@/lib/dakar-date'
import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'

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
  const title = isEnglish ? 'Where to Enter the 888Starz btts221 Code — Tutorial (December 2026)' : 'أين تُدخل رمز 888Starz btts221؟ دليل التطبيق (ديسمبر 2026)'
  const description = isEnglish
    ? 'Can’t find the 888Starz promo field? btts221 tutorial: where to enter the code at sign-up, how to verify it applied and which terms to read before depositing. 18+.'
    : 'خانة الرمز 888Starz لا تظهر؟ دليل btts221: مكان إدخال الرمز عند التسجيل والتحقق من تطبيقه والشروط التي تقرأها قبل الإيداع. +18.'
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
  const title = lang === 'en' ? 'How to Use 888Starz Promo Code btts221' : 'كيفية استخدام الرمز الترويجي 888Starz btts221'
  const description = lang === 'en'
    ? 'Learn where to enter 888Starz code btts221, how to check whether it is applied and which terms to review before registering or depositing. 18+.'
    : 'تعرف على مكان إدخال الرمز 888Starz btts221 وكيفية التحقق من تطبيق العرض. تحقق من الأهلية والشروط لدى 888Starz. للبالغين 18+.'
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
      dateModified: getDakarDateString(),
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
      <PromoVerificationGuide bookmaker="888starz" lang={lang} variant="code" />
      <PromoValueContent bookmaker="888starz" lang={lang} />
      <PromoRelatedLinks bookmaker="888starz-tutorial" lang={lang} />
    </>
  )
}
