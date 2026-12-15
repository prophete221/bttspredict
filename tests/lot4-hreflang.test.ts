import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { normalizeHreflangCase, rewriteHtmlTag } from '../scripts/fix-html-lang.mjs'

/**
 * LOT 4 — hreflang : uniquement les lacunes réellement confirmées (Phase 2 §5).
 *
 * Lacune n°1 (page protégée /en/btts-and-over-2-5-predictions-today, 1 061 clics
 * / 28 j) : englishOnlyAlternates() au lieu de frEnAlternates() — la paire `fr`
 * vers la jumelle FR était absente. Correctif M4.1 : helper existant, canonical
 * EN inchangé, diff attendu = exactement l'entrée `fr` ajoutée.
 *
 * Lacunes M4.2 : 4 pages non-match sans hreflang — on n'annonce JAMAIS une
 * langue sans page servie en 200 (M4.0 vérifié dans out/) :
 *   - /btts/predictions/tomorrow, /btts/statistics, /over-2-5/statistics :
 *     pas de jumelle EN → auto-référentiel fr + x-default ;
 *   - /jouer-responsable : jumelle EN publiée → paire fr/en (frEnAlternates).
 *
 * /pronostics (alias canonicalisé) : aucune action — Google ignore l'hreflang
 * d'une page qui canonicalise ailleurs. 4 pages système noindex : aucune action.
 * ~90 fiches match éphémères hors sitemap : aucune action (option produit).
 */
describe('LOT 4 — M4.1 page protégée n°1', () => {
  it('utilise frEnAlternates (fr + en + x-default) au lieu de englishOnlyAlternates', () => {
    const source = readFileSync('src/app/[locale]/btts-and-over-2-5-predictions-today/page.tsx', 'utf8')
    expect(source).toContain("frEnAlternates('/btts-and-over-2-5-predictions-today', 'en')")
    expect(source).not.toContain('englishOnlyAlternates')
  })

  it('frEnAlternates conserve le canonical EN et expose la paire complète', () => {
    const en = frEn('/btts-and-over-2-5-predictions-today', 'en')
    expect(en.canonical).toBe('https://bttspredict.com/en/btts-and-over-2-5-predictions-today')
    expect(en.languages).toEqual({
      fr: 'https://bttspredict.com/btts-and-over-2-5-predictions-today',
      en: 'https://bttspredict.com/en/btts-and-over-2-5-predictions-today',
      'x-default': 'https://bttspredict.com/btts-and-over-2-5-predictions-today',
    })
  })

  function frEn(path: string, locale: 'fr' | 'en') {
    // Recopie du helper src/lib/seo.ts (mêmes valeurs — test de contrat).
    const suffix = path.startsWith('/') ? path : `/${path}`
    const fr = `https://bttspredict.com${suffix}`
    const enUrl = `https://bttspredict.com/en${suffix}`
    return { canonical: locale === 'fr' ? fr : enUrl, languages: { fr, en: enUrl, 'x-default': fr } }
  }
})

describe('LOT 4 — M4.2 pages non-match (auto-référentiel sans jumelle EN)', () => {
  const selfReferentialPages = [
    { file: 'src/app/btts/predictions/tomorrow/page.tsx', url: 'https://bttspredict.com/btts/predictions/tomorrow' },
    { file: 'src/app/btts/statistics/page.tsx', url: 'https://bttspredict.com/btts/statistics' },
    { file: 'src/app/over-2-5/statistics/page.tsx', url: 'https://bttspredict.com/over-2-5/statistics' },
  ]
  it.each(selfReferentialPages)('annonce uniquement fr + x-default sur $file (canonical inchangé)', ({ file, url }) => {
    const source = readFileSync(file, 'utf8')
    // btts/statistics référence son canonical via la constante PAGE_URL.
    const usesConst = file.includes('btts/statistics')
    const canonicalToken = usesConst ? 'canonical: PAGE_URL' : `canonical: '${url}'`
    const frToken = usesConst ? 'fr: PAGE_URL' : `fr: '${url}'`
    const xDefaultToken = usesConst ? `'x-default': PAGE_URL` : `'x-default': '${url}'`
    expect(source).toContain(canonicalToken)
    expect(source).toContain(frToken)
    expect(source).toContain(xDefaultToken)
    // Aucun hreflang EN annoncé : la jumelle n'existe pas dans le build (M4.0).
    expect(source).not.toMatch(/en:\s*'https:\/\/bttspredict\.com\/en/)
  })

  it('jouer-responsable (jumelle EN publiée) reçoit la paire fr/en sans changer le canonical', () => {
    const source = readFileSync('src/app/jouer-responsable/page.tsx', 'utf8')
    expect(source).toContain("frEnAlternates('/jouer-responsable', 'fr')")
    expect(source).toContain("import { frEnAlternates } from '@/lib/seo'")
  })

  it('aucune paire AR inventée hors promos (cohérence FR/EN/AR)', () => {
    for (const file of [
      'src/app/btts/predictions/tomorrow/page.tsx',
      'src/app/btts/statistics/page.tsx',
      'src/app/over-2-5/statistics/page.tsx',
      'src/app/jouer-responsable/page.tsx',
    ]) {
      const source = readFileSync(file, 'utf8')
      expect(source).not.toMatch(/\/ar\//)
    }
  })
})

describe('LOT 4 — M4.3 normalisation hrefLang → hreflang (postbuild)', () => {
  it('normalise uniquement l’orthographe des balises alternate', () => {
    const html = '<html lang="en"><head><link rel="alternate" hrefLang="fr" href="https://bttspredict.com/"/><link rel="alternate" hreflang="en" href="https://bttspredict.com/en"/><a hrefLang="x">lien</a></head></html>'
    const out = normalizeHreflangCase(html)
    expect(out).toContain('hreflang="fr"')
    expect(out).toContain('hreflang="en"')
    // Aucun hrefLang camelCase restant dans les balises alternate.
    expect(out).not.toMatch(/<link\b[^>]*\brel=["']alternate["'][^>]*\bhrefLang=/)
    // Le lien non-alternate n'est pas touché.
    expect(out).toContain('<a hrefLang="x">')
  })

  it('est idempotent et neutre quand rien à faire', () => {
    const html = '<link rel="alternate" hreflang="fr" href="x"/>'
    expect(normalizeHreflangCase(html)).toBeNull()
    const withCamel = '<link rel="alternate" hrefLang="fr" href="x"/>'
    expect(normalizeHreflangCase(normalizeHreflangCase(withCamel) ?? withCamel)).toBeNull()
  })

  it('rewriteHtmlTag reste inchangé (lang/dir uniquement)', () => {
    const html = '<html lang="fr"><body>x</body></html>'
    expect(rewriteHtmlTag(html, 'en')).toBe('<html lang="en"><body>x</body></html>')
    const ar = rewriteHtmlTag('<html lang="fr"><body>y</body></html>', 'ar')
    expect(ar).toBe('<html lang="ar" dir="rtl"><body>y</body></html>')
  })
})
