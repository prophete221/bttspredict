import type { Metadata } from 'next'
import ResultatsLocalizedShell from './ResultatsLocalizedShell'
import { getInitialPredictionsSeed } from '@/lib/predictions-static-feed'
import { getWinHistory } from '../historique/getWinHistory'
import { getArchiveSummary } from '../historique/getArchiveSummary'
import { frEnArAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Résultats vérifiés des pronostics',
  description: "Consultez l'historique des pronostics publiés avant les matchs et leurs résultats vérifiés après coup. Données datées et méthode transparente.",
  alternates: frEnArAlternates('/resultats-verifies', 'fr'),
  openGraph: {
    title: 'Résultats vérifiés des pronostics | BTTSPredict',
    description: "Consultez l'historique des pronostics publiés avant les matchs et leurs résultats vérifiés après coup. Données datées et méthode transparente.",
    url: 'https://bttspredict.com/resultats-verifies',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }],
  },
}

export default function ResultatsVerifiesPage() {
  return <ResultatsLocalizedShell initialData={getWinHistory()} archiveSummary={getArchiveSummary()} initialSeedFeed={getInitialPredictionsSeed()} />
}
