import { ARABIC_PROMO_PATHS, isArabicPromoPath } from './arabic-promo-routes'
import { isArabicRestoredPath } from './arabic-restored-routes'
import { SUPPORTED_LOCALES, type Locale } from './i18n'

type LocalizedStaticLocale = Exclude<Locale, 'fr'>
const ARABIC_PROMO_PATH_SET = new Set<string>(ARABIC_PROMO_PATHS)

/** Nouvelles pages trilingues FR/EN/AR décidées par le propriétaire (2026-12-24). */
export const TRILINGUAL_NEW_PATHS = ['/advertise'] as const
const TRILINGUAL_NEW_PATH_SET = new Set<string>(TRILINGUAL_NEW_PATHS)

export function isTrilingualNewPath(pathname: string | null | undefined): boolean {
  return TRILINGUAL_NEW_PATH_SET.has(normalizePathname(pathname))
}

function normalizePathname(pathname: string | null | undefined): string {
  const cleanPath = ((pathname || '/').split(/[?#]/, 1)[0] || '/').replace(/\/+$/, '') || '/'
  return cleanPath.replace(/^\/(?:en|ar)(?=\/|$)/, '') || '/'
}

/**
 * L'arabe est proposé sur les cinq routes promotionnelles et sur les routes
 * restaurées du LOT 1 (URL historiques exactes, cf. arabic-restored-routes.ts).
 */
export function getAvailableLocales(pathname: string | null | undefined): Locale[] {
  return isArabicPromoPath(pathname) || isArabicRestoredPath(pathname) || isTrilingualNewPath(pathname)
    ? [...SUPPORTED_LOCALES]
    : SUPPORTED_LOCALES.filter((locale): locale is Locale => locale !== 'ar')
}

/** Locale segments actually emitted by generateStaticParams for a leaf route. */
export function getStaticLocalesForPath(pathname: string): LocalizedStaticLocale[] {
  return isArabicPromoPath(pathname) || isArabicRestoredPath(pathname) || isTrilingualNewPath(pathname) ? ['en', 'ar'] : ['en']
}

/** Standard generateStaticParams result for a non-nested localized route. */
export function getStaticLocaleParams(pathname: string): Array<{ locale: LocalizedStaticLocale }> {
  return getStaticLocalesForPath(pathname).map((locale) => ({ locale }))
}

/** VIP content and navigation are available in French and English only. */
export function isVipAvailable(locale: Locale): boolean {
  return locale !== 'ar'
}
