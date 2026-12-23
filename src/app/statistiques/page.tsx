import type { Metadata } from 'next'
import StatistiquesClient from './StatistiquesClient'
import { getWinHistory } from '../historique/getWinHistory'
import { getArchiveSummary } from '../historique/getArchiveSummary'
import { frEnArAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Statistiques',
  description: "Statistiques vérifiées du suivi public : taux avec dénominateurs explicites, évolution des résultats, répartition par marché et par compétition. Aucune donnée inventée, aucune projection.",
  alternates: { ...frEnArAlternates('/statistiques', 'fr'), languages: { ...frEnArAlternates('/statistiques', 'fr').languages, 'x-default': 'https://bttspredict.com/statistiques' } },
  openGraph: { title: 'Statistiques', description: 'Statistiques vérifiées du suivi public BTTSPredict.', url: 'https://bttspredict.com/statistiques', siteName: 'BTTSPredict', type: 'website', locale: 'fr_FR', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }] },
}

export default function StatistiquesPage() {
  return <StatistiquesClient initialData={getWinHistory()} archiveSummary={getArchiveSummary()} />
}
