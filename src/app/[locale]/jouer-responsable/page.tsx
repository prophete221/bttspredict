import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { frEnArAlternates } from '@/lib/seo'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'
import LocalizedLegalPage from '@/components/bttsbet/LocalizedLegalPage'
export const dynamicParams = false

export function generateStaticParams() {
  return getStaticLocaleParams('/jouer-responsable')
}
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  // LOT 1 (M1.1) : /ar/jouer-responsable restaurée (LocalizezdLegalPage rend l'AR).
  if (locale === 'ar') {
    const meta = RESTORED_AR_META['/jouer-responsable']
    return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/jouer-responsable'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  }
  if (locale !== 'en') return {}
  return { title: 'Play responsibly', description: 'Responsible betting information and support guidance.', alternates: { ...frEnArAlternates('/jouer-responsable', 'en'), languages: { ...frEnArAlternates('/jouer-responsable', 'en').languages, 'x-default': 'https://bttspredict.com/jouer-responsable' } }, openGraph: { title: 'Play responsibly', description: 'Responsible betting information and support guidance.', siteName: 'BTTSPredict', type: 'website', locale: 'en_US', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
}
export default async function LocalizedResponsiblePage({ params }: { params: Promise<{ locale: string }> }) { const { locale } = await params; if (locale !== 'en' && locale !== 'ar') notFound(); return <LocalizedLegalPage kind="responsible" /> }
