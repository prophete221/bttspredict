import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { frEnArAlternates } from '@/lib/seo'
import VipPage from '@/app/vip/page'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/vip')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  // LOT 1 (M1.1) : /ar/vip restauré (48 impressions GSC, position 1,12).
  if (locale === 'ar') {
    const meta = RESTORED_AR_META['/vip']
    return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/vip'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  }
  if (locale !== 'en') return {}
  return { title: 'VIP BTTS Analysis Desk', description: 'Private BTTS, Over 2.5 and exact-score analysis for international matches.', alternates: { ...frEnArAlternates('/vip', 'en'), languages: { ...frEnArAlternates('/vip', 'en').languages, 'x-default': 'https://bttspredict.com/vip' } }, openGraph: { title: 'VIP BTTS Analysis Desk', description: 'Private BTTS, Over 2.5 and exact-score analysis for international matches.', siteName: 'BTTSPredict', type: 'website', locale: 'en_US', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
}

export default async function LocalizedVipPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // LOT 1 : l'AR est servi (VipPlans/VipWinHistory rendent déjà l'AR et le RTL).
  if (locale !== 'en' && locale !== 'ar') notFound()
  return <VipPage />
}
