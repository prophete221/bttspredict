// Internal shadow test only. TheSportsDB free tier is dev/test only, so rows
// from this module must never be published or enter public/VIP history.
// API-Football free is historical backtest only (2022-2024 in 2026).
// Highlightly is excluded without written gambling-use authorization.
export const SHADOW_AFRICA_LEAGUES = [
  'Morocco Botola Pro', 'Egypt Premier League', 'South Africa Premiership',
  'Tunisia Ligue 1', 'Algeria Ligue 1', 'Nigeria Premier League',
  'Ghana Premier League', 'Kenya Premier League', 'Uganda Premier League',
  'Senegal Ligue 1', 'Turkey Super Lig', 'Denmark Superliga', 'Poland Ekstraklasa',
]
// Tanzania is intentionally absent: no verified free current source found.

export function brierScore(rows) {
  const valid = rows.filter(r => Number.isFinite(r.probability) && (r.outcome === 0 || r.outcome === 1))
  if (!valid.length) return null
  return valid.reduce((sum, r) => sum + (r.probability - r.outcome) ** 2, 0) / valid.length
}

export function logLoss(rows) {
  const valid = rows.filter(r => Number.isFinite(r.probability) && (r.outcome === 0 || r.outcome === 1))
  if (!valid.length) return null
  return -valid.reduce((sum, r) => {
    const p = Math.min(0.999, Math.max(0.001, r.probability))
    return sum + (r.outcome ? Math.log(p) : Math.log(1 - p))
  }, 0) / valid.length
}

export function promotionGate({ days, settledPerMarket, fixtureCompleteness, resultCompleteness, identityErrors, licenceWritten, ownerDecision }) {
  return Boolean(days >= 30 && settledPerMarket >= 100 && fixtureCompleteness >= 0.95 &&
    resultCompleteness >= 0.98 && identityErrors === 0 && licenceWritten && ownerDecision)
}
