import type { Metadata } from 'next'
import StatistiquesClient from './StatistiquesClient'
import { getWinHistory } from '../historique/getWinHistory'
import { getArchiveSummary } from '../historique/getArchiveSummary'
import { frEnAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Statistiques',
  description: "Statistiques vérifiées du suivi public : taux et dénominateurs, évolution des résultats et répartition par marché et compétition. Aucune projection. 18+.",
  alternates: frEnAlternates('/statistiques', 'fr'),
}

export default function StatistiquesPage() {
  return <StatistiquesClient initialData={getWinHistory()} archiveSummary={getArchiveSummary()} />
}
