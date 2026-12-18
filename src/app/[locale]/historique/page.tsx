import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import HistoriquePageContent from '@/app/historique/HistoriquePageContent'
import { getWinHistory } from '@/app/historique/getWinHistory'
import { getArchiveSummary } from '@/app/historique/getArchiveSummary'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n'
import { frEnAlternates } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/historique')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (locale === 'en') return { title: 'BTTS and Over 2.5 Prediction History', description: 'See the BTTS and Over 2.5 predictions already published and how each one finished: won, lost or pending. 18+.', alternates: frEnAlternates('/historique', 'en') }
  return {}
}

export default async function LocalizedHistoriquePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== 'en') notFound()
  return <HistoriquePageContent initialData={getWinHistory()} archiveSummary={getArchiveSummary()} />
}
