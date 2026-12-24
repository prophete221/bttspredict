import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/**
 * GSC 2026-12-24 — canonicalisation des variantes slash final / .html.
 *
 * Les routes publiques canoniques sont sans slash final et sans .html.
 * Avant ce correctif, /en/ et /vip/ répondaient 403 (DirectorySlash Off,
 * répertoires d'assets RSC sans index.html) et /en.html servait un doublon
 * 200 de /en. Les nouvelles règles doivent :
 *   - rediriger en 301 uniquement si la route propre existe réellement ;
 *   - exclure /predictions-archive/ (index + réécriture interne voulus) ;
 *   - exclure les fichiers techniques 404/maintenance/index et vip-admin ;
 *   - rester après les redirections legacy et la liste blanche AR, et
 *     avant le routage HTML statique.
 */
const HTACCESS = readFileSync('public/.htaccess', 'utf8')

function canonicalBlock(): string {
  const start = HTACCESS.indexOf('Canonicalisation slash final')
  expect(start).toBeGreaterThan(-1)
  const end = HTACCESS.indexOf('─── Routing HTML statique', start)
  expect(end).toBeGreaterThan(start)
  return HTACCESS.slice(start, end)
}

describe('GSC 2026-12-24 — redirections canoniques (.htaccess)', () => {
  it('redirige le slash final en 301 seulement si la route propre existe', () => {
    const block = canonicalBlock()
    expect(block).toContain('RewriteCond %{REQUEST_URI} !^/predictions-archive/$')
    expect(block).toContain('RewriteCond %{DOCUMENT_ROOT}/$1.html -f [OR]')
    expect(block).toContain('RewriteCond %{DOCUMENT_ROOT}/$1/index.html -f')
    expect(block).toContain('RewriteRule ^(.+)/$ /$1 [R=301,L]')
  })

  it('redirige .html et .html/ vers la route propre, fichiers techniques exclus', () => {
    const block = canonicalBlock()
    expect(block).toContain('RewriteCond %{REQUEST_URI} !^/(404|maintenance|index)\\.html/$')
    expect(block).toContain('RewriteRule ^(.+)\\.html/$ /$1 [R=301,L]')
    expect(block).toContain('RewriteCond %{REQUEST_URI} !^/(404|maintenance|index)\\.html$')
    expect(block).toContain('RewriteCond %{REQUEST_URI} !^/vip-admin/')
    expect(block).toContain('RewriteCond %{REQUEST_URI} !^/predictions-archive/')
    expect(block).toContain('RewriteRule ^(.+)\\.html$ /$1 [R=301,L]')
  })

  it('ne boucle pas sur la réécriture interne /route → /route.html', () => {
    const block = canonicalBlock()
    // Chaque règle canonique ne s'applique qu'à la requête externe
    // d'origine : après réécriture interne, REDIRECT_STATUS est posé.
    expect(block.match(/RewriteCond %\{ENV:REDIRECT_STATUS\} \^\$/g)).toHaveLength(3)
  })

  it('reste après les legacy et la liste blanche AR, avant le routage statique', () => {
    const legacy = HTACCESS.indexOf('RewriteRule ^linebet-promo-code/?$')
    const arabicAllowlist = HTACCESS.indexOf('RewriteRule ^ar/.+ - [L,R=404]')
    const canonical = HTACCESS.indexOf('Canonicalisation slash final')
    const staticRouting = HTACCESS.indexOf('─── Routing HTML statique')
    expect(legacy).toBeGreaterThan(-1)
    expect(arabicAllowlist).toBeGreaterThan(legacy)
    expect(canonical).toBeGreaterThan(arabicAllowlist)
    expect(staticRouting).toBeGreaterThan(canonical)
  })

  it('préserve predictions-archive, les legacy et le routage existants', () => {
    expect(HTACCESS).toContain('RewriteRule ^predictions-archive$ /predictions-archive/ [L]')
    expect(HTACCESS).toContain('RewriteRule ^code-promo-linebet-senegal/?$ /code-promo-linebet [R=301,L]')
    expect(HTACCESS).toContain('DirectorySlash Off')
    expect(HTACCESS).toContain('ErrorDocument 404 /404.html')
  })
})
