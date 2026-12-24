import type { Metadata } from 'next'
import AdvertisePageContent, { advertiseMeta } from '@/components/bttsbet/AdvertisePageContent'
import Footer from '@/components/bttsbet/Footer'
import { frEnArAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: advertiseMeta.fr.title,
  description: advertiseMeta.fr.description,
  alternates: frEnArAlternates('/advertise', 'fr'),
  openGraph: {
    title: advertiseMeta.fr.title,
    description: advertiseMeta.fr.description,
    siteName: 'BTTSPredict',
    type: 'website',
    locale: 'fr_FR',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }],
  },
}

export default function AdvertisePage() {
  return (
    <>
      <AdvertisePageContent locale="fr" />
      <Footer initialLocale="fr" />
    </>
  )
}
