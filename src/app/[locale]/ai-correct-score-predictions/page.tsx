import { getStaticLocaleParams } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isLocale, LOCALE_META, type Locale } from '@/lib/i18n'
import { AICorrectScorePageClient } from '@/app/ai-correct-score-predictions/page'
import { getInitialCorrectScoreSeed } from '@/lib/predictions-static-feed'
import { arRestoredAlternates, RESTORED_AR_META } from '@/lib/arabic-restored-metadata'

export const dynamicParams = false
export function generateStaticParams() {
  return getStaticLocaleParams('/ai-correct-score-predictions')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: value } = await params
  // LOT 1 (M1.1) : /ar/ai-correct-score-predictions restaurée (2 clics GSC).
  if (value === 'ar') {
    const meta = RESTORED_AR_META['/ai-correct-score-predictions']
    return { title: meta.title, description: meta.description, alternates: arRestoredAlternates('/ai-correct-score-predictions'), openGraph: { title: meta.title, description: meta.description, siteName: 'BTTSPredict', type: 'website', locale: 'ar', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] } }
  }
  if (!isLocale(value) || value !== 'en') return {}
  const locale = value as Locale
  const url = `https://bttspredict.com/${locale}/ai-correct-score-predictions`
  const title = 'AI Correct Score Predictions — Exact Scores'
  const description = 'AI exact-score estimates for upcoming matches, based on recent team data and publication checks. Probabilities are indicative. 18+.'
  return {
    title, description,
    alternates: { canonical: url, languages: { fr: 'https://bttspredict.com/ai-correct-score-predictions', en: 'https://bttspredict.com/en/ai-correct-score-predictions', 'x-default': 'https://bttspredict.com/ai-correct-score-predictions' } },
    openGraph: { title, description, url, siteName: 'BTTSPredict', type: 'website', locale: LOCALE_META[locale].htmlLang },
  }
}

export default async function LocalizedCorrectScorePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: value } = await params
  // LOT 1 : l'AR est servi (CorrectScorePage rend déjà l'AR).
  if (!isLocale(value) || (value !== 'en' && value !== 'ar')) notFound()
  return <AICorrectScorePageClient initialPicks={getInitialCorrectScoreSeed()} />
}
