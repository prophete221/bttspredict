/**
 * LOT 3 (M3.5/C6) : plus aucun import statique de public/predictions.json ici.
 * Lecture fs build-time (serveur uniquement) — identique au modèle de
 * src/lib/matches.ts — pour garantir que le JSON n'entre plus dans aucun
 * chunk JavaScript client.
 */
import fs from 'node:fs'
import path from 'node:path'
import { readCurrentCompetitionFeed, type CompetitionFeedSnapshot } from './competition-pages'

let cachedPayload: unknown = null

function readPublicPayload(): unknown {
  if (cachedPayload !== null) return cachedPayload
  const file = path.join(process.cwd(), 'public', 'predictions.json')
  cachedPayload = JSON.parse(fs.readFileSync(file, 'utf8'))
  return cachedPayload
}

/** Build-time view of the public Gemini/ESPN feed; client components revalidate it after hydration. */
export function getInitialCompetitionFeed(now = new Date()): CompetitionFeedSnapshot {
  return readCurrentCompetitionFeed(readPublicPayload(), now)
}

export function getInitialCompetitionPageFeed(slug: string, now = new Date()): CompetitionFeedSnapshot {
  const feed = getInitialCompetitionFeed(now)
  return {
    lastUpdated: feed.lastUpdated,
    matches: { [slug]: feed.matches[slug] || [] },
  }
}
