/**
 * Bonus de bienvenue par pays (barème partagé des pages promotionnelles) : pourcentage, devise, plafond du bonus et
 * plafond avec code promo, pour les marchés du tableau public (nombre calculé par marketsForBookmaker).
 * Dépôt minimum, conditions de mise, validité et éligibilité sont
 * affichés par l'opérateur lors de l'inscription.
 */
export type CountryBonus = {
  /** Code marché stable (ISO 3166-1 alpha-2, ou identifiant de région). */
  code: string
  /** Nom source d'origine, conservé pour traçabilité ; l'affichage passe par localizedMarketName. */
  country: string
  percent: 100 | 120 | 200 | 300
  currency: string
  maxBonus: number
  maxWithPromoCode: number
}

export const COUNTRY_BONUSES: readonly CountryBonus[] = [
  { code: 'GH', country: "Ghana", percent: 300, currency: 'GHS', maxBonus: 2650, maxWithPromoCode: 3445 },
  { code: 'NG', country: "Nigeria", percent: 300, currency: 'NGN', maxBonus: 145600, maxWithPromoCode: 189280 },
  { code: 'UG', country: "Uganda", percent: 300, currency: 'UGX', maxBonus: 1250000, maxWithPromoCode: 1625000 },
  { code: 'ZM', country: "Zambia", percent: 300, currency: 'ZMW', maxBonus: 6300, maxWithPromoCode: 8190 },
  { code: 'DZ', country: "Algeria", percent: 200, currency: 'DZD', maxBonus: 30000, maxWithPromoCode: 39000 },
  { code: 'BJ', country: "Benin", percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'BF', country: "Burkina Faso", percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'BI', country: "Burundi", percent: 200, currency: 'BIF', maxBonus: 400000, maxWithPromoCode: 520000 },
  { code: 'CM', country: "Cameroon", percent: 200, currency: 'XAF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'TD', country: "Chad", percent: 200, currency: 'XAF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'CD', country: "Congo (Kinshasa)", percent: 200, currency: 'CDF', maxBonus: 340000, maxWithPromoCode: 442000 },
  { code: 'EG', country: "Egypt", percent: 200, currency: 'EGP', maxBonus: 6200, maxWithPromoCode: 8060 },
  { code: 'GA', country: "Gabon", percent: 200, currency: 'XAF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'GQ', country: "Guinea Ecuatorial", percent: 200, currency: 'XAF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'GW', country: "Guiné-Bissau", percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'GN', country: "Gvineja Republic", percent: 200, currency: 'GNF', maxBonus: 2000000, maxWithPromoCode: 2600000 },
  { code: 'KZ', country: "Kazakhstan", percent: 200, currency: 'KZT', maxBonus: 200000, maxWithPromoCode: 260000 },
  { code: 'KE', country: "Kenya", percent: 200, currency: 'KES', maxBonus: 20000, maxWithPromoCode: 26000 },
  { code: 'ML', country: "Mali", percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'MA', country: "Marocco", percent: 200, currency: 'MAD', maxBonus: 2000, maxWithPromoCode: 2600 },
  { code: 'MZ', country: "Mozambique", percent: 200, currency: 'MZN', maxBonus: 13200, maxWithPromoCode: 17160 },
  { code: 'NE', country: "Niger", percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'CG', country: "Republic of the Congo/Brazzaville", percent: 200, currency: 'XAF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'SN', country: "Senegal", percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'SO', country: "Somalia", percent: 200, currency: 'SOS', maxBonus: 140000, maxWithPromoCode: 182000 },
  { code: 'TZ', country: "Tanzania", percent: 200, currency: 'TZS', maxBonus: 200, maxWithPromoCode: 260 },
  { code: 'TG', country: "Togo", percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'TN', country: "Tunisia", percent: 200, currency: 'TND', maxBonus: 600, maxWithPromoCode: 780 },
  { code: 'TR', country: "Turkey", percent: 200, currency: 'TRY', maxBonus: 5500, maxWithPromoCode: 7150 },
  { code: 'ZW', country: "Zimbabwe", percent: 200, currency: 'USD', maxBonus: 200, maxWithPromoCode: 260 },
  { code: 'CF', country: "ЦАР", percent: 200, currency: 'XAF', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'AZ', country: "Azerbaijan", percent: 120, currency: 'AZN', maxBonus: 680, maxWithPromoCode: 884 },
  { code: 'KG', country: "Kyrgyzstan", percent: 120, currency: 'KGS', maxBonus: 35000, maxWithPromoCode: 45500 },
  { code: 'MD', country: "Moldova", percent: 120, currency: 'MDL', maxBonus: 7500, maxWithPromoCode: 9750 },
  { code: 'RU', country: "Russia", percent: 120, currency: 'RUB', maxBonus: 25000, maxWithPromoCode: 32500 },
  { code: 'TJ', country: "Tajikistan", percent: 120, currency: 'TJS', maxBonus: 4000, maxWithPromoCode: 5200 },
  { code: 'AR', country: "Argentina", percent: 100, currency: 'ARS', maxBonus: 11000, maxWithPromoCode: 14300 },
  { code: 'AM', country: "Armenia", percent: 100, currency: 'AMD', maxBonus: 60000, maxWithPromoCode: 78000 },
  { code: 'AU', country: "Australia", percent: 100, currency: 'AUD', maxBonus: 200, maxWithPromoCode: 260 },
  { code: 'AU-OC', country: "Australia and Oceania", percent: 100, currency: 'AUD', maxBonus: 200, maxWithPromoCode: 260 },
  { code: 'AT', country: "Austria", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'BD', country: "Bangladesh", percent: 100, currency: 'BDT', maxBonus: 10000, maxWithPromoCode: 13000 },
  { code: 'BY', country: "Belarus", percent: 100, currency: 'BYN', maxBonus: 250, maxWithPromoCode: 325 },
  { code: 'BE', country: "Belgium", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'BM', country: "Bermudas", percent: 100, currency: 'USD', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'BO', country: "Bolivia", percent: 100, currency: 'BOB', maxBonus: 800, maxWithPromoCode: 1040 },
  { code: 'BA', country: "Bosnia and Herzegovina", percent: 100, currency: 'BAM', maxBonus: 200, maxWithPromoCode: 260 },
  { code: 'BR', country: "Brazil", percent: 100, currency: 'BRL', maxBonus: 1200, maxWithPromoCode: 1560 },
  { code: 'BG', country: "Bulgaria", percent: 100, currency: 'BGN', maxBonus: 200, maxWithPromoCode: 260 },
  { code: 'CA', country: "Canada", percent: 100, currency: 'CAD', maxBonus: 200, maxWithPromoCode: 260 },
  { code: 'CL', country: "Chile", percent: 100, currency: 'CLP', maxBonus: 150000, maxWithPromoCode: 195000 },
  { code: 'CN', country: "China", percent: 100, currency: 'CNY', maxBonus: 888, maxWithPromoCode: 1154 },
  { code: 'CO', country: "Colombia", percent: 100, currency: 'COP', maxBonus: 370000, maxWithPromoCode: 481000 },
  { code: 'HR', country: "Croatia", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'CZ', country: "Czech Republic", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'CI', country: "Côte d'Ivoire", percent: 100, currency: 'XOF', maxBonus: 65000, maxWithPromoCode: 84500 },
  { code: 'EC', country: "Ecuador", percent: 100, currency: 'USD', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'FI', country: "Finland", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'FR', country: "France", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'GE', country: "Georgia", percent: 100, currency: 'GEL', maxBonus: 300, maxWithPromoCode: 390 },
  { code: 'DE', country: "Germany", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'HU', country: "Hungary", percent: 100, currency: 'HUF', maxBonus: 35000, maxWithPromoCode: 45500 },
  { code: 'IN', country: "India", percent: 100, currency: 'INR', maxBonus: 20000, maxWithPromoCode: 26000 },
  { code: 'ID', country: "Indonesia", percent: 100, currency: 'IDR', maxBonus: 1500000, maxWithPromoCode: 1950000 },
  { code: 'IR', country: "Iran", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'IQ', country: "Iraq", percent: 100, currency: 'IQD', maxBonus: 140000, maxWithPromoCode: 182000 },
  { code: 'IE', country: "Ireland", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'IT', country: "Italy", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'JP', country: "Japan", percent: 100, currency: 'JPY', maxBonus: 12500, maxWithPromoCode: 16250 },
  { code: 'KR', country: "Korea", percent: 100, currency: 'KRW', maxBonus: 130000, maxWithPromoCode: 169000 },
  { code: 'LV', country: "Latvia", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'LT', country: "Lithuania", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'MY', country: "Malaysia", percent: 100, currency: 'MYR', maxBonus: 500, maxWithPromoCode: 650 },
  { code: 'MX', country: "Mexico", percent: 100, currency: 'MXN', maxBonus: 3500, maxWithPromoCode: 4550 },
  { code: 'MN', country: "Mongolia", percent: 100, currency: 'MNT', maxBonus: 325000, maxWithPromoCode: 422500 },
  { code: 'MM', country: "Myanmar", percent: 100, currency: 'MMK', maxBonus: 220000, maxWithPromoCode: 286000 },
  { code: 'NP', country: "Nepal", percent: 100, currency: 'NPR', maxBonus: 14000, maxWithPromoCode: 18200 },
  { code: 'NL', country: "Netherlands", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'NO', country: "Norway", percent: 100, currency: 'NOK', maxBonus: 2700, maxWithPromoCode: 3510 },
  { code: 'PK', country: "Pakistan", percent: 100, currency: 'PKR', maxBonus: 30000, maxWithPromoCode: 39000 },
  { code: 'PE', country: "Peru", percent: 100, currency: 'PEN', maxBonus: 450, maxWithPromoCode: 585 },
  { code: 'PH', country: "Philippines", percent: 100, currency: 'PHP', maxBonus: 6000, maxWithPromoCode: 7800 },
  { code: 'PT', country: "Portugal", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'QA', country: "Qatar", percent: 100, currency: 'QAR', maxBonus: 450, maxWithPromoCode: 585 },
  { code: 'SA', country: "Saudi Arabia", percent: 100, currency: 'SAR', maxBonus: 450, maxWithPromoCode: 585 },
  { code: 'SG', country: "Singapore", percent: 100, currency: 'SGD', maxBonus: 160, maxWithPromoCode: 208 },
  { code: 'SK', country: "Slovakia", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'ES', country: "Spain", percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'LK', country: "Sri Lanka", percent: 100, currency: 'LKR', maxBonus: 25000, maxWithPromoCode: 32500 },
  { code: 'SE', country: "Sweden", percent: 100, currency: 'SEK', maxBonus: 2600, maxWithPromoCode: 3380 },
  { code: 'CH', country: "Switzerland", percent: 100, currency: 'CHF', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'TH', country: "Thailand", percent: 100, currency: 'THB', maxBonus: 4000, maxWithPromoCode: 5200 },
  { code: 'TM', country: "Turkmenistan", percent: 100, currency: 'TMT', maxBonus: 450, maxWithPromoCode: 585 },
  { code: 'AE', country: "UAE", percent: 100, currency: 'AED', maxBonus: 400, maxWithPromoCode: 520 },
  { code: 'UA', country: "Ukraine", percent: 100, currency: 'USD', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'UY', country: "Uruguay", percent: 100, currency: 'UYU', maxBonus: 3200, maxWithPromoCode: 4160 },
  { code: 'UZ', country: "Uzbekistan", percent: 100, currency: 'UZS', maxBonus: 2000000, maxWithPromoCode: 2600000 },
  { code: 'VE', country: "Venezuela", percent: 100, currency: 'USD', maxBonus: 100, maxWithPromoCode: 130 },
  { code: 'VN', country: "Vietnam", percent: 100, currency: 'VND', maxBonus: 2500000, maxWithPromoCode: 3250000 },
]

/** Alias historique conservé pour la page 1xBet. */
export const ONEXBET_COUNTRY_BONUSES = COUNTRY_BONUSES
export type OneXbetCountryBonus = CountryBonus

export type PromoBrand = '1xbet' | 'melbet' | 'linebet' | '888starz'
export type MarketLang = 'fr' | 'en' | 'ar'

/**
 * Marchés explicitement exclus chez MelBet, même absents du barème
 * (Royaume-Uni) : ils ne doivent jamais apparaître dans ses tableaux.
 */
export const MELBET_EXCLUDED_MARKET_CODES: readonly string[] = ['CI', 'GB']

/** Marchés réellement affichés pour une marque, exclusions appliquées. */
export function marketsForBookmaker(brand: PromoBrand): readonly CountryBonus[] {
  if (brand === 'melbet') {
    return COUNTRY_BONUSES.filter((m) => !MELBET_EXCLUDED_MARKET_CODES.includes(m.code))
  }
  return COUNTRY_BONUSES
}

/** Nombre de marchés affichés, toujours calculé, jamais codé en dur. */
export function marketCountForBookmaker(brand: PromoBrand): number {
  return marketsForBookmaker(brand).length
}

const REGION_NAMES: Record<string, Record<MarketLang, string>> = {
  'AU-OC': { fr: 'Australie et Océanie', en: 'Australia and Oceania', ar: 'أستراليا وأوقيانوسيا' },
}

const displayNames: Record<MarketLang, Intl.DisplayNames> = {
  fr: new Intl.DisplayNames(['fr'], { type: 'region' }),
  en: new Intl.DisplayNames(['en'], { type: 'region' }),
  ar: new Intl.DisplayNames(['ar'], { type: 'region' }),
}

/**
 * Nom de marché localisé pour l'interface. Les noms sources incohérents
 * (autre langue, cyrillique, orthographe fautive) ne sont jamais affichés.
 */
export function localizedMarketName(market: CountryBonus, lang: MarketLang): string {
  const region = REGION_NAMES[market.code]
  if (region) return region[lang]
  return displayNames[lang].of(market.code) ?? market.country
}

/** Nom localisé d'un marché exclu, pour énoncer l'exclusion dans chaque langue. */
export function excludedMarketName(code: string, lang: MarketLang): string {
  return displayNames[lang].of(code) ?? code
}
