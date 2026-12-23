/**
 * Trois niveaux de visibilité des matchs (validés par le propriétaire
 * 2026-12-22) : pronostics validés, matchs analysables sans pronostic
 * validé, calendrier seulement. Aucun nouveau pick, aucune probabilité
 * inventée : la classification ne lit que ligue et noms d'équipes déjà
 * publiés dans le flux.
 */
export type FixtureLevel = 'analysable' | 'calendar'

const CALENDAR_ONLY_PATTERNS = [
  /friendly|amicaux|amical/i,
  /\bU1[5-9]\b|\bU2[0-3]\b|under[-\s]?(15|16|17|18|19|20|21|22|23)/i,
  /youth|jeunes|junior|reserve|réserve|\bB team\b/i,
  /trophy/i,
  /OpenLigaDB/i,
]

export function classifyFixtureLevel(league: string, home: string, away: string): FixtureLevel {
  const text = `${league} ${home} ${away}`
  if (CALENDAR_ONLY_PATTERNS.some(pattern => pattern.test(text))) return 'calendar'
  if (/\bU1[5-9]\b|\bU2[0-3]\b/.test(`${home} ${away}`)) return 'calendar'
  return 'analysable'
}

export type MatchLevelCopy = {
  validated: string
  analysable: string
  calendar: string
  all: string
  analysableReason: string
  calendarReason: string
  searchPlaceholder: string
  allLeagues: string
}

export function matchLevelCopy(lang: 'fr' | 'en' | 'ar'): MatchLevelCopy {
  if (lang === 'en') return {
    validated: 'Validated picks',
    analysable: 'Analysable matches',
    calendar: 'Schedule',
    all: 'All',
    analysableReason: 'No validated pick for this match yet.',
    calendarReason: 'Schedule only — no pick is published for this type of match.',
    searchPlaceholder: 'Search a team…',
    allLeagues: 'All leagues',
  }
  if (lang === 'ar') return {
    validated: 'اختيارات موثّقة',
    analysable: 'مباريات قابلة للتحليل',
    calendar: 'الجدول',
    all: 'الكل',
    analysableReason: 'لا يوجد اختيار موثّق لهذه المباراة بعد.',
    calendarReason: 'الجدول فقط — لا يُنشر أي اختيار لهذا النوع من المباريات.',
    searchPlaceholder: 'ابحث عن فريق…',
    allLeagues: 'كل الدوريات',
  }
  return {
    validated: 'Pronostics validés',
    analysable: 'Matchs analysables',
    calendar: 'Calendrier',
    all: 'Tous',
    analysableReason: 'Pas de pronostic validé pour ce match pour le moment.',
    calendarReason: 'Calendrier seulement — aucun pronostic publié pour ce type de match.',
    searchPlaceholder: 'Rechercher une équipe…',
    allLeagues: 'Toutes ligues',
  }
}
