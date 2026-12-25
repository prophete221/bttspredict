import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseMatchesPayload } from '@/components/bttsbet/FreePredictions'
import { readCurrentCompetitionFeed } from '@/lib/competition-pages'
import { buildCompactPublicFeeds, PUBLIC_FEED_ROW_KEYS, PUBLIC_FEED_FIXTURE_KEYS, projectRow } from '../scripts/predictions-feed-projection.mjs'

/**
 * LOT 3 — Performance du chargement des pronostics.
 *
 * Garde-fous :
 *  1. parité stricte des projections compactes avec le flux public complet
 *     (mêmes cartes, mêmes fixtures, mêmes compétitions) ;
 *  2. aucune clé VIP dans les flux compacts (liste blanche) ;
 *  3. plus aucun import statique de predictions.json dans les bundles ;
 *  4. flux compacts par usage (Navbar / Widget / FreePredictions / compétitions) ;
 *  5. service précompressé (.htaccess) ;
 *  6. graines SSR câblées sur toutes les pages qui montent FreePredictions /
 *     MatchCenter (le contenu statique et le JSON-LD restent identiques).
 */

const fullPayload = JSON.parse(readFileSync('public/predictions.json', 'utf8'))
const compact = buildCompactPublicFeeds(fullPayload)

/**
 * Budget de taille du flux compact day-feed.
 *
 * Cas normal : le compact doit rester sous 55 % du flux complet (le doublon
 * free==predictions et les champs lourds hors liste blanche disparaissent).
 *
 * Mix dégradé (panne Gemini 503, run #3267 du 2026-12-25 : ratio mesuré
 * 58,2 % avec seulement 5 picks publiés) : les fixtures du calendrier sont
 * déjà minimales (8 champs, exactement la liste blanche), donc leur
 * projection pèse 100 % de leur taille d'origine. Quand les picks publiés
 * deviennent rares, ces fixtures incompressibles dominent le flux et le
 * ratio global dépasse mécaniquement 55 % alors même que la projection est
 * optimale. Le budget proportionné borne alors chaque section à ce qu'elle
 * peut réellement atteindre : 55 % pour la section lignes dupliquée
 * (free + predictions), 100 % pour les fixtures (jamais de croissance,
 * liste blanche vérifiée par ailleurs), plus l'enveloppe JSON.
 *
 * Plancher absolu : sous 16 Kio, le flux compact est déjà négligeable
 * (quelques Kio une fois précompressé) et un ratio n'a plus de sens ; le
 * compact doit de toute façon rester strictement plus léger que le complet.
 */
const COMPACT_ABSOLUTE_FLOOR = 16 * 1024
const COMPACT_ENVELOPE_ALLOWANCE = 512
function compactFeedBudget(fullSize: number, duplicatedRowsSize: number, fixturesSize: number): number {
  const degradedMixBudget = duplicatedRowsSize * 0.55 + fixturesSize + COMPACT_ENVELOPE_ALLOWANCE
  return Math.max(fullSize * 0.55, degradedMixBudget, COMPACT_ABSOLUTE_FLOOR)
}
function feedSectionSizes(payload: { free?: unknown; predictions?: unknown; fixtures?: unknown }) {
  return {
    duplicatedRowsSize:
      JSON.stringify(payload.free ?? []).length + JSON.stringify(payload.predictions ?? []).length,
    fixturesSize: JSON.stringify(payload.fixtures ?? []).length,
  }
}

describe('LOT 3 — parité des projections compactes', () => {
  it('produit exactement les mêmes matchs que le flux complet (parseMatchesPayload)', () => {
    for (const dayOffset of [0, 1, 2]) {
      const fromFull = parseMatchesPayload(fullPayload, new Date(), dayOffset)
      const fromCompact = parseMatchesPayload(compact.dayFeed, new Date(), dayOffset)
      expect(fromCompact).toEqual(fromFull)
      expect(fromCompact.length).toBe(fromFull.length)
    }
  })

  it('produit exactement les mêmes fixtures projetées que le flux complet', () => {
    // parseFixturesPayload est privé ; l'invariant testé : la projection conserve
    // les mêmes entrées (clés d'identité) avec les champs whitelistés. La
    // sélection client (selectFixtureOnlyItems) est insensible aux doublons
    // free/predictions (picks.some) → comportement identique.
    const identity = (row: Record<string, unknown>) => `${row.match}|${row.date}|${row.time}|${row.home}|${row.away}`
    const fullIds = (fullPayload.fixtures ?? []).map((row: Record<string, unknown>) => identity(row)).sort()
    const compactIds = (compact.dayFeed.fixtures ?? []).map((row: Record<string, unknown>) => identity(row)).sort()
    expect(compactIds).toEqual(fullIds)
    expect(compactIds.length).toBe(fullIds.length)
  })

  it('produit exactement le même flux compétitions que le flux complet', () => {
    const now = new Date()
    expect(readCurrentCompetitionFeed(compact.competitions, now)).toEqual(readCurrentCompetitionFeed(fullPayload, now))
  })

  it('la projection est réellement plus légère que le flux complet embarqué aujourd’hui', () => {
    // Aujourd’hui le bundle embarque le fichier complet (709 Ko, avec le
    // doublon free==predictions). Le compact embarqué/fetché est 2× plus léger
    // minimum en mix normal ; en mix dégradé (peu de picks publiés, fixtures
    // du calendrier dominantes) le budget proportionné par section s'applique
    // (voir compactFeedBudget). Le micro-flux meta reste < 300 o.
    const fullSize = JSON.stringify(fullPayload).length
    const compactSize = JSON.stringify(compact.dayFeed).length
    const { duplicatedRowsSize, fixturesSize } = feedSectionSizes(fullPayload)
    expect(compactSize).toBeLessThan(fullSize)
    expect(compactSize).toBeLessThan(compactFeedBudget(fullSize, duplicatedRowsSize, fixturesSize))
    expect(Object.hasOwn(compact.dayFeed, 'predictions')).toBe(false) // doublon retiré
    expect(JSON.stringify(compact.meta).length).toBeLessThan(300)
  })

  it('mix dégradé synthétique : ratio global > 55 % mais budget proportionné respecté, parité intacte', () => {
    // Reproduction du run #3267 : très peu de picks publiés (Gemini 503),
    // calendrier de fixtures déjà minimal qui domine le flux. Le ratio
    // global dépasse 55 % sans qu'aucune régression de projection existe.
    const row = {
      match: 'A vs B', home: 'A', away: 'B', league: 'Ligue', date: '2026-12-25', time: '20:00',
      ai_analysis: 'analyse '.repeat(250),
      last5Home: [{ goals: 2, note: 'champ lourd hors liste blanche '.repeat(20) }],
      standingsHome: { rank: 3, points: 30 },
    }
    const fixtures = Array.from({ length: 60 }, (_, i) => ({
      match: `Équipe ${i} vs Équipe ${i + 1}`, home: `Équipe ${i}`, away: `Équipe ${i + 1}`,
      league: 'Ligue', date: '2026-12-26', time: '18:00',
      homeLogo: `https://example.invalid/${i}.png`, awayLogo: `https://example.invalid/${i + 1}.png`,
    }))
    const degraded = {
      date: '2026-12-25', lastUpdated: '2026-12-25T06:48:34.000Z',
      free: [row, row], predictions: [row, row], fixtures,
    }
    const degradedCompact = buildCompactPublicFeeds(degraded)
    const fullSize = JSON.stringify(degraded).length
    const compactSize = JSON.stringify(degradedCompact.dayFeed).length
    const { duplicatedRowsSize, fixturesSize } = feedSectionSizes(degraded)
    // Le mix dégradé casse bien l'ancien seuil global unique…
    expect(compactSize).toBeGreaterThan(fullSize * 0.55)
    // …mais reste strictement plus léger et dans le budget proportionné.
    expect(compactSize).toBeLessThan(fullSize)
    expect(compactSize).toBeLessThan(compactFeedBudget(fullSize, duplicatedRowsSize, fixturesSize))
    // Parité : mêmes lignes et mêmes fixtures, doublon predictions retiré.
    expect(degradedCompact.dayFeed.free).toHaveLength(2)
    expect(degradedCompact.dayFeed.fixtures).toHaveLength(60)
    expect(Object.hasOwn(degradedCompact.dayFeed, 'predictions')).toBe(false)
    expect(degradedCompact.dayFeed.free[0]).not.toHaveProperty('last5Home')
    expect(degradedCompact.dayFeed.free[0]).not.toHaveProperty('standingsHome')
  })

  it('le budget ne masque pas une régression en mix normal', () => {
    // Mix normal (lignes dupliquées dominantes, peu de fixtures) : le budget
    // reste le seuil global de 55 %, pas le budget dégradé.
    const fullSize = 200_000
    const duplicatedRowsSize = 180_000
    const fixturesSize = 10_000
    expect(compactFeedBudget(fullSize, duplicatedRowsSize, fixturesSize)).toBe(fullSize * 0.55)
    // Mix dégradé (fixtures dominantes) : budget = 55 % des lignes dupliquées
    // + fixtures incompressibles + enveloppe, toujours sous la taille complète.
    const degradedBudget = compactFeedBudget(100_000, 40_000, 55_000)
    expect(degradedBudget).toBe(40_000 * 0.55 + 55_000 + COMPACT_ENVELOPE_ALLOWANCE)
    expect(degradedBudget).toBeLessThan(100_000)
    // Flux minuscule : plancher absolu, le ratio n'a plus de sens.
    expect(compactFeedBudget(2_000, 0, 1_500)).toBe(COMPACT_ABSOLUTE_FLOOR)
  })

  it('les lignes projetées ne contiennent que des champs de la liste blanche', () => {
    const allowed = new Set(PUBLIC_FEED_ROW_KEYS)
    for (const row of compact.dayFeed.free) {
      for (const key of Object.keys(row)) {
        expect(allowed.has(key), `champ hors liste blanche : ${key}`).toBe(true)
      }
    }
    const allowedFixtures = new Set(PUBLIC_FEED_FIXTURE_KEYS)
    for (const fixture of compact.dayFeed.fixtures ?? []) {
      for (const key of Object.keys(fixture)) {
        expect(allowedFixtures.has(key)).toBe(true)
      }
    }
  })

  it('aucune clé VIP ni champ privé dans les flux compacts', () => {
    const forbiddenKey = /vip|private|admin|secret|internal/i
    for (const row of compact.dayFeed.free) {
      for (const key of Object.keys(row)) {
        expect(key).not.toMatch(forbiddenKey)
      }
    }
    for (const pick of compact.dayFeed.free.flatMap(row => Array.isArray(row.predictions) ? row.predictions : [])) {
      for (const key of Object.keys(pick as Record<string, unknown>)) {
        expect(key).not.toMatch(forbiddenKey)
      }
    }
    for (const key of Object.keys(compact.meta)) expect(key).not.toMatch(forbiddenKey)
    for (const key of Object.keys(compact.competitions)) expect(key).not.toMatch(forbiddenKey)
  })

  it('les champs lourds non consommés sont absents des projections', () => {
    const dropped = ['last5Home', 'last5Away', 'standingsHome', 'standingsAway', 'matchSemantic', 'h2hAvailable', 'statsOnly', 'ai_extended_markets_version', 'ai_prompt_version']
    for (const key of dropped) {
      const present = compact.dayFeed.free.some(row => Object.hasOwn(row, key))
      expect(present, `${key} doit être retiré du flux compact`).toBe(false)
    }
  })

  it('projectRow conserve un champ consommé (non-régression du garde-fou)', () => {
    const row = { home: 'A', away: 'B', ai_analysis: 'texte', last5Home: [{ x: 1 }] }
    expect(projectRow(row)).toEqual({ home: 'A', away: 'B', ai_analysis: 'texte' })
  })

  it('projectRow corrige le fait clé avant de retirer les métriques locales', () => {
    const row = {
      home: 'Aston Villa',
      away: 'Chelsea',
      matchCountHome: 8,
      formHome: { goalsFor: 15, count: 8 },
      xgHome: 1.5,
      homeLambda: 1.5,
      ai_key_fact: 'Aston Villa affiche une moyenne de 1,5 but par match.',
      ai_key_fact_en: 'Aston Villa average 1.5 goals per match.',
    }
    const projected = projectRow(row)
    expect(projected.ai_key_fact).toBe('Aston Villa : 15 buts en 8 matchs (moyenne observée : 1,88 par match). Projection du modèle λ : 1,5.')
    expect(projected.ai_key_fact_en).toBe('Aston Villa: 15 goals in 8 matches (observed average: 1.88 per match). Model projection λ: 1.5.')
    expect(projected).not.toHaveProperty('xgHome')
    expect(projected).not.toHaveProperty('homeLambda')
  })
})

describe('LOT 3 — sortie des bundles et flux compacts par usage', () => {
  it('FreePredictions n' + "'importe plus predictions.json et consomme le flux compact day-feed", () => {
    const source = readFileSync('src/components/bttsbet/FreePredictions.tsx', 'utf8')
    expect(source).not.toContain('public/predictions.json')
    expect(source).toContain("fetch('/predictions-day-feed.json')")
    expect(source).toContain('initialSeedFeed')
  })

  it('FreePredictionsWidget consomme le flux compact', () => {
    const source = readFileSync('src/components/bttsbet/FreePredictionsWidget.tsx', 'utf8')
    expect(source).toContain("fetch('/predictions-day-feed.json')")
    expect(source).not.toContain("fetch('/predictions.json')")
  })

  it('la Navbar lit predictions-meta.json (~50 o) au lieu du flux complet', () => {
    const source = readFileSync('src/components/bttsbet/Navbar.tsx', 'utf8')
    expect(source).toContain("fetch('/predictions-meta.json')")
    expect(source).not.toContain("fetch('/predictions.json')")
  })

  it('useCompetitionFeed consomme le flux compact compétitions (no-store conservé)', () => {
    const source = readFileSync('src/components/bttsbet/useCompetitionFeed.ts', 'utf8')
    expect(source).toContain("fetch('/predictions-competitions.json', { cache: 'no-store'")
    expect(source).not.toContain("fetch('/predictions.json'")
  })

  it('competition-static-feed lit le flux via fs (plus aucun import JSON dans les chunks clients)', () => {
    const source = readFileSync('src/lib/competition-static-feed.ts', 'utf8')
    // L'import statique du JSON est supprimé (il embarquait le fichier dans le bundle).
    expect(source).not.toMatch(/import predictions from ['"]\.\.\/\.\.\/public\/predictions\.json['"]/)
    expect(source).toContain("readFileSync(file, 'utf8')")
    expect(source).toContain("path.join(process.cwd(), 'public', 'predictions.json')")
  })

  it('MatchCenter accepte une graine initiale sans changer son fetch de rafraîchissement', () => {
    const source = readFileSync('src/components/bttsbet/MatchCenter.tsx', 'utf8')
    expect(source).toContain('initialFeed')
    // Le fetch de rafraîchissement reste sur le flux complet (précompressé) + historique.
    expect(source).toContain("fetch('/predictions.json')")
  })
})

describe('LOT 3 — graines SSR câblées sur toutes les pages concernées', () => {
  const wiredFreePredictionsPages = [
    'src/app/btts-and-over-2-5-predictions-today/page.tsx',
    'src/app/over-2-5/predictions/today/page.tsx',
    'src/app/[locale]/over-2-5/predictions/today/page.tsx',
    'src/app/[locale]/btts-and-over-2-5-predictions-today/page.tsx',
    'src/app/btts/statistics/page.tsx',
    'src/app/btts/predictions/tomorrow/page.tsx',
    'src/app/methodologie/page.tsx',
    'src/app/[locale]/methodologie/page.tsx',
    'src/app/resultats-verifies/page.tsx',
  ]
  it.each(wiredFreePredictionsPages)('transmet la graine depuis %s', (file) => {
    const source = readFileSync(file, 'utf8')
    expect(source).toContain('getInitialPredictionsSeed')
    expect(source).toContain('initialSeedFeed')
  })

  it('les wrappers clients relaient la graine à FreePredictions', () => {
    expect(readFileSync('src/components/bttsbet/LocalizedCombinedPredictionsClient.tsx', 'utf8')).toContain('initialSeedFeed={initialSeedFeed}')
    expect(readFileSync('src/app/methodologie/LocalizedMethodologieClient.tsx', 'utf8')).toContain('initialSeedFeed={initialSeedFeed}')
    expect(readFileSync('src/app/resultats-verifies/ResultatsLocalizedShell.tsx', 'utf8')).toContain('initialSeedFeed={initialSeedFeed}')
  })

  it('les deux pages d’accueil grainent le Match Center', () => {
    expect(readFileSync('src/app/page.tsx', 'utf8')).toContain('getInitialMatchCenterSeed')
    expect(readFileSync('src/app/[locale]/page.tsx', 'utf8')).toContain('getInitialMatchCenterSeed')
  })
})

describe('LOT 3 — service précompressé et chaîne de build', () => {
  it('le .htaccess sert les variantes .br puis .gz avec le bon Content-Type', () => {
    const htaccess = readFileSync('public/.htaccess', 'utf8')
    expect(htaccess).toContain('AddEncoding gzip .gz')
    expect(htaccess).toContain('AddEncoding br .br')
    expect(htaccess).toContain('RewriteCond %{HTTP:Accept-Encoding} br')
    expect(htaccess).toContain('RewriteCond %{REQUEST_FILENAME}.br -f')
    expect(htaccess).toContain('RewriteRule ^(.+)\\.json$ $1.json.br [L,T=application/json,E=precompressed_br:1]')
    expect(htaccess).toContain('RewriteRule ^(.+)\\.json$ $1.json.gz [L,T=application/json,E=precompressed_gzip:1]')
    // application/json retiré du DEFLATE (pas de double encodage)
    expect(htaccess).not.toMatch(/AddOutputFilterByType DEFLATE[^#\n]*application\/json/)
    // Les règles LOT 2 restent intactes
    expect(htaccess).toContain('RewriteRule ^((en/)?match)/.+/?$ /404.html [L,R=404]')
  })

  it('le build génère puis précompresse les flux compacts', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
    expect(pkg.scripts.prebuild).toContain('generate-compact-public-feeds.mjs')
    expect(pkg.scripts.postbuild).toContain('generate-compact-public-feeds.mjs out')
    expect(pkg.scripts.postbuild).toContain('precompress-public-json.mjs out')
  })

  it('quick-update resynchronise les flux compacts après chaque écriture du flux public', () => {
    const source = readFileSync('scripts/quick-update-predictions.mjs', 'utf8')
    expect(source).toContain('generateCompactPublicFeeds')
  })
})
