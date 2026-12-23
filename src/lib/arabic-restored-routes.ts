/**
 * LOT 1 (M1.1) — Routes AR restaurées (reprise exacte des URL historiques).
 *
 * Liste = les 19 routes non-match en 404 mesurées en production le 15/12/2026
 * (CSV AR_40_URLS_STATUT_GSC_MAPPING.csv, tiers T1 + T2 du plan LOT 1) :
 *   - T1 (signaux forts, 210 impressions) : /ar/vip, /ar/methodologie,
 *     /ar/btts/predictions/today, /ar/competitions, /ar/competitions/austrian-bundesliga,
 *     /ar/competitions/bundesliga, /ar/competitions/premier-league ;
 *   - T2 (restauration groupée à coût marginal nul, 41 impressions + 2 clics) :
 *     /ar, /ar/ai-correct-score-predictions, /ar/jouer-responsable, /ar/aviator,
 *     /ar/statistiques, /ar/competitions/{laliga,eredivisie,scottish-premiership,2-bundesliga,serie-a},
 *     /ar/btts-and-over-2-5-predictions-today, /ar/over-2-5/predictions/today.
 *
 * Ajout 2026-12-23 (lot groupe technique, audit 22/12) : /ar/resultats-verifies
 * etait en 404 FR LTR alors que le composant rend deja l'arabe ; route reelle
 * ajoutee (20 routes). Aucune autre URL nouvelle.
 *
 * Les 20 fiches match /ar/match/* ne sont PAS restaurées (données expirées,
 * équivalents FR/EN morts → cf. plan LOT 1 §1.b). Aucune URL nouvelle n'est
 * créée : seuls les chemins exacts de l'historique GSC reviennent en 200.
 * Chemins stockés SANS le préfixe /ar (même convention que ARABIC_PROMO_PATHS).
 *
 * Les 8 slugs de compétition sont exactement ceux de la liste GSC ; les 3
 * autres slugs du sitemap (ligue-1, liga-portugal, jupiler-pro-league) ne
 * génèrent pas d'AR — aucune URL jamais indexée n'est inventée.
 */
export const RESTORED_AR_PATHS = [
  '/',
  '/vip',
  '/methodologie',
  '/statistiques',
  '/resultats-verifies',
  '/jouer-responsable',
  '/aviator',
  '/ai-correct-score-predictions',
  '/btts/predictions/today',
  '/btts-and-over-2-5-predictions-today',
  '/over-2-5/predictions/today',
  '/competitions',
  '/competitions/laliga',
  '/competitions/bundesliga',
  '/competitions/premier-league',
  '/competitions/austrian-bundesliga',
  '/competitions/eredivisie',
  '/competitions/scottish-premiership',
  '/competitions/2-bundesliga',
  '/competitions/serie-a',
] as const

export type RestoredArPath = (typeof RESTORED_AR_PATHS)[number]

const RESTORED_AR_PATH_SET = new Set<string>(RESTORED_AR_PATHS)

/** Normalise un chemin : sans query/hash/slash final ni préfixe de locale. */
export function normalizeRoutePath(pathname: string | null | undefined): string {
  const cleanPath = ((pathname || '/').split(/[?#]/, 1)[0] || '/').replace(/\/+$/, '') || '/'
  return cleanPath.replace(/^\/(?:en|ar)(?=\/|$)/, '') || '/'
}

/** La route (hors préfixe de locale) est-elle une page AR restaurée ? */
export function isArabicRestoredPath(pathname: string | null | undefined): boolean {
  return RESTORED_AR_PATH_SET.has(normalizeRoutePath(pathname))
}
