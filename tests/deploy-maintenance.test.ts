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

  it('activates maintenance before FTP code upload and releases it only after live checks', () => {
    const activate = workflow.indexOf('Enable temporary maintenance page before code upload')
    const upload = workflow.indexOf('Deploy to bttspredict.com via FTP (validated allowlist, no delete)')
    const sitemapCheck = workflow.indexOf('Verify published sitemap URLs and hreflang')
    const release = workflow.indexOf('Disable maintenance mode after successful live verification')
    expect(activate).toBeGreaterThan(-1)
    expect(upload).toBeGreaterThan(activate)
    expect(sitemapCheck).toBeGreaterThan(upload)
    expect(release).toBeGreaterThan(sitemapCheck)
    expect(workflow.slice(activate, upload)).toContain('put out/.maintenance.flag -o .maintenance.flag')
    expect(workflow).toContain('node scripts/verify-maintenance-live.mjs --expect=503')
    expect(workflow.slice(release)).toContain('rm -f .maintenance.flag')
    expect(workflow).toContain('node scripts/verify-maintenance-live.mjs --expect=200')
    expect(workflow).toContain('cp public/maintenance.html out/maintenance.html')
  })
})
