import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AdvertisePageContent, { advertiseMeta } from '@/components/bttsbet/AdvertisePageContent'
import Footer from '@/components/bttsbet/Footer'
import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import { frEnArAlternates } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/advertise')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (locale !== 'en' && locale !== 'ar') return {}
  const meta = advertiseMeta[locale]
  return {
    title: meta.title,
    description: meta.description,
    alternates: frEnArAlternates('/advertise', locale),
    openGraph: {
      title: meta.title,
      description: meta.description,
      siteName: 'BTTSPredict',
      type: 'website',
      locale: locale === 'ar' ? 'ar' : 'en_US',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }],
    },
  }
}

export default async function LocalizedAdvertisePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== 'en' && locale !== 'ar') notFound()
  return (
    <>
      <AdvertisePageContent locale={locale} />
      <Footer initialLocale={locale} />
    </>
  )
}
