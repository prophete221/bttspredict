import type { Metadata } from 'next'
import HistoriquePageContent from './HistoriquePageContent'
import { getWinHistory } from './getWinHistory'
import { getArchiveSummary } from './getArchiveSummary'
import { frEnAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Historique vérifié — Nouveau suivi public',
  description: 'Historique public des sélections BTTS et Over 2.5 : résultats vérifiés après les matchs, avec éléments en attente et non vérifiables séparés. 18+.',
  alternates: frEnAlternates('/historique', 'fr'),
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Historique vérifié',
    description: "Suivi public des sélections BTTS et Over 2.5. Les résultats sont vérifiés après les matchs ; les éléments en attente et non vérifiables restent distincts. Aucun résultat futur n'est garanti.",
    url: 'https://bttspredict.com/historique',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }],
  },
}

export default function HistoriquePage() {
  return <HistoriquePageContent initialData={getWinHistory()} archiveSummary={getArchiveSummary()} />
}
