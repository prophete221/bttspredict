// Route promo encore gelée : conserver exactement le hash déjà publié.
// linebet-promo-code est une page de redirection 301 serveur vers
// /code-promo-linebet-senegal : son empreinte live reste volontairement figée.
// ar/bonus-888starz-btts221 a été dégelée le 2026-12-05 pour publier la refonte
// « méthode pages #1 » (commit 8c1d096) sur la page AR, comme ar/code-promo-1xbet
// et en/bonus-888starz avant elle.
export const PRESERVED_PROMO_ROUTE_PREFIXES = Object.freeze([
  'linebet-promo-code',
])

export function isProtectedPromoPath(relativePath) {
  if (typeof relativePath !== 'string') return false
  return PRESERVED_PROMO_ROUTE_PREFIXES.some(route =>
    relativePath === `${route}.html` ||
    relativePath === `${route}.txt` ||
    relativePath.startsWith(`${route}/`),
  )
}
