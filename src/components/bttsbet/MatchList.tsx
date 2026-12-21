'use client'

import BttsTodayDashboard from './BttsTodayDashboard'
import MatchCenter from './MatchCenter'
import FreePredictions from './FreePredictions'
import FreePredictionsWidget from './FreePredictionsWidget'
import type { Locale } from '@/lib/i18n'
import type { BttsTodayDashboardData } from '@/lib/btts-today-dashboard-data'
type PublicFeedPayload = { date?: string | null; lastUpdated?: string | null; nowTs?: number; free?: unknown[]; predictions?: unknown[]; fixtures?: unknown[] }

/**
 * Point d'entrée unique des listes de matchs.
 * Les variantes conservent exactement leurs contrats de données, filtres,
 * textes et la carte ConceptCMatchCard déjà commune aux listes principales.
 * Les anciens composants deviennent des moteurs internes : aucune page ne
 * les importe directement.
 */
export type MatchListProps =
  | { variant: 'dashboard'; initialLocale?: Locale; initialDashboard?: BttsTodayDashboardData; initialNow?: number }
  | { variant: 'home'; initialLocale?: Locale; initialFeed?: { date?: string | null; lastUpdated?: string | null; nowTs?: number; free?: Array<Record<string, unknown>> } }
  | { variant: 'free'; initialLocale?: Locale; dayOffset?: number; marketFilter?: 'all' | 'btts' | 'over25' | 'combined'; presentation?: 'default' | 'editorial'; legacyCard?: boolean; initialSeedFeed?: PublicFeedPayload }
  | { variant: 'widget' }

export default function MatchList(props: MatchListProps) {
  switch (props.variant) {
    case 'dashboard': return <BttsTodayDashboard initialLocale={props.initialLocale} initialDashboard={props.initialDashboard} initialNow={props.initialNow} />
    case 'home': return <MatchCenter initialLocale={props.initialLocale} initialFeed={props.initialFeed} />
    case 'widget': return <FreePredictionsWidget />
    case 'free': return <FreePredictions initialLocale={props.initialLocale} dayOffset={props.dayOffset} marketFilter={props.marketFilter} presentation={props.presentation} legacyCard={props.legacyCard} initialSeedFeed={props.initialSeedFeed} />
  }
}
