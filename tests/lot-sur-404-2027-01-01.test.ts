import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/**
 * Lot sûr 404 (audit GSC 2027-01-01) — anciennes URL hors matchs.
 *
 * Les pages arabes ci-dessous ne sont pas restaurées (politique LOT 1) :
 * la navigation AR pointe déjà vers les équivalents EN. Les anciennes URL
 * connues de Google redirigent donc en 301 vers ces équivalents réels,
 * avant la liste blanche AR qui bloque toujours le reste en 404.
 * L'ancien blog, supprimé sans équivalent, répond 410 Gone au lieu de
 * rediriger en masse vers l'accueil.
 */
const HTACCESS = readFileSync('public/.htaccess', 'utf8')

const REDIRECTS = [
  'RewriteRule ^ar/cgu/?$ /en/cgu [R=301,L]',
  'RewriteRule ^ar/mentions-legales/?$ /en/mentions-legales [R=301,L]',
  'RewriteRule ^ar/historique/?$ /en/historique [R=301,L]',
  'RewriteRule ^ar/btts-c-est-quoi/?$ /en/btts-c-est-quoi [R=301,L]',
  'RewriteRule ^en/btts/statistics/?$ /en/statistiques [R=301,L]',
  'RewriteRule ^ar/btts/statistics/?$ /ar/statistiques [R=301,L]',
  'RewriteRule ^matchs/?$ /#matchs [R=301,L,NE]',
]

describe('lot sûr 404 2027-01-01 — redirections anciennes URL hors matchs', () => {
  it('redirige chaque ancienne URL vers son équivalent réel publié', () => {
    for (const rule of REDIRECTS) expect(HTACCESS).toContain(rule)
  })

  it('place les redirections AR avant la liste blanche qui bloque le reste', () => {
    const allowlist = HTACCESS.indexOf('RewriteRule ^ar/.+ - [L,R=404]')
    expect(allowlist).toBeGreaterThan(-1)
    for (const rule of REDIRECTS) {
      const position = HTACCESS.indexOf(rule)
      expect(position).toBeGreaterThan(-1)
      expect(position).toBeLessThan(allowlist)
    }
  })

  it('ferme l’ancien blog en 410, sans redirection massive vers l’accueil', () => {
    expect(HTACCESS).toContain('RewriteRule ^blog/?$ - [G,L]')
    expect(HTACCESS).toContain('RewriteRule ^blog/.+$ - [G,L]')
    expect(HTACCESS).not.toContain('RewriteRule ^blog/?$ / [R=301,L]')
    expect(HTACCESS).not.toContain('RewriteRule ^blog/(.+)?$ / [R=301,L]')
  })

  it('ne crée aucune page AR et préserve la liste blanche existante', () => {
    expect(HTACCESS).toContain('RewriteRule ^ar/.+ - [L,R=404]')
    expect(HTACCESS).toContain('RewriteRule ^ar/$ /ar [R=301,L]')
  })
})
