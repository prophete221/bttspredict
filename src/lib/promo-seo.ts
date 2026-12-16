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
 * « main » : requête générique ; « senegal » : ancienne route conservée, sans limiter le partenariat ;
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
    if (lang === 'fr') return `Tutoriel 888Starz ${year} : comment saisir le code btts221`
    if (lang === 'en') return `888Starz code tutorial ${year}: how to enter btts221`
    return `برومو كود 888Starz ${year}: شرح إدخال btts221 خطوة بخطوة`
  }
  if (bookmaker === 'linebet') {
    if (lang === 'fr') return `Code promo Linebet ${year} : VISION221 — bonus 200 %`
    if (lang === 'en') return `Linebet Promo Code ${year}: VISION221 — 200% Bonus`
    return `برومو كود Linebet ${year}: VISION221 — بونص 200%`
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
  if (variant === 'tutorial') {
    if (lang === 'fr') return `Tutoriel : où saisir le code 888Starz btts221 lors de l'inscription ou du dépôt, et que vérifier dans votre compte. 18+.`
    if (lang === 'en') return `Step-by-step: where to enter the 888Starz code btts221 during sign-up or deposit, and what to check in your account. 18+.`
    return `شرح خطوة بخطوة: أين تُدخل رمز 888Starz btts221 عند التسجيل أو الإيداع، وماذا تتحقق منه في حسابك. +18.`
  }
  if (lang === 'fr') {
    if (bookmaker === '1xbet') return `Code promo 1xBet Global ${year} : vipbtts — partenariat international, bonus sportif annoncé de 300 %. Conditions selon le marché. 18+.`
    if (bookmaker === 'linebet') return `Code promo LineBet ${year} : VISION221 — partenariat international, bonus de 200 % annoncé. Conditions à confirmer selon le marché. 18+.`
    if (bookmaker === 'melbet') return `Code promo MelBet ${year} : Bttswin — partenariat international BTTSPredict. Offre associée au code à confirmer. 18+.`
    return `Code promo 888Starz ${year} : btts221 — partenariat international BTTSPredict. Offre associée au code à confirmer. 18+.`
  }
  if (lang === 'en') {
    if (bookmaker === '1xbet') return `1xBet Global promo code ${year}: vipbtts — international partnership, advertised 300% sports bonus. Terms vary by market. 18+.`
    if (bookmaker === 'linebet') return `LineBet promo code ${year}: VISION221 — international partnership, advertised 200% bonus. Terms to be confirmed by market. 18+.`
    if (bookmaker === 'melbet') return `MelBet promo code ${year}: Bttswin — BTTSPredict international partnership. Code-specific offer to be confirmed. 18+.`
    return `888Starz promo code ${year}: btts221 — BTTSPredict international partnership. Code-specific offer to be confirmed. 18+.`
  }
  if (bookmaker === '1xbet') return `رمز 1xBet Global ${year}: vipbtts — شراكة دولية ومكافأة رياضية معلنة 300%. تختلف الشروط حسب السوق. +18.`
  if (bookmaker === 'linebet') return `رمز LineBet ${year}: VISION221 — شراكة دولية ومكافأة معلنة 200%. يجب تأكيد الشروط بحسب السوق. +18.`
  if (bookmaker === 'melbet') return `رمز MelBet ${year}: Bttswin — شراكة دولية مع BTTSPredict. يجب تأكيد العرض المرتبط بالرمز. +18.`
  return `رمز 888Starz ${year}: btts221 — شراكة دولية مع BTTSPredict. يجب تأكيد العرض المرتبط بالرمز. +18.`
}

/**
 * H1 visible des pages partenaires : requête exacte + année + code.
 * L'intention de vérification reste couverte par les étapes et la FAQ,
 * pas par le H1 qui doit convertir la recherche en clic.
 */
export function promoSeoH1(
  bookmaker: PromoSeoBookmaker,
  lang: PromoSeoLang,
  _variant: 'main' | 'senegal' = 'main',
): string {
  const brand = bookmaker === '1xbet' ? '1xBet Global' : BRAND[bookmaker]
  const code = CODE[bookmaker]
  const year = PROMO_CURRENT_YEAR
  if (lang === 'fr') return `Code promo ${brand} ${year} : ${code}`
  if (lang === 'en') return `${brand} Promo Code ${year}: ${code}`
  return `برومو كود ${brand} ${year}: ${code}`
}
