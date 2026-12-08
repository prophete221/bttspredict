import { describe, expect, it } from 'vitest'
import { parseJsonLdScripts } from '../scripts/verify-jsonld.mjs'

describe('validation syntaxique JSON-LD', () => {
  it('accepte plusieurs blocs JSON-LD valides dans une même page', () => {
    const html = '<script type="application/ld+json">{"@type":"Organization"}</script><script type="application/ld+json">[{"@type":"Thing"}]</script>'
    expect(parseJsonLdScripts(html)).toEqual({ count: 2, errors: [], hasSiteEntity: false })
  })

  it('signale chaque bloc invalide avec son index', () => {
    const html = '<script type="application/ld+json">{"@type":"Thing"}</script><script type="application/ld+json">{invalid}</script>'
    const result = parseJsonLdScripts(html)
    expect(result.count).toBe(2)
    expect(result.errors).toHaveLength(1)
    expect(result.errors[0].index).toBe(2)
  })

  it('recognises the shared Organization and WebSite entity graph', () => {
    const html = '<script type="application/ld+json">{"@graph":[{"@type":"Organization"},{"@type":"WebSite"}]}</script>'
    expect(parseJsonLdScripts(html).hasSiteEntity).toBe(true)
  })

  it('ne considère pas l’absence de JSON-LD comme une erreur', () => {
    expect(parseJsonLdScripts('<html><body>Page sans schéma</body></html>')).toEqual({ count: 0, errors: [], hasSiteEntity: false })
  })
})
