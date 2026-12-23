// OpenLigaDB calendar-only fixtures (ODbL 1.0, attribution in league label).
// No picks, probabilities, odds or team stats are derived from this source.
export const OPENLIGADB_CALENDAR_LEAGUES = [
  { shortcut: 'bl3', label: 'Germany 3. Liga · OpenLigaDB (ODbL)' },
]

export function openLigaSeasonStartYear(now = new Date()) {
  const year = now.getUTCFullYear()
  return now.getUTCMonth() >= 6 ? year : year - 1
}

export function mapOpenLigaDbFixtures(rows, { today, horizonDays = 7, label }) {
  const start = Date.parse(`${today}T00:00:00Z`)
  const end = start + horizonDays * 86400000
  const out = []
  for (const row of Array.isArray(rows) ? rows : []) {
    if (row?.matchIsFinished) continue
    const kickoff = Date.parse(row?.matchDateTimeUTC || row?.matchDateTime || '')
    if (!Number.isFinite(kickoff) || kickoff < start || kickoff >= end) continue
    const home = row?.team1?.teamName?.trim()
    const away = row?.team2?.teamName?.trim()
    if (!home || !away) continue
    const date = new Date(kickoff).toLocaleDateString('sv-SE', { timeZone: 'Africa/Dakar' })
    const time = new Date(kickoff).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Dakar' })
    out.push({ match: `${home} vs ${away}`, home, away, league: label, date, time })
  }
  return out
}

export async function fetchOpenLigaDbCalendarFixtures({ today, horizonDays = 7, now = new Date(), fetchImpl = fetch } = {}) {
  const season = openLigaSeasonStartYear(now)
  const fixtures = []
  for (const league of OPENLIGADB_CALENDAR_LEAGUES) {
    try {
      const res = await fetchImpl(`https://api.openligadb.de/getmatchdata/${league.shortcut}/${season}`, {
        headers: { 'User-Agent': 'BTTSPredict/1.0 (+https://bttspredict.com)' },
        signal: AbortSignal.timeout(10000),
      })
      if (!res.ok) continue
      fixtures.push(...mapOpenLigaDbFixtures(await res.json(), { today, horizonDays, label: league.label }))
    } catch {
      // Calendar enrichment is optional: never block validated picks publication.
    }
  }
  return fixtures
}
