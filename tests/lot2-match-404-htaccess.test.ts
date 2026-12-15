import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/**
 * LOT 2 (M2.2) — garde statique du correctif 403 des pages match.
 *
 * Cause racine validée (Phase 2 §3) : le déploiement FTP différentiel retire
 * les index.html expirés mais laisse les répertoires /match/<slug>/ et
 * /en/match/<slug>/ résiduels. Avec Options -Indexes, un répertoire sans
 * index.html répondait 403 (page Apache) car les règles 404 existantes
 * exigeaient %{REQUEST_FILENAME} !-d (jamais vrai pour un répertoire résiduel).
 *
 * La règle corrigée verrouille :
 *   - condition %{REQUEST_FILENAME}/index.html !-f → n'attrape que les
 *     répertoires match sans index.html (les matchs vivants restent en 200) ;
 *   - pattern ^((en/)?match)/.+/?$ → FR et EN en une seule règle, jamais la
 *     racine /match ni les autres familles ;
 *   - aucun retour au comportement 403 (le statut reste R=404).
 */
const HTACCESS = readFileSync('public/.htaccess', 'utf8')

function matchRuleBlock(): string {
  const start = HTACCESS.indexOf('404 spécifique pour /match/[slug]')
  expect(start).toBeGreaterThan(-1)
  // Fin du bloc : soit le fallback générique, soit le bloc précompression LOT 3
  // ajouté après la règle match — whichever comes first.
  const fallback = HTACCESS.indexOf('─── Fallback générique', start)
  const precompress = HTACCESS.indexOf('(LOT 3, C1)', start)
  const ends = [fallback, precompress].filter(i => i > start)
  const end = Math.min(...ends)
  expect(end).toBeGreaterThan(start)
  return HTACCESS.slice(start, end)
}

describe('LOT 2 — correctif 403 des pages match (.htaccess)', () => {
  it('utilise la condition index.html !-f qui préserve les matchs vivants', () => {
    const block = matchRuleBlock()
    expect(block).toContain('RewriteCond %{REQUEST_FILENAME}/index.html !-f')
  })

  it('cible uniquement les répertoires match FR et EN, jamais la racine match', () => {
    const block = matchRuleBlock()
    expect(block).toContain('RewriteRule ^((en/)?match)/.+/?$ /404.html [L,R=404]')
  })

  it('ne revient jamais à une condition !-d dans la règle match', () => {
    const block = matchRuleBlock()
    // La ligne RewriteCond de la règle active ne doit plus contenir !-d
    const activeConditions = block
      .split('\n')
      .filter(line => line.startsWith('RewriteCond'))
    expect(activeConditions.length).toBe(1)
    expect(activeConditions[0]).not.toContain('!-d')
  })

  it('ne transforme jamais le correctif en 403 ou 410 non décidé', () => {
    const block = matchRuleBlock()
    expect(block).not.toContain('R=403')
    expect(block).not.toContain('R=410')
  })

  it('conserve la réécriture interne /predictions-archive (sans slash) ajoutée par M2.5', () => {
    expect(HTACCESS).toContain('RewriteRule ^predictions-archive$ /predictions-archive/ [L]')
  })

  it('laisse intactes les règles AR et les cinq promos arabes', () => {
    expect(HTACCESS).toMatch(/RewriteCond %\{REQUEST_URI\} !\^\/ar\/\(code-promo-1xbet\|code-promo-linebet\|code-promo-melbet\|bonus-888starz\|bonus-888starz-btts221\|vip\|methodologie[^\n]*\)\(\\\.html\)\?\/\?\$/)
    expect(HTACCESS).toContain('RewriteRule ^ar/.+ - [L,R=404]')
    // LOT 1 : la racine /ar est restaurée — plus de règle 404 racine.
    expect(HTACCESS).not.toContain('RewriteRule ^ar/?$ /404.html [L,R=404]')
  })

  it('préserve les redirections legacy 301 et le routage HTML statique', () => {
    expect(HTACCESS).toContain('RewriteRule ^linebet-promo-code/?$ /en/code-promo-linebet [R=301,L]')
    expect(HTACCESS).toContain('DirectorySlash Off')
    expect(HTACCESS).toContain('Options -Indexes')
    expect(HTACCESS).toContain('ErrorDocument 404 /404.html')
  })
})
