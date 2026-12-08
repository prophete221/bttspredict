import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const htaccess = readFileSync('public/.htaccess', 'utf8')
const workflow = readFileSync('.github/workflows/deploy.yml', 'utf8')
const uploadPlan = readFileSync('scripts/prepare-ftp-upload-allowlist.mjs', 'utf8')

describe('zero-downtime static deployment', () => {
  it('never routes public traffic to a maintenance page during ordinary deployments', () => {
    expect(htaccess).not.toContain('.maintenance.flag')
    expect(htaccess).not.toContain('ErrorDocument 503 /maintenance.html')
    expect(workflow).not.toContain('maintenance-enable')
    expect(workflow).not.toContain('maintenance-disable')
    expect(workflow).not.toContain('maintenance.flag')
    expect(workflow).not.toContain('Verify maintenance page returns HTTP 503')
  })

  it('publishes assets and HTML before live checks, then prunes only after verification', () => {
    const upload = workflow.indexOf('Deploy to bttspredict.com via FTP (validated allowlist, no delete)')
    const htaccessUpload = workflow.indexOf('Deploy .htaccess by direct STOR (no remote deletion)')
    const verifyLive = workflow.indexOf('Verify site is live before route and sitemap checks')
    const routeCheck = workflow.indexOf('Verify the Arabic promo allowlist after upload')
    const sitemapCheck = workflow.indexOf('Verify published sitemap URLs and hreflang')
    const prune = workflow.indexOf('Prune obsolete remote assets and expired match pages (LWS file-count quota)')
    expect(upload).toBeGreaterThan(-1)
    expect(htaccessUpload).toBeGreaterThan(upload)
    expect(verifyLive).toBeGreaterThan(htaccessUpload)
    expect(routeCheck).toBeGreaterThan(verifyLive)
    expect(sitemapCheck).toBeGreaterThan(routeCheck)
    expect(prune).toBeGreaterThan(sitemapCheck)
    const backup = workflow.indexOf('Back up live HTML and prepare exact rollback commands')
    const failedTransferRollback = workflow.indexOf('Roll back HTML and routing files after an incomplete FTP transfer')
    const failedVerificationRollback = workflow.indexOf('Roll back HTML and routing files after failed live verification')
    expect(backup).toBeGreaterThan(-1)
    expect(backup).toBeLessThan(upload)
    expect(failedTransferRollback).toBeGreaterThan(upload)
    expect(failedVerificationRollback).toBeGreaterThan(prune)
    expect(workflow).toContain('steps.rollback-backup.outcome')
    expect(workflow).toContain('out/rollback-restore-commands.lftp')
    expect(workflow).toContain('node scripts/verify-maintenance-live.mjs --expect=200')
    expect(uploadPlan).toContain('Publish every non-HTML dependency before replacing any HTML shell')
    expect(uploadPlan.indexOf('const aIsHtml')).toBeGreaterThan(-1)
  })
})
