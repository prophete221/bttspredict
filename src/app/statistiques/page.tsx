import type { Metadata } from 'next'
import StatistiquesClient from './StatistiquesClient'
import { getWinHistory } from '../historique/getWinHistory'
import { getArchiveSummary } from '../historique/getArchiveSummary'
import { frEnAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Statistiques',
  description: "Les résultats des pronostics BTTS et Over 2.5 en chiffres : taux de réussite, évolution et répartition par marché, calculés sur les matchs terminés.",
  alternates: frEnAlternates('/statistiques', 'fr'),
}

export default function StatistiquesPage() {
  return <StatistiquesClient initialData={getWinHistory()} archiveSummary={getArchiveSummary()} />
}
