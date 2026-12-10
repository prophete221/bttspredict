import { resolveTeamLogoSrc } from './teamLogoOverrides'

type MatchWithLogos = {
  homeLogo?: string
  awayLogo?: string
}

export function resolveMatchPageLogos<T extends MatchWithLogos>(slug: string, match: T | null): T | null {
  if (!match) return null

  return {
    ...match,
    homeLogo: resolveTeamLogoSrc(match.homeLogo),
    awayLogo: resolveTeamLogoSrc(match.awayLogo),
  }
}
