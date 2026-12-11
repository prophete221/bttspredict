export interface CorrectScorePick {
  id: string
  home: string
  away: string
  league: string
  date: string
  time: string
  score: string
  probability: number
  sampleSize: number
  reason?: string
}

type RawRow = Record<string, any>

function dakarDateTime(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Dakar', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now)
  const value = (key: string) => parts.find(part => part.type === key)?.value ?? ''
  return { date: `${value('year')}-${value('month')}-${value('day')}`, time: `${value('hour')}:${value('minute')}` }
}

export function extractCorrectScorePicks(payload: unknown, now = new Date()): CorrectScorePick[] {
  const root = payload as { free?: RawRow[]; predictions?: RawRow[] } | RawRow[] | null
  const rows = Array.isArray(root) ? root : Array.isArray(root?.free) ? root.free : Array.isArray(root?.predictions) ? root.predictions : []
  const clock = dakarDateTime(now)
  const unique = new Map<string, CorrectScorePick>()

  for (const row of rows) {
    const exact = row?.ai_extended_markets?.exact_score
    if (
      row?.ai_source !== 'gemini-stats-v1' ||
      row?.ai_model !== 'gemini-3.5-flash-lite' ||
      typeof row?.ai_prompt_version !== 'string' ||
      !row.ai_prompt_version.startsWith('gemini-market-expansion-') ||
      row?.ai_response_status !== 'pick' || row?.ai_abstain !== false ||
      row?.dataSource !== 'ESPN_TEAM_SCHEDULE' ||
      !exact || typeof exact.score !== 'string' || !/^\d{1,2}-\d{1,2}$/.test(exact.score) ||
      typeof exact.probability !== 'number' || !Number.isFinite(exact.probability) ||
      exact.probability < 0.4 || exact.probability > 0.6 ||
      !Number.isInteger(exact.sample_size) || exact.sample_size < 5 ||
      !Number.isInteger(row.matchCountHome) || row.matchCountHome < 4 ||
      !Number.isInteger(row.matchCountAway) || row.matchCountAway < 4 ||
      !row.home || !row.away || !row.league ||
      !/^\d{4}-\d{2}-\d{2}$/.test(row.date || '') ||
      !/^\d{2}:\d{2}$/.test(row.time || '')
    ) continue

    if (row.date < clock.date || (row.date === clock.date && row.time <= clock.time)) continue

    const id = String(row.id || `${row.home}-${row.away}-${row.date}`)
    if (unique.has(id)) continue
    unique.set(id, {
      id, home: row.home, away: row.away, league: row.league,
      date: row.date, time: row.time, score: exact.score,
      probability: exact.probability, sampleSize: exact.sample_size,
    })
  }

  return [...unique.values()].sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
}
