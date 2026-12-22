// ═════════════════════════════════════════════════════════════════════════════
// LOT 3 (M3.4/M3.5) — Projection à liste blanche du flux public predictions.json
// ═════════════════════════════════════════════════════════════════════════════
// Source unique de vérité partagée par :
//   - scripts/generate-compact-public-feeds.mjs (flux compacts publiés)
//   - src/lib/predictions-static-feed.ts (graines SSR = mêmes projections)
//   - scripts/quick-update-predictions.mjs (resynchronisation après chaque écriture)
//
// Règles :
//   - AUCUNE donnée nouvelle : projection champ par champ du flux public existant ;
//   - le moteur de calcul, le schéma de /predictions.json et les données sont inchangés ;
//   - la liste blanche EXCLUT tout champ non consommé côté client (parité testée) :
//     last5Home/last5Away/standingsHome/standingsAway/matchSemantic/h2hAvailable/
//     statsOnly/ai_extended_markets_version/ai_prompt_version ne partent plus ni
//     dans les bundles ni dans les flux compacts ;
//   - aucune clé VIP : le flux public est déjà filtré amont (publicPredictionPayload),
//     la projection ne fait que réduire les champs d'un flux public.
//
// Exporte : PUBLIC_FEED_ROW_KEYS, PUBLIC_FEED_FIXTURE_KEYS, projectRow, projectFixture.

export const PUBLIC_FEED_ROW_KEYS = [
  // Identité du match (cartes, fiches, calendrier, compétitions)
  'id', 'match', 'home', 'away', 'league', 'date', 'time', 'type',
  // Logos
  'homeLogo', 'awayLogo',
  // Métadonnées consommées (getGeminiPicks, cartes, compétitions)
  'tier', 'source', 'dataSource', 'matchCountHome', 'matchCountAway',
  // Cotes et forme (parseMatchesPayload + cartes)
  'odds', 'oddsSource', 'formHome', 'formAway', 'formBTTS',
  // Sortie Gemini/analyse (getGeminiPicks + parseMatchesPayload + projectGeminiKeyFact)
  'ai_abstain', 'ai_market', 'ai_extended_markets',
  'ai_key_fact', 'ai_key_fact_en',
  'ai_analysis', 'ai_analysis_en',
  'ai_form_summary', 'ai_form_summary_en',
  'ai_reasons', 'ai_reasons_en',
  'ai_absences', 'ai_absences_en',
  'ai_odds_insight', 'ai_odds_insight_en',
  'modelEngine', 'ai_source', 'ai_model', 'ai_response_status',
  'predictions', 'prediction', 'proba', 'status',
  'confidence', 'isWon', 'finalScore', 'verifiedAt',
]

export const PUBLIC_FEED_FIXTURE_KEYS = [
  'match', 'home', 'away', 'league', 'date', 'time', 'homeLogo', 'awayLogo',
]

const ROW_KEY_SET = new Set(PUBLIC_FEED_ROW_KEYS)
const FIXTURE_KEY_SET = new Set(PUBLIC_FEED_FIXTURE_KEYS)

// Score exact : jamais de sélection/probabilité/raison dans un flux public ni
// une graine SSR. Marqueur verrouillé uniquement si le pick d'origine passait
// les contrôles de publication du flux score exact.
function cleanNarrative(value, key) {
  if (typeof value !== 'string' || !/^(ai_|analysis)/i.test(key)) return value
  const english = /_en$/i.test(key)
  return value
    .replace(/\s*\((?:empirical_btts|empirical_over25|btts_rate|over25_rate)\)/gi, '')
    .replace(/\bempirical_btts\b/gi, english ? 'observed BTTS rate' : 'taux BTTS observé')
    .replace(/\bempirical_over25\b/gi, english ? 'observed Over 2.5 rate' : 'taux Over 2,5 observé')
    .replace(/\bbtts_rate\b/gi, english ? 'BTTS rate' : 'taux BTTS')
    .replace(/\bover25_rate\b/gi, english ? 'Over 2.5 rate' : 'taux Over 2,5')
}
function cleanValue(value, key) {
  if (Array.isArray(value)) return value.map(child => cleanValue(child, key))
  return cleanNarrative(value, key)
}

function projectExtendedMarkets(markets) {
  if (!markets || typeof markets !== 'object') return markets
  const exact = markets.exact_score
  if (!exact || typeof exact !== 'object') return markets
  if (exact.locked === true) {
    const { exact_score: _dropped, ...rest } = markets
    return { ...rest, exact_score: { locked: true } }
  }
  const valid = typeof exact.score === 'string' && /^\d{1,2}-\d{1,2}$/.test(exact.score) &&
    typeof exact.probability === 'number' && Number.isFinite(exact.probability) &&
    exact.probability >= 0.4 && exact.probability <= 0.9 &&
    typeof exact.sample_size === 'number' && Number.isInteger(exact.sample_size) && exact.sample_size >= 5
  const { exact_score: _dropped, ...rest } = markets
  return valid ? { ...rest, exact_score: { locked: true } } : rest
}

/** Projection d'une ligne du flux public : garde uniquement les champs de la liste blanche. */
export function projectRow(row) {
  if (!row || typeof row !== 'object') return row
  const out = {}
  for (const key of Object.keys(row)) {
    if (!ROW_KEY_SET.has(key)) continue
    out[key] = key === 'ai_extended_markets' ? projectExtendedMarkets(row[key]) : cleanValue(row[key], key)
  }
  return out
}

/** Projection d'une entrée fixtures (calendrier sans pronostic). */
export function projectFixture(row) {
  if (!row || typeof row !== 'object') return row
  const out = {}
  for (const key of Object.keys(row)) {
    if (FIXTURE_KEY_SET.has(key)) out[key] = row[key]
  }
  return out
}

/**
 * Construit les trois flux compacts depuis le payload public complet.
 * Retourne des objets prêts à sérialiser (aucune écriture ici).
 *
 * Le flux complet embarque free==predictions (doublon historique). Les flux
 * compacts ne transportent qu'une copie (`free`) : parseMatchesPayload dédouble
 * via sa map d'identité, selectFixtureOnlyItems teste la présence et
 * readCurrentCompetitionFeed regroupe par identité — parité vérifiée par tests
 * sur données réelles.
 */
export function buildCompactPublicFeeds(fullPayload) {
  const rows = Array.isArray(fullPayload?.free) && fullPayload.free.length > 0
    ? fullPayload.free
    : (Array.isArray(fullPayload?.predictions) ? fullPayload.predictions : [])
  const projectedRows = rows.map(projectRow)
  const projectedFixtures = (Array.isArray(fullPayload?.fixtures) ? fullPayload.fixtures : []).map(projectFixture)
  return {
    meta: { date: fullPayload?.date ?? null, lastUpdated: fullPayload?.lastUpdated ?? null },
    competitions: { date: fullPayload?.date ?? null, lastUpdated: fullPayload?.lastUpdated ?? null, free: projectedRows },
    dayFeed: { date: fullPayload?.date ?? null, lastUpdated: fullPayload?.lastUpdated ?? null, free: projectedRows, fixtures: projectedFixtures },
  }
}
