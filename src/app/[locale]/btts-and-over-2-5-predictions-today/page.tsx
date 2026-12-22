import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { frEnArAlternates } from '@/lib/seo'
import LocalizedCombinedPredictionsClient from '@/components/bttsbet/LocalizedCombinedPredictionsClient'
import { getInitialPredictionsSeed } from '@/lib/predictions-static-feed'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/btts-and-over-2-5-predictions-today')
}
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  // LOT 1 (M1.1) : /ar/btts-and-over-2-5-predictions-today restaurée.
  if (locale === 'ar') {
    const meta = RESTORED_AR_META['/btts-and-over-2-5-predictions-today']
    return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/btts-and-over-2-5-predictions-today'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  }
  if (locale === 'en') return { title: 'BTTS and Over 2.5 Predictions Today', description: 'Combined BTTS and Over 2.5 predictions for international matches.', alternates: frEnArAlternates('/btts-and-over-2-5-predictions-today', 'en') }
  return {}
}

export default async function LocalizedCombinedPage({ params }: { params: Promise<{ locale: string }> }) { const { locale } = await params; if (locale !== 'en' && locale !== 'ar') notFound(); return <LocalizedCombinedPredictionsClient initialLocale={locale as 'en' | 'ar'} initialSeedFeed={getInitialPredictionsSeed()} /> }
