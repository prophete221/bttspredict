import { describe, expect, it } from 'vitest'
import { assertHistoryJsonOnlyPlan, buildTransferReport, buildUploadPlan } from '../scripts/prepare-ftp-upload-allowlist.mjs'

const INDEXNOW_KEY_FILE = 'ba48253f4d8544b3a93cc49a1498381a.txt'
const EXPLICIT_ROOTS = ['robots.txt', 'sitemap.xml', INDEXNOW_KEY_FILE]

const manifest = (files: Record<string, string>) => {
  const allFiles = { [INDEXNOW_KEY_FILE]: 'indexnow-key', ...files }
  return {
    fileCount: Object.keys(allFiles).length,
    files: Object.fromEntries(Object.entries(allFiles).map(([name, hash], index) => [name, { hash, size: index + 1 }])),
  }
}

const diffStats = (paths: string[], {
  codeOnly = true,
  historyJsonMode = false,
  includeRenderedPages = false,
  excluded = [],
}: { codeOnly?: boolean; historyJsonMode?: boolean; includeRenderedPages?: boolean; excluded?: string[] } = {}) => ({
  schemaVersion: 2,
  changedCount: paths.length,
  codeOnlyMode: codeOnly,
  historyJsonMode,
  includeRenderedPages,
  remoteManifestMustNotBePublished: codeOnly,
  newPaths: paths,
  changedPaths: [],
  missingOnRemote: [],
  codeOnlyExcludedPaths: excluded,
})

describe('validated FTP upload allowlist', () => {
  it('emits exact put commands only for differential paths and keeps protected roots/data out of code-only', () => {
    const input = manifest({
      'index.html': 'home',
      'unchanged.css': 'unchanged',
      '.htaccess': 'htaccess',
      'robots.txt': 'robots',
      'sitemap.xml': 'sitemap',
      'predictions.json': 'predictions',
      'win-history.json': 'wins',
      'history-exclusions.json': 'history-exclusions',
      'transfers.json': 'transfers',
      'vip-combos.json': 'vip',
      'team-context.json': 'team-context',
      'predictions-archive/2026-11-04.json': 'archive',
      'team-media/crest.jpg': 'media',
      'partners/partner-page.html': 'partner',
      'ai-correct-score-predictions.html': 'score-fr',
      'ai-correct-score-predictions.txt': 'score-fr-rsc',
      'ai-correct-score-predictions/__next._full.txt': 'score-fr-full',
      'en/ai-correct-score-predictions.html': 'score-en',
      'en/ai-correct-score-predictions.txt': 'score-en-rsc',
      'en/ai-correct-score-predictions/__next._full.txt': 'score-en-full',
      'en/ai-correct-score-predictions-evil.html': 'not-allowed',
      'vip.html': 'vip-fr',
      'vip.txt': 'vip-fr-rsc',
      'vip/__next._full.txt': 'vip-fr-full',
      'vip/__next.vip.__PAGE__.txt': 'vip-fr-page',
      'en/vip.html': 'vip-en',
      'en/vip.txt': 'vip-en-rsc',
      'en/vip/__next._full.txt': 'vip-en-full',
      'en/vip/__next.$d$locale.vip.__PAGE__.txt': 'vip-en-page',
      'vip-admin/admin.html': 'not-vip',
      'en/vip-evil.html': 'not-vip-evil',
      '_next/static/chunks/app/[locale]/predictions.json/route.js': 'code-chunk',
      'predeploy-backups/sitemap.xml': 'backup',
      'deploy-manifest.json': 'manifest',
      'remote-inventory.tsv': 'inventory',
    })
    const dataPaths = [
      'history-exclusions.json', 'predictions-archive/2026-11-04.json', 'predictions.json',
      'team-context.json', 'transfers.json', 'vip-combos.json', 'win-history.json',
    ]
    const excludedPaths = [...dataPaths, 'partners/partner-page.html', 'en/ai-correct-score-predictions-evil.html', 'vip-admin/admin.html', 'en/vip-evil.html']
    const paths = [
      'index.html', '.htaccess', 'robots.txt', 'sitemap.xml',
      ...dataPaths, 'team-media/crest.jpg', 'partners/partner-page.html',
      'ai-correct-score-predictions.html', 'ai-correct-score-predictions.txt', 'ai-correct-score-predictions/__next._full.txt',
      'en/ai-correct-score-predictions.html', 'en/ai-correct-score-predictions.txt', 'en/ai-correct-score-predictions/__next._full.txt',
      'en/ai-correct-score-predictions-evil.html',
      'vip.html', 'vip.txt', 'vip/__next._full.txt', 'vip/__next.vip.__PAGE__.txt',
      'en/vip.html', 'en/vip.txt', 'en/vip/__next._full.txt', 'en/vip/__next.$d$locale.vip.__PAGE__.txt',
      'vip-admin/admin.html', 'en/vip-evil.html',
      '_next/static/chunks/app/[locale]/predictions.json/route.js',
      'predeploy-backups/sitemap.xml', 'deploy-manifest.json', 'remote-inventory.tsv',
    ]
    const plan = buildUploadPlan(input, { codeOnly: true, diffStats: diffStats(paths, { excluded: excludedPaths }) })
    const script = plan.commands.join('\n')
    expect(plan.uploadPaths).toEqual(expect.arrayContaining([
      '_next/static/chunks/app/[locale]/predictions.json/route.js',
      'team-media/crest.jpg',
      'ai-correct-score-predictions.txt',
      'ai-correct-score-predictions/__next._full.txt',
      'en/ai-correct-score-predictions.txt',
      'en/ai-correct-score-predictions/__next._full.txt',
      'ai-correct-score-predictions.html',
      'en/ai-correct-score-predictions.html',
      'vip.html',
      'vip.txt',
      'vip/__next._full.txt',
      'vip/__next.vip.__PAGE__.txt',
      'en/vip.html',
      'en/vip.txt',
      'en/vip/__next._full.txt',
      'en/vip/__next.$d$locale.vip.__PAGE__.txt',
    ]))
    expect(plan.uploadPaths).toContain('index.html')
    expect(plan.uploadPaths).not.toContain('200.html')
    expect(plan.uploadPaths).not.toContain('en/ai-correct-score-predictions-evil.html')
    expect(plan.uploadPaths).not.toContain('vip-admin/admin.html')
    expect(plan.uploadPaths).not.toContain('en/vip-evil.html')
    const firstHtml = plan.uploadPaths.findIndex(path => path.endsWith('.html'))
    expect(plan.uploadPaths.slice(firstHtml).every(path => path.endsWith('.html'))).toBe(true)
    expect(plan.diffFileCount).toBe(paths.length)
    expect(plan.excludedDataPaths).toEqual([
      'en/ai-correct-score-predictions-evil.html',
      'en/vip-evil.html',
      'history-exclusions.json',
      'partners/partner-page.html',
      'predictions-archive/2026-11-04.json',
      'predictions.json',
      'team-context.json',
      'transfers.json',
      'vip-admin/admin.html',
      'vip-combos.json',
      'win-history.json',
    ])
    expect(plan.excludedProtectedPaths).toEqual(['.htaccess'])
    expect(plan.explicitRootFiles.map(file => file.path)).toEqual(['robots.txt', 'sitemap.xml', INDEXNOW_KEY_FILE])
    expect(plan.protectedRootFiles.map(file => file.path)).toContain(INDEXNOW_KEY_FILE)
    expect(plan.excludedInternalPaths).toEqual(['deploy-manifest.json', 'predeploy-backups/sitemap.xml', 'remote-inventory.tsv'])
    expect(script).toContain('set cmd:fail-exit yes')
    expect(script).toContain('lcd out')
    expect(script).toContain("mkdir -pf '_next/static/chunks/app/[locale]/predictions.json'")
    expect(script).toContain("put '_next/static/chunks/app/[locale]/predictions.json/route.js' -o './_next/static/chunks/app/[locale]/predictions.json/route.js'")
    expect(script).toContain("put 'index.html' -o './index.html'")
    expect(script).not.toContain("put 'partners/partner-page.html'")
    expect(script).not.toContain("put 'en/ai-correct-score-predictions-evil.html'")
    expect(script).not.toContain("put 'vip-admin/admin.html'")
    expect(script).not.toContain("put 'en/vip-evil.html'")
    expect(script).toContain("put 'vip.html' -o './vip.html'")
    expect(script).toContain("put 'en/vip.html' -o './en/vip.html'")
    expect(script).toContain("put 'vip/__next._full.txt' -o './vip/__next._full.txt'")
    expect(script).toContain("put 'en/vip/__next._full.txt' -o './en/vip/__next._full.txt'")
    expect(script).toContain("put 'ai-correct-score-predictions.html' -o './ai-correct-score-predictions.html'")
    expect(script).toContain("put 'en/ai-correct-score-predictions.html' -o './en/ai-correct-score-predictions.html'")
    expect(script).toContain("put 'ai-correct-score-predictions/__next._full.txt' -o './ai-correct-score-predictions/__next._full.txt'")
    expect(script).toContain("put 'en/ai-correct-score-predictions/__next._full.txt' -o './en/ai-correct-score-predictions/__next._full.txt'")
    expect(script).toContain("put 'robots.txt' -o './robots.txt'")
    expect(script).toContain("put 'sitemap.xml' -o './sitemap.xml'")
    expect(script).toContain(`put '${INDEXNOW_KEY_FILE}' -o './${INDEXNOW_KEY_FILE}'`)
    expect(script).not.toContain('.htaccess')
    expect(script).not.toContain('predictions-archive')
    expect(script).not.toContain("put 'predictions.json'")
    expect(script).not.toContain('deploy-manifest.json')
    expect(script).not.toContain("put 'unchanged.css'")
    expect(plan.remoteManifestUpdated).toBe(false)
    expect(plan.commands.at(-1)).toBe('bye')
    expect(plan.commands.indexOf("put 'robots.txt' -o './robots.txt'")).toBeGreaterThan(
      plan.commands.indexOf("put 'team-media/crest.jpg' -o './team-media/crest.jpg'"),
    )
  })

  it('publishes changed rendered shells in site-wide code-only while excluding JSON and archives', () => {
    const paths = ['index.html','en/index.html','ar/index.html','en/btts-and-over-2-5-predictions-today.html','en/btts-and-over-2-5-predictions-today.txt','_next/static/css/site-card-system.css','predictions.json','win-history.json','vip-combos.json','predictions-archive/2026-12-12.json']
    const excluded = ['predictions-archive/2026-12-12.json','predictions.json','vip-combos.json','win-history.json']
    const files = {'.htaccess':'htaccess','robots.txt':'robots','sitemap.xml':'sitemap',...Object.fromEntries(paths.map((p,i)=>[p,`h${i}`]))}
    const plan = buildUploadPlan(manifest(files), {codeOnly:true,includeRenderedPages:true,diffStats:diffStats(paths,{includeRenderedPages:true,excluded})})
    expect(plan.includeRenderedPages).toBe(true)
    expect(plan.uploadPaths).toEqual(expect.arrayContaining(['index.html','en/index.html','ar/index.html','en/btts-and-over-2-5-predictions-today.html','en/btts-and-over-2-5-predictions-today.txt','_next/static/css/site-card-system.css']))
    expect(plan.excludedDataPaths).toEqual(excluded)
    expect(plan.uploadPaths.some(p=>/^(?:predictions|win-history|vip-combos)\.json$/.test(p)||p.startsWith('predictions-archive/'))).toBe(false)
    expect(plan.remoteManifestUpdated).toBe(false)
    expect(plan.explicitRootFiles).toEqual([])
    expect(plan.commands.join('\n')).not.toContain("rm -f ")
    expect(plan.commands.join('\n')).not.toContain("put 'robots.txt'")
    expect(plan.commands.join('\n')).not.toContain("put 'sitemap.xml'")
  })

  it('uploads every non-HTML dependency before any HTML shell in full mode', () => {
    const paths = [
      'index.html',
      'en/index.html',
      'team-media/crest.jpg',
      '_next/static/chunks/app/page.js',
      'ar/bonus-888starz-btts221.txt',
    ]
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess',
      'robots.txt': 'robots',
      'sitemap.xml': 'sitemap',
      ...Object.fromEntries(paths.map((name, index) => [name, `hash-${index}`])),
    }), { codeOnly: false, diffStats: diffStats(paths, { codeOnly: false }) })

    const firstHtml = plan.uploadPaths.findIndex(path => /\.html$/i.test(path))
    expect(firstHtml).toBeGreaterThan(0)
    expect(plan.uploadPaths.slice(0, firstHtml).every(path => !/\.html$/i.test(path))).toBe(true)
    expect(plan.uploadPaths.slice(firstHtml).every(path => /\.html$/i.test(path))).toBe(true)
    expect(plan.commands.indexOf("put 'team-media/crest.jpg' -o './team-media/crest.jpg'"))
      .toBeLessThan(plan.commands.indexOf("put 'index.html' -o './index.html'"))
  })

  it('allows exactly the two forced history JSON files in targeted code-only mode', () => {
    const historyPaths = ['history-exclusions.json', 'win-history.json']
    const excludedPaths = [
      'predictions-archive/old.json', 'predictions.json', 'team-context.json',
      'transfers.json', 'vip-combos.json',
    ]
    const paths = [...historyPaths, ...excludedPaths]
    const stats = diffStats(paths, { historyJsonMode: true, excluded: excludedPaths })
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess',
      'robots.txt': 'robots',
      'sitemap.xml': 'sitemap',
      'index.html': 'code',
      'history-exclusions.json': 'exclusions',
      'win-history.json': 'history',
      'predictions.json': 'predictions',
      'predictions-archive/old.json': 'archive',
      'team-context.json': 'context',
      'transfers.json': 'transfers',
      'vip-combos.json': 'vip',
    }), { codeOnly: true, historyJsonMode: true, diffStats: stats })

    expect(plan.uploadPaths).toEqual(['history-exclusions.json', 'win-history.json'])
    expect(plan.uploadPaths.filter(path => /^(?:predictions|win-history|history-exclusions|transfers|vip-combos|team-context)\.json$/.test(path) || path.startsWith('predictions-archive/')))
      .toEqual(historyPaths)
    expect(plan.excludedDataPaths).toEqual(excludedPaths)
    expect(plan.remoteManifestUpdated).toBe(false)
    expect(plan.commands).toContain("put 'history-exclusions.json' -o './history-exclusions.json'")
    expect(plan.commands).toContain("put 'win-history.json' -o './win-history.json'")
    expect(assertHistoryJsonOnlyPlan(plan, stats)).toBe(true)
    const unsafePlan = {
      ...plan,
      uploadPaths: [...plan.uploadPaths, 'predictions.json'],
      commands: [...plan.commands, "put 'predictions.json' -o './predictions.json'"],
      uploadFileCount: plan.uploadFileCount + 1,
      commandCount: plan.commandCount + 1,
    }
    expect(() => assertHistoryJsonOnlyPlan(unsafePlan, stats)).toThrow(/seuls win-history\.json et history-exclusions\.json/)

    const withoutWinHistory = diffStats(['history-exclusions.json'], { historyJsonMode: true })
    expect(() => buildUploadPlan(manifest({
      '.htaccess': 'htaccess', 'robots.txt': 'robots', 'sitemap.xml': 'sitemap',
      'history-exclusions.json': 'exclusions', 'win-history.json': 'history',
    }), { codeOnly: true, historyJsonMode: true, diffStats: withoutWinHistory })).toThrow(/exactement win-history\.json et history-exclusions\.json/)
  })

  it('(LOT 3 correctif) exclut en code-only les flux compacts et les variantes .br/.gz comme toute donnée', () => {
    const dataDerivativePaths = [
      'predictions.json.br', 'predictions.json.gz',
      'win-history.json.br', 'win-history.json.gz',
      'history-exclusions.json.br', 'history-exclusions.json.gz',
      'team-context.json.br', 'team-context.json.gz',
      'predictions-competitions.json.br', 'predictions-competitions.json.gz',
      'predictions-day-feed.json.br', 'predictions-day-feed.json.gz',
      'predictions-meta.json', 'predictions-competitions.json', 'predictions-day-feed.json',
    ]
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess', 'robots.txt': 'robots', 'sitemap.xml': 'sitemap', 'index.html': 'home',
      ...Object.fromEntries(dataDerivativePaths.map((name, index) => [name, `v-${index}`])),
    }), { codeOnly: true, diffStats: diffStats(dataDerivativePaths, { excluded: dataDerivativePaths }) })

    // Aucune donnée dérivée ne fuite dans un transfert code-only.
    expect(plan.uploadPaths).toEqual([])
    expect(plan.excludedDataPaths).toEqual([...dataDerivativePaths].sort())
    // Seuls les racines explicites (robots.txt, sitemap.xml, clé IndexNow) restent uploadées.
    const putTargets = plan.commands.filter(command => command.startsWith('put ')).map(command => command.match(/^put '([^']+)'/)?.[1])
    expect(putTargets.sort()).toEqual([...EXPLICIT_ROOTS].sort())
    for (const derivative of dataDerivativePaths) expect(putTargets).not.toContain(derivative)
  })

  it('(LOT 3 correctif) en history-json, les variantes .br/.gz des deux JSON voyagent avec leurs fichiers bruts', () => {
    const historyPaths = [
      'history-exclusions.json', 'history-exclusions.json.br', 'history-exclusions.json.gz',
      'win-history.json', 'win-history.json.br', 'win-history.json.gz',
    ]
    const excludedPaths = ['predictions.json', 'predictions.json.br', 'predictions-day-feed.json']
    const stats = diffStats([...historyPaths, ...excludedPaths], { historyJsonMode: true, excluded: excludedPaths })
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess', 'robots.txt': 'robots', 'sitemap.xml': 'sitemap',
      ...Object.fromEntries(historyPaths.map((name, index) => [name, `h-${index}`])),
      'predictions.json': 'predictions', 'predictions.json.br': 'predictions-br', 'predictions-day-feed.json': 'dayfeed',
    }), { codeOnly: true, historyJsonMode: true, diffStats: stats })

    expect([...plan.uploadPaths].sort()).toEqual([...historyPaths].sort())
    expect(plan.uploadPaths).toContain('win-history.json.br')
    expect(plan.uploadPaths).toContain('history-exclusions.json.gz')
    expect(plan.uploadPaths).not.toContain('predictions.json.br')
    expect(plan.uploadPaths).not.toContain('predictions-day-feed.json')
    expect(plan.commands).toContain("put 'win-history.json.br' -o './win-history.json.br'")
    expect(plan.commands).toContain("put 'history-exclusions.json.gz' -o './history-exclusions.json.gz'")
    expect(assertHistoryJsonOnlyPlan(plan, stats)).toBe(true)
  })

  it('(LOT 3 correctif) une variante d’un autre flux n’est jamais publiée en history-json (exclusion sûre)', () => {
    const historyPaths = ['history-exclusions.json', 'win-history.json']
    const leakAttempt = ['predictions.json.br']
    const stats = diffStats([...historyPaths, ...leakAttempt], { historyJsonMode: true, excluded: [] })
    const manifestFiles = { '.htaccess': 'htaccess', 'robots.txt': 'robots', 'sitemap.xml': 'sitemap' }
    for (const path of [...historyPaths, ...leakAttempt]) manifestFiles[path] = `x-${path}`
    const plan = buildUploadPlan(manifest(manifestFiles), { codeOnly: true, historyJsonMode: true, diffStats: stats })

    expect([...plan.uploadPaths].sort()).toEqual(['history-exclusions.json', 'win-history.json'])
    expect(plan.excludedDataPaths).toContain('predictions.json.br')
    expect(plan.commands).not.toContain("put 'predictions.json.br' -o './predictions.json.br'")
  })

  it('(LOT 3 correctif) refuse un plan history-json qui contiendrait une donnée dérivée non autorisée', () => {
    const historyPaths = ['history-exclusions.json', 'win-history.json']
    const stats = diffStats(historyPaths, { historyJsonMode: true, excluded: [] })
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess', 'robots.txt': 'robots', 'sitemap.xml': 'sitemap',
      'history-exclusions.json': 'exclusions', 'win-history.json': 'history',
    }), { codeOnly: true, historyJsonMode: true, diffStats: stats })
    const unsafePlan = {
      ...plan,
      uploadPaths: [...plan.uploadPaths, 'predictions-meta.json'],
      commands: [...plan.commands, "put 'predictions-meta.json' -o './predictions-meta.json'"],
      uploadFileCount: plan.uploadFileCount + 1,
      commandCount: plan.commandCount + 1,
    }
    expect(() => assertHistoryJsonOnlyPlan(unsafePlan, stats)).toThrow(/seuls win-history\.json et history-exclusions\.json/)
  })

  it('filters code-only data even if a malformed diff includes it, while retaining media and JSON-named app chunks', () => {
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess',
      'robots.txt': 'robots',
      'sitemap.xml': 'sitemap',
      'team-media/crest.jpg': 'media',
      '_next/static/chunks/app/predictions.json/route.js': 'chunk',
      'predictions.json': 'data',
      'predictions-archive/old.json': 'archive',
    }), { codeOnly: true, diffStats: diffStats(['team-media/crest.jpg', '_next/static/chunks/app/predictions.json/route.js', 'predictions.json', 'predictions-archive/old.json'], { excluded: ['predictions.json', 'predictions-archive/old.json'] }) })
    expect(plan.uploadPaths).toContain('team-media/crest.jpg')
    expect(plan.uploadPaths).toContain('_next/static/chunks/app/predictions.json/route.js')
    expect(plan.uploadPaths).not.toContain('predictions.json')
    expect(plan.uploadPaths).not.toContain('predictions-archive/old.json')
  })

  it('preserves dollar signs literally in valid Next.js App Router paths', () => {
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess',
      'robots.txt': 'robots',
      'sitemap.xml': 'sitemap',
      'ar/___next.$d$locale.__PAGE__.txt': 'next page marker',
    }), { codeOnly: false, diffStats: diffStats(['ar/___next.$d$locale.__PAGE__.txt'], { codeOnly: false }) })
    const script = plan.commands.join('\n')
    expect(script).toContain("put 'ar/___next.$d$locale.__PAGE__.txt' -o './ar/___next.$d$locale.__PAGE__.txt'")
    expect(plan.uploadPaths).toContain('ar/___next.$d$locale.__PAGE__.txt')
  })

  it('includes protected data in a full-mode differential script but keeps htaccess and roots separate', () => {
    const paths = ['predictions.json', 'predictions-archive/old.json']
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess',
      'robots.txt': 'robots',
      'sitemap.xml': 'sitemap',
      'predictions.json': 'data',
      'predictions-archive/old.json': 'archive',
    }), { codeOnly: false, diffStats: diffStats(paths, { codeOnly: false }) })
    expect(plan.uploadPaths).toContain('predictions.json')
    expect(plan.uploadPaths).toContain('predictions-archive/old.json')
    expect(plan.commands.join('\n')).not.toContain('.htaccess')
    expect(plan.commands.at(-2)).toContain('deploy-manifest.json')
    expect(plan.remoteManifestUpdated).toBe(true)
  })

  it('rejects missing/invalid diff inputs, unsafe paths, and missing explicit root files', () => {
    expect(() => buildUploadPlan({ files: {} }, { codeOnly: true })).toThrow(/vide/)
    const small = manifest({ '.htaccess': 'h', 'robots.txt': 'r', 'sitemap.xml': 's', 'index.html': 'home' })
    expect(() => buildUploadPlan(small, { codeOnly: true })).toThrow(/transfert intégral refusé/)
    expect(() => buildUploadPlan(small, { codeOnly: true, diffStats: diffStats(['../outside.js']) })).toThrow(/Chemin non relatif/)
    expect(() => buildUploadPlan(manifest({ '../outside.js': 'x', '.htaccess': 'h', 'robots.txt': 'r', 'sitemap.xml': 's' }), { codeOnly: true, diffStats: diffStats(['../outside.js']) })).toThrow(/Chemin non relatif/)
    expect(() => buildUploadPlan(manifest({ 'bad;bye': 'x', '.htaccess': 'h', 'robots.txt': 'r', 'sitemap.xml': 's' }), { codeOnly: true, diffStats: diffStats(['bad;bye']) })).toThrow(/Caractère de commande/)
    expect(() => buildUploadPlan(manifest({ 'index.html': 'x', '.htaccess': 'h', 'robots.txt': 'r' }), { codeOnly: true, diffStats: diffStats([]) })).toThrow(/sitemap.xml/)
  })

  it('records the exact diff paths and overall LFTP return code after success or failure', () => {
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess',
      'robots.txt': 'robots',
      'sitemap.xml': 'sitemap',
      'index.html': 'home',
      'unchanged.css': 'unchanged',
    }), { codeOnly: true, diffStats: diffStats(['index.html']) })
    expect(plan.uploadPaths).toEqual(['index.html'])
    const success = buildTransferReport(plan, 'STOR robots.txt', 0)
    expect(success.status).toBe('success')
    expect(success.ftpExitCode).toBe(0)
    expect(success.confirmedUploadedPaths).toEqual(['index.html', 'robots.txt', 'sitemap.xml', INDEXNOW_KEY_FILE])
    expect(success.observedTransferLogLines).toEqual(['STOR robots.txt'])
    expect(success.explicitRootFiles.map(file => file.result)).toEqual(['confirmed-by-command-exit', 'confirmed-by-command-exit', 'confirmed-by-command-exit'])
    expect(success.remoteManifestUpdated).toBe(false)

    const failure = buildTransferReport(plan, 'STOR robots.txt\n550 permission denied', 1)
    expect(failure.status).toBe('failed')
    expect(failure.confirmedUploadedPaths).toEqual([])
    expect(failure.explicitRootFiles.map(file => file.result)).toEqual(['not-confirmed', 'not-confirmed', 'not-confirmed'])
  })

  it('accepts rendered documents marked as code-only exclusions without crashing (régression 200.html)', () => {
    // Les shells MelBet sont explicitement autorisés en code-only ;
    // seuls le fallback générique et le JSON restent des exclusions data.
    const excluded = [
      '200.html',
      'predictions.json',
    ]
    const plan = buildUploadPlan(manifest({
      '.htaccess': 'htaccess',
      'robots.txt': 'robots',
      'sitemap.xml': 'sitemap',
      '200.html': 'fallback',
      'ar/code-promo-melbet.html': 'melbet-ar',
      'ar/code-promo-melbet.txt': 'melbet-ar-rsc',
      'predictions.json': 'predictions',
      '_next/static/chunks/app/[locale]/code-promo-melbet/page-abc.js': 'chunk',
    }), { codeOnly: true, diffStats: diffStats(['_next/static/chunks/app/[locale]/code-promo-melbet/page-abc.js'], { excluded }) })

    expect(plan.uploadPaths).toEqual(['_next/static/chunks/app/[locale]/code-promo-melbet/page-abc.js'])
    expect(plan.excludedDataPaths).toEqual(excluded.slice().sort())
    expect(plan.commands.join('\n')).not.toContain('200.html')
    expect(plan.commands.join('\n')).not.toContain('code-promo-melbet.html')
    expect(plan.commands.join('\n')).toContain("put '_next/static/chunks/app/[locale]/code-promo-melbet/page-abc.js'")
    expect(plan.remoteManifestUpdated).toBe(false)
  })

  it('uploads refreshed localized promo shells and preserves remaining protected promos', () => {
    const protectedPaths = [
      'linebet-promo-code.html',
    ]
    const allowedPaths = [
      'ar/bonus-888starz-btts221.txt',
      'ar/code-promo-1xbet.html',
      'ar/code-promo-1xbet/__next._full.txt',
      'en/bonus-888starz.html',
      'en/code-promo-linebet-senegal.html',
      'en/code-promo-linebet-senegal.txt',
      '_next/static/chunks/app/[locale]/code-promo-linebet-senegal/page-abc.js',
    ]
    const paths = ['.htaccess', 'robots.txt', 'sitemap.xml', ...protectedPaths, ...allowedPaths]
    const input = manifest(Object.fromEntries(paths.map((name, index) => [name, `hash-${index}`])))
    const plan = buildUploadPlan(input, { codeOnly: false, diffStats: diffStats(paths, { codeOnly: false }) })

    expect(plan.uploadPaths).toEqual([
      '_next/static/chunks/app/[locale]/code-promo-linebet-senegal/page-abc.js',
      'ar/bonus-888starz-btts221.txt',
      'ar/code-promo-1xbet/__next._full.txt',
      'en/code-promo-linebet-senegal.txt',
      'ar/code-promo-1xbet.html',
      'en/bonus-888starz.html',
      'en/code-promo-linebet-senegal.html',
    ])
    expect(plan.excludedProtectedPaths.slice().sort()).toEqual(['.htaccess', ...protectedPaths].sort())
    expect(plan.commands.join('\n')).toContain('ar/code-promo-1xbet.html')
    expect(plan.commands.join('\n')).toContain('en/bonus-888starz.html')
    expect(plan.commands.join('\n')).toContain('ar/bonus-888starz-btts221.txt')
    expect(plan.commands.join('\n')).not.toContain('linebet-promo-code')
    expect(plan.uploadPaths).toContain('ar/code-promo-1xbet.html')
    expect(plan.uploadPaths).toContain('ar/code-promo-1xbet/__next._full.txt')
    expect(plan.uploadPaths).toContain('en/bonus-888starz.html')
    expect(plan.uploadPaths).toContain('en/code-promo-linebet-senegal.html')
    expect(plan.uploadPaths).toContain('en/code-promo-linebet-senegal.txt')
    expect(plan.uploadPaths).toContain('_next/static/chunks/app/[locale]/code-promo-linebet-senegal/page-abc.js')
  })

})
