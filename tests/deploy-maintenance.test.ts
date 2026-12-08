import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const htaccess = readFileSync('public/.htaccess', 'utf8')
const maintenance = readFileSync('public/maintenance.html', 'utf8')
const workflow = readFileSync('.github/workflows/deploy.yml', 'utf8')

describe('safe deployment maintenance mode', () => {
  it('returns HTTP 503 and serves the standalone maintenance page only while the flag exists', () => {
    expect(htaccess).toContain('ErrorDocument 503 /maintenance.html')
    expect(htaccess).toContain('RewriteCond %{REQUEST_URI} !^/maintenance\\.html$')
    expect(htaccess).toContain('RewriteCond %{DOCUMENT_ROOT}/.maintenance.flag -f')
    expect(htaccess).toContain('RewriteRule ^ - [R=503,L]')
    expect(maintenance).toContain('lang="fr"')
    expect(maintenance).toContain('lang="ar" dir="rtl"')
    expect(maintenance).toContain('Temporary service update')
  })

  it('activates maintenance before FTP upload, then checks live routes outside maintenance', () => {
    const activate = workflow.indexOf('Enable temporary maintenance page before code upload')
    const verify503 = workflow.indexOf('Verify maintenance page returns HTTP 503')
    const upload = workflow.indexOf('Deploy to bttspredict.com via FTP (validated allowlist, no delete)')
    const disable = workflow.indexOf('Disable maintenance mode to run live verification')
    const verify200 = workflow.indexOf('Verify site is live before route and sitemap checks')
    const routeCheck = workflow.indexOf('Verify the Arabic promo allowlist after upload')
    const sitemapCheck = workflow.indexOf('Verify published sitemap URLs and hreflang')
    const recovery = workflow.indexOf('Re-enable maintenance if any live verification fails')
    expect(activate).toBeGreaterThan(-1)
    expect(verify503).toBeGreaterThan(activate)
    expect(upload).toBeGreaterThan(verify503)
    expect(disable).toBeGreaterThan(upload)
    expect(verify200).toBeGreaterThan(disable)
    expect(routeCheck).toBeGreaterThan(verify200)
    expect(sitemapCheck).toBeGreaterThan(routeCheck)
    expect(recovery).toBeGreaterThan(sitemapCheck)
    expect(workflow.slice(activate, upload)).toContain('put out/.maintenance.flag -o .maintenance.flag')
    expect(workflow.slice(disable, routeCheck)).toContain('rm -f .maintenance.flag')
    expect(workflow.slice(recovery)).toContain('put out/.maintenance.flag -o .maintenance.flag')
    expect(workflow).toContain('node scripts/verify-maintenance-live.mjs --expect=503')
    expect(workflow).toContain('node scripts/verify-maintenance-live.mjs --expect=200')
    expect(workflow).toContain('cp public/maintenance.html out/maintenance.html')
  })
})
