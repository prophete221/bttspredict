import { getStaticLocalesForPath } from '@/lib/locale-route-policy'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CompetitionPageContent from '@/components/bttsbet/CompetitionPageContent'
import { COMPETITION_SLUGS, competitionMeta, getCompetitionPage } from '@/lib/competition-pages'
import { isLocale, type Locale } from '@/lib/i18n'
import { getInitialCompetitionPageFeed } from '@/lib/competition-static-feed'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  // LOT 1 (M1.1) : l'AR n'est généré que pour les 8 slugs de compétition
  // présents dans l'historique GSC (aucune URL AR nouvelle inventée) — la
  // policy décide par slug exact (cf. arabic-restored-routes.ts).
  return COMPETITION_SLUGS.flatMap((slug) => getStaticLocalesForPath(`/competitions/${slug}`).map((locale) => ({ locale, slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale) || locale === 'fr') return { robots: { index: false, follow: false } }
  return competitionMeta(slug, locale) || { robots: { index: false, follow: false } }
}

export default async function LocalizedCompetitionPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  if (!isLocale(locale) || locale === 'fr') notFound()
  const competition = getCompetitionPage(slug)
  if (!competition) notFound()
  return <CompetitionPageContent competition={competition} locale={locale as Locale} initialFeed={getInitialCompetitionPageFeed(slug)} />
}
