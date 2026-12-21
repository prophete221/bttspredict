// Sources gratuites BTTSPredict — intégration préparée, aucun appel sans clé.
//
// Comptes créés par le propriétaire (2026-12-20) : football-data.org et
// The Odds API (clés reçues sur le mail de contact, à placer en secrets,
// jamais dans le dépôt ni dans un chat). Cloudflare connecté via Google.
// Groq bloqué : alternative retenue = Cloudflare Workers AI (voir plus bas).
//
// Règles : sans clé dans l'environnement, chaque fonction renvoie null et
// le pipeline continue exactement comme aujourd'hui. Aucune donnée inventée,
// aucune clé en dur, aucun scraping contraire aux conditions d'utilisation.

/** Probabilité implicite sans marge pour un marché à deux issues. */
export function noVigProbability(oddsA, oddsB) {
  const a = Number(oddsA)
  const b = Number(oddsB)
  if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 1 || b <= 1) return null
  const pa = 1 / a
  const pb = 1 / b
  return Math.round((pa / (pa + pb)) * 10000) / 10000
}

/** Médiane robuste d'une liste de cotes (multi-bookmakers). */
export function medianOdds(values) {
  const clean = (values ?? []).map(Number).filter(v => Number.isFinite(v) && v > 1).sort((x, y) => x - y)
  if (!clean.length) return null
  const mid = Math.floor(clean.length / 2)
  return clean.length % 2 ? clean[mid] : Math.round(((clean[mid - 1] + clean[mid]) / 2) * 1000) / 1000
}

/**
 * football-data.org (gratuit : 12 compétitions, 10 appels/min, scores différés).
 * Clé attendue : FOOTBALL_DATA_API_KEY (secret). Sans clé -> null.
 * Usage prévu : recoupement calendriers/classements des grandes ligues.
 */
export async function fetchFootballData(path, { apiKey = process.env.FOOTBALL_DATA_API_KEY, fetchFn = fetch } = {}) {
  if (!apiKey) return null
  const res = await fetchFn(`https://api.football-data.org/v4${path}`, {
    headers: { 'X-Auth-Token': apiKey },
  })
  if (!res.ok) return null
  return res.json()
}

/**
 * The Odds API (gratuit : 500 crédits/mois, 1 crédit par marché et région).
 * Clé attendue : THE_ODDS_API_KEY (secret, distincte d'ODDS_API_KEY utilisée
 * par les combinés Odds-API.io). Sans clé -> null.
 * Usage économe prévu : 1 appel/ligue/jour, marchés totals+btts, région eu.
 * Apporte les cotes BTTS absentes d'ESPN et la médiane multi-bookmakers.
 */
export async function fetchOddsApi(sportKey, { apiKey = process.env.THE_ODDS_API_KEY, markets = 'totals,btts', regions = 'eu', fetchFn = fetch } = {}) {
  if (!apiKey) return null
  const url = `https://api.the-odds-api.com/v4/sports/${sportKey}/odds/?apiKey=${apiKey}&regions=${regions}&markets=${markets}&oddsFormat=decimal`
  const res = await fetchFn(url)
  if (!res.ok) return null
  return res.json()
}

/**
 * Extrait, pour un événement The Odds API, les médianes Over/Under 2,5 et
 * BTTS Oui/Non entre bookmakers, plus leurs probabilités sans marge.
 * Retourne null si aucun marché exploitable. N'invente rien.
 */
export function summarizeOddsEvent(event) {
  const over = []
  const under = []
  const bttsYes = []
  const bttsNo = []
  for (const book of event?.bookmakers ?? []) {
    for (const market of book.markets ?? []) {
      for (const outcome of market.outcomes ?? []) {
        if (market.key === 'totals' && Number(outcome.point) === 2.5) {
          if (outcome.name === 'Over') over.push(outcome.price)
          if (outcome.name === 'Under') under.push(outcome.price)
        }
        if (market.key === 'btts') {
          if (outcome.name === 'Yes') bttsYes.push(outcome.price)
          if (outcome.name === 'No') bttsNo.push(outcome.price)
        }
      }
    }
  }
  const summary = {
    over25: medianOdds(over),
    under25: medianOdds(under),
    bttsYes: medianOdds(bttsYes),
    bttsNo: medianOdds(bttsNo),
    books: event?.bookmakers?.length ?? 0,
  }
  summary.over25NoVig = noVigProbability(summary.over25, summary.under25)
  summary.bttsYesNoVig = noVigProbability(summary.bttsYes, summary.bttsNo)
  if (summary.over25 === null && summary.bttsYes === null) return null
  return summary
}

/**
 * Alternative IA gratuite si Gemini/Groq indisponibles : Cloudflare Workers AI
 * (compte Cloudflare du propriétaire, connecté via Google). Clés attendues en
 * secrets : CF_ACCOUNT_ID + CF_API_TOKEN. Sans elles -> null, aucun appel.
 * Même prompt calibré que Gemini (scripts/enrich_predictions.py) : le modèle
 * change, la méthode et les garde-fous non. À n'activer que par décision
 * propriétaire, après comparaison de calibration sur les mêmes matchs.
 */
export async function callCloudflareAi(prompt, {
  accountId = process.env.CF_ACCOUNT_ID,
  apiToken = process.env.CF_API_TOKEN,
  model = process.env.CF_AI_MODEL || '@cf/meta/llama-3.1-8b-instruct',
  fetchFn = fetch,
} = {}) {
  if (!accountId || !apiToken) return null
  const res = await fetchFn(`https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'user', content: prompt }] }),
  })
  if (!res.ok) return null
  const data = await res.json()
  return data?.result?.response ?? null
}
