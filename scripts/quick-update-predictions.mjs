// ═════════════════════════════════════════════════════════════════════════════
// BTTSPredict – Predictions Engine v91
// Display-first: always publishes top N matches per day (sorted by reliability)
// Eliminates only truly unusable matches. Generous thresholds = always visible.
// ═════════════════════════════════════════════════════════════════════════════

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { validatePredictionPayload } from './validate-predictions.mjs'
import { deriveFormBtts, hasSufficientTeamStats } from './prediction-model.mjs'
import { DISPLAY_TZ, FUTURE_DAYS, FALLBACK_FUTURE_DAYS, ESPN_SLUGS, getTodayISO, buildDateParams, shouldExtendPublicHorizon } from './public-fixture-horizon.mjs'
import { fetchOpenLigaDbCalendarFixtures } from './openligadb-calendar.mjs'
import { empiricalRate, extractTeamSummaryStats, extractGoalScorers } from './espn-market-evidence.mjs'
export { DISPLAY_TZ, FUTURE_DAYS, FALLBACK_FUTURE_DAYS, ESPN_SLUGS, getTodayISO, buildDateParams, shouldExtendPublicHorizon } from './public-fixture-horizon.mjs'
export { empiricalRate, extractTeamSummaryStats, extractGoalScorers } from './espn-market-evidence.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const PUBLIC_DIR = path.join(__dirname, '..', 'public')
const PREDICTIONS_FILE = path.join(PUBLIC_DIR, 'predictions.json')
const PRIVATE_FIXTURES_FILE = path.join(__dirname, '..', '.private', 'vip-fixtures.json')
const PRIVATE_VIP_MODE = process.argv.includes('--private-vip')
let PRIVATE_VIP_COLLECTION_COMPLETE = true

// ─── Budget temps global + limitateur de débit ESPN ───
// Les runs 48176857828 / 48180104847 / 48180132299 ont été tués au timeout du
// step CI « Update predictions (ESPN API) » : la collecte séquentielle des
// stats d'équipes (~259 matchs × 2 équipes à la file) croise la limitation de
// débit ESPN (429) déclenchée par le scan initial, et chaque équipe coûtait
// alors jusqu'à 3 tentatives × 8 s de timeout. Deux protections :
//  1. budget temps global — au-delà, plus AUCUNE requête réseau ; les matchs
//     non collectés restent abstentionnistes (jamais de donnée fabriquée) et
//     le script publie ce qu'il a collecté AVANT d'être tué ;
//  2. limitateur de débit (~10 req/s) — évite de déclencher le 429 en rafale.
const SCRIPT_STARTED_AT = Date.now()
const ESPN_FETCH_BUDGET_MS = (() => {
  const raw = process.env.ESPN_FETCH_BUDGET_SECONDS
  const parsed = Number.parseInt(raw ?? '', 10)
  if (Number.isFinite(parsed) && parsed > 0) return parsed * 1000
  return PRIVATE_VIP_MODE ? 8 * 60_000 : 14 * 60_000
})()
const fetchBudgetRemainingMs = () => ESPN_FETCH_BUDGET_MS - (Date.now() - SCRIPT_STARTED_AT)
const fetchBudgetExpired = () => fetchBudgetRemainingMs() <= 0

let lastESPNRequestAt = 0
let espnRequestQueue = Promise.resolve()
const ESPN_MIN_REQUEST_INTERVAL_MS = 100
async function paceESPNRequest() {
  // File d'attente chaînée : chaque appel attend son tour puis respecte
  // l'intervalle minimal — les démarrages ne peuvent pas s'empiler en rafale.
  const previous = espnRequestQueue
  let release
  espnRequestQueue = new Promise(resolve => { release = resolve })
  await previous
  const wait = lastESPNRequestAt + ESPN_MIN_REQUEST_INTERVAL_MS - Date.now()
  if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait))
  lastESPNRequestAt = Date.now()
  release()
}

function writeJsonAtomically(file, payload) {
  const tempFile = `${file}.${process.pid}.tmp`
  fs.writeFileSync(tempFile, JSON.stringify(payload, null, 2))
  fs.renameSync(tempFile, file)
}

// Régression du 22/10 : la limite unique MAX_FREE=12 remplissait tous les slots
// free avec les seuls matchs du jour (163 acceptés les jeudis Europa/Conference
// après l'ajout des ligues du 20-21/10) — les matchs de demain et des jours
// suivants n'étaient JAMAIS publiés (section « À venir » vide, onglet « Demain »
// de la homepage vide). Le plafond du jour ne doit pas priver Gemini des affiches futures.
const MAX_FREE_TODAY = 24     // matchs du jour en accès libre (budget Gemini ≈ 6 chunks)
const MAX_PER_DAY_UPCOMING = 8 // limite publique existante par date
const MAX_UPCOMING_DAYS = 7    // 56 futurs au plus = couverture complète de J+1 à J+7
const MIN_KICKOFF_LEAD_MINUTES = 30 // safety buffer for long enrichment/verification steps

// Ligues ESPN suivies. Aucune moyenne de ligue n'est utilisée pour fabriquer
// une prédiction lorsque les données d'équipe sont insuffisantes.

// ─── Cotes réelles (bookmaker) SANS clé API — source ESPN scoreboard ───
// ESPN expose gratuitement les cotes DraftKings au format américain
// (ex: "+115" → décimale 2.15, "-105" → décimale 1.95).
function americanToDecimal(value) {
  if (value === null || value === undefined || value === '') return null
  const n = typeof value === 'number' ? value : parseFloat(String(value).replace('+', ''))
  if (!Number.isFinite(n) || n === 0) return null
  const dec = n > 0 ? n / 100 + 1 : 100 / Math.abs(n) + 1
  return +(Math.round(dec * 100) / 100).toFixed(2)
}

function extractEventOdds(comp) {
  try {
    const o = comp.odds && Array.isArray(comp.odds) ? comp.odds[0] : null
    if (!o) return null

    const moneyline = o.moneyline || {}
    const home = americanToDecimal(moneyline.home?.close?.odds ?? moneyline.home?.open?.odds)
    const away = americanToDecimal(moneyline.away?.close?.odds ?? moneyline.away?.open?.odds)
    const draw = americanToDecimal(o.drawOdds?.moneyLine)

    // Total (Over/Under) : line "o2.5" → 2.5
    const total = o.total || {}
    const overLine = parseFloat(String(total.over?.close?.line ?? total.over?.open?.line ?? '').replace(/[^0-9.]/g, ''))
    const over25 = americanToDecimal(total.over?.close?.odds ?? total.over?.open?.odds)
    const under25 = americanToDecimal(total.under?.close?.odds ?? total.under?.open?.odds)
    const isOver25 = Number.isFinite(overLine) ? Math.abs(overLine - 2.5) < 0.01 : true

    const result = {
      provider: o.provider?.displayName || o.provider?.name || 'ESPN',
      home,
      draw,
      away,
      over25: isOver25 ? over25 : null,
      under25: isOver25 ? under25 : null,
    }

    // Considéré fiable si au moins 2 cotes 1X2 ou au moins une cote O/U
    const x12Count = [result.home, result.draw, result.away].filter(v => v !== null).length
    if (x12Count >= 2 || result.over25 !== null) return result
    return null
  } catch {
    return null
  }
}

// ─── Classement ESPN (gratuit, sans clé API) — cache par ligue ───
const standingsCache = new Map()

async function fetchStandings(slug) {
  if (standingsCache.has(slug)) return standingsCache.get(slug)

  const empty = new Map()
  try {
    await paceESPNRequest()
    const res = await fetch(
      `https://site.api.espn.com/apis/v2/sports/soccer/${slug}/standings`,
      { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BTTSPredict/1.0)' }, signal: AbortSignal.timeout(8000) }
    )
    if (!res.ok) {
      diag('standings', 'erreur')
      standingsCache.set(slug, empty)
      return empty
    }
    const data = await res.json()
    const map = new Map()
    const walk = (node) => {
      if (!node) return
      const entries = node.standings?.entries || node.entries || []
      for (const entry of entries) {
        const teamId = String(entry.team?.id || '')
        if (!teamId) continue
        const stats = {}
        for (const s of entry.stats || []) {
          if (s.name) stats[s.name] = s.value !== undefined ? s.value : s.displayValue
        }
        map.set(teamId, {
          rank: parseInt(stats.rank, 10) || null,
          points: parseInt(stats.points, 10) || null,
          played: parseInt(stats.gamesPlayed, 10) || null,
          gf: parseInt(stats.pointsFor, 10) || null,
          ga: parseInt(stats.pointsAgainst, 10) || null,
        })
      }
      for (const child of node.children || []) walk(child)
    }
    walk(data)
    diag('standings', 'ok')
    standingsCache.set(slug, map)
    return map
  } catch {
    diag('standings', 'erreur')
    standingsCache.set(slug, empty)
    return empty
  }
}

// ─── SUPPRIMÉ: matchHash, getTeamForm (synthétique), getH2H (synthétique) ───
// Ces fonctions fabriquaient des statistiques d'équipe à partir de hash pseudo-aléatoires.
// Remplacées par fetchTeamStats() qui récupère les vrais résultats ESPN.

// ─── Cache en mémoire pour les stats d'équipe (évite les requêtes dupliquées) ───
const teamStatsCache = new Map()
const eventSummaryCache = new Map()

// ─── Diagnostics ESPN (visibilité CI — pourquoi une équipe est insuffisante) ───
const espnDiagnostics = {
  schedule: { ok: 0, http429: 0, http5xx: 0, httpAutre: 0, jsonErreur: 0, sansFinis: 0, premiersErreurs: [] },
  summary: { ok: 0, erreur: 0 },
  scoreboard: { ok: 0, erreur: 0 },
  standings: { ok: 0, erreur: 0 },
}
function diag(collection, key) { espnDiagnostics[collection][key]++ }
function diagErreur(collection, err) {
  const list = espnDiagnostics[collection].premiersErreurs
  if (Array.isArray(list) && list.length < 5) list.push(String(err?.message || err).slice(0, 140))
}

async function fetchHistoricalMatchSummary(slug, eventId) {
  // Regex corrigé : /^\\d+$/ (le littéral /^\\\\d+$/ exigeait un backslash
  // littéral dans l'identifiant et rejetait donc TOUT eventId numérique —
  // l'évidence de marché (corners/cartons/buteurs) n'était jamais collectée).
  if (!eventId || !/^\d+$/.test(String(eventId))) return null
  const cacheKey = String(slug) + ':' + String(eventId)
  if (eventSummaryCache.has(cacheKey)) return eventSummaryCache.get(cacheKey)
  let summary = null
  try {
    const url = 'https://site.api.espn.com/apis/site/v2/sports/soccer/' + slug + '/summary?event=' + encodeURIComponent(eventId)
    await paceESPNRequest()
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BTTSPredict/1.0)' },
      signal: AbortSignal.timeout(7000),
    })
    if (response.ok) summary = await response.json()
    if (summary) diag('summary', 'ok'); else diag('summary', 'erreur')
  } catch {
    summary = null
    diag('summary', 'erreur')
  }
  eventSummaryCache.set(cacheKey, summary)
  return summary
}

async function enrichRecentTeamEvidence(slug, teamId, recent) {
  return Promise.all(recent.slice(0, 3).map(async match => {
    const summary = await fetchHistoricalMatchSummary(slug, match.eventId)
    if (!summary) return { ...match, corners: null, yellowCards: null, redCards: null, cards: null, goalScorers: [] }
    return {
      ...match,
      ...(extractTeamSummaryStats(summary, teamId) || { corners: null, yellowCards: null, redCards: null, cards: null }),
      goalScorers: extractGoalScorers(summary, teamId),
    }
  }))
}

async function attachHistoricalMarketEvidence(slug, teamId, stats) {
  if (!stats?.available || !Array.isArray(stats.recent) || !stats.form || stats.marketEvidenceFetched) return stats
  const details = await enrichRecentTeamEvidence(slug, teamId, stats.recent.slice(0, 3))
  const byEvent = new Map(details.map(row => [String(row.eventId), row]))
  const recent = stats.recent.map(row => byEvent.get(String(row.eventId)) || row)
  const sample = recent.slice(0, 3)
  const cornerRows = sample.filter(row => typeof row.corners === 'number' && Number.isFinite(row.corners))
  const cardRows = sample.filter(row => typeof row.cards === 'number' && Number.isFinite(row.cards))
  const yellowRows = sample.filter(row => typeof row.yellowCards === 'number' && Number.isFinite(row.yellowCards))
  const redRows = sample.filter(row => typeof row.redCards === 'number' && Number.isFinite(row.redCards))
  const scorerMap = new Map()
  for (const row of sample) {
    for (const scorer of row.goalScorers || []) {
      const previous = scorerMap.get(scorer.id) || { id: scorer.id, name: scorer.name, goals: 0, matchesWithGoal: 0 }
      previous.goals += scorer.goals
      previous.matchesWithGoal += 1
      scorerMap.set(scorer.id, previous)
    }
  }
  stats.recent = recent
  Object.assign(stats.form, {
    cornersForAvg: cornerRows.length ? +(cornerRows.reduce((sum, row) => sum + row.corners, 0) / cornerRows.length).toFixed(2) : null,
    cornersSample: cornerRows.length,
    cardsForAvg: cardRows.length ? +(cardRows.reduce((sum, row) => sum + row.cards, 0) / cardRows.length).toFixed(2) : null,
    cardsSample: cardRows.length,
    yellowCardsForAvg: yellowRows.length ? +(yellowRows.reduce((sum, row) => sum + row.yellowCards, 0) / yellowRows.length).toFixed(2) : null,
    redCardsForAvg: redRows.length ? +(redRows.reduce((sum, row) => sum + row.redCards, 0) / redRows.length).toFixed(2) : null,
    playerScorers: [...scorerMap.values()].sort((a, b) => b.goals - a.goals).slice(0, 3),
  })
  stats.marketEvidenceFetched = true
  return stats
}


// ─── Résolution domestique pour les coupes internationales ───
// Un match de coupe (uefa.champions) oppose des équipes dont les vraies données
// récentes vivent dans leur championnat domestique : en octobre, chaque équipe
// n'a que 2-3 matchs de phase de ligue terminés dans le calendrier UCL, ce qui
// déclenchait une abstention systématique (min. 4 matchs) → 0-2 matchs du jour
// les soirs de C3 (régression du 21/10 : 9 matchs UCL rejetés, run #851).
// On interroge donc le calendrier DOMESTIQUE de l'équipe — données réelles,
// jamais des moyennes de ligue fabriquées. L'abstention reste la règle si
// aucune source ne fournit ≥ 4 matchs réels.
const DOMESTIC_SLUGS = [
  'eng.1', 'esp.1', 'ita.1', 'ger.1', 'fra.1',
  'ned.1', 'por.1', 'bel.1', 'tur.1', 'aut.1',
  'sco.1', 'nor.1', 'den.1', 'swe.1', 'gre.1', 'sui.1',
]
const teamSlugResolution = new Map() // teamId → slug domestique résolu

// ─── Fetch real team stats from ESPN schedule API (un slug donné) ───
async function fetchTeamStatsFromSlug(slug, teamId) {
  const cacheKey = `${slug}_${teamId}`
  if (teamStatsCache.has(cacheKey)) return teamStatsCache.get(cacheKey)

  const maxRetries = 3
  const baseDelay = 1000

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      await paceESPNRequest()
      const res = await fetch(
        `https://site.api.espn.com/apis/site/v2/sports/soccer/${slug}/teams/${teamId}/schedule`,
        { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BTTSPredict/1.0)' }, signal: AbortSignal.timeout(8000) }
      )
      if (!res.ok) {
        if (res.status === 429 || res.status >= 500) {
          if (res.status === 429) diag('schedule', 'http429'); else diag('schedule', 'http5xx')
          // Budget épuisé : inutile de retenter, l'abstention prend le relais.
          if (fetchBudgetExpired()) break
          await new Promise(r => setTimeout(r, baseDelay * (attempt + 1)))
          continue
        }
        diag('schedule', 'httpAutre')
        break
      }
      const data = await res.json()
      const events = data.events || []

      const finishedMatches = []
      for (const ev of events) {
        const comp = ev.competitions?.[0]
        if (!comp) continue
        const status = comp.status?.type?.name
        if (status !== 'STATUS_FULL_TIME' && status !== 'STATUS_FINAL') continue

        const home = comp.competitors?.find(c => c.homeAway === 'home')
        const away = comp.competitors?.find(c => c.homeAway === 'away')
        if (!home || !away) continue

        const homeScore = typeof home.score === 'object' ? home.score?.value : home.score
        const awayScore = typeof away.score === 'object' ? away.score?.value : away.score
        if (homeScore === undefined || awayScore === undefined || homeScore === null || awayScore === null) continue

        const isHome = String(home.team?.id) === String(teamId)
        const myScore = isHome ? homeScore : awayScore
        const oppScore = isHome ? awayScore : homeScore
        const oppName = isHome ? (away.team?.displayName || 'Unknown') : (home.team?.displayName || 'Unknown')

        finishedMatches.push({
          date: (ev.date || '').slice(0, 10),
          eventId: String(ev.id || comp.id || ''),
          opponent: oppName,
          isHome,
          goalsFor: parseInt(myScore, 10),
          goalsAgainst: parseInt(oppScore, 10),
          result: myScore > oppScore ? 'W' : myScore < oppScore ? 'L' : 'D',
        })
      }

      // Take last 8 (most recent first in ESPN schedule)
      // Sort by date descending (most recent first) — ensures we get the 8 latest
      finishedMatches.sort((a, b) => new Date(b.date) - new Date(a.date))
      const recent = finishedMatches.slice(0, 8)

      if (recent.length === 0) {
        diag('schedule', 'sansFinis')
        if (espnDiagnostics.schedule.premiersErreurs.length < 5 && events.length > 0) {
          const sampleStatus = events.slice(0, 3).map(e => e.competitions?.[0]?.status?.type?.name)
          espnDiagnostics.schedule.premiersErreurs.push(`sansFinis ${slug}/${teamId}: ${events.length} events, statuts=${JSON.stringify(sampleStatus)}`)
        }
        const result = { dataQuality: 'LOW', matchCount: 0, available: false, dataSource: 'LEAGUE_FALLBACK' }
        teamStatsCache.set(cacheKey, result)
        return result
      }

      // Calculate real stats
      const totalGoalsFor = recent.reduce((s, m) => s + m.goalsFor, 0)
      const totalGoalsAgainst = recent.reduce((s, m) => s + m.goalsAgainst, 0)
      const avgScored = totalGoalsFor / recent.length
      const avgConceded = totalGoalsAgainst / recent.length

      const homeMatches = recent.filter(m => m.isHome)
      const awayMatches = recent.filter(m => !m.isHome)

      const homeAvgScored = homeMatches.length > 0
        ? homeMatches.reduce((s, m) => s + m.goalsFor, 0) / homeMatches.length
        : null
      const homeAvgConceded = homeMatches.length > 0
        ? homeMatches.reduce((s, m) => s + m.goalsAgainst, 0) / homeMatches.length
        : null
      const awayAvgScored = awayMatches.length > 0
        ? awayMatches.reduce((s, m) => s + m.goalsFor, 0) / awayMatches.length
        : null
      const awayAvgConceded = awayMatches.length > 0
        ? awayMatches.reduce((s, m) => s + m.goalsAgainst, 0) / awayMatches.length
        : null

      const dataQuality = recent.length >= 8 ? 'HIGH' : recent.length >= 4 ? 'MEDIUM' : 'LOW'

      // ─── Forme détaillée (5 derniers matchs) pour l'analyse AI ───
      const last5 = recent.slice(0, 5)
      const resultLetterFr = { W: 'V', D: 'N', L: 'D' }
      const gf5 = last5.reduce((s, m) => s + m.goalsFor, 0)
      const ga5 = last5.reduce((s, m) => s + m.goalsAgainst, 0)
      const wins5 = last5.filter(m => m.result === 'W').length
      const draws5 = last5.filter(m => m.result === 'D').length
      const losses5 = last5.filter(m => m.result === 'L').length
      const btts5 = last5.filter(m => m.goalsFor > 0 && m.goalsAgainst > 0).length
      const over255 = last5.filter(m => (m.goalsFor + m.goalsAgainst) >= 3).length
      const cleanSheets5 = last5.filter(m => m.goalsAgainst === 0).length
      const failedToScore5 = last5.filter(m => m.goalsFor === 0).length
      const form = {
        last5String: last5.map(m => resultLetterFr[m.result] || '?').join('-'),
        wins: wins5, draws: draws5, losses: losses5,
        goalsFor: gf5, goalsAgainst: ga5,
        bttsRate: last5.length ? +(btts5 / last5.length).toFixed(2) : null,
        over25Rate: last5.length ? +(over255 / last5.length).toFixed(2) : null,
        cleanSheets: cleanSheets5,
        failedToScore: failedToScore5,
        count: last5.length,
        // corners/cartons/buteurs : REMPLIS par attachHistoricalMarketEvidence()
        // après récupération des résumés ESPN (Object.assign sur stats.form).
        // Régression a71cc89 : ce bloc référençait cornerRows/cardRows/
        // yellowRows/redRows — des variables qui n'existent que dans
        // attachHistoricalMarketEvidence — donc CHAQUE fetch de stats réussi
        // levait « ReferenceError: cornerRows is not defined », était rétrogradé
        // en LEAGUE_FALLBACK après 3 tentatives, et 100 % des matchs finissaient
        // en abstention (0 prédiction publiée sur tous les runs depuis a71cc89).
        cornersForAvg: null,
        cornersSample: 0,
        cardsForAvg: null,
        cardsSample: 0,
        yellowCardsForAvg: null,
        redCardsForAvg: null,
        playerScorers: [],
      }

      const result = {
        available: true,
        dataSource: 'ESPN_TEAM_SCHEDULE',
        matchCount: recent.length,
        dataQuality,
        avgScored,
        avgConceded,
        homeAvgScored,
        homeAvgConceded,
        awayAvgScored,
        awayAvgConceded,
        recent,
        form,
      }

      diag('schedule', 'ok')
      teamStatsCache.set(cacheKey, result)
      return result

    } catch (err) {
      diag('schedule', 'jsonErreur')
      diagErreur('schedule', err)
      if (attempt < maxRetries - 1) {
        await new Promise(r => setTimeout(r, baseDelay * (attempt + 1)))
        continue
      }
    }
  }

  const result = { dataQuality: 'LOW', matchCount: 0, available: false, dataSource: 'LEAGUE_FALLBACK' }
  teamStatsCache.set(cacheKey, result)
  return result
}

// ─── Fetch team stats avec résolution domestique (coupes internationales) ───
// 1. Calendrier de la ligue du match (comportement nominal)
// 2. Slug domestique déjà résolu pour cette équipe
// 3. Scan des championnats domestiques — le premier avec ≥ 4 matchs réels gagne
// 4. Sinon : abstention honnête (aucune donnée fabriquée)
async function fetchTeamStats(slug, teamId, teamName) {
  const trySlug = async (s) => {
    const key = `${s}_${teamId}`
    if (teamStatsCache.has(key)) return teamStatsCache.get(key)
    const stats = await fetchTeamStatsFromSlug(s, teamId)
    teamStatsCache.set(key, stats)
    return stats
  }

  const primary = await trySlug(slug)
  if (hasSufficientTeamStats(primary)) return attachHistoricalMarketEvidence(slug, teamId, primary)

  // Domestic leagues must never scan 16 unrelated leagues when their own
  // schedule lacks evidence. That serial fallback multiplied a 259-fixture
  // refresh into thousands of ESPN requests and hit the GitHub 10-minute step
  // timeout. Cross-league resolution is reserved for competitions that
  // genuinely mix clubs from different domestic leagues.
  const CROSS_LEAGUE_COMPETITIONS = new Set([
    'uefa.champions', 'uefa.europa', 'uefa.europa.conf',
    'eng.trophy', 'club.friendly',
  ])
  if (!CROSS_LEAGUE_COMPETITIONS.has(slug)) return primary

  const resolved = teamSlugResolution.get(String(teamId))
  if (resolved && resolved !== slug) {
    const viaResolved = await trySlug(resolved)
    if (hasSufficientTeamStats(viaResolved)) return attachHistoricalMarketEvidence(resolved, teamId, viaResolved)
  }

  for (const s of DOMESTIC_SLUGS) {
    if (s === slug) continue
    const viaDomestic = await trySlug(s)
    if (hasSufficientTeamStats(viaDomestic)) {
      teamSlugResolution.set(String(teamId), s)
      console.log(`[v91] ${teamName || teamId}: stats via ${s} (ligue du match ${slug} insuffisante — résolution domestique)`)
      return attachHistoricalMarketEvidence(s, teamId, viaDomestic)
    }
  }

  return primary
}

// ─── Assign tier ───
function assignTier(reliability) {
  if (reliability >= 75) return 'GOLD'
  if (reliability >= 60) return 'SILVER'
  return 'STANDARD'
}

// ─── Fetch ESPN scoreboard ───
async function fetchESPNMatches(slug, dateParam, { privateMode = false } = {}) {
  try {
    await paceESPNRequest()
    const res = await fetch(
      `https://site.api.espn.com/apis/site/v2/sports/soccer/${slug}/scoreboard?dates=${dateParam}`,
      { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BTTSPredict/1.0)' }, signal: AbortSignal.timeout(10000) }
    )
    if (!res.ok) {
      diag('scoreboard', 'erreur')
      if (privateMode) PRIVATE_VIP_COLLECTION_COMPLETE = false
      return []
    }
    const data = await res.json()
    diag('scoreboard', 'ok')
    // Classement de la ligue (gratuit ESPN, mis en cache) — enrichit l'analyse AI
    const standings = await fetchStandings(slug)
    const matches = []
    for (const event of data.events || []) {
      const comp = event.competitions?.[0]
      if (!comp) continue
      const statusType = comp.status?.type?.name
      if (privateMode) {
        const excludedPrivateStatuses = new Set(['IN', 'POST', 'FINISHED', 'CANCELED', 'CANCELLED', 'POSTPONED', 'STATUS_IN', 'STATUS_IN_PROGRESS', 'STATUS_POST', 'STATUS_POST_GAME', 'STATUS_FULL_TIME', 'STATUS_FINAL', 'STATUS_CANCELED', 'STATUS_CANCELLED', 'STATUS_POSTPONED', 'STATUS_SUSPENDED', 'STATUS_END_PERIOD', 'STATUS_HALFTIME', 'STATUS_EXTRA_TIME', 'STATUS_PENALTY_SHOOTOUT'])
        if (excludedPrivateStatuses.has(String(statusType || '').trim().toUpperCase())) continue
      } else if (['STATUS_FINAL', 'STATUS_POSTPONED', 'STATUS_CANCELED'].includes(statusType)) continue

      // Use the event's real calendar date in Africa/Dakar. The ESPN query date
      // is not reliable for late UTC kickoffs that belong to the next Dakar day.
      const matchDate = comp.date
        ? new Date(comp.date).toLocaleDateString('sv-SE', { timeZone: DISPLAY_TZ })
        : dateParam.slice(0, 4) + '-' + dateParam.slice(4, 6) + '-' + dateParam.slice(6, 8)
      const today = getTodayISO()
      if (matchDate < today) continue
      if (matchDate === today && comp.date) {
        const kickoff = new Date(comp.date).getTime()
        if (Number.isFinite(kickoff) && kickoff <= Date.now() + MIN_KICKOFF_LEAD_MINUTES * 60 * 1000) continue
      }

      const homeComp = comp.competitors?.find(c => c.homeAway === 'home')
      const awayComp = comp.competitors?.find(c => c.homeAway === 'away')
      if (!homeComp || !awayComp) continue
      const homeTeam = homeComp.team?.displayName || homeComp.team?.shortDisplayName || 'Home'
      const awayTeam = awayComp.team?.displayName || awayComp.team?.shortDisplayName || 'Away'
      const time = comp.date ? new Date(comp.date).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit', timeZone: DISPLAY_TZ }) : ''
      // ─── Cotes réelles du bookmaker (gratuit,ESPN/DraftKings) ───
      const odds = extractEventOdds(comp)
      const homeStanding = standings.get(String(homeComp.team?.id || '')) || null
      const awayStanding = standings.get(String(awayComp.team?.id || '')) || null
      const sourceKickoffAt = comp.date && Number.isFinite(Date.parse(comp.date)) ? new Date(comp.date).toISOString() : null
      const fixtureIdRaw = event.id ?? comp.id
      const homeTeamIdRaw = homeComp.team?.id
      const awayTeamIdRaw = awayComp.team?.id
      if (privateMode && (!/^\d+$/.test(String(fixtureIdRaw ?? '')) || !/^\d+$/.test(String(homeTeamIdRaw ?? '')) || !/^\d+$/.test(String(awayTeamIdRaw ?? '')) || !sourceKickoffAt)) continue
      matches.push({
        match: `${homeTeam} vs ${awayTeam}`,
        home: homeTeam,
        away: awayTeam,
        league: ESPN_SLUGS[slug] || slug,
        date: matchDate,
        time,
        homeLogo: privateMode ? (homeComp.team?.logo || undefined) : (homeComp.team?.logo || `https://a.espncdn.com/i/teamlogos/soccer/500/${homeComp.team?.id}.png`),
        awayLogo: privateMode ? (awayComp.team?.logo || undefined) : (awayComp.team?.logo || `https://a.espncdn.com/i/teamlogos/soccer/500/${awayComp.team?.id}.png`),
        ...(privateMode ? {
          fixtureId: String(fixtureIdRaw),
          leagueSlug: slug,
          homeTeamId: String(homeTeamIdRaw),
          awayTeamId: String(awayTeamIdRaw),
          sourceKickoffAt,
          ...(statusType ? { status: String(statusType), matchState: String(statusType), sourceStatus: String(statusType) } : {}),
        } : {}),
        slug,
        homeTeamId: homeComp.team?.id,
        awayTeamId: awayComp.team?.id,
        odds,
        standingsHome: homeStanding,
        standingsAway: awayStanding,
      })
    }
    return matches
  } catch (err) {
    diag('scoreboard', 'erreur')
    if (privateMode) PRIVATE_VIP_COLLECTION_COMPLETE = false
    return []
  }
}

// ─── Generate unique match ID ───
function genMatchId(home, away, date) {
  const h = home.toLowerCase().replace(/[^a-z]/g, '').slice(0, 8)
  const a = away.toLowerCase().replace(/[^a-z]/g, '').slice(0, 8)
  return `${h}-vs-${a}-${date}`
}

// ─── Generate unique analysis text ───
function genAnalysis(home, away, xgHome, xgAway, bttsProb, over25Prob, formHome, formAway, h2h, reliability) {
  const xgTotal = (xgHome + xgAway).toFixed(2)
  const homeForm = `${formHome.scoredIn}/5 derniers matchs marques`
  const awayForm = `${formAway.scoredIn}/5 derniers matchs marques`
  const h2hText = `${h2h.bttsCount}/${h2h.totalH2H} H2H BTTS`
  const probPct = (bttsProb * 100).toFixed(1)
  const overPct = (over25Prob * 100).toFixed(1)
  const relPct = reliability.toFixed(1)

  return `${home} (${homeForm}, xG ${xgHome.toFixed(2)}) vs ${away} (${awayForm}, xG ${xgAway.toFixed(2)}). xG cumule ${xgTotal}, BTTS ${probPct}%, Over 2.5 ${overPct}%, ${h2hText}. Fiabilite ${relPct}%.`
}

// Private-only collection reuses the existing ESPN multi-day collection/statistics path,
// but never writes public predictions and never prints individual fixture details.
function writePrivateFixtures(rows) {
  fs.mkdirSync(path.dirname(PRIVATE_FIXTURES_FILE), { recursive: true, mode: 0o700 })
  fs.chmodSync(path.dirname(PRIVATE_FIXTURES_FILE), 0o700)
  const tempFile = `${PRIVATE_FIXTURES_FILE}.${process.pid}.tmp`
  fs.writeFileSync(tempFile, `${JSON.stringify({
    date: getTodayISO(),
    lastUpdated: new Date().toISOString(),
    sourceLastUpdated: new Date().toISOString(),
    collectionComplete: PRIVATE_VIP_COLLECTION_COMPLETE,
    fixtures: rows,
  }, null, 2)}\n`, { mode: 0o600 })
  fs.chmodSync(tempFile, 0o600)
  fs.renameSync(tempFile, PRIVATE_FIXTURES_FILE)
  fs.chmodSync(PRIVATE_FIXTURES_FILE, 0o600)
}

async function quickUpdatePrivate() {
  PRIVATE_VIP_COLLECTION_COMPLETE = true
  const originalLog = console.log
  const originalWarn = console.warn
  const originalError = console.error
  let counts = { collected: 0, scored: 0, written: 0 }
  try {
    // All existing verbose diagnostics may include team names; discard them in private mode.
    console.log = () => {}
    console.warn = () => {}
    console.error = () => {}
    await quickUpdateCore(true, value => { counts = value })
  } finally {
    console.log = originalLog
    console.warn = originalWarn
    console.error = originalError
  }
  originalLog(`[private-vip] collection complete; fixtures=${counts.collected}; evidence_rows=${counts.scored}; written=${counts.written}`)
}

// ─── Main ───
async function quickUpdate() {
  if (PRIVATE_VIP_MODE) return quickUpdatePrivate()
  return quickUpdateCore(false)
}

async function collectMatchesForDates(dateParams, privateMode) {
  const leagueEntries = Object.entries(ESPN_SLUGS)
  const collectLeague = async ([slug]) => {
    const leagueMatches = []
    for (const dateParam of dateParams) {
      const matches = await fetchESPNMatches(slug, dateParam, { privateMode })
      for (const match of matches) leagueMatches.push({ ...match, slug })
      console.log(`[v91] ${slug}/${dateParam}: ${matches.length} matches`)
    }
    return leagueMatches
  }

  if (privateMode) {
    const matches = []
    for (const league of leagueEntries) matches.push(...await collectLeague(league))
    return matches
  }

  // Each worker owns one league, avoiding duplicate standings requests while bounding ESPN concurrency.
  const results = new Array(leagueEntries.length)
  let nextLeague = 0
  const workers = Array.from({ length: Math.min(4, leagueEntries.length) }, async () => {
    while (true) {
      const index = nextLeague++
      if (index >= leagueEntries.length) return
      results[index] = await collectLeague(leagueEntries[index])
    }
  })
  await Promise.all(workers)
  return results.flat()
}

// ─── Collecte des stats d'équipes — concurrence bornée + budget temps ───
// Historique : la boucle de scoring était strictement séquentielle
// (259 matchs × 2 équipes ≈ 520 requêtes ESPN à la file, plus 3 résumés par
// équipe suffisante). Croisée avec la limitation ESPN (429) déclenchée par le
// scan de calendriers, chaque équipe coûtait alors jusqu'à ~30 s de retries →
// step CI « Update predictions » tué à 20 min, aucune publication (runs
// 48176857828 / 48180104847 / 48180132299). Le pool borné + le budget global
// garantissent une publication AVANT le timeout : les matchs non collectés à
// temps sont abstentionnistes (aucune donnée fabriquée), jamais inventés.
const NO_TEAM_STATS = { dataQuality: 'LOW', matchCount: 0, available: false, dataSource: 'LEAGUE_FALLBACK' }

async function collectTeamStatsPool(uniqueMatches) {
  const CONCURRENCY = 6
  const results = new Map()
  const tasks = uniqueMatches.map(m => ({
    key: `${m.match}-${m.date}`,
    home: { slug: m.slug, teamId: m.homeTeamId, name: m.home },
    away: { slug: m.slug, teamId: m.awayTeamId, name: m.away },
  }))
  let nextIndex = 0
  let completed = 0
  const worker = async () => {
    while (true) {
      const index = nextIndex++
      if (index >= tasks.length) return
      const task = tasks[index]
      if (fetchBudgetExpired()) {
        results.set(task.key, { homeStats: NO_TEAM_STATS, awayStats: NO_TEAM_STATS, budgetExhausted: true })
        continue
      }
      const homeStats = task.home.teamId ? await fetchTeamStats(task.home.slug, task.home.teamId, task.home.name) : NO_TEAM_STATS
      const awayStats = task.away.teamId ? await fetchTeamStats(task.away.slug, task.away.teamId, task.away.name) : NO_TEAM_STATS
      results.set(task.key, { homeStats, awayStats })
      completed++
      if (completed % 25 === 0 || completed === tasks.length) {
        console.log(`[v91] Stats d'équipes: ${completed}/${tasks.length} matchs (${Math.round((Date.now() - SCRIPT_STARTED_AT) / 1000)}s écoulés, budget ${Math.max(0, Math.round(fetchBudgetRemainingMs() / 1000))}s restant)`)
      }
    }
  }
  const workerCount = Math.min(CONCURRENCY, Math.max(1, tasks.length))
  await Promise.all(Array.from({ length: workerCount }, () => worker()))
  return results
}

async function quickUpdateCore(privateMode = false, reportCounts = null) {
  const forecastBaseDate = new Date()
  const today = getTodayISO(forecastBaseDate)
  console.log(`[v92 Empirical-stats + Gemini] Generating predictions for ${today}`)
  console.log('[v91] Strategy: display top matches per day. Eliminate only truly unusable.')

  const dateParams = buildDateParams(0, FUTURE_DAYS, forecastBaseDate)
  const allMatches = await collectMatchesForDates(dateParams, privateMode)
  if (shouldExtendPublicHorizon(allMatches.length, privateMode)) {
    const extraDays = FALLBACK_FUTURE_DAYS - FUTURE_DAYS
    const fallbackDateParams = buildDateParams(FUTURE_DAYS, extraDays, forecastBaseDate)
    console.log(`[v92] No confirmed fixtures in J0–J+6; extending public ESPN collection through J+${FALLBACK_FUTURE_DAYS - 1}.`)
    allMatches.push(...await collectMatchesForDates(fallbackDateParams, false))
  }

  // Deduplicate
  const uniqueMatches = []
  const seen = new Set()
  for (const m of allMatches) {
    const key = `${m.match}-${m.date}`
    if (seen.has(key)) continue
    seen.add(key)
    uniqueMatches.push(m)
  }

    console.log(`[v91] Total unique matches: ${uniqueMatches.length}`)
  if (uniqueMatches.length === 0) {
    if (privateMode) { writePrivateFixtures([]); if (reportCounts) reportCounts({ collected: 0, scored: 0, written: 0 }); return }
    throw new Error(`[v92] ESPN returned no scheduled matches through J+${FALLBACK_FUTURE_DAYS - 1} for ${today}; existing predictions.json was preserved`)
  }
  // ─── RELIABILITY SCORING — only eliminate truly unusable ───

  const scored = []
  let rejected = 0
  const rejectionReasons = []
  let budgetExhaustedMatches = 0

  // ─── PHASE A — collecte des stats d'équipes (concurrence bornée + budget) ───
  console.log(`[v91] Collecte stats d'équipes: ${uniqueMatches.length} matchs, pool 6 workers, budget ${Math.round(ESPN_FETCH_BUDGET_MS / 60000)} min`)
  const statsByMatchKey = await collectTeamStatsPool(uniqueMatches)
  budgetExhaustedMatches = uniqueMatches.length - [...statsByMatchKey.values()].filter(p => !p.budgetExhausted).length
  if (budgetExhaustedMatches > 0) {
    console.log(`[v91] Budget temps épuisé avant la fin de la collecte : ${budgetExhaustedMatches} match(s) abstentionniste(s) (aucune donnée fabriquée)`)
  }

  // ─── PHASE B — scoring synchrone (aucune requête réseau) ───
  for (const m of uniqueMatches) {
    const pooled = statsByMatchKey.get(`${m.match}-${m.date}`) || { homeStats: NO_TEAM_STATS, awayStats: NO_TEAM_STATS, budgetExhausted: true }

    // ─── Stats réelles d'équipes collectées en phase A (ESPN) ───
    const homeStats = pooled.homeStats
    const awayStats = pooled.awayStats

    // No league-average fallback: identical fabricated inputs are not evidence.
    if (!hasSufficientTeamStats(homeStats) || !hasSufficientTeamStats(awayStats)) {
      rejected++
      rejectionReasons.push(pooled.budgetExhausted
        ? `ABSTENTION: ${m.home} vs ${m.away} - budget temps dépassé avant collecte ESPN (aucune donnée fabriquée)`
        : `ABSTENTION: ${m.home} vs ${m.away} - données récentes insuffisantes (min. 4 matchs par équipe)`)
      continue
    }

    // Determine data quality (worst of both teams)
    const homeQuality = homeStats.available ? homeStats.dataQuality : 'LOW'
    const awayQuality = awayStats.available ? awayStats.dataQuality : 'LOW'
    const qualityRank = { HIGH: 3, MEDIUM: 2, LOW: 1 }
    const dataQuality = qualityRank[homeQuality] <= qualityRank[awayQuality] ? homeQuality : awayQuality

    // ─── Signaux empiriques (forme récente) — plus de Poisson / λ inventé ───
    // Gemini (analyze/enrich) affine ensuite proba + Oui/Non à partir de ces stats.
    const homeBttsRate = homeStats.form?.bttsRate
    const awayBttsRate = awayStats.form?.bttsRate
    const homeOverRate = homeStats.form?.over25Rate
    const awayOverRate = awayStats.form?.over25Rate

    let bttsProbRaw = empiricalRate(homeBttsRate, awayBttsRate)
    let over25ProbRaw = empiricalRate(homeOverRate, awayOverRate)

    // Moyennes de buts observées (descriptif — PAS des xG fournisseur, PAS un λ Poisson)
    const avgHomeFor = homeStats.homeAvgScored != null ? homeStats.homeAvgScored : homeStats.avgScored
    const avgHomeAg = homeStats.homeAvgConceded != null ? homeStats.homeAvgConceded : homeStats.avgConceded
    const avgAwayFor = awayStats.awayAvgScored != null ? awayStats.awayAvgScored : awayStats.avgScored
    const avgAwayAg = awayStats.awayAvgConceded != null ? awayStats.awayAvgConceded : awayStats.avgConceded

    // Aucun proxy arbitraire : un marché sans taux observé reste inconnu.
    // Les moyennes de buts restent des descriptifs, jamais des probabilités.
    const goalsHome = +(Number(avgHomeFor) || 0).toFixed(2)
    const goalsAway = +(Number(avgAwayFor) || 0).toFixed(2)
    const goalsTotal = +(goalsHome + goalsAway).toFixed(2)

    // Compatibilité des anciens champs xg* : ces valeurs sont des moyennes de buts
    // observées, PAS des expected goals fournisseur ni des lambdas Poisson.
    const xgHome = goalsHome
    const xgAway = goalsAway
    const xgTotal = goalsTotal

    const observedRates = [bttsProbRaw, over25ProbRaw].filter(value => typeof value === 'number' && Number.isFinite(value))
    const maxProb = observedRates.length ? Math.max(...observedRates) : null
    if (maxProb === null || maxProb < 0.40) {
      rejected++
      rejectionReasons.push(`ABSTENTION: ${m.home} vs ${m.away} - aucun taux empirique exploitable ou signal inférieur à 40% (BTTS ${bttsProbRaw === null ? 'indisponible' : (bttsProbRaw * 100).toFixed(1) + '%'}; Over 2.5 ${over25ProbRaw === null ? 'indisponible' : (over25ProbRaw * 100).toFixed(1) + '%'})`)
      continue
    }

    // Ce score mesure uniquement la couverture/qualité des données.
    // Il ne mesure ni la probabilité de gagner un pari ni la confiance Gemini.
    let qualityScore = 40
    if (dataQuality === 'HIGH') qualityScore = 100
    else if (dataQuality === 'MEDIUM') qualityScore = 70
    const minTeamSample = Math.min(homeStats.matchCount || 0, awayStats.matchCount || 0)
    const sampleScore = Math.min(100, (minTeamSample / 8) * 100)
    const reliability = +((qualityScore * 0.60) + (sampleScore * 0.40)).toFixed(2)

    // ─── Forme réelle des deux équipes (5 derniers matchs ESPN) ───
    const formHome = homeStats.available && homeStats.form ? homeStats.form : null
    const formAway = awayStats.available && awayStats.form ? awayStats.form : null

    // ─── Analyse textuelle enrichie : forme + classement + cotes réelles ───
    const formBits = []
    if (formHome) formBits.push(`${m.home} : forme ${formHome.last5String} (${formHome.wins}V ${formHome.draws}N ${formHome.losses}D, ${formHome.goalsFor} buts marqués / ${formHome.goalsAgainst} encaissés sur 5)`)
    else formBits.push(`${m.home} : forme indisponible`)
    if (formAway) formBits.push(`${m.away} : forme ${formAway.last5String} (${formAway.wins}V ${formAway.draws}N ${formAway.losses}D, ${formAway.goalsFor} buts marqués / ${formAway.goalsAgainst} encaissés sur 5)`)
    else formBits.push(`${m.away} : forme indisponible`)
    const rankBits = []
    if (m.standingsHome?.rank) rankBits.push(`${m.home} ${m.standingsHome.rank}e (${m.standingsHome.points ?? '?'} pts)`)
    if (m.standingsAway?.rank) rankBits.push(`${m.away} ${m.standingsAway.rank}e (${m.standingsAway.points ?? '?'} pts)`)
    const oddsBit = m.odds?.provider
      ? ` Cotes ${m.odds.provider} — 1: ${m.odds.home ?? '—'} / N: ${m.odds.draw ?? '—'} / 2: ${m.odds.away ?? '—'}${m.odds.over25 ? ` · Over 2.5: ${m.odds.over25}` : ''}.`
      : ''
    const bttsRateLabel = bttsProbRaw === null ? 'BTTS indisponible' : `BTTS ${(bttsProbRaw * 100).toFixed(1)}%`;
    const overRateLabel = over25ProbRaw === null ? 'Over 2.5 indisponible' : `Over 2.5 ${(over25ProbRaw * 100).toFixed(1)}%`;
    const analysis = `${formBits.join(' · ')}.${rankBits.length ? ` Classement : ${rankBits.join(', ')}.` : ''} Moyennes de buts observées : ${xgTotal}. ${bttsRateLabel}; ${overRateLabel}. Affinage AI ensuite.${oddsBit} Couverture des données ${reliability}%.`;
    const matchId = genMatchId(m.home, m.away, m.date)

    // Fixture/data candidate only: no selection is created before Gemini responds.
    const prediction = {
      id: matchId,
      match: m.match,
      home: m.home,
      away: m.away,
      league: m.league,
      date: m.date,
      // Stable fixture identity for archive/result joins; not a market pick.
      type: 'BTTS',
      time: m.time || '',
      ...(privateMode ? {
        fixtureId: m.fixtureId, leagueSlug: m.leagueSlug, homeTeamId: m.homeTeamId, awayTeamId: m.awayTeamId,
        sourceKickoffAt: m.sourceKickoffAt,
        ...(m.status !== undefined ? { status: m.status, matchState: m.matchState, sourceStatus: m.sourceStatus } : {}),
      } : {}),
      matchSemantic: matchId,
      source: 'empirical-form-data',
      homeLogo: m.homeLogo,
      awayLogo: m.awayLogo,
      tier: assignTier(reliability),
      reliabilityScore: reliability,
      dataQuality: dataQuality,
      dataSource: homeStats.dataSource === 'ESPN_TEAM_SCHEDULE' && awayStats.dataSource === 'ESPN_TEAM_SCHEDULE'
        ? 'ESPN_TEAM_SCHEDULE'
        : 'LEAGUE_FALLBACK',
      matchCountHome: homeStats.matchCount || 0,
      matchCountAway: awayStats.matchCount || 0,
      h2hAvailable: false,
      xgHome: xgHome,
      xgAway: xgAway,
      xgTotal: xgTotal,
      formBTTS: deriveFormBtts(homeStats, awayStats),
      analysis: analysis,
      // Observed recent-form rates provided to Gemini; these are not picks.
      analysisData: {
        empiricalBttsRate: bttsProbRaw === null ? null : +bttsProbRaw.toFixed(4),
        empiricalOver25Rate: over25ProbRaw === null ? null : +over25ProbRaw.toFixed(4),
        homeLambda: xgHome,
        awayLambda: xgAway,
        xgTotal: xgTotal,
      },
      // ─── Cotes réelles du marché (sans clé API — ESPN/DraftKings) ───
      odds: m.odds || null,
      oddsSource: m.odds?.provider || null,
      // ─── Forme réelle (5 derniers matchs) + classement — pour l'analyse AI ───
      formHome,
      formAway,
      // ─── Historique détaillé des 5 derniers matchs de chaque équipe ───
      // (déjà fetché via ESPN_TEAM_SCHEDULE — publié pour la section
      // « Dernière minute » des pages /match/ : adversaire, score, résultat)
      // Champ émis seulement si non vide : finalize (RESULT_FIELDS) ne doit
      // jamais voir un last5 vide écraser un historique précédemment publié.
      ...(homeStats.recent?.length ? {
        last5Home: homeStats.recent.slice(0, 5).map(r => ({
          date: r.date, opponent: r.opponent, venue: r.isHome ? 'H' : 'A',
          score: `${r.goalsFor}-${r.goalsAgainst}`, result: r.result,
        })),
      } : {}),
      ...(awayStats.recent?.length ? {
        last5Away: awayStats.recent.slice(0, 5).map(r => ({
          date: r.date, opponent: r.opponent, venue: r.isHome ? 'H' : 'A',
          score: `${r.goalsFor}-${r.goalsAgainst}`, result: r.result,
        })),
      } : {}),
      standingsHome: m.standingsHome || null,
      standingsAway: m.standingsAway || null,
      empiricalBttsRate: bttsProbRaw === null ? null : +bttsProbRaw.toFixed(4),
      empiricalOver25Rate: over25ProbRaw === null ? null : +over25ProbRaw.toFixed(4),
      homeLambda: xgHome,
      awayLambda: xgAway,
      statsOnly: true,
    }

    scored.push(prediction)
  }

  if (privateMode) {
    const authoritative = scored.filter(row =>
      /^\d+$/.test(String(row.fixtureId ?? '')) && /^\d+$/.test(String(row.homeTeamId ?? '')) &&
      /^\d+$/.test(String(row.awayTeamId ?? '')) && typeof row.leagueSlug === 'string' &&
      typeof row.sourceKickoffAt === 'string' && Number.isFinite(Date.parse(row.sourceKickoffAt))
    )
    writePrivateFixtures(authoritative)
    if (reportCounts) reportCounts({ collected: uniqueMatches.length, scored: scored.length, written: authoritative.length })
    return
  }

  // ─── SORT BY DATE ASC FIRST, THEN RELIABILITY DESC ───
  // Priority: matches scheduled for TODAY (Africa/Dakar) come first,
  // then upcoming matches sorted by date ascending.
  // Within the same date, sort by reliability descending.
  scored.sort((a, b) => {
    const dateCmp = (a.date || '').localeCompare(b.date || '')
    if (dateCmp !== 0) return dateCmp
    return b.reliabilityScore - a.reliabilityScore
  })

  // ─── PUBLIC CANDIDATES FOR GEMINI ───
  // scored is sorted by date then data quality; future fixtures are all passed
  // to the existing Gemini pipeline, while today's public cap stays unchanged.
  const todayMatches = scored.filter(p => p.date === today)
  const upcomingDays = new Map()
  for (const p of scored) {
    if (typeof p.date === 'string' && p.date > today) {
      if (!upcomingDays.has(p.date)) upcomingDays.set(p.date, [])
      upcomingDays.get(p.date).push(p)
    }
  }
  const freeToday = todayMatches.slice(0, MAX_FREE_TODAY)
  const freeUpcoming = []
  for (const day of [...upcomingDays.keys()].sort().slice(0, MAX_UPCOMING_DAYS)) {
    freeUpcoming.push(...upcomingDays.get(day).slice(0, MAX_PER_DAY_UPCOMING))
  }
  const free = [...freeToday, ...freeUpcoming]

  // ─── LOG RESULTS ───
  console.log(`\n[v91] ===== RESULTS =====`)
  console.log(`Total analysed: ${uniqueMatches.length}`)
  console.log(`Rejected (very low proba): ${rejected}`)
  console.log(`Published: ${scored.length}`)
  console.log(`[v91] Diagnostics ESPN: ${JSON.stringify(espnDiagnostics)}`)
  console.log(`Free candidates: ${free.length} (du jour: ${freeToday.length}/${MAX_FREE_TODAY}, à venir: ${freeUpcoming.length}, max ${MAX_PER_DAY_UPCOMING}/jour sur ${MAX_UPCOMING_DAYS} dates)`)
  console.log('VIP selections are not included in this public JSON export.')

  console.log(`\n--- REJECTED (first 10) ---`)
  rejectionReasons.slice(0, 10).forEach(r => console.log(r))

  console.log(`\n--- FREE (${free.length}) ---`)
  free.forEach(p => console.log(`  ${p.match} | ${p.date} ${p.time} | ${p.league} | empirical BTTS ${p.empiricalBttsRate} | empirical O2.5 ${p.empiricalOver25Rate} | xG ${p.xgTotal} | Rel ${p.reliabilityScore}`))

  // ─── Calculate stats ───
  const avgReliability = scored.length > 0
    ? +(scored.reduce((sum, p) => sum + p.reliabilityScore, 0) / scored.length).toFixed(2)
    : 0

  // Fixtures are scoreboard facts, not selections. Publish them separately so
  // the UI can list scheduled matches even when evidence/Gemini yields no pick.
  const calendarOnlyFixtures = privateMode ? [] : await fetchOpenLigaDbCalendarFixtures({ today, horizonDays: FUTURE_DAYS, now: forecastBaseDate })
  const fixtureKeys = new Set(uniqueMatches.map(m => `${m.match}-${m.date}`))
  const fixtures = [...uniqueMatches.map(m => ({
    match: m.match,
    home: m.home,
    away: m.away,
    league: m.league,
    date: m.date,
    time: m.time || '',
    ...(m.homeLogo ? { homeLogo: m.homeLogo } : {}),
    ...(m.awayLogo ? { awayLogo: m.awayLogo } : {}),
  })), ...calendarOnlyFixtures.filter(f => !fixtureKeys.has(`${f.match}-${f.date}`))].sort((a, b) =>
    a.date.localeCompare(b.date) || a.time.localeCompare(b.time) || a.match.localeCompare(b.match),
  )

  // ─── Save predictions.json (new structure with predictions nested) ───
  const predictionsData = {
    date: today,
    lastUpdated: new Date().toISOString(),
    source: 'ESPN + TheSportsDB; calendar: OpenLigaDB (ODbL); odds: DraftKings via ESPN',
    free: free,
    fixtures,
    stats: {
      avgReliability: avgReliability,
      totalAnalyzed: uniqueMatches.length,
      totalRejected: rejected,
      totalAccepted: scored.length,
      freeCount: free.length,
      fixtureCount: fixtures.length,
    },
    // Backward compat: predictions = free
    predictions: free,
  }

  const validationErrors = validatePredictionPayload(predictionsData, {
    today,
    requireTimestamp: true,
    checkKickoff: true,
    now: new Date(),
  })

  if (validationErrors.length > 0) {
    throw new Error(`[v91] Refusing to publish invalid predictions:\n${validationErrors.join('\n')}`)
  }
  writeJsonAtomically(PREDICTIONS_FILE, predictionsData)
  console.log(`\n[v91] Written to predictions.json (${free.length} public free predictions; no VIP data)`)
  console.log(`[v91] File size: ${(fs.statSync(PREDICTIONS_FILE).size / 1024).toFixed(1)} KB`)
  // LOT 3 : resynchronise les flux compacts dérivés (meta / compétitions / day-feed)
  // immédiatement après chaque écriture du flux public — ils restent toujours
  // cohérents avec predictions.json, quel que soit le mode de déploiement.
  try {
    const { generateCompactPublicFeeds } = await import('./generate-compact-public-feeds.mjs')
    const compact = generateCompactPublicFeeds(PUBLIC_DIR)
    console.log(`[v91] Compact feeds resynchronized: meta=${compact.sizes.meta} o · competitions=${compact.sizes.competitions} o · day-feed=${compact.sizes.dayFeed} o`)
  } catch (compactError) {
    console.warn(`[v91] Compact feeds resynchronization failed (non bloquant): ${compactError?.message || compactError}`)
  }
  console.log('[v91] Archive finalization is deferred until enrichment is complete.')

  console.log(`\n[v91] Done.`)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  quickUpdate().catch(err => {
    console.error('[v91] FATAL:', err)
    process.exit(1)
  })
}
