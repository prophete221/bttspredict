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
 *   - conditions spécifiques à chaque bookmaker, sans transférer les offres
 *     d'une marque à une autre ;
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
  if (bookmaker === '888starz' && variant === 'main') {
    if (lang === 'fr') return `Code promo 888Starz btts221 ${year} : bonus sportif de 300 %, plafond de 78 000 XOF au Sénégal. Dépôt dès 1 €, wagering x5, combinés de 3 sélections à 1,40 minimum, 30 jours. 18+.`
    if (lang === 'en') return `888Starz promo code btts221 ${year}: 300% sports bonus, capped at XOF 78,000 in Senegal. €1 minimum deposit, x5 wagering, 3-selection accumulators at 1.40 minimum, 30 days. 18+.`
    return `برومو كود 888Starz btts221 ${year}: مكافأة رياضية 300% بحد أقصى 78,000 XOF في السنغال. إيداع من 1 يورو، رهان x5، تجميعي من 3 اختيارات بمعامل 1.40، ومدة 30 يوماً. +18.`
  }
  if (variant === 'tutorial') {
    if (lang === 'fr') return `Tutoriel 888Starz ${year} : comment saisir le code btts221`
    if (lang === 'en') return `888Starz code tutorial ${year}: how to enter btts221`
    return `برومو كود 888Starz ${year}: شرح إدخال btts221 خطوة بخطوة`
  }
  if (bookmaker === 'linebet') {
    if (lang === 'fr') return `Code promo Linebet ${year} : VISION221 — bonus 200 %`
    if (lang === 'en') return `Linebet Promo Code ${year}: VISION221 — 200% Bonus`
    return `برومو كود Linebet ${year}: VISION221 — بونص 200%`
  }
  if (bookmaker === 'melbet') {
    if (lang === 'fr') return `Code promo MelBet ${year} : Bttswin — bonus 200 %`
    if (lang === 'en') return `MelBet Promo Code ${year}: Bttswin — 200% Bonus`
    return `برومو كود MelBet ${year}: Bttswin — بونص 200%`
  }
  if (variant === 'senegal') {
    if (lang === 'fr') return `Code promo Linebet Sénégal ${year} : VISION221 — bonus 200 %`
    if (lang === 'en') return `Linebet Promo Code Senegal ${year}: VISION221 — 200% Bonus`
    return `برومو كود Linebet السنغال ${year}: VISION221 — بونص 200%`
  }
  if (lang === 'fr') return `Code promo ${brand} ${year} : ${code} — bonus de 300 %`
  if (lang === 'en') return `${brand} Promo Code ${year}: ${code} — 300% Bonus`
  return `برومو كود ${brand} ${year}: ${code} — بونص 300%`
}

/**
 * Meta description qui vend le clic : code exact, avantages confirmés,
 * portée mondiale, 18+. Les mots de la requête (« code promo », « برومو كود »)
 * apparaissent en gras dans la SERP quand ils matchent la recherche.
 */
export function promoSeoDescription(
  bookmaker: PromoSeoBookmaker,
  lang: PromoSeoLang,
  variant: 'main' | 'senegal' | 'tutorial' = 'main',
): string {
  const brand = BRAND[bookmaker]
  const code = CODE[bookmaker]
  const year = PROMO_CURRENT_YEAR
  if (bookmaker === 'linebet') {
    if (lang === 'fr') return `Code promo Linebet VISION221 : bonus 200 % jusqu’à 130 000 XOF, dépôt 1 €, wagering x5. Afrique, selon éligibilité locale. 18+.`
    if (lang === 'en') return `Linebet promo code VISION221: 200% bonus up to XOF 130,000, €1 deposit, x5 wagering. Africa, subject to local eligibility. 18+.`
    return `برومو كود Linebet VISION221: بونص 200% حتى 130,000 XOF، إيداع 1 يورو، رهان x5. أفريقيا وفق الأهلية المحلية. +18.`
  }
  if (bookmaker === 'melbet' && variant === 'main') {
    if (lang === 'fr') return `Code promo MelBet Bttswin ${year} : bonus sportif de 200 %, plafond de 78 000 XOF au Sénégal. Dépôt dès 1 €, wagering x5, combinés de 3 sélections à 1,40 minimum, 30 jours. 18+.`
    if (lang === 'en') return `MelBet promo code Bttswin ${year}: 200% sports bonus, capped at XOF 78,000 in Senegal. €1 minimum deposit, x5 wagering, 3-selection accumulators at 1.40 minimum, 30 days. 18+.`
    return `برومو كود MelBet Bttswin ${year}: مكافأة رياضية 200% بحد أقصى 78,000 XOF في السنغال. إيداع من 1 يورو، رهان x5، تجميعي من 3 اختيارات بمعامل 1.40، ومدة 30 يوماً. +18.`
  }
  if (bookmaker === '1xbet' && variant === 'main') {
    if (lang === 'fr') return `Code promo 1xBet vipbtts ${year} : bonus de 300 %, dépôt dès 1 €, wagering x5. Sénégal : plafond 78 000 XOF ; 130 € ailleurs selon le pays et l’éligibilité. 18+.`
    if (lang === 'en') return `1xBet promo code vipbtts ${year}: 300% bonus, €1 minimum, x5 wagering. Senegal cap: XOF 78,000; €130 elsewhere, subject to local eligibility. 18+.`
    return `برومو كود 1xBet vipbtts ${year}: بونص 300%، إيداع من 1 يورو، رهان x5. سقف السنغال 78,000 XOF و130 يورو للبلدان الأخرى وفق الأهلية. +18.`
  }
  if (variant === 'tutorial') {
    if (lang === 'fr') return `Tutoriel : où saisir le code 888Starz btts221 lors de l'inscription ou du dépôt, et que vérifier dans votre compte. 18+.`
    if (lang === 'en') return `Step-by-step: where to enter the 888Starz code btts221 during sign-up or deposit, and what to check in your account. 18+.`
    return `شرح خطوة بخطوة: أين تُدخل رمز 888Starz btts221 عند التسجيل أو الإيداع، وماذا تتحقق منه في حسابك. +18.`
  }
  if (variant === 'senegal') {
    if (lang === 'fr') return `Code promo Linebet Sénégal ${year} : VISION221, bonus 200 % jusqu’à 130 000 XOF. 18+.`
    if (lang === 'en') return `Linebet Senegal promo code ${year}: VISION221, 200% bonus up to XOF 130,000. 18+.`
    return `برومو كود Linebet السنغال ${year}: VISION221، بونص 200% حتى 130,000 XOF. +18.`
  }
  if (lang === 'fr') return `Code promo ${brand} ${year} : ${code} active le bonus de 300 %, le cashback, les bonus hebdomadaires et les free spins chaque semaine. Valable dans tous les pays. 18+.`
  if (lang === 'en') return `${brand} promo code ${year}: ${code} unlocks the 300% bonus, cashback, weekly bonuses and free spins every week. Works in every country. 18+.`
  return `برومو كود ${brand} ${year}: ${code} يفعّل بونص 300% والاسترداد النقدي والمكافآت الأسبوعية واللفات المجانية كل أسبوع. صالح في جميع الدول. +18.`
}

/**
 * H1 visible des pages partenaires : requête exacte + année + code.
 * L'intention de vérification reste couverte par les étapes et la FAQ,
 * pas par le H1 qui doit convertir la recherche en clic.
 */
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
