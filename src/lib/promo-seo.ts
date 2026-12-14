/**
 * SEO transactionnel des pages partenaires — orientation 2026-12-11.
 *
 * Objectif (instruction propriétaire) : faire des pages promo les pages les
 * plus cliquées du site sur les requêtes « code promo {marque} », en FR/EN/AR.
 *
 * Diagnostic Search Console (28 j au 10 déc. 2026) : 3 359 impressions sur les
 * requêtes promo pour 2 clics (CTR 0,06 %), positions moyennes 20-28. Les
 * anciens titles (« où le saisir et le vérifier », « comment le vérifier »)
 * répondaient à une intention de vérification alors que l'intention dominante
 * est transactionnelle : obtenir le code, l'avantage, et l'activer.
 *
 * Ce module construit les signaux demandés par la pratique confirmée :
 *   - title/H1 alignés sur la requête exacte (« code promo {marque} ») ;
 *   - année courante injectée depuis la date de build Dakar (fraîcheur
 *     permanente sans prétendre à une vérification d'offre datée) ;
 *   - code partenaire exact dans le title, la description et le H1 ;
 *   - avantages confirmés par le propriétaire (300 %, cashback, bonus
 *     hebdomadaires, free spins, tous pays) ;
 *   - date de mise à jour honnête (date de build) pour la fraîcheur.
 *
 * Les cinq pages SEO protégées, les URL, canonical, hreflang, redirections et
 * codes partenaires exacts restent inchangés.
 */
import { PROMO_CURRENT_YEAR, PROMO_REVIEW_DATE } from './promo-build-date.generated'

export type PromoSeoLang = 'fr' | 'en' | 'ar'
export type PromoSeoBookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const BRAND: Record<PromoSeoBookmaker, string> = {
  linebet: 'Linebet',
  '1xbet': '1xBet',
  melbet: 'Melbet',
  '888starz': '888Starz',
}

const CODE: Record<PromoSeoBookmaker, string> = {
  linebet: 'VISION221',
  '1xbet': 'vipbtts',
  melbet: 'Bttswin',
  '888starz': 'btts221',
}

const AR_MONTHS: Record<number, string> = {
  1: 'يناير', 2: 'فبراير', 3: 'مارس', 4: 'أبريل', 5: 'مايو', 6: 'يونيو',
  7: 'يوليو', 8: 'أغسطس', 9: 'سبتمبر', 10: 'أكتوبر', 11: 'نوفمبر', 12: 'ديسمبر',
}

const FR_MONTHS: Record<number, string> = {
  1: 'janvier', 2: 'février', 3: 'mars', 4: 'avril', 5: 'mai', 6: 'juin',
  7: 'juillet', 8: 'août', 9: 'septembre', 10: 'octobre', 11: 'novembre', 12: 'décembre',
}

const EN_MONTHS: Record<number, string> = {
  1: 'January', 2: 'February', 3: 'March', 4: 'April', 5: 'May', 6: 'June',
  7: 'July', 8: 'August', 9: 'September', 10: 'October', 11: 'November', 12: 'December',
}

function reviewParts() {
  const [y, m, d] = PROMO_REVIEW_DATE.split('-').map(Number)
  return { year: y, month: m, day: d }
}

/**
 * Date de mise à jour lisible, dérivée de la date de build Dakar.
 * C'est une date d'actualisation éditoriale de la page, pas une affirmation
 * de vérification d'une offre opérateur.
 */
export function promoUpdatedLabel(lang: PromoSeoLang): string {
  const { year, month, day } = reviewParts()
  if (lang === 'fr') return `Mis à jour le ${day} ${FR_MONTHS[month]} ${year}`
  if (lang === 'en') return `Updated ${EN_MONTHS[month]} ${day}, ${year}`
  return `آخر تحديث: ${day} ${AR_MONTHS[month]} ${year}`
}

/** Mois de mise à jour courant, ex. « décembre 2026 » (FR). */
export function promoUpdatedMonth(lang: PromoSeoLang): string {
  const { year, month } = reviewParts()
  if (lang === 'fr') return `${FR_MONTHS[month]} ${year}`
  if (lang === 'en') return `${EN_MONTHS[month]} ${year}`
  return `${AR_MONTHS[month]} ${year}`
}

/**
 * Title transactionnel aligné sur la requête cible.
 * « main » : requête générique ; « senegal » : requête Sénégal Linebet ;
 * « tutorial » : intention tutoriel 888Starz (page btts221).
 */
export function promoSeoTitle(
  bookmaker: PromoSeoBookmaker,
  lang: PromoSeoLang,
  variant: 'main' | 'senegal' | 'tutorial' = 'main',
): string {
  const brand = BRAND[bookmaker]
  const code = CODE[bookmaker]
  const year = PROMO_CURRENT_YEAR
  if (variant === 'tutorial') {
    if (lang === 'fr') return `Code 888Starz ${code} : mode d’emploi ${year}`
    if (lang === 'en') return `888Starz code ${code}: how to enter it (${year})`
    return `شرح رمز 888Starz ${code} لعام ${year}`
  }
  if (variant === 'senegal') {
    if (lang === 'fr') return `Code promo Linebet Sénégal ${year} : ${code}`
    if (lang === 'en') return `Linebet promo code Senegal ${year}: ${code}`
    return `برومو كود Linebet السنغال ${year}: ${code}`
  }
  if (lang === 'fr') return `Code promo ${brand} ${year} : ${code}`
  if (lang === 'en') return `${brand} promo code ${year}: ${code}`
  return `برومو كود ${brand} ${year}: ${code}`
}

export function promoSeoDescription(
  bookmaker: PromoSeoBookmaker,
  lang: PromoSeoLang,
  variant: 'main' | 'senegal' | 'tutorial' = 'main',
): string {
  const brand = BRAND[bookmaker]
  const code = CODE[bookmaker]
  const year = PROMO_CURRENT_YEAR
  if (variant === 'tutorial') {
    if (lang === 'fr') return `Tutoriel 888Starz : où saisir ${code} et vérifier l’offre dans votre compte. Conditions selon le pays et le compte. 18+.`
    if (lang === 'en') return `888Starz guide: where to enter ${code} and check the offer in your account. Terms vary by country and account. 18+.`
    return `دليل 888Starz: أين تُدخل ${code} وكيف تتحقق من العرض في حسابك. تختلف الشروط حسب البلد والحساب. +18.`
  }
  if (variant === 'senegal') {
    if (lang === 'fr') return `Code promo Linebet Sénégal : ${code}. Bonus 300 % annoncé, cashback et avantages hebdomadaires. Vérifiez les conditions au Sénégal. 18+.`
    if (lang === 'en') return `Linebet Senegal code: ${code}. Advertised 300% bonus, cashback and weekly perks. Check Senegal account terms. 18+.`
    return `رمز Linebet للسنغال: ${code}. مكافأة 300% معلنة واسترداد نقدي ومزايا أسبوعية. تحقق من شروط بلدك وحسابك. +18.`
  }
  if (lang === 'fr') return `Code promo ${brand} : ${code}. Bonus 300 % annoncé, cashback et avantages hebdomadaires. Conditions selon le pays et le compte. 18+.`
  if (lang === 'en') return `${brand} code: ${code}. Advertised 300% bonus, cashback and weekly perks. Terms vary by country and account. 18+.`
  return `رمز ${brand}: ${code}. مكافأة 300% معلنة واسترداد نقدي ومزايا أسبوعية. تختلف الشروط حسب البلد والحساب. +18.`
}

export function promoSeoH1(
  bookmaker: PromoSeoBookmaker,
  lang: PromoSeoLang,
  variant: 'main' | 'senegal' = 'main',
): string {
  const brand = BRAND[bookmaker]
  const code = CODE[bookmaker]
  const year = PROMO_CURRENT_YEAR
  if (variant === 'senegal') {
    if (lang === 'fr') return `Code promo Linebet Sénégal ${year} : ${code}`
    if (lang === 'en') return `Linebet promo code Senegal ${year}: ${code}`
    return `برومو كود Linebet السنغال ${year}: ${code}`
  }
  if (lang === 'fr') return `Code promo ${brand} ${year} : ${code}`
  if (lang === 'en') return `${brand} promo code ${year}: ${code}`
  return `برومو كود ${brand} ${year}: ${code}`
}

export function promoSeoH1(
  bookmaker: PromoSeoBookmaker,
  lang: PromoSeoLang,
  variant: 'main' | 'senegal' = 'main',
): string {
  const brand = BRAND[bookmaker]
  const code = CODE[bookmaker]
  const year = PROMO_CURRENT_YEAR
  if (variant === 'senegal') {
    if (lang === 'fr') return `Code promo Linebet Sénégal ${year} : VISION221`
    if (lang === 'en') return `Linebet Promo Code Senegal ${year}: VISION221`
    return `برومو كود Linebet السنغال ${year}: VISION221`
  }
  if (lang === 'fr') return `Code promo ${brand} ${year} : ${code}`
  if (lang === 'en') return `${brand} Promo Code ${year}: ${code}`
  return `برومو كود ${brand} ${year}: ${code}`
}
