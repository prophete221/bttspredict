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
 *   - code promo exact dans le title, la description et le H1 ;
 *   - conditions spécifiques à chaque bookmaker, sans transférer les offres
 *     d'une marque à une autre ;
 *   - date de mise à jour honnête (date de build) pour la fraîcheur.
 *
 * Les cinq pages SEO protégées, les URL, canonical, hreflang, redirections et
 * codes promo exacts restent inchangés.
 */
import { PROMO_CURRENT_YEAR, PROMO_REVIEW_DATE } from './promo-build-date.generated'

export type PromoSeoLang = 'fr' | 'en' | 'ar'
export type PromoSeoBookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const BRAND: Record<PromoSeoBookmaker, string> = {
  linebet: 'LineBet',
  '1xbet': '1xBet',
  melbet: 'MelBet',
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
    if (lang === 'fr') return `Tutoriel 888Starz ${year} : comment saisir le code btts221`
    if (lang === 'en') return `888Starz code tutorial ${year}: how to enter btts221`
    return `برومو كود 888Starz ${year}: شرح إدخال btts221 خطوة بخطوة`
  }
  const { month } = reviewParts()
  if (bookmaker === 'melbet') {
    if (lang === 'fr') return `Code promo MelBet ${FR_MONTHS[month]} ${year} : Bttswin, bonus 200 %`
    if (lang === 'en') return `MelBet Promo Code ${EN_MONTHS[month]} ${year}: Bttswin, 200% Bonus`
    return `برومو كود MelBet ${AR_MONTHS[month]} ${year}: Bttswin — بونص 200%`
  }
  if (bookmaker === 'linebet') {
    if (lang === 'fr') return `Code promo LineBet ${FR_MONTHS[month]} ${year} : VISION221`
    if (lang === 'en') return `LineBet Promo Code ${EN_MONTHS[month]} ${year}: VISION221`
    return `برومو كود LineBet ${AR_MONTHS[month]} ${year}: VISION221`
  }
  if (bookmaker === '888starz') {
    if (lang === 'fr') return `Code promo 888Starz ${FR_MONTHS[month]} ${year} : btts221, bonus 200 %`
    if (lang === 'en') return `888Starz Promo Code ${EN_MONTHS[month]} ${year}: btts221, 200% Bonus`
    return `برومو كود 888Starz ${AR_MONTHS[month]} ${year}: btts221 — بونص 200%`
  }
  if (bookmaker === '1xbet') {
    if (lang === 'fr') return `Code promo 1xBet ${FR_MONTHS[month]} ${year} : vipbtts, bonus jusqu’à 300 %`
    if (lang === 'en') return `1xBet Promo Code ${EN_MONTHS[month]} ${year}: vipbtts, Welcome Bonus up to 300%`
    return `برومو كود 1xBet ${AR_MONTHS[month]} ${year}: vipbtts — مكافأة ترحيب حتى 300%`
  }
  if (variant === 'senegal') {
    if (lang === 'fr') return `Code promo Linebet Sénégal ${year} : VISION221`
    if (lang === 'en') return `Linebet Promo Code Senegal ${year}: VISION221`
    return `برومو كود LineBet السنغال ${year}: VISION221`
  }
  if (lang === 'fr') return `Code promo ${brand} ${year} : ${code}`
  if (lang === 'en') return `${brand} Promo Code ${year}: ${code}`
  return `برومو كود ${brand} ${year}: ${code}`
}

/**
 * Meta description : code exact et avantages établis, sans promesse universelle
 * ni conditions commerciales non vérifiées.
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
    if (lang === 'fr') return `Code promo LineBet VISION221 : code à saisir à l’inscription, offres disponibles dans votre pays et conditions à vérifier dans votre compte. 18+.`
    if (lang === 'en') return `LineBet promo code VISION221: enter the code at registration, check offers in your country and terms in your account. 18+.`
    return `برومو كود Linebet VISION221: تعرّف على الرمز الترويجي والعروض المتاحة في بلدك. +18.`
  }
  if (bookmaker === '1xbet' && variant === 'main') {
    if (lang === 'fr') return `Code promo 1xBet vipbtts ${year} : bonus de bienvenue de 100 % à 300 % selon le pays sur le premier dépôt. Code à saisir à l’inscription, plafonds par marché dans le tableau. 18+.`
    if (lang === 'en') return `1xBet promo code vipbtts ${year}: 100% to 300% welcome bonus depending on the country on your first deposit. Enter the code at registration, caps by market in the table. 18+.`
    return `برومو كود 1xBet vipbtts ${year}: مكافأة ترحيب من 100% إلى 300% حسب البلد على الإيداع الأول. أدخل الرمز عند التسجيل، وسقوف كل سوق في الجدول. +18.`
  }
  if (bookmaker === 'melbet') {
    if (lang === 'fr') return `Code promo MelBet Bttswin : bonus de bienvenue de 200 % dans 12 pays. Dépôt minimum et plafonds selon le pays. 18+.`
    if (lang === 'en') return `MelBet promo code Bttswin: 200% welcome bonus in 12 countries. Minimum deposits and caps vary by country. 18+.`
    return `برومو كود MelBet Bttswin: يعمل في السنغال والبلدان التي تتوفر فيها MelBet. مكافأة ترحيب 200% في 12 دولة؛ وتختلف المبالغ والشروط حسب البلد. +18.`
  }
  if (variant === 'tutorial') {
    if (lang === 'fr') return `Tutoriel : où saisir le code 888Starz btts221 lors de l'inscription ou du dépôt, et que vérifier dans votre compte. 18+.`
    if (lang === 'en') return `Step-by-step: where to enter the 888Starz code btts221 during sign-up or deposit, and what to check in your account. 18+.`
    return `شرح خطوة بخطوة: أين تُدخل رمز 888Starz btts221 عند التسجيل أو الإيداع، وماذا تتحقق منه في حسابك. +18.`
  }
  if (variant === 'senegal') {
    if (lang === 'fr') return `Code promo LineBet Sénégal ${year} : VISION221 et guide d’utilisation. 18+.`
    if (lang === 'en') return `LineBet Senegal promo code ${year}: VISION221 and usage guide. 18+.`
    return `برومو كود LineBet السنغال ${year}: VISION221 ودليل الاستخدام. +18.`
  }
  if (lang === 'fr') return `Code promo 888Starz btts221 : bonus de bienvenue de 200 %. Code à saisir à l’inscription, plafond et conditions à vérifier dans votre compte. 18+.`
  if (lang === 'en') return `888Starz promo code btts221: 200% welcome bonus. Enter the code at registration, check the cap and terms in your account. 18+.`
  return `برومو كود 888Starz btts221: مكافأة ترحيب 200%. أدخل الرمز عند التسجيل وتحقق من السقف والشروط في حسابك. +18.`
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
