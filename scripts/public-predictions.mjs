// Un export statique n'est pas un contrôle d'accès : aucun choix VIP ne doit y figurer.
export function isVipRow(row) {
  return row?.vip === true || row?.isVip === true || String(row?.tier || '').toUpperCase() === 'VIP'
}

const LEGACY_AI_CHOICES = [
  'ai_exact_score', 'exact_score_prob', 'ai_btts_prob', 'ai_over25_prob',
  'ai_winner', 'ai_winner_prob', 'ai_team_over15', 'ai_double_chance', 'ai_main_prediction', 'ai_risk',
]
const LOCAL_ONLY_METRIC_FIELDS = new Set([
  'xgHome', 'xgAway', 'xgTotal', 'homeLambda', 'awayLambda',
  'empiricalBttsRate', 'empiricalOver25Rate', 'reliabilityScore', 'confidence',
  'dataQuality', 'bttsProb', 'over25Prob', 'analysisData', 'analysis',
  'ai_analysis', 'ai_analysis_en', 'ai_confidence', 'ai_risks', 'analysisEngine',
])
export function observedFormBtts(row) {
  const rates = [row?.formHome?.bttsRate, row?.formAway?.bttsRate]
    .filter(rate => typeof rate === 'number' && Number.isFinite(rate) && rate >= 0 && rate <= 1)
  return rates.length ? Math.round(rates.reduce((sum, rate) => sum + rate, 0) / rates.length * 100) : null
}

/** Used only to decide archival merge precedence; never filters public rows or UI picks. */
export function sufficientRecordedEvidence(row) {
  if (!row || typeof row !== 'object') return false
  if (!('matchCountHome' in row) && !('matchCountAway' in row)) return true
  return Number.isFinite(row.matchCountHome) && row.matchCountHome >= 4 &&
    Number.isFinite(row.matchCountAway) && row.matchCountAway >= 4
}

function stripLocalOnlyMetricFields(value, preserveGeminiNarrative = false) {
  if (Array.isArray(value)) return value.map(child => stripLocalOnlyMetricFields(child, preserveGeminiNarrative))
  if (!value || typeof value !== 'object') return value
  const trustedGeminiNarrative = preserveGeminiNarrative || (
    typeof value.ai_prompt_version === 'string'
    && value.ai_prompt_version.startsWith('gemini-market-expansion-')
    && value.ai_source === 'gemini-stats-v1'
    && value.ai_model === 'gemini-3.5-flash-lite'
  )
  const safe = {}
  for (const [key, child] of Object.entries(value)) {
    const isGeminiNarrative = key === 'ai_analysis' || key === 'ai_analysis_en'
    if (LOCAL_ONLY_METRIC_FIELDS.has(key) && !(trustedGeminiNarrative && isGeminiNarrative)) continue
    safe[key] = stripLocalOnlyMetricFields(child, trustedGeminiNarrative)
  }
  return safe
}

function withoutLegacyAiChoices(row) {
  const safe = stripLocalOnlyMetricFields(row)
  for (const field of LEGACY_AI_CHOICES) delete safe[field]
  // La forme observée n'est pas un pick; les probabilités publiées viennent des picks Gemini imbriqués.
  safe.formBTTS = observedFormBtts(row)
  return safe
}

export function publicPredictionPayload(payload, { retireLegacyAiNumbers = false } = {}) {
  if (Array.isArray(payload)) return payload.filter(row => !isVipRow(row)).map(row => stripVipFields(retireLegacyAiNumbers ? withoutLegacyAiChoices(row) : row, retireLegacyAiNumbers))
  if (!payload || typeof payload !== 'object') return payload
  const result = stripVipFields(payload, retireLegacyAiNumbers)
  for (const field of ['free', 'predictions']) {
    if (Array.isArray(payload[field])) result[field] = payload[field].filter(row => !isVipRow(row)).map(row => stripVipFields(retireLegacyAiNumbers ? withoutLegacyAiChoices(row) : row, retireLegacyAiNumbers))
  }
  if (retireLegacyAiNumbers && Array.isArray(result.free) && result.stats) {
    result.stats = { ...result.stats, freeCount: result.free.length }
  }
  return result
}

// Le verrou CSS/JS n'est jamais un contrôle d'accès. Un export statique ne doit
// contenir aucune donnée VIP, même dans les archives, les compteurs ou les objets imbriqués.
// Score exact (flux courant uniquement, retireLegacyAiNumbers) : la sélection,
// la probabilité et la raison ne quittent jamais le serveur. Seul un marqueur
// { locked: true } subsiste, et uniquement si le pick d'origine passait les
// mêmes contrôles de publication que le flux score exact ; sinon le marché
// est retiré. Les archives (sans le drapeau) conservent leurs preuves.
function lockedExactScoreMarker(exact) {
  // Idempotent : un marqueur déjà sanitisé (prebuild puis route/postbuild)
  // reste verrouillé, sans jamais réintroduire de sélection.
  if (exact && typeof exact === 'object' && exact.locked === true &&
    !('score' in exact) && !('probability' in exact) && !('reason' in exact)) return { locked: true }
  const valid = exact && typeof exact === 'object' &&
    typeof exact.score === 'string' && /^\d{1,2}-\d{1,2}$/.test(exact.score) &&
    typeof exact.probability === 'number' && Number.isFinite(exact.probability) &&
    exact.probability >= 0.4 && exact.probability <= 0.9 &&
    typeof exact.sample_size === 'number' && Number.isInteger(exact.sample_size) && exact.sample_size >= 5
  return valid ? { locked: true } : null
}

const NARRATIVE_KEY_RE = /^(ai_|analysis|.*reasons)/i
function cleanPublicNarrative(value, key = '') {
  if (typeof value !== 'string' || !NARRATIVE_KEY_RE.test(key)) return value
  const english = /_en$/i.test(key)
  return value
    .replace(/\s*\((?:empirical_btts|empirical_over25|btts_rate|over25_rate)\)/gi, '')
    .replace(/\bempirical_btts\b/gi, english ? 'observed BTTS rate' : 'taux BTTS observé')
    .replace(/\bempirical_over25\b/gi, english ? 'observed Over 2.5 rate' : 'taux Over 2,5 observé')
    .replace(/\bbtts_rate\b/gi, english ? 'BTTS rate' : 'taux BTTS')
    .replace(/\bover25_rate\b/gi, english ? 'Over 2.5 rate' : 'taux Over 2,5')
}

function stripVipFields(value, lockExactScore = false, key = '') {
  if (Array.isArray(value)) return value.filter(row => !isVipRow(row)).map(child => stripVipFields(child, lockExactScore, key))
  if (!value || typeof value !== 'object') return cleanPublicNarrative(value, key)
  const safe = {}
  for (const [key, child] of Object.entries(value)) {
    if (/vip|combo/i.test(key)) continue
    if (key === 'tier' && String(child).toUpperCase() === 'VIP') continue
    if (lockExactScore && key === 'exact_score') {
      const marker = lockedExactScoreMarker(child)
      if (marker) safe[key] = marker
      continue
    }
    if (lockExactScore && key === 'ai_exact_score') continue
    safe[key] = stripVipFields(child, lockExactScore, key)
  }
  return safe
}
