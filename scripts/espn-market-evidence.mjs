function normalizedStatName(value) {
  return String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')
}

function statNumber(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  const parsed = Number.parseFloat(String(value ?? '').replace(',', '.'))
  return Number.isFinite(parsed) ? parsed : null
}

export function extractTeamSummaryStats(summary, teamId) {
  const blocks = [summary?.boxscore?.teams, summary?.boxscore?.teamStats, summary?.teamStats, summary?.teams]
    .filter(Array.isArray).flat()
  const team = blocks.find(row => {
    const id = row?.team?.id ?? row?.teamId ?? row?.id
    return id !== undefined && String(id) === String(teamId)
  })
  if (!team) return null
  const rawStats = team.statistics ?? team.stats ?? []
  const stats = Array.isArray(rawStats) ? rawStats : Object.entries(rawStats || {}).map(([name, value]) => ({ name, value }))
  const read = aliases => {
    for (const item of stats) {
      const key = normalizedStatName(item?.name ?? item?.displayName ?? item?.abbreviation ?? item?.label ?? item?.id)
      if (!aliases.some(alias => key === alias || key.includes(alias))) continue
      const rawValue = item?.value?.displayValue ?? item?.value?.value ?? item?.value ?? item?.displayValue ?? item?.display_value
      const value = statNumber(rawValue)
      if (value !== null) return value
    }
    return null
  }
  const corners = read(['woncorners', 'cornerkicks', 'corners'])
  const yellowCards = read(['yellowcards'])
  const redCards = read(['redcards'])
  return {
    corners,
    yellowCards,
    redCards,
    cards: yellowCards !== null && redCards !== null ? yellowCards + redCards : null,
  }
}

export function extractGoalScorers(summary, targetTeamId) {
  const found = new Map()
  const roots = [summary?.keyEvents, summary?.key_events, summary?.commentary, summary?.events]
    .find(value => Array.isArray(value) && value.length > 0) || []
  const visited = new Set()
  const walk = (node, depth = 0) => {
    if (!node || typeof node !== 'object' || depth > 8 || visited.has(node)) return
    visited.add(node)
    if (Array.isArray(node)) {
      for (const child of node) walk(child, depth + 1)
      return
    }
    const typeValue = node.type?.text ?? node.type?.name ?? node.type?.displayName ?? node.type ??
      node.eventType?.text ?? node.eventType?.name ?? node.displayName ?? node.shortText ?? node.text ?? ''
    const isGoal = /\bgoal\b|\bbut\b|scored/i.test(String(typeValue))
    const eventTeamId = node.team?.id ?? node.competitor?.id ?? node.teamId ?? node.athlete?.team?.id ?? node.player?.team?.id
    if (isGoal && eventTeamId !== undefined && String(eventTeamId) === String(targetTeamId)) {
      const candidates = [node.athlete, node.player, ...(Array.isArray(node.participants) ? node.participants : [])]
      for (const candidate of candidates) {
        const person = candidate?.athlete ?? candidate?.player ?? candidate
        const name = person?.displayName ?? person?.fullName ?? person?.name
        const personTeamId = person?.team?.id ?? person?.teamId ?? eventTeamId
        if (typeof name === 'string' && name.trim() && String(personTeamId) === String(targetTeamId)) {
          const id = String(person.id ?? name.trim())
          const previous = found.get(id) || { id, name: name.trim(), goals: 0 }
          previous.goals += 1
          found.set(id, previous)
        }
      }
    }
    for (const [key, value] of Object.entries(node)) {
      if (key !== 'links' && key !== 'statistics') walk(value, depth + 1)
    }
  }
  for (const root of roots) walk(root)
  return [...found.values()]
}

export function empiricalRate(...rates) {
  if (!rates.length || rates.some(rate => typeof rate !== 'number' || !Number.isFinite(rate) || rate < 0 || rate > 1)) return null
  return rates.reduce((sum, rate) => sum + rate, 0) / rates.length
}
