import type { Metadata } from 'next'
import HistoriquePageContent from './HistoriquePageContent'
import { getWinHistory } from './getWinHistory'
import { getArchiveSummary } from './getArchiveSummary'
import { frEnAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Historique des pronostics BTTS et Over 2.5',
  description: 'Retrouvez les pronostics BTTS et Over 2.5 déjà publiés et leur résultat après le match : gagné, perdu ou en attente. 18+.',
  alternates: frEnAlternates('/historique', 'fr'),
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Historique des pronostics',
    description: "Les pronostics BTTS et Over 2.5 publiés, avec leur résultat vérifié après le match. Les résultats passés ne garantissent pas les résultats futurs.",
    url: 'https://bttspredict.com/historique',
    type: 'website',
  },
}

export default function HistoriquePage() {
  return <HistoriquePageContent initialData={getWinHistory()} archiveSummary={getArchiveSummary()} />
}
