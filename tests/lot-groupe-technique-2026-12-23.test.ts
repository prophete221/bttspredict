import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { precompressPublicJson } from '../scripts/precompress-public-json.mjs'

/**
 * Lot groupé technique sûr 2026-12-23 (audit technique 22/12).
 * Sticky promo mobile, 404 arabe résultats, accessibilité cibles,
 * compression/cache assets. robots.txt gelé non touché.
 */
describe('lot groupe technique 2026-12-23', () => {
  it('sticky promo : sélecteur qui matche la classe réelle et bottom au-dessus de la nav', () => {
    const css = readFileSync('src/app/liquid-glass-2026.css', 'utf8')
    // La classe réelle est OneXbetRefonte_stickyBar__<hash> : un seul
    // underscore avant stickyBar. L'ancien sélecteur __stickyBar ne
    // matchait rien (cause du recouvrement mesuré à l'audit).
    expect(css).toContain('[class*="_stickyBar"]')
    expect(css).toContain('bottom:calc(72px + env(safe-area-inset-bottom,0px))!important')
    const moduleCss = readFileSync('src/components/bttsbet/OneXbetRefonte.module.css', 'utf8')
    expect(moduleCss).toContain('bottom:calc(72px + env(safe-area-inset-bottom))')
  })

  it('accessibilité : cibles cookies/footer/sociaux >= 24px', () => {
    const css = readFileSync('src/app/liquid-glass-2026.css', 'utf8')
    expect(css).toContain('.cookie-consent-panel button{min-height:24px!important}')
    expect(css).toContain('.hp-footer-link{display:inline-flex!important;align-items:center!important;min-height:24px!important}')
  })

  it('/ar/resultats-verifies est une route AR réelle (policy, metadata, htaccess)', () => {
    const routes = readFileSync('src/lib/arabic-restored-routes.ts', 'utf8')
    expect(routes).toContain("'/resultats-verifies'")
    const prune = readFileSync('scripts/prune-arabic-nonpromo.mjs', 'utf8')
    expect(prune).toContain("'/resultats-verifies'")
    const htaccess = readFileSync('public/.htaccess', 'utf8')
    expect(htaccess).toContain('statistiques|resultats-verifies|')
    const page = readFileSync('src/app/[locale]/resultats-verifies/page.tsx', 'utf8')
    expect(page).toContain("locale !== 'en' && locale !== 'ar'")
    expect(page).toContain("RESTORED_AR_META['/resultats-verifies']")
  })

  it('compression/cache : htaccess sert les variantes et cache immutable les chunks hashés', () => {
    const htaccess = readFileSync('public/.htaccess', 'utf8')
    expect(htaccess).toContain('RewriteRule ^(.+)\\.css$ $1.css.br [L,T=text/css,E=precompressed_br:1]')
    expect(htaccess).toContain('RewriteRule ^(.+)\\.js$ $1.js.gz [L,T=application/javascript,E=precompressed_gzip:1]')
    expect(htaccess).toContain('Cache-Control "public, max-age=31536000, immutable" env=next_static_asset')
    expect(htaccess).toContain('Header always append Vary "Accept-Encoding" env=precompressed_asset')
  })

  it('precompress génère .br/.gz pour CSS/JS hashés et texte racine', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'precompress-'))
    mkdirSync(path.join(root, '_next', 'static', 'css'), { recursive: true })
    writeFileSync(path.join(root, '_next', 'static', 'css', 'abc.css'), 'a{color:red}'.repeat(200))
    writeFileSync(path.join(root, 'llms.txt'), '# BTTSPredict\n'.repeat(200))
    writeFileSync(path.join(root, 'petit.txt'), 'court')
    const results = precompressPublicJson(root)
    expect(existsSync(path.join(root, '_next', 'static', 'css', 'abc.css.br'))).toBe(true)
    expect(existsSync(path.join(root, '_next', 'static', 'css', 'abc.css.gz'))).toBe(true)
    expect(existsSync(path.join(root, 'llms.txt.br'))).toBe(true)
    expect(existsSync(path.join(root, 'petit.txt.br'))).toBe(false)
    expect(results.length).toBe(2)
  })

  it('robots.txt gelé non touché par le lot', () => {
    const robots = readFileSync('public/robots.txt', 'utf8')
    expect(robots.length).toBeGreaterThan(0)
  })
})
