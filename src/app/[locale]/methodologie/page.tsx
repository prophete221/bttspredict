import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { frEnAlternates } from '@/lib/seo'
import LocalizedMethodologieClient from '@/app/methodologie/LocalizedMethodologieClient'
import { getInitialPredictionsSeed } from '@/lib/predictions-static-feed'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/methodologie')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  // LOT 1 (M1.1) : /ar/methodologie restaurée (44 impressions GSC, position 2,11).
  if (locale === 'ar') {
    const meta = RESTORED_AR_META['/methodologie']
    return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/methodologie'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  }
  if (locale === 'en') return { title: 'Methodology', description: 'Transparent BTTS and Over 2.5 methodology, data sources and limitations.', alternates: frEnAlternates('/methodologie', 'en'), openGraph: { title: 'Methodology', description: 'Transparent BTTS and Over 2.5 methodology, data sources and limitations.', siteName: 'BTTSPredict', type: 'website', locale: 'en_US', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  return {}
}

export default async function LocalizedMethodologiePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // LOT 1 : l'AR est servi (le client possède déjà les chaînes AR + RTL).
  if (locale !== 'en' && locale !== 'ar') notFound()
  return <LocalizedMethodologieClient initialSeedFeed={getInitialPredictionsSeed()} />
}
