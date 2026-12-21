/**
 * LOT 3 — Graines SSR du flux public (lecture build-time, serveur uniquement).
 *
 * Ce module n'est importé que par des composants serveur (pages RSC) : il lit
 * public/predictions.json via fs au moment du build et transmet la projection
 * compacte aux composants clients sous forme de props. Le JSON n'entre donc
 * plus dans aucun bundle JavaScript (M3.5/C6).
 *
 * Aucune donnée nouvelle, aucun recalcul : projection par liste blanche
 * partagée avec les flux compacts (scripts/predictions-feed-projection.mjs).
 */
import fs from 'node:fs'
import path from 'node:path'
import { PUBLIC_FEED_FIXTURE_KEYS, PUBLIC_FEED_ROW_KEYS, projectFixture, projectRow } from '../../scripts/predictions-feed-projection.mjs'
import { getDakarDayDiff, isDakarKickoffUpcomingOrUnscheduled } from './dakar-date'
import { extractCorrectScorePicks, type CorrectScorePick } from './correctScorePredictions'

export interface CompactPublicSeed {
  date?: string | null
  lastUpdated?: string | null
  /** Build timestamp paired with Match Center seed for deterministic SSR/hydration. */
  nowTs?: number
  free: Array<Record<string, unknown>>
  fixtures?: Array<Record<string, unknown>>
}

interface FullPublicPayload {
  date?: string
  lastUpdated?: string
  free?: unknown[]
  predictions?: unknown[]
  fixtures?: unknown[]
}

let cachedFullPayload: FullPublicPayload | null = null

function readFullPublicPayload(): FullPublicPayload {
  if (cachedFullPayload) return cachedFullPayload
  const file = path.join(process.cwd(), 'public', 'predictions.json')
  const parsed = JSON.parse(fs.readFileSync(file, 'utf8')) as FullPublicPayload
  cachedFullPayload = parsed
  return parsed
}

function rowsOf(payload: FullPublicPayload): Array<Record<string, unknown>> {
  // Le flux public embarque free==predictions (doublon historique) : une seule
  // copie suffit (parse dédoublonne par identité, sélection par présence).
  if (Array.isArray(payload.free) && payload.free.length > 0) return payload.free as Array<Record<string, unknown>>
  return (Array.isArray(payload.predictions) ? payload.predictions : []) as Array<Record<string, unknown>>
}

/**
 * Graine complète projetée (mêmes données que la graine build-time historique,
 * champs réduits à la liste blanche consommée par les cartes). Les composants
 * clients re-filtrent par jour avec `new Date()` client, comme avant.
 */
export function getInitialPredictionsSeed(): CompactPublicSeed {
  const payload = readFullPublicPayload()
  return {
    date: payload.date ?? null,
    lastUpdated: payload.lastUpdated ?? null,
    nowTs: Date.now(),
    free: rowsOf(payload).map(projectRow),
    fixtures: (Array.isArray(payload.fixtures) ? payload.fixtures : []).map(projectFixture),
  }
}

/**
 * Sélectionne toutes les lignes publiques futures pour la graine SSR.
 * Ne limite jamais la fenêtre à un nombre arbitraire de jours : les picks
 * Gemini publiés à J+3 ou plus doivent être visibles dès le premier rendu.
 */
export function selectInitialMatchCenterRows(rows: Array<Record<string, unknown>>, now = new Date()) {
  return rows.filter(row => {
    const date = typeof row.date === 'string' ? row.date : ''
    const time = typeof row.time === 'string' ? row.time : undefined
    if (!date || getDakarDayDiff(date, now) < 0) return false
    return isDakarKickoffUpcomingOrUnscheduled(date, time, now)
  })
}

/**
 * Graine Match Center (accueil) : toutes les rencontres Gemini futures,
 * sans plafond de jours, projetées pour le HTML initial.
 * MatchCenter applique ensuite le même critère temporel côté client.
 */
export function getInitialMatchCenterSeed(now = new Date()): CompactPublicSeed {
  const payload = readFullPublicPayload()
  const upcoming = selectInitialMatchCenterRows(rowsOf(payload), now)
  return {
    date: payload.date ?? null,
    lastUpdated: payload.lastUpdated ?? null,
    nowTs: now.getTime(),
    free: upcoming.map(projectRow),
  }
}

export function getInitialCorrectScoreSeed(): CorrectScorePick[] {
  return extractCorrectScorePicks(readFullPublicPayload())
}

/** Payload public complet (usage build-time serveur uniquement — ex. buildBttsTodayDashboardData). */
export function readPublicPredictionsPayload(): FullPublicPayload {
  return readFullPublicPayload()
}

/** Clés conservées (exposées pour les tests de garde). */
export { PUBLIC_FEED_ROW_KEYS, PUBLIC_FEED_FIXTURE_KEYS }
