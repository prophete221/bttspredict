import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { frEnArAlternates } from '@/lib/seo'
import StatistiquesPage from '@/app/statistiques/page'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/statistiques')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  // LOT 1 (M1.1) : /ar/statistiques restaurée.
  if (locale === 'ar') {
    const meta = RESTORED_AR_META['/statistiques']
    return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/statistiques'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  }
  if (locale === 'en') return { title: 'Statistics', description: 'Verified prediction statistics from BTTSPredict.', alternates: { ...frEnArAlternates('/statistiques', 'en'), languages: { ...frEnArAlternates('/statistiques', 'en').languages, 'x-default': 'https://bttspredict.com/statistiques' } }, openGraph: { title: 'Statistics', description: 'Verified prediction statistics from BTTSPredict.', siteName: 'BTTSPredict', type: 'website', locale: 'en_US', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  return {}
}

export default async function LocalizedStatistiquesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // LOT 1 : l'AR est servi (StatistiquesClient rend déjà l'AR).
  if (locale !== 'en' && locale !== 'ar') notFound()
  return <StatistiquesPage />
}
