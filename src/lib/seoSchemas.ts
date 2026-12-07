/** Public structured data for BTTSPredict. Only publish claims supported by the site. */

export const SITE_URL = 'https://bttspredict.com'

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BTTSPredict',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    image: `${SITE_URL}/og-image.png`,
    slogan: 'Plateforme N°1 Mondiale — BTTS & Over 2.5 Master',
    description: 'BTTSPredict publie des sélections de football sur les marchés BTTS et Over 2.5, avec une méthodologie publique et un historique de résultats vérifiés.',
    knowsAbout: ['BTTS', 'Both Teams To Score', 'Over 2.5 goals', 'football'],
    sameAs: [
      'https://www.facebook.com/bttspredict',
      'https://www.instagram.com/bttspredict',
    ],
  }
}

/** BTTSPredict is an online information service, not a local storefront. */
export function buildWebPageJsonLd({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}) {
  const url = `${SITE_URL}${path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url,
    isPartOf: { '@type': 'WebSite', name: 'BTTSPredict', url: SITE_URL },
    publisher: buildOrganizationJsonLd(),
    author: buildOrganizationJsonLd(),
    inLanguage: 'fr',
  }
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export async function buildDatasetJsonLd() {
  let data: Record<string, any> = {}
  try {
    const fs = await import('fs/promises')
    const path = await import('path')
    const filePath = path.join(process.cwd(), 'public', 'win-history.json')
    data = JSON.parse(await fs.readFile(filePath, 'utf-8'))
  } catch {
    data = {}
  }

  const stats = data.stats ?? {}
  const total = Number(stats.total ?? 0)
  const won = Number(stats.won ?? 0)
  const lost = Number(stats.lost ?? 0)
  const rate = Number(stats.rate ?? 0)
  const btts = stats.byType?.btts ?? {}
  const over25 = stats.byType?.over25 ?? {}
  const period = stats.period ?? {}

  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'BTTSPredict — Archive publique des sélections BTTS et Over 2.5',
    description: `Archive publique des sélections BTTS et Over 2.5. ${total} sélections vérifiées : ${won} gagnées et ${lost} perdues. Taux historique calculé sur les sélections vérifiées : ${rate} %. Ce taux ne prédit pas les résultats futurs.`,
    url: `${SITE_URL}/historique`,
    creator: buildOrganizationJsonLd(),
    publisher: buildOrganizationJsonLd(),
    isAccessibleForFree: true,
    dateModified: data.generatedAt,
    temporalCoverage: period.from && period.to ? `${period.from}/${period.to}` : undefined,
    distribution: [{
      '@type': 'DataDownload',
      encodingFormat: 'application/json',
      contentUrl: `${SITE_URL}/win-history.json`,
    }],
    variableMeasured: [
      { '@type': 'PropertyValue', name: 'Sélections vérifiées', value: total },
      { '@type': 'PropertyValue', name: 'Sélections gagnées', value: won },
      { '@type': 'PropertyValue', name: 'Sélections perdues', value: lost },
      { '@type': 'PropertyValue', name: 'Taux historique', value: rate },
      { '@type': 'PropertyValue', name: 'BTTS — sélections vérifiées', value: Number(btts.total ?? 0) },
      { '@type': 'PropertyValue', name: 'Over 2.5 — sélections vérifiées', value: Number(over25.total ?? 0) },
    ],
    inLanguage: 'fr',
  }
}

export function buildSportsEventJsonLd({
  homeTeam,
  awayTeam,
  league,
  startDate,
  predictionType,
  prediction,
  homeLogo,
  awayLogo,
}: {
  homeTeam: string
  awayTeam: string
  league: string
  startDate: string
  predictionType: string
  prediction: string
  confidence?: number
  homeLogo?: string
  awayLogo?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: `${homeTeam} vs ${awayTeam}`,
    sport: 'Soccer',
    startDate,
    homeTeam: { '@type': 'SportsTeam', name: homeTeam, ...(homeLogo ? { logo: homeLogo } : {}) },
    awayTeam: { '@type': 'SportsTeam', name: awayTeam, ...(awayLogo ? { logo: awayLogo } : {}) },
    location: { '@type': 'Place', name: league },
    about: {
      '@type': 'Thing',
      name: `${predictionType} — ${prediction}`,
      description: 'Sélection sportive publiée à titre informatif. Aucun résultat futur n’est garanti.',
    },
    organizer: buildOrganizationJsonLd(),
  }
}

export function buildItemListJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Sélections BTTS et Over 2.5 du jour',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  }
}

export function buildArticleJsonLd({
  title,
  description,
  path,
  datePublished,
  dateModified,
}: {
  title: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
}) {
  const url = `${SITE_URL}${path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    image: `${SITE_URL}/og-image.png`,
    datePublished,
    dateModified: dateModified || datePublished,
    author: buildOrganizationJsonLd(),
    publisher: buildOrganizationJsonLd(),
    inLanguage: 'fr',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
}
