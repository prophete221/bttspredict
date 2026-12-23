import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { frEnArAlternates } from '@/lib/seo'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'
import ResultatsVerifiesPage from '@/app/resultats-verifies/page'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/resultats-verifies')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (locale === 'ar') { const meta = RESTORED_AR_META['/resultats-verifies']; return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/resultats-verifies'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } } }
  if (locale === 'en') return { title: 'Verified prediction results', description: 'Publicly verified prediction results with dated data and transparent methodology.', alternates: frEnArAlternates('/resultats-verifies', 'en'), openGraph: { title: 'Verified prediction results', description: 'Publicly verified prediction results with dated data and transparent methodology.', siteName: 'BTTSPredict', type: 'website', locale: 'en_US', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  return {}
}

export default async function LocalizedResultatsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== 'en' && locale !== 'ar') notFound()
  return <ResultatsVerifiesPage />
}
