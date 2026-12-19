export interface CorrectScorePick {
  id: string
  home: string
  away: string
  homeLogo?: string
  awayLogo?: string
  league: string
  date: string
  time: string
  /** Le score exact prédit ne quitte jamais le serveur : aucun champ score. */
  locked: true
}

type RawRow = {
  vip?: unknown; isVip?: unknown; tier?: unknown
  id?: unknown; home?: unknown; away?: unknown; homeLogo?: unknown; awayLogo?: unknown; league?: unknown; date?: unknown; time?: unknown
  matchCountHome?: unknown; matchCountAway?: unknown; dataSource?: unknown
  ai_source?: unknown; ai_model?: unknown; ai_prompt_version?: unknown; ai_response_status?: unknown; ai_abstain?: unknown
  ai_extended_markets?: { exact_score?: { locked?: unknown; score?: unknown; probability?: unknown; sample_size?: unknown } }
}

function dakarDateTime(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Dakar', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now)
  const value = (key: string) => parts.find(part => part.type === key)?.value ?? ''
  return { date: `${value('year')}-${value('month')}-${value('day')}`, time: `${value('hour')}:${value('minute')}` }
}

export function filterUpcomingCorrectScorePicks(picks: unknown, now = new Date()): CorrectScorePick[] {
  if (!Array.isArray(picks)) return []
  const clock = dakarDateTime(now)
  return (picks as CorrectScorePick[]).filter(pick =>
    typeof pick?.date === 'string' && typeof pick?.time === 'string' &&
    (pick.date > clock.date || (pick.date === clock.date && pick.time > clock.time))
  )
}

export function extractCorrectScorePicks(payload: unknown, now = new Date()): CorrectScorePick[] {
  const root = payload as { free?: RawRow[]; predictions?: RawRow[] } | RawRow[] | null
  const rows = Array.isArray(root) ? root : Array.isArray(root?.free) ? root.free : Array.isArray(root?.predictions) ? root.predictions : []
  const clock = dakarDateTime(now)
  const unique = new Map<string, CorrectScorePick>()

  for (const row of rows) {
    const exact = row?.ai_extended_markets?.exact_score
    // Deux formes acceptées : pick brut validé ici (dev/tests), ou marqueur
    // { locked: true } émis par la sanitisation publique après les mêmes
    // contrôles. Dans les deux cas la sortie ne contient aucun score.
    const exactPublishable = exact?.locked === true || (
      typeof exact?.score === 'string' && /^\d{1,2}-\d{1,2}$/.test(exact.score) &&
      typeof exact.probability === 'number' && Number.isFinite(exact.probability) &&
      exact.probability >= 0.4 && exact.probability <= 0.9 &&
      typeof exact.sample_size === 'number' && Number.isInteger(exact.sample_size) && exact.sample_size >= 5
    )
    if (
      row?.vip === true || row?.isVip === true || String(row?.tier || '').toUpperCase() === 'VIP' ||
      row?.ai_source !== 'gemini-stats-v1' ||
      row?.ai_model !== 'gemini-3.5-flash-lite' ||
      typeof row?.ai_prompt_version !== 'string' ||
      !row.ai_prompt_version.startsWith('gemini-market-expansion-') ||
      row?.ai_response_status !== 'pick' || row?.ai_abstain !== false ||
      row?.dataSource !== 'ESPN_TEAM_SCHEDULE' ||
      !exactPublishable ||
      typeof row.matchCountHome !== 'number' || !Number.isInteger(row.matchCountHome) || row.matchCountHome < 4 ||
      typeof row.matchCountAway !== 'number' || !Number.isInteger(row.matchCountAway) || row.matchCountAway < 4 ||
      typeof row.home !== 'string' || !row.home || typeof row.away !== 'string' || !row.away || typeof row.league !== 'string' || !row.league ||
      typeof row.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(row.date) ||
      typeof row.time !== 'string' || !/^\d{2}:\d{2}$/.test(row.time)
    ) continue

    if (row.date < clock.date || (row.date === clock.date && row.time <= clock.time)) continue

    const id = typeof row.id === 'string' && row.id ? row.id : `${row.home}-${row.away}-${row.date}`
    if (unique.has(id)) continue
    unique.set(id, {
      id, home: row.home, away: row.away,
      homeLogo: typeof row.homeLogo === 'string' && /^https:\/\//.test(row.homeLogo) ? row.homeLogo : undefined,
      awayLogo: typeof row.awayLogo === 'string' && /^https:\/\//.test(row.awayLogo) ? row.awayLogo : undefined,
      league: row.league,
      date: row.date, time: row.time, locked: true,
    })
  }

  return [...unique.values()].sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
}
