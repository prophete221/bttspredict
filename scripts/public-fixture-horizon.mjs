export const DISPLAY_TZ = 'Africa/Dakar'
export const FUTURE_DAYS = 7
export const FALLBACK_FUTURE_DAYS = 16

// ESPN competitions covered by the public fixture collector.
export const ESPN_SLUGS = {
  'uefa.champions': 'UEFA Champions League',
  'uefa.europa': 'UEFA Europa League',
  'uefa.europa.conf': 'UEFA Conference League',
  'eng.1': 'Premier League',
  'eng.2': 'Championship',
  'eng.3': 'English League One',
  'eng.4': 'English League Two',
  'esp.1': 'LaLiga',
  'esp.2': 'LaLiga 2',
  'ita.1': 'Serie A',
  'ita.2': 'Serie B',
  'fra.1': 'Ligue 1',
  'fra.2': 'Ligue 2',
  'ger.1': 'Bundesliga',
  'ger.2': '2. Bundesliga',
  'ned.1': 'Eredivisie',
  'bel.1': 'Jupiler Pro League',
  'sui.1': 'Swiss Super League',
  'por.1': 'Liga Portugal',
  'aut.1': 'Austrian Bundesliga',
  'sco.1': 'Scottish Premiership',
  'usa.1': 'MLS',
  'arg.2': 'Argentine Nacional B',
  'bra.2': 'Brazilian Serie B',
  'ksa.1': 'Saudi Pro League',
  'jpn.1': 'Japanese J.League',
  'ind.2': 'Indian Football League',
  'fifa.friendly': 'International Friendly',
  'uefa.wchampions': "UEFA Women's Champions League",
  'eng.w.league_cup': 'English WSL Players Cup',
  'fra.w.1': 'French Première Ligue',
  'uefa.w.europa': "UEFA Women's Europa Cup",
  'club.friendly': 'Club Friendly',
  'eng.trophy': 'English EFL Trophy',
  'bol.copa': 'Copa Bolivia',
  'slv.1': 'Salvadoran Primera Division',
  'afc.saff.championship': 'SAFF Championship',
}

export function getTodayISO(now = new Date()) {
  return now.toLocaleDateString('sv-SE', { timeZone: DISPLAY_TZ })
}

function formatDateParam(date) {
  const tzDate = new Date(date.toLocaleString('en-US', { timeZone: DISPLAY_TZ }))
  const year = tzDate.getFullYear()
  const month = String(tzDate.getMonth() + 1).padStart(2, '0')
  const day = String(tzDate.getDate()).padStart(2, '0')
  return `${year}${month}${day}`
}

export function buildDateParams(startOffset, dayCount, baseDate = new Date()) {
  return Array.from({ length: dayCount }, (_, index) => {
    const date = new Date(baseDate)
    date.setUTCDate(date.getUTCDate() + startOffset + index)
    return formatDateParam(date)
  })
}

export function shouldExtendPublicHorizon(primaryFixtureCount, privateMode = false) {
  return privateMode !== true && primaryFixtureCount === 0
}

// Keep the public fixture horizon explicit: every deployment must refresh this feed on full runs.
