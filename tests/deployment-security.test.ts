import fs from 'node:fs'
import { describe, expect, it } from 'vitest'

const workflow = fs.readFileSync('.github/workflows/deploy.yml', 'utf8')
function jobSection(name: string) {
  return workflow.split(`\n  ${name}:\n`)[1]?.split(/\n  [A-Za-z0-9_-]+:\n/)[0] ?? ''
}
const deploy = jobSection('deploy')
const preflight = fs.readFileSync('scripts/ftp-safe-preflight.lftp', 'utf8')
const planner = fs.readFileSync('scripts/prepare-stale-match-deletions.mjs', 'utf8')
const sitemapFilter = fs.readFileSync('scripts/filter-sitemap-match-urls.mjs', 'utf8')
const statePlanner = fs.readFileSync('scripts/prepare-ftp-deploy-plan.mjs', 'utf8')
const ftpDiff = fs.readFileSync('scripts/ftp-diff.mjs', 'utf8')
const ftpUploadPlan = fs.readFileSync('scripts/prepare-ftp-upload-allowlist.mjs', 'utf8')
const arDeployGuard = fs.readFileSync('scripts/assert-ar-match-popup-deploy.mjs', 'utf8')

describe('deployment safety gates', () => {
  it('allows the production API only on VIP documents and admin, preserving the other pages CSP', () => {
    const htaccess = fs.readFileSync('public/.htaccess', 'utf8')
    const match = htaccess.match(/^SetEnvIf Request_URI "([^"]+)" vip_api_csp$/m)
    expect(match).not.toBeNull()
    const scope = new RegExp(match?.[1] ?? '(?!)')
    for (const route of ['/vip', '/vip/', '/vip.html', '/en/vip', '/en/vip/', '/en/vip.html', '/ar/vip', '/ar/vip/', '/ar/vip.html', '/vip-admin/admin.html']) {
      expect(scope.test(route), route).toBe(true)
    }
    for (const route of ['/', '/pronostics', '/en', '/vip-offer', '/vip/extra', '/match/vip', '/vip-admin/admin.js', '/ar/vip-admin/admin.html']) {
      expect(scope.test(route), route).toBe(false)
    }
    const headers = htaccess.split('\n').filter(line => line.startsWith('Header always set Content-Security-Policy '))
    const base = headers.find(line => line.endsWith('env=!vip_api_csp'))
    const vip = headers.find(line => line.endsWith('env=vip_api_csp'))
    const origin = 'https://bttspredict-vip-production-api.luxxdii.workers.dev'
    expect(headers).toHaveLength(2)
    expect(base).not.toContain(origin)
    expect(vip).toContain(origin)
    expect(base).not.toContain('blob:')
    expect(vip).toContain("img-src 'self' blob:")
    expect(vip?.replace(` ${origin}`, '').replace("img-src 'self' blob:", "img-src 'self'").replace(' env=vip_api_csp', '')).toBe(base?.replace(' env=!vip_api_csp', ''))
  })

  it('allows the FTP preflight to finish its listing and mandatory cooldown', () => {
    const step = deploy.split('- name: Prepare safe FTP state and exact AR popup cleanup plan')[1]?.split('- name: ')[0] ?? ''
    const timeoutMinutes = Number(step.match(/timeout-minutes:\s*(\d+)/)?.[1] ?? 0)
    expect(timeoutMinutes).toBeGreaterThanOrEqual(45)
    expect(step).toContain('sleep 300')
  })

  it('runs hard-failing tests, Python, lint, typecheck and build before any FTP operation', () => {
    const firstTransfer = deploy.indexOf('lftp -u')
    const action = deploy.indexOf('name: Deploy to bttspredict.com via FTP (validated allowlist, no delete)')
    const cooldown = deploy.indexOf('sleep 300')
    expect(firstTransfer).toBeGreaterThan(0)
    expect(cooldown).toBeGreaterThan(firstTransfer)
    expect(cooldown).toBeLessThan(action)
    expect(action).toBeGreaterThan(firstTransfer)
    expect(deploy).toContain('Refroidissement 300 s pour la protection anti-flood LWS')
    for (const command of ['run: npm test', 'python3 -m unittest discover', 'run: npm run lint', 'run: npx tsc --noEmit', 'run: npm run build -- --webpack']) {
      expect(deploy.indexOf(command)).toBeGreaterThan(0)
      expect(deploy.indexOf(command)).toBeLessThan(firstTransfer)
      const step = deploy.split(/(?=^      - name: )/m).find((part) => part.includes(command))
      expect(step).not.toContain('continue-on-error: true')
    }
    expect(deploy).toContain("github.ref == 'refs/heads/main'")
    expect(deploy).toContain("github.event_name != 'pull_request'")
    // The public job no longer contains the three private VIP candidate steps.
    // Keep a guard on the remaining public data-gated steps before FTP.
    expect(deploy.split("github.event_name == 'push' && !contains(github.event.head_commit.message, '[code-only]')").length - 1).toBe(15)
    expect(deploy).not.toContain("github.event_name == 'schedule' || github.event_name == 'push' ||")
    expect(workflow).toContain("paths-ignore:\n      - 'public/**'")
    expect(workflow.split('\n  jobs:\n')[0]).not.toContain('concurrency:')
    expect(deploy).toContain('group: deploy-${{ github.ref }}')
    expect(deploy).toContain("cancel-in-progress: ${{ github.event_name == 'push'")
    expect(deploy).toContain("github.actor == github.repository_owner")
    expect(deploy).toContain("[recover-stuck-queue]")
    const routing = jobSection('deploy-routing-config-only')
    expect(routing).toContain('group: deploy-${{ github.ref }}')
    expect(routing).toContain("cancel-in-progress: ${{ github.event_name == 'push'")
    const vipJob = jobSection('vip-candidates-only')
    const privateVipAnalysis = vipJob.indexOf('run: python scripts/enrich_vip_candidates.py')
    const privateVipFilter = vipJob.indexOf('run: node scripts/vip-candidate-source.mjs')
    expect(privateVipAnalysis).toBeGreaterThan(vipJob.indexOf('name: Analyze VIP candidates privately'))
    expect(privateVipFilter).toBeGreaterThan(privateVipAnalysis)
    const privateVipStep = vipJob.split('      - name: Analyze VIP candidates privately')[1]?.split('      - name: ')[0] ?? ''
    expect(privateVipStep).toContain('GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}')
    expect(privateVipStep).toContain('run: python scripts/enrich_vip_candidates.py')
    expect(privateVipStep).not.toContain('run: python scripts/enrich_predictions.py')
    const commitDataStep = deploy.split('      - name: Commit data')[1]?.split('      - name: ')[0] ?? ''
    expect(commitDataStep).toContain("github.event_name != 'push'")
    expect(commitDataStep).toContain("inputs.mode != 'code'")
    expect(commitDataStep).not.toContain('continue-on-error: true')
    expect(commitDataStep).toContain('git fetch origin main')
    expect(commitDataStep).toContain('git rebase origin/main')
    expect(commitDataStep).toContain('rebase.autoStash=true')
    expect(commitDataStep).toContain('git push origin HEAD:main')
    expect(commitDataStep).toContain('set -euo pipefail')
  })

  it('limits real Gemini validation to the trusted PR branch and skips VIP on public-only deploys', () => {
    const pullRequest = workflow.split('\n  pull-request-checks:')[1]?.split('\n  vip-candidates-only:')[0] ?? ''
    expect(pullRequest).toContain("github.event_name == 'pull_request'")
    expect(pullRequest).toContain("github.event_name == 'push'")
    expect(pullRequest).toContain("github.ref == 'refs/heads/fix/btts-static-html-ai-crawl-deploy-safety'")
    expect(pullRequest).toContain("github.head_ref == 'work/public-upcoming-picks-20261109'")
    expect(pullRequest).toContain('github.event.pull_request.head.repo.full_name == github.repository')
    expect(pullRequest).toContain('GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}')
    expect(pullRequest).toContain('run: python scripts/enrich_predictions.py')

    const staticBuild = pullRequest.split('name: Build static export')[1]?.split('      - name: ')[0] ?? ''
    expect(staticBuild).not.toContain("github.head_ref == 'work/public-upcoming-picks-20261109'")
    expect(staticBuild).toContain('run: npm run build -- --webpack')

    const scheduleGate = deploy.indexOf('name: Require fresh public schedule content before private jobs or deployment')
    const publicFinalize = deploy.indexOf('name: Finalize enriched immutable publication')
    expect(scheduleGate).toBeGreaterThan(deploy.indexOf('run: node scripts/filter-gemini-current-picks.mjs'))
    expect(scheduleGate).toBeLessThan(publicFinalize)
    expect(deploy).toContain('--require-gemini --require-scheduled-content')
    expect(deploy).not.toContain('Collect fresh ESPN fixtures privately')
    expect(deploy).not.toContain('Analyze VIP candidates privately')
    expect(deploy).not.toContain('Build private candidate approval payload')

    const vipJob = jobSection('vip-candidates-only')
    for (const stepName of ['Collect fresh ESPN fixtures privately', 'Analyze VIP candidates privately', 'Build private candidate approval payload']) {
      expect(vipJob).toContain(`- name: ${stepName}`)
    }
    expect(vipJob).toContain("(github.event_name == 'schedule')")
    expect(vipJob).toContain('needs: deploy')
  })

  it('uses the historical plain FTP host for preflight and restoration', () => {
    expect(deploy).toContain('lftp -u "$FTP_USERNAME,$FTP_PASSWORD" -e "source scripts/ftp-safe-preflight.lftp" "ftp://${FTP_SERVER}"')
    expect(deploy).toContain('lftp -u "$FTP_USERNAME,$FTP_PASSWORD" "ftp://$FTP_SERVER" -e "set ssl:verify no; source out/rollback-restore-commands.lftp; bye"')
    expect(deploy).not.toContain('"ftp://${FTP_SERVER}" -f scripts/ftp-safe-preflight.lftp')
    expect(deploy).not.toContain('"ftp://${FTP_SERVER}" -e')
    expect(preflight).not.toContain('set ftp:ssl-force true')
    expect(preflight).not.toContain('set ftp:ssl-protect-data true')
  })

  it('bounds remote state reads and fails closed before local AR candidate planning if both states are absent', () => {
    expect(preflight).toContain('set net:timeout 10')
    expect(preflight).toContain('set net:max-retries 1')
    expect(preflight).toContain('get deploy-manifest.json -o out/deploy-manifest.prev.json')
    expect(preflight).toContain('scripts/validate-ftp-deploy-state.mjs')
    expect(preflight).not.toContain('find ar/match')
    expect(preflight).not.toContain('find en/match')
    expect(preflight).not.toContain('find ')
    expect(statePlanner).toContain('ni .ftp-deploy-sync-state-safe.json ni .ftp-deploy-sync-state.json')
    expect(statePlanner).toContain('avant tout transfert et toute suppression')
    expect(statePlanner).toContain("'--slugs=src/data/legacy-ar-match-slugs.json'")
    expect(statePlanner).not.toContain('match-ar=')
  })

  it('uses a full-manifest differential v2 allowlist and never deletes broadly', () => {
    expect(deploy).toContain('"ftp://${FTP_SERVER}"')
    expect(statePlanner).toContain("'scripts/ftp-diff.mjs', 'prepare', '--require-prev', '--allow-legacy-v1'")
    expect(statePlanner).toContain("diffArgs.push('--code-only')")
    expect(statePlanner).toContain('`--diff-stats=${diffStatsPath}`')
    expect(statePlanner).toContain("path.join(outDir, 'match-only-inventory.tsv')")
    expect(statePlanner).not.toContain('--live-inventory')
    expect(statePlanner).toContain('matchOnlyInventoryUsedForDiff: false')
    const diffPlan = statePlanner.indexOf('runNode(diffArgs)')
    const uploadPlan = statePlanner.indexOf('scripts/prepare-ftp-upload-allowlist.mjs')
    const stateSeedWrite = statePlanner.indexOf('fs.writeFileSync(stateSeedPath')
    expect(diffPlan).toBeGreaterThan(0)
    expect(uploadPlan).toBeGreaterThan(diffPlan)
    expect(stateSeedWrite).toBeGreaterThan(uploadPlan)
    expect(preflight).not.toContain('source out/stale-match-delete.lftp')
    expect(preflight).not.toContain('rm -f')
    expect(ftpDiff).toContain("'predictions.json'")
    expect(ftpDiff).toContain("'predictions-archive/'")
    expect(ftpDiff).toContain("'match-only-inventory.tsv'")
    expect(ftpDiff).toContain('remoteManifestMustNotBePublished: codeOnly')
    expect(deploy).toContain('Manifeste distant laissé intact en mode code-only')
    expect(deploy).toContain('out/deploy-diff-stats.json')
    expect(deploy).toContain('node scripts/prepare-ftp-upload-allowlist.mjs report')
    expect(statePlanner).toContain("'deploy-upload-commands.lftp'")
    expect(deploy).toContain('source out/deploy-upload-commands.lftp')
    expect(deploy).toContain('out/deploy-transfer.log')
    expect(deploy).toContain('out/deploy-transfer-report.json')
    expect(deploy).toContain('Envoi différentiel par commandes put exactes (une par fichier), depuis le manifeste distant complet; aucune suppression générale.')
    expect(deploy).toContain('Transfert FTP par allowlist en échec')
    expect(ftpUploadPlan).toContain('getDifferentialPaths')
    expect(ftpUploadPlan).toContain('diffStats.changedPaths')
    expect(ftpUploadPlan).toContain('transfert intégral refusé')
    expect(ftpUploadPlan).toContain("'deploy-upload-commands.lftp'")
    expect(deploy).not.toContain('mirror --reverse')
    expect(deploy).not.toContain('--include-rx-from')
    expect(deploy).not.toContain('FTP-Deploy-Action')
    expect(deploy).not.toContain('dangerous-clean-slate')
    expect(deploy).not.toContain('remove-existing-files')
    expect(deploy).not.toContain('mirror --delete')
    expect(deploy).not.toContain('--delete')
    expect(deploy).not.toContain('Free server disk')
    expect(deploy).not.toContain('rm -rf')
    expect(deploy).not.toContain('rm -r ')
    expect(ftpUploadPlan).toContain("const CODE_ONLY_DATA_FILES = new Set(")
    expect(ftpUploadPlan).toContain("'predictions-archive/'")
    expect(ftpUploadPlan).toContain("const EXPLICIT_ROOT_UPLOADS = ['robots.txt', 'sitemap.xml', 'ba48253f4d8544b3a93cc49a1498381a.txt']")
    expect(ftpUploadPlan).toContain("const REQUIRED_ROOT_FILES = ['.htaccess', ...EXPLICIT_ROOT_UPLOADS]")
  })

  it('blocks Arabic roots and non-promo routes before static fallback without deleting files', () => {
    const htaccess = fs.readFileSync('public/.htaccess', 'utf8')
    const root404 = htaccess.indexOf('RewriteRule ^ar/?$ /404.html [L,R=404]')
    const flatRoot404 = htaccess.indexOf('RewriteRule ^ar\\.html/?$ /404.html [L,R=404]')
    const staticFallback = htaccess.indexOf('RewriteRule ^(.+)/?$ /$1.html [L]')
    const allowlist = '(code-promo-1xbet|code-promo-linebet|code-promo-melbet|bonus-888starz|bonus-888starz-btts221)'
    expect(root404).toBeGreaterThanOrEqual(0)
    expect(flatRoot404).toBeGreaterThanOrEqual(0)
    expect(root404).toBeLessThan(staticFallback)
    expect(flatRoot404).toBeLessThan(staticFallback)
    expect(htaccess).toContain(allowlist)
    expect(htaccess).toContain('RewriteRule ^ar/.+ - [L,R=404]')
    expect(htaccess).toContain('Options -Indexes')

    const htaccessDeploy = deploy.indexOf('name: Deploy .htaccess by direct STOR (no remote deletion)')
    const routeCheck = deploy.indexOf('name: Verify the Arabic promo allowlist after upload')
    const htaccessStep = deploy.split('name: Deploy .htaccess by direct STOR (no remote deletion)')[1]?.split('      - name: ')[0] ?? ''
    expect(htaccessDeploy).toBeGreaterThan(0)
    expect(routeCheck).toBeGreaterThan(htaccessDeploy)
    expect(htaccessStep).toContain('put out/.htaccess -o ./.htaccess')
    expect(htaccessStep).not.toMatch(/\\b(rm|mv)\\b/u)
    expect(deploy).toContain('scripts/verify-arabic-promo-allowlist-live.mjs')
    expect(deploy).not.toContain('steps.ar-route-check.outputs.result')

    for (const stepName of [
      'Confirm exact AR candidate presence after route check',
      'Remove exact AR static Match files after the popup is live',
      'Verify exact AR static cleanup and recheck all legacy URLs',
    ]) {
      const step = deploy.split(`- name: ${stepName}`)[1]?.split('      - name: ')[0] ?? ''
      expect(step, stepName).toContain('if: ${{ false }}')
    }
    expect(preflight).not.toContain('find en/match')
    expect(preflight).not.toContain('source out/stale-match-delete.lftp')
    expect(preflight).not.toContain('get .htaccess')
    expect(preflight).toContain('get robots.txt -o out/predeploy-backups/robots.txt')
    expect(preflight).toContain('get sitemap.xml -o out/predeploy-backups/sitemap.xml')
    expect(planner).not.toContain('ftp.delete(')
    expect(arDeployGuard).toContain('presenceFtpNoopVerified !== true')
    expect(sitemapFilter).toContain('/^(?:en|ar)\\/match\\/')
    expect(sitemapFilter).not.toContain('(?:(?:en|ar)\\/)?match')
  })

  it('keeps deployment evidence out of the allowlist and preserves protected root state', () => {
    expect(deploy).toContain('node scripts/ftp-diff.mjs manifest')
    expect(deploy).toContain('out/match-only-inventory.tsv')
    expect(deploy).not.toContain('out/remote-inventory.tsv')
    expect(deploy).toContain('ftp-action-state-report.json')
    expect(statePlanner).toContain('buildSafeStateSeed')
    expect(statePlanner).toContain("new Set(['robots.txt', 'sitemap.xml'])")
    expect(statePlanner).toContain('droppedRemoteOnlyRecordCount')
    expect(statePlanner).toContain('aucun fichier distant absent du build ne peut être supprimé')
    expect(statePlanner).toContain("entry.type === 'file' && forced.has(name)")
    expect(ftpDiff).toContain("'ftp-action-state-report.json'")
    expect(ftpDiff).toContain("'deploy-upload-commands.lftp'")
    expect(ftpDiff).toContain("'deploy-transfer-report.json'")
    expect(deploy).toContain('deploy-manifest.json')
    expect(ftpDiff).toContain('deploy-diff-stats.json')
    for (const internalFile of ['ar-match-presence-check.lftp', 'ar-match-presence-check.log', 'ar-match-post-cleanup-check.lftp', 'ar-match-post-cleanup-check.log']) {
      expect(ftpDiff).toContain(`'${internalFile}'`)
    }
  })

  it('retains historical sitemap URLs and publishes routing configuration by STOR only', () => {
    expect(preflight).toContain('node scripts/prepare-ftp-deploy-plan.mjs')
    expect(statePlanner).toContain('scripts/prepare-stale-match-deletions.mjs')
    expect(statePlanner).toContain('scripts/prepare-ar-match-popup-cleanup.mjs')
    expect(statePlanner).toContain('scripts/filter-sitemap-match-urls.mjs')
    expect(statePlanner).toContain("/^ar\\/match\\//.test(item.path)")
    expect(statePlanner).toContain('staleReport.deletions.length !== 0')
    expect(statePlanner).toContain('enMatchInventorySkipped = true')
    expect(statePlanner).toContain('`--previous=${previousSitemapPath}`')
    expect(statePlanner).toContain('`--output=${path.join(outDir, \'sitemap.xml\')}`')
    expect(statePlanner).toContain('`--report=${path.join(outDir, \'sitemap-match-filter.json\')}`')
    expect(deploy).toContain('Back up live HTML and prepare exact rollback commands')
    expect(deploy).toContain('Roll back HTML and routing files after an incomplete FTP transfer')
    expect(deploy).toContain('steps.ftp-upload.outcome == \'failure\'')
    expect(deploy).toContain('Roll back HTML and routing files after failed live verification')
    expect(deploy).toContain("restore.push(\"put 'out/predeploy-backups/robots.txt' -o './robots.txt'\")")
    expect(deploy).toContain("restore.push(\"put 'out/predeploy-backups/sitemap.xml' -o './sitemap.xml'\")")
    expect(deploy).toContain("restore.push(\"put 'out/predeploy-backups/.htaccess' -o './.htaccess'\")")
    expect(deploy).toContain('out/rollback-restore-commands.lftp')
    const configOnly = workflow.split('\n  deploy-routing-config-only:\n')[1]?.split('\n  deploy:\n')[0] ?? ''
    expect(configOnly).toContain("contains(github.event.head_commit.message || '', '[routing-config-only]')")
    expect(configOnly).toContain('verify-arabic-promo-allowlist-live.mjs')
    const configWrites = configOnly.split('\n').filter(line => line.includes('put '))
    expect(configWrites).toHaveLength(1)
    expect(configWrites[0]).toContain('put public/.htaccess -o ./.htaccess')
    expect(configOnly).not.toMatch(/\\b(rm|mv)\\b/u)
    expect(configOnly).not.toContain('npm run build')
    expect(configOnly).not.toContain('quick-update-predictions.mjs')
    expect(configOnly).not.toContain('prune-archives.mjs')
    expect(deploy).toContain("!contains(github.event.head_commit.message || '', '[routing-config-only]')")
    expect(deploy).toContain('[ar-popup-deploy]')
    expect(deploy).toContain('[lws-files=N]')
    expect(deploy).toContain('[LWS quota]')
    expect(deploy).toContain('currentFiles + additions')
    expect(deploy).toContain('projectedPeak > fileLimit')
    expect(ftpUploadPlan).toContain("const REQUIRED_ROOT_FILES = ['.htaccess', ...EXPLICIT_ROOT_UPLOADS]")
    expect(deploy).toContain('out/stale-match-pages.json')
    expect(deploy).toContain('out/orphan-review.json')
    expect(deploy).toContain('out/sitemap-match-filter.json')
  })

  it('keeps the html lang fix after build and before the local manifest', () => {
    expect(deploy).toContain('node scripts/fix-html-lang.mjs out')
    const build = deploy.indexOf('run: npm run build')
    const copy = deploy.indexOf('Copy routing files')
    const langFix = deploy.indexOf('node scripts/fix-html-lang.mjs out')
    const manifest = deploy.indexOf('node scripts/ftp-diff.mjs manifest')
    expect(build).toBeGreaterThan(0)
    expect(langFix).toBeGreaterThan(copy)
    expect(langFix).toBeLessThan(manifest)
  })

  it('requires a code-only targeted history deploy and validates its exact payload before FTP', () => {
    expect(deploy).toContain("contains(github.event.head_commit.message, '[history-json]') && !contains(github.event.head_commit.message, '[code-only]')")
    expect(deploy).toContain('Validate targeted history payload')
    expect(deploy).toContain('may5Keys.length !== 12')
    expect(deploy).toContain('nov3Keys.length !== 13')
    expect(deploy).toContain("key.startsWith('2026-11-07|')")
    expect(deploy).toContain('nov7Lost.length !== 0')
    expect(deploy).toContain('nov7Keys.length !== 15')
    expect(deploy).toContain('historical.confirmedRemovedLossKeys.some(key => !exclusionKeys.includes(key))')
    expect(deploy).toContain('new Set(exclusionKeys).size !== exclusionKeys.length')
    expect(deploy).toContain('const leaked = history.history.filter')
    expect(deploy).toContain('Verify targeted history files in static export')
    expect(deploy).toContain('cmp public/win-history.json out/win-history.json')
    expect(deploy).toContain('cmp public/history-exclusions.json out/history-exclusions.json')
    expect(statePlanner).toContain("diffArgs.push('--history-json-only', '--force-path=win-history.json', '--force-path=history-exclusions.json')")
    expect(ftpDiff).toContain('HISTORY_JSON_ONLY_FILES')
    expect(ftpUploadPlan).toContain('assertHistoryJsonOnlyPlan')
    expect(deploy).toContain('assertHistoryJsonOnlyPlan(plan, stats)')
    expect(deploy).toContain('commandFile !== `${plan.commands.join(\'\\n\')}\\n`')
    const markerGate = deploy.indexOf('Require code-only marker for targeted history deploy')
    const archiveInventory = deploy.indexOf('Verify complete prediction archive inventory before refresh')
    const allowlist = deploy.indexOf('Prepare validated upload allowlist')
    const ftp = deploy.indexOf('name: Deploy to bttspredict.com via FTP (validated allowlist, no delete)')
    expect(markerGate).toBeGreaterThan(0)
    expect(archiveInventory).toBeGreaterThan(markerGate)
    expect(allowlist).toBeGreaterThan(0)
    expect(allowlist).toBeLessThan(ftp)
  })

  it('keeps manual VIP generation private and separate from public deployment', () => {
    const vipJob = jobSection('vip-candidates-only')
    expect(workflow).toContain('          - vip')
    expect(workflow).toContain("group: ${{ (github.event_name == 'workflow_dispatch' && inputs.mode == 'vip' || (github.event_name == 'schedule' && (github.event.schedule == '30 23 * * *' || github.event.schedule == '30 6 * * *' || github.event.schedule == '30 15 * * *'))) && 'vip-candidates-only' || format('deploy-{0}', github.ref) }}")
    expect(workflow).toContain("cron: '30 23 * * *'")
    expect(workflow).toContain("cron: '30 6 * * *'")
    expect(workflow).toContain("cron: '30 15 * * *'")
    expect(workflow).toContain("inputs.mode != 'vip'")
    expect(workflow).toContain("!contains(github.event.head_commit.message, '[skip ci]')")
    expect(vipJob).toContain("github.event_name == 'workflow_dispatch' && inputs.mode == 'vip'")
    expect(vipJob).toContain('needs: deploy')
    expect(vipJob).toContain("github.event_name == 'workflow_dispatch' && inputs.mode == 'full' && needs.deploy.result == 'success'")
    expect(vipJob).toContain("github.event_name == 'push' && !contains(github.event.head_commit.message, '[code-only]')")
    expect(vipJob).toContain('github.actor == github.repository_owner')
    expect(vipJob).toContain('id-token: write')
    expect(vipJob).toContain('GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}')
    expect(vipJob.match(/VIP_CANDIDATE_API_URL: https:\/\/bttspredict-vip-production-api\.luxxdii\.workers\.dev/g)).toHaveLength(2)
    expect(vipJob).not.toContain('vars.VIP_CANDIDATE_API_URL')
    expect(workflow.match(/VIP_CANDIDATE_API_URL: https:\/\/bttspredict-vip-production-api\.luxxdii\.workers\.dev/g)).toHaveLength(2)
    expect(workflow).not.toContain('vars.VIP_CANDIDATE_API_URL')
    for (const step of [
      'node scripts/quick-update-predictions.mjs --private-vip',
      'python scripts/enrich_vip_candidates.py',
      'node scripts/vip-candidate-source.mjs .private/vip-gemini-candidates.json public/predictions.json .private/vip-candidates.json',
      'node scripts/sync-vip-candidates.mjs .private/vip-candidates.json',
      "python3 -m unittest discover -s tests -p 'enrich_vip_candidates_test.py' -v",
    ]) expect(vipJob).toContain(step)
    for (const forbidden of [
      'lftp', 'FTP_SERVER', 'run: node scripts/quick-update-predictions.mjs\n', 'finalize-predictions.mjs',
      'update-win-history.mjs', 'submit-indexnow.mjs', 'telegram', 'git push', 'npm run build',
    ]) expect(vipJob).not.toContain(forbidden)
  })

  it('keeps the FTP diagnostic workflow read-only and the inventory utility write-free', () => {
    const diagnostic = fs.readFileSync('.github/workflows/ftp-diagnostic.yml', 'utf8')
    expect(diagnostic).toContain('contents: read')
    expect(diagnostic).not.toMatch(/lftp|mirror --|git push|secrets\.GEMINI/)
    expect(diagnostic).toContain('python3 scripts/ftp-inventory.py')
    expect(diagnostic).toContain('if: always()')

    const source = fs.readFileSync('scripts/ftp-inventory.py', 'utf8')
    for (const forbidden of ['storbinary(', 'storlines(', '.mkd(', '.delete(', '.rmd(', '.rename(', '.sendcmd(', '.voidcmd("']) {
      expect(source).not.toContain(forbidden)
    }
    expect(source).toContain('FORBIDDEN_COMMANDS')
    expect(source).toContain('READABLE_ROOT_FILES')
    expect(source).toContain('ROOT_BACKUP_FILES')
    expect(source).toContain('prot_p')
    expect(source).toContain('ftp.auth()')
  })
})
