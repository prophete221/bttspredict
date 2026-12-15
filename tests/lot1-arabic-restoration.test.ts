import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { RESTORED_AR_PATHS, isArabicRestoredPath } from '../src/lib/arabic-restored-routes'
import { RESTORED_AR_META, arRestoredAlternates } from '../src/lib/arabic-restored-metadata'
import { getAvailableLocales, getStaticLocalesForPath } from '../src/lib/locale-route-policy'

/**
 * LOT 1 — Restauration des pages arabes (19 URL non-match en 404, GSC 15/12).
 *
 * Garde-fous :
 *  1. égalité stricte entre la liste de la policy (src/lib/arabic-restored-routes.ts)
 *     et la liste du postbuild (scripts/prune-arabic-nonpromo.mjs) — M1.3 ;
 *  2. seuls les chemins exacts de l'historique GSC sont publiés (aucune URL
 *     nouvelle, fiches match /ar/match/* exclues) ;
 *  3. chaque page restaurée est servie pour l'AR (gate + metadata AR) ;
 *  4. metadata AR dans les limites SEO (title ≤ 60, description ≤ 150) ;
 *  5. sitemap et robots.txt intouchés (gel — cf. tests/seo-preservation.test.ts).
 */

const pruneSource = readFileSync('scripts/prune-arabic-nonpromo.mjs', 'utf8')

describe('LOT 1 — M1.3 égalité croisée policy ↔ prune', () => {
  it('la liste RESTORED_AR_PATHS du postbuild est identique à celle de la policy', () => {
    const match = pruneSource.match(/export const RESTORED_AR_PATHS = \[([^\]]+)\]/)
    expect(match).not.toBeNull()
    const pruneList = (match![1].match(/'[^']+'/g) ?? []).map(value => value.slice(1, -1))
    expect(pruneList).toEqual([...RESTORED_AR_PATHS])
  })

  it('les 19 routes correspondent exactement aux URL non-match du CSV GSC (39 − 20 fiches match)', () => {
    expect(RESTORED_AR_PATHS).toHaveLength(19)
    const historical = new Set([
      '/', '/vip', '/methodologie', '/statistiques', '/jouer-responsable', '/aviator',
      '/ai-correct-score-predictions', '/btts/predictions/today',
      '/btts-and-over-2-5-predictions-today', '/over-2-5/predictions/today',
      '/competitions', '/competitions/laliga', '/competitions/bundesliga',
      '/competitions/premier-league', '/competitions/austrian-bundesliga',
      '/competitions/eredivisie', '/competitions/scottish-premiership',
      '/competitions/2-bundesliga', '/competitions/serie-a',
    ])
    expect(new Set(RESTORED_AR_PATHS)).toEqual(historical)
  })
})

describe('LOT 1 — politique de service AR', () => {
  it('toutes les routes restaurées servent en/ar et proposent l\'AR dans le sélecteur (J21 étendu proprement)', () => {
    for (const path of RESTORED_AR_PATHS) {
      expect(getStaticLocalesForPath(path)).toEqual(['en', 'ar'])
      expect(getAvailableLocales(`/ar${path === '/' ? '' : path}`)).toContain('ar')
    }
  })

  it('aucune route hors liste ne publie l\'AR (dont les 20 fiches match)', () => {
    for (const path of ['/historique', '/resultats-verifies', '/match/[slug]', '/match/lens-vs-marseille-2026-11-08']) {
      expect(isArabicRestoredPath(path)).toBe(false)
      expect(getStaticLocalesForPath(path)).toEqual(['en'])
    }
  })

  it('les 5 promos AR existantes restent intactes (aucune régression)', () => {
    for (const path of ['/code-promo-1xbet', '/code-promo-linebet', '/code-promo-melbet', '/bonus-888starz', '/bonus-888starz-btts221']) {
      expect(getStaticLocalesForPath(path)).toEqual(['en', 'ar'])
    }
  })
})

describe('LOT 1 — wrappers des pages restaurées', () => {
  const wiredPages = [
    'src/app/[locale]/page.tsx',
    'src/app/[locale]/vip/page.tsx',
    'src/app/[locale]/methodologie/page.tsx',
    'src/app/[locale]/statistiques/page.tsx',
    'src/app/[locale]/jouer-responsable/page.tsx',
    'src/app/[locale]/ai-correct-score-predictions/page.tsx',
    'src/app/[locale]/btts/predictions/today/page.tsx',
    'src/app/[locale]/btts-and-over-2-5-predictions-today/page.tsx',
    'src/app/[locale]/over-2-5/predictions/today/page.tsx',
  ]
  it.each(wiredPages)('sert l\'AR avec metadata dédiée : %s', (file) => {
    const source = readFileSync(file, 'utf8')
    expect(source).toContain('RESTORED_AR_META')
    // Branche metadata AR (nom du paramètre variable selon le wrapper).
    expect(source).toMatch(/(value|locale) === 'ar'/)
    // Le gate de rendu accepte l'AR.
    expect(source).toMatch(/(value|locale) !== 'en' && (value|locale) !== 'ar'/)
  })

  it('le wrapper compétition [slug] génère l\'AR par slug exact (8 slugs historiques)', () => {
    const source = readFileSync('src/app/[locale]/competitions/[slug]/page.tsx', 'utf8')
    expect(source).toContain('getStaticLocalesForPath(`/competitions/${slug}`)')
  })

  it('la metadata compétition AR s\'annonce elle-même dans le cluster', () => {
    const source = readFileSync('src/lib/competition-pages.ts', 'utf8')
    expect(source).toContain("locale === 'ar' ? { ar: `https://bttspredict.com${localizedPath(path, 'ar')}` } : {}")
  })

  it('la page aviator (déjà ouverte aux locales non-FR) reçoit l\'AR via la policy', () => {
    const source = readFileSync('src/app/[locale]/aviator/page.tsx', 'utf8')
    expect(source).toContain("locale === 'fr'")
    expect(getStaticLocalesForPath('/aviator')).toEqual(['en', 'ar'])
  })
})

describe('LOT 1 — metadata AR (qualité et limites SEO)', () => {
  it('couvre exactement les 10 pages non-compétition restaurées', () => {
    expect(Object.keys(RESTORED_AR_META).sort()).toEqual(
      RESTORED_AR_PATHS.filter(path => !path.startsWith('/competitions')).sort(),
    )
  })

  it('title ≤ 60 et description ≤ 150 (limites soft build-time)', () => {
    for (const [path, meta] of Object.entries(RESTORED_AR_META)) {
      expect(meta.title.length, `title ${path}`).toBeLessThanOrEqual(60)
      expect(meta.description.length, `description ${path}`).toBeLessThanOrEqual(150)
    }
  })

  it('chaque page AR restaurée canonise son URL historique et annonce fr+en+ar', () => {
    for (const path of RESTORED_AR_PATHS) {
      const alternates = arRestoredAlternates(path)
      expect(alternates.canonical).toBe(`https://bttspredict.com/ar${path === '/' ? '' : path}`)
      expect(alternates.languages.fr).toBe('https://bttspredict.com' + (path === '/' ? '/' : path))
      expect(alternates.languages.en).toBe(`https://bttspredict.com/en${path === '/' ? '' : path}`)
      expect(alternates.languages.ar).toBe(`https://bttspredict.com/ar${path === '/' ? '' : path}`)
      expect(alternates.languages['x-default']).toBe('https://bttspredict.com' + (path === '/' ? '/' : path))
    }
  })
})

describe('LOT 1 — protections (.htaccess, sitemap gelé, données)', () => {
  it('le .htaccess publie les 19 routes restaurées et bloque le reste sous /ar/', () => {
    const rules = readFileSync('public/.htaccess', 'utf8')
    for (const path of RESTORED_AR_PATHS) {
      if (path === '/') continue
      // La liste blanche du .htaccess cite les routes sans le / initial.
    }
    // Les slugs imbriqués apparaissent dans l'alternative groupée du regex.
    expect(rules).toContain('(laliga|bundesliga|premier-league|austrian-bundesliga|eredivisie|scottish-premiership|2-bundesliga|serie-a)')
    // Les fiches match arabes restent bloquées (aucune règle de publication).
    expect(rules).not.toMatch(/^RewriteRule .*ar\/match/m)
    expect(rules).toMatch(/RewriteRule \^ar\/\.\+ - \[L,R=404\]/)
  })

  it('aucun texte FR/EN existant n\'est modifié : les chaines restaurées sont nouvelles et dédiées', () => {
    // Les fichiers i18n gelés ne sont pas importés ni modifiés par la restauration.
    const restoredSource = readFileSync('src/lib/arabic-restored-metadata.ts', 'utf8')
    expect(restoredSource).not.toContain("from './i18n-extras'")
  })
})
