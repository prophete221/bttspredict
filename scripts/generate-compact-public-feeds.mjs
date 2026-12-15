#!/usr/bin/env node
// ═════════════════════════════════════════════════════════════════════════════
// LOT 3 (M3.2/M3.4) — Flux compacts publics dérivés de public/predictions.json
// ═════════════════════════════════════════════════════════════════════════════
// Génère dans public/ :
//   - predictions-meta.json          (~50 o)   pour la Navbar (badge « données du jour »)
//   - predictions-competitions.json  (projection compétitions) pour useCompetitionFeed
//   - predictions-day-feed.json      (projection cartes + fixtures) pour FreePredictions
//     et FreePredictionsWidget
//
// Garanties :
//   - aucune donnée nouvelle ni recalcul : projections du flux public existant ;
//   - schéma de public/predictions.json INTACT ;
//   - exécuté au prebuild (donc après chaque mise à jour de données dans le
//     pipeline CI qui enchaîne toujours quick-update → build) et après chaque
//     écriture de quick-update-predictions.mjs ;
//   - aucun champ VIP : liste blanche stricte (predictions-feed-projection.mjs).

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildCompactPublicFeeds } from './predictions-feed-projection.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = path.join(__dirname, '..', 'public')
const PREDICTIONS_FILE = path.join(PUBLIC_DIR, 'predictions.json')

export function generateCompactPublicFeeds(publicDir = PUBLIC_DIR) {
  const sourceFile = path.join(publicDir, 'predictions.json')
  const fullPayload = JSON.parse(fs.readFileSync(sourceFile, 'utf8'))
  const { meta, competitions, dayFeed } = buildCompactPublicFeeds(fullPayload)

  const write = (name, value) => {
    const target = path.join(publicDir, name)
    const tempFile = `${target}.${process.pid}.tmp`
    fs.writeFileSync(tempFile, `${JSON.stringify(value)}\n`)
    fs.renameSync(tempFile, target)
    return fs.statSync(target).size
  }

  const sizes = {
    meta: write('predictions-meta.json', meta),
    competitions: write('predictions-competitions.json', competitions),
    dayFeed: write('predictions-day-feed.json', dayFeed),
  }
  return { sizes, rows: Array.isArray(fullPayload?.free) ? fullPayload.free.length : 0 }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const target = path.resolve(process.argv[2] || path.join(__dirname, '..', 'public'))
  const result = generateCompactPublicFeeds(target)
  console.log(`[compact-feeds:${target.split('/').pop()}] meta=${result.sizes.meta} o · competitions=${result.sizes.competitions} o · day-feed=${result.sizes.dayFeed} o (${result.rows} lignes publiques projetées)`)
}
