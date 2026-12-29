#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { isProtectedPromoPath } from './protected-promo-routes.mjs'

const ALWAYS_EXCLUDED_FILES = new Set([
  '.htaccess',
  'robots.txt',
  'sitemap.xml',
  'ba48253f4d8544b3a93cc49a1498381a.txt',
  'deploy-manifest.json',
  'deploy-manifest.prev.json',
  'deploy-list.txt',
  'deploy-diff-stats.json',
  'deploy-upload-rx.txt',
  'deploy-upload-commands.lftp',
  'deploy-upload-plan.json',
  'deploy-transfer.log',
  'deploy-transfer-report.json',
  'match-only-inventory.tsv',
  'remote-inventory.txt',
  'remote-inventory.tsv',
  'remote-inventory-failures.json',
  'remote-inventory-summary.json',
  'remote-inventory.err',
  'stale-match-pages.json',
  'orphan-review.json',
  'stale-match-delete.lftp',
  'sitemap-match-filter.json',
  'ftp-action-state-report.json',
  'ar-match-remote-file-list.txt',
  'ar-match-popup-cleanup-plan.json',
  'ar-match-popup-cleanup.lftp',
  'ar-match-presence-check.lftp',
  'ar-match-presence-check.log',
  'ar-match-post-cleanup-check.lftp',
  'ar-match-post-cleanup-check.log',
  'ar-match-after-cleanup.txt',
  'ar-match-live-check.json',
  'ar-match-live-check-before-cleanup.json',
  'ar-match-live-check-after-cleanup.json',
])
const ALWAYS_EXCLUDED_DIRS = new Set(['predeploy-backups', 'ftp-diag'])
const CODE_ONLY_DATA_FILES = new Set([
  'predictions.json',
  'win-history.json',
  'history-exclusions.json',
  'transfers.json',
  'vip-combos.json',
  'team-context.json',
  // (LOT 3 correctif) flux compacts dérivés du flux source — des données au
  // même titre que predictions.json : exclus en code-only, publiés en mode complet.
  'predictions-meta.json',
  'predictions-competitions.json',
  'predictions-day-feed.json',
  // (LOT 3 correctif) variantes précompressées (.br/.gz) — elles voyagent
  // toujours AVEC leur fichier brut (mode complet) ou restent exclues avec lui
  // (code-only). Sans cette règle, un déploiement code-only pouvait publier
  // une variante .br nouvelle alors que le .json distant restait ancien
  // (flux compact obsolète servi aux navigateurs acceptant brotli).
  'predictions.json.br', 'predictions.json.gz',
  'win-history.json.br', 'win-history.json.gz',
  'history-exclusions.json.br', 'history-exclusions.json.gz',
  'transfers.json.br', 'transfers.json.gz',
  'vip-combos.json.br', 'vip-combos.json.gz',
  'team-context.json.br', 'team-context.json.gz',
  'predictions-meta.json.br', 'predictions-meta.json.gz',
  'predictions-competitions.json.br', 'predictions-competitions.json.gz',
  'predictions-day-feed.json.br', 'predictions-day-feed.json.gz',
])
const CODE_ONLY_DATA_DIRS = ['predictions-archive/']
const CODE_ONLY_RENDERED_PAGE_PREFIXES = [
  'ai-correct-score-predictions',
  'en/ai-correct-score-predictions',
  'vip',
  'en/vip',
  'ar/vip',
  // Pages promotionnelles ciblées : le code-only doit publier leurs shells HTML/RSC
  // avec les chunks, sans ouvrir la publication des autres pages rendues.
  'code-promo-1xbet',
  'en/code-promo-1xbet',
  'ar/code-promo-1xbet',
  'code-promo-linebet',
  'en/code-promo-linebet',
  'ar/code-promo-linebet',
  'code-promo-linebet-senegal',
  'en/code-promo-linebet-senegal',
  'linebet-promo-code',
  // Pages match FR/EN : l'accueil code-only lie les fiches du jour, elles
  // doivent être publiées avec lui sinon elles répondent 404 en production.
  // Aucune fiche AR statique n'existe (popup), donc pas de préfixe ar/match.
  'match',
  'en/match',
]
// (LOT 3 correctif) les variantes précompressées des deux JSON ciblés voyagent
// avec eux en mode [history-json] : sinon un win-history.json nouveau serait
// publié avec un win-history.json.br distant ancien (flux obsolète en brotli).
const HISTORY_JSON_ONLY_FILES = new Set([
  'win-history.json', 'history-exclusions.json',
  'win-history.json.br', 'win-history.json.gz',
  'history-exclusions.json.br', 'history-exclusions.json.gz',
])
const REQUIRED_HISTORY_JSON_PATHS = ['history-exclusions.json', 'win-history.json']
// Variantes précompressées autorisées en accompagnement des deux JSON requis
// (présentes uniquement si le fichier brut ≥ 1 Ko — cf. precompress-public-json.mjs).
const ALLOWED_HISTORY_JSON_VARIANTS = [
  'history-exclusions.json.br', 'history-exclusions.json.gz',
  'win-history.json.br', 'win-history.json.gz',
]
const EXPLICIT_ROOT_UPLOADS = ['robots.txt', 'sitemap.xml', 'ba48253f4d8544b3a93cc49a1498381a.txt']
const REQUIRED_ROOT_FILES = ['.htaccess', ...EXPLICIT_ROOT_UPLOADS]

function validateRelativePath(value) {
  if (typeof value !== 'string' || !value || value.includes('\0') || /[\r\n]/.test(value) || value.includes('\\')) {
    throw new Error(`Chemin local invalide dans le manifeste/diff: ${String(value)}`)
  }
  if (value.startsWith('/') || path.posix.normalize(value) !== value || value.split('/').some(part => part === '' || part === '.' || part === '..')) {
    throw new Error(`Chemin non relatif ou non canonique dans le manifeste/diff: ${value}`)
  }
  // LFTP executes a command file; reject syntax-breaking characters rather than
  // constructing ambiguous escapes from a remote-controlled path.
  if (/['";`]/.test(value)) throw new Error(`Caractère de commande LFTP interdit dans le chemin: ${value}`)
  return value
}

function quoteLftp(value) {
  // LFTP single quotes preserve Next.js paths containing literal dollar signs.
  return `'${value}'`
}

function isInternalPath(rel) {
  if (ALWAYS_EXCLUDED_FILES.has(rel)) return true
  return ALWAYS_EXCLUDED_DIRS.has(rel.split('/')[0])
}

function isCodeOnlyRenderedPage(rel) {
  return CODE_ONLY_RENDERED_PAGE_PREFIXES.some(prefix =>
    rel === `${prefix}.html` || rel === `${prefix}.txt` || rel.startsWith(`${prefix}/`),
  )
}

function isCodeOnlyDataPath(rel, { historyJsonMode = false, includeRenderedPages = false } = {}) {
  // Exception site-wide CSS: publier les shells HTML/RSC différentiels, mais
  // continuer d'exclure toutes les données JSON et les archives.
  const isRenderedDocument = /\.html$/i.test(rel) || (/\.txt$/i.test(rel) && rel !== 'robots.txt')
  const isAllowedHomeShell = ['index.html','index.txt','en.html','en.txt','ar.html','ar.txt'].includes(rel) && !historyJsonMode
  const excludeRenderedDocument = isRenderedDocument && !includeRenderedPages && !isCodeOnlyRenderedPage(rel) && !isAllowedHomeShell
  return excludeRenderedDocument || CODE_ONLY_DATA_FILES.has(rel) || CODE_ONLY_DATA_DIRS.some(prefix => rel.startsWith(prefix))
}

function getDifferentialPaths(diffStats, { codeOnly, historyJsonMode, includeRenderedPages }) {
  if (!diffStats || typeof diffStats !== 'object' || diffStats.schemaVersion !== 2) {
    throw new Error('Diff absent/invalide: un deploy-diff-stats.json v2 obligatoire est requis; transfert intégral refusé')
  }
  if (diffStats.codeOnlyMode !== codeOnly || diffStats.remoteManifestMustNotBePublished !== codeOnly) {
    throw new Error('Mode du diff incompatible avec le mode de déploiement demandé')
  }
  if ((diffStats.historyJsonMode ?? false) !== historyJsonMode || (historyJsonMode && !codeOnly)) {
    throw new Error('Mode history-json incompatible avec le mode code-only demandé')
  }
  if (diffStats.includeRenderedPages !== includeRenderedPages || (includeRenderedPages && (!codeOnly || historyJsonMode))) {
    throw new Error('Mode de publication des shells HTML incompatible avec le mode code-only demandé')
  }
  for (const field of ['newPaths', 'changedPaths', 'missingOnRemote', 'codeOnlyExcludedPaths']) {
    if (!Array.isArray(diffStats[field])) throw new Error(`Diff v2 invalide: ${field} doit être un tableau`)
  }
  if (historyJsonMode && diffStats.codeOnlyExcludedPaths.some(path => HISTORY_JSON_ONLY_FILES.has(path))) {
    throw new Error('Le diff exclut un JSON historique requis par le mode ciblé')
  }
  const paths = [...diffStats.newPaths, ...diffStats.changedPaths, ...diffStats.missingOnRemote]
  if (new Set(paths).size !== paths.length) throw new Error('Diff v2 invalide: doublon entre les listes de chemins')
  if (!codeOnly && diffStats.codeOnlyExcludedPaths.length) throw new Error('Diff complet invalide: présence de fichiers data exclus en mode non-code-only')
  return { paths, codeOnlyExcludedPaths: diffStats.codeOnlyExcludedPaths }
}

function buildLftpCommands(uploadPaths, { explicitRootFiles, codeOnly }) {
  const parentDirectories = [...new Set(uploadPaths.map(rel => path.posix.dirname(rel)).filter(dir => dir !== '.'))]
    .sort((a, b) => {
      const depth = a.split('/').length - b.split('/').length
      return depth || a.localeCompare(b)
    })
  const commands = [
    '# Generated from the validated differential deploy manifest. No mirror/delete command.',
    'set ssl:verify no',
    'set cmd:fail-exit yes',
    'set net:timeout 60',
    'set net:max-retries 5',
    'lcd out',
  ]
  // -f suppresses the expected "already exists" response. A missing/unwritable
  // directory is still caught by the following exact put into that directory.
  for (const dir of parentDirectories) commands.push(`mkdir -pf ${quoteLftp(dir)}`)
  for (const rel of uploadPaths) commands.push(`put ${quoteLftp(rel)} -o ${quoteLftp(`./${rel}`)}`)

  // Root files are separate explicit uploads and deliberately occur after the
  // differential code/assets. .htaccess is never in this script.
  for (const file of explicitRootFiles) {
    commands.push(`put ${quoteLftp(file.path)} -o ${quoteLftp(`./${file.path}`)}`)
  }
  if (!codeOnly) commands.push(`put ${quoteLftp('deploy-manifest.json')} -o ${quoteLftp('./deploy-manifest.json')}`)
  commands.push('bye')
  return commands
}

/**
 * @param {object} manifest
 * @param {{ codeOnly?: boolean, historyJsonMode?: boolean, includeRenderedPages?: boolean, diffStats?: any }} options
 */
export function buildUploadPlan(manifest, { codeOnly = false, historyJsonMode = false, includeRenderedPages = false, diffStats } = {}) {
  if (includeRenderedPages && (!codeOnly || historyJsonMode)) throw new Error('includeRenderedPages exige code-only normal et ne peut pas être combiné avec history-json-only')
  if (!manifest || typeof manifest !== 'object' || !manifest.files || typeof manifest.files !== 'object' || Array.isArray(manifest.files)) {
    throw new Error('Manifeste local invalide: files doit être un objet')
  }
  const entries = Object.entries(manifest.files)
  if (!entries.length) throw new Error('Manifeste local vide: refus de créer une allowlist de transfert')
  const { paths: differentialPaths, codeOnlyExcludedPaths: statsExcludedDataPaths } = getDifferentialPaths(diffStats, { codeOnly, historyJsonMode, includeRenderedPages })

  const fileMeta = new Map()
  for (const [rawPath, meta] of entries) {
    const rel = validateRelativePath(rawPath)
    if (!meta || typeof meta.hash !== 'string' || !meta.hash || typeof meta.size !== 'number' || !Number.isFinite(meta.size) || meta.size < 0) {
      throw new Error(`Métadonnées invalides dans le manifeste pour ${rel}`)
    }
    if (fileMeta.has(rel)) throw new Error(`Chemin dupliqué dans le manifeste: ${rel}`)
    fileMeta.set(rel, meta)
  }
  for (const rel of REQUIRED_ROOT_FILES) {
    const meta = fileMeta.get(rel)
    if (!meta || meta.size <= 0) throw new Error(`Fichier racine protégé absent ou vide du manifeste: ${rel}`)
  }

  const excludedDataSet = new Set()
  for (const rawPath of statsExcludedDataPaths) {
    const rel = validateRelativePath(rawPath)
    if (!fileMeta.has(rel) || !isCodeOnlyDataPath(rel, { historyJsonMode, includeRenderedPages })) throw new Error(`Le diff marque un chemin data exclu invalide: ${rel}`)
    excludedDataSet.add(rel)
  }

  const uploadPaths = []
  const excludedDataPaths = []
  const excludedInternalPaths = []
  const excludedProtectedPaths = []
  for (const rawPath of differentialPaths) {
    const rel = validateRelativePath(rawPath)
    if (!fileMeta.has(rel)) throw new Error(`Le diff référence un fichier absent du manifeste courant: ${rel}`)
    if (rel === '.htaccess' || isProtectedPromoPath(rel)) {
      excludedProtectedPaths.push(rel)
      continue
    }
    if (EXPLICIT_ROOT_UPLOADS.includes(rel)) continue
    if (isInternalPath(rel)) {
      excludedInternalPaths.push(rel)
      continue
    }
    if (codeOnly && isCodeOnlyDataPath(rel, { historyJsonMode, includeRenderedPages }) && !(historyJsonMode && HISTORY_JSON_ONLY_FILES.has(rel))) {
      excludedDataSet.add(rel)
      continue
    }
    uploadPaths.push(rel)
  }
  // Publish every non-HTML dependency before replacing any HTML shell.
  // This prevents a new page from referencing chunks/media that are still in
  // the FTP queue while the old HTML remains live.
  const uniqueUploadPaths = [...new Set(uploadPaths)].sort((a, b) => {
    const aIsHtml = /\.html$/i.test(a)
    const bIsHtml = /\.html$/i.test(b)
    if (aIsHtml !== bIsHtml) return aIsHtml ? 1 : -1
    return a.localeCompare(b)
  })
  if (uniqueUploadPaths.length !== uploadPaths.length) throw new Error('Diff invalide: chemins d’upload dupliqués')
  if (historyJsonMode) {
    // (LOT 3 correctif) les deux JSON bruts sont requis ; seules leurs variantes
    // précompressées .br/.gz peuvent les accompagner — aucune autre donnée.
    const dataUploadPaths = uniqueUploadPaths.filter(isCodeOnlyDataPath).sort()
    const allowedDataPaths = [...REQUIRED_HISTORY_JSON_PATHS, ...ALLOWED_HISTORY_JSON_VARIANTS].sort()
    const unexpectedDataPaths = dataUploadPaths.filter(p => !allowedDataPaths.includes(p))
    if (unexpectedDataPaths.length) {
      throw new Error(`Mode history-json refusé: seuls win-history.json et history-exclusions.json (+ variantes .br/.gz) sont autorisés parmi les données — non autorisés: ${unexpectedDataPaths.join(', ')}`)
    }
    const missingRequired = REQUIRED_HISTORY_JSON_PATHS.filter(p => !dataUploadPaths.includes(p))
    if (missingRequired.length) {
      throw new Error(`Mode history-json refusé: l'allowlist doit contenir exactement win-history.json et history-exclusions.json (plus leurs variantes) parmi les données — manquants: ${missingRequired.join(', ')}`)
    }
  }
  for (const rel of excludedDataSet) excludedDataPaths.push(rel)
  excludedDataPaths.sort()

  const uploadBytes = uniqueUploadPaths.reduce((sum, rel) => sum + fileMeta.get(rel).size, 0)
  const explicitRootFiles = EXPLICIT_ROOT_UPLOADS.map(rel => ({ path: rel, ...fileMeta.get(rel) })) // site-wide aussi : sitemap/robots publies, sinon verify-live rejette l'ancien sitemap et rollback
  const protectedRootFiles = REQUIRED_ROOT_FILES.map(rel => ({ path: rel, ...fileMeta.get(rel) }))
  const commands = buildLftpCommands(uniqueUploadPaths, { explicitRootFiles, codeOnly })

  const plan = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    codeOnly,
    historyJsonMode,
    includeRenderedPages,
    manifestFileCount: fileMeta.size,
    diffFileCount: differentialPaths.length,
    uploadFileCount: uniqueUploadPaths.length,
    uploadBytes,
    commandCount: commands.length,
    uploadPaths: uniqueUploadPaths,
    commands,
    excludedDataPaths,
    excludedInternalPaths: [...new Set(excludedInternalPaths)].sort(),
    excludedProtectedPaths: [...new Set(excludedProtectedPaths)].sort(),
    explicitRootFiles,
    protectedRootFiles,
    remoteManifestUpdated: !codeOnly,
    policy: 'Transfert strictement différentiel par commandes LFTP put exactes issues du diff v2 validé contre le manifeste distant complet, une commande par fichier. Les dépendances non-HTML (chunks, médias, données) sont envoyées avant les shells HTML; robots.txt et sitemap.xml suivent, puis .htaccess est publié séparément après succès. Aucun mirror/delete. En code-only, les données et archives sont exclues; le mode site-wide-cards autorise les shells HTML/RSC différentiels avec leurs assets, jamais les JSON/archives; le manifeste distant n’est pas remplacé.',
  }
  if (historyJsonMode) assertHistoryJsonOnlyPlan(plan, diffStats)
  return plan
}

export function assertHistoryJsonOnlyPlan(plan, diffStats) {
  if (!plan || plan.codeOnly !== true || plan.historyJsonMode !== true || plan.includeRenderedPages !== false || plan.remoteManifestUpdated !== false) {
    throw new Error('Plan history-json invalide: il doit rester code-only et ne pas publier le manifeste distant')
  }
  if (!diffStats || diffStats.codeOnlyMode !== true || diffStats.historyJsonMode !== true || diffStats.includeRenderedPages !== false || diffStats.remoteManifestMustNotBePublished !== true || plan.diffFileCount !== diffStats.changedCount) {
    throw new Error('Plan history-json invalide: modes ou compteurs diff incohérents')
  }
  if (!Array.isArray(plan.uploadPaths) || !Array.isArray(plan.commands) || new Set(plan.uploadPaths).size !== plan.uploadPaths.length || plan.uploadFileCount !== plan.uploadPaths.length || plan.commandCount !== plan.commands.length) {
    throw new Error('Plan history-json invalide: chemins/commandes absents, dupliqués ou mal comptés')
  }
  const dataUploadPaths = plan.uploadPaths.filter(isCodeOnlyDataPath).sort()
  const allowedDataPaths = [...REQUIRED_HISTORY_JSON_PATHS, ...ALLOWED_HISTORY_JSON_VARIANTS].sort()
  const unexpectedDataPaths = dataUploadPaths.filter(p => !allowedDataPaths.includes(p))
  if (unexpectedDataPaths.length) {
    throw new Error(`Plan history-json invalide: seuls win-history.json et history-exclusions.json (+ variantes .br/.gz) sont autorisés parmi les données — non autorisés: ${unexpectedDataPaths.join(', ')}`)
  }
  const missingRequired = REQUIRED_HISTORY_JSON_PATHS.filter(p => !dataUploadPaths.includes(p))
  if (missingRequired.length) {
    throw new Error(`Plan history-json invalide: seuls win-history.json et history-exclusions.json sont autorisés parmi les données — et ils sont requis (manquants: ${missingRequired.join(', ')})`)
  }
  if (diffStats.codeOnlyExcludedPaths.some(path => HISTORY_JSON_ONLY_FILES.has(path))) {
    throw new Error('Plan history-json invalide: un JSON requis figure encore parmi les exclusions')
  }
  const protectedPutCommands = (Array.isArray(plan.commands) ? plan.commands : []).flatMap(command => {
    const match = command.match(/^put '([^']+)' -o '([^']+)'$/)
    // Les racines explicites (robots.txt, sitemap.xml, clé IndexNow) sont des
    // uploads délibérés séparés, pas des données du diff; la clé IndexNow est
    // classée .txt par la définition alignée mais reste toujours autorisée.
    if (!match || !isCodeOnlyDataPath(match[1], { historyJsonMode: true }) || EXPLICIT_ROOT_UPLOADS.includes(match[1])) return []
    return [{ source: match[1], destination: match[2] }]
  }).sort((a, b) => a.source.localeCompare(b.source))
  // (LOT 3 correctif) les commandes data attendues = exactement les chemins
  // data réellement présents dans le plan (bruts requis + variantes autorisées).
  const expectedCommands = dataUploadPaths.map(path => ({ source: path, destination: `./${path}` }))
  if (JSON.stringify(protectedPutCommands) !== JSON.stringify(expectedCommands)) {
    throw new Error('Plan history-json invalide: les commandes LFTP data ne correspondent pas exactement aux deux chemins autorisés')
  }
  for (const path of REQUIRED_HISTORY_JSON_PATHS) {
    const exactCommand = `put '${path}' -o './${path}'`
    if (plan.commands.filter(command => command === exactCommand).length !== 1) {
      throw new Error(`Plan history-json invalide: commande LFTP absente ou dupliquée pour ${path}`)
    }
  }
  return true
}

export function buildTransferReport(plan, logText, ftpExitCode) {
  if (!plan || !Array.isArray(plan.uploadPaths) || !Array.isArray(plan.explicitRootFiles)) {
    throw new Error('Plan d’upload invalide pour le rapport de transfert')
  }
  if (!Number.isInteger(ftpExitCode) || ftpExitCode < 0) throw new Error('Code de retour FTP invalide')
  const observedLines = logText.split(/\r?\n/).filter(line => /\b(?:put|STOR|Transferring file|Overwriting old file)\b/i.test(line))
  const confirmedPaths = ftpExitCode === 0
    ? [...plan.uploadPaths, ...plan.explicitRootFiles.map(file => file.path), ...(plan.remoteManifestUpdated ? ['deploy-manifest.json'] : [])]
    : []
  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    codeOnly: plan.codeOnly,
    historyJsonMode: plan.historyJsonMode === true,
    status: ftpExitCode === 0 ? 'success' : 'failed',
    ftpExitCode,
    diffFileCount: plan.diffFileCount,
    plannedFileCount: plan.uploadFileCount,
    plannedBytes: plan.uploadBytes,
    lftpCommandCount: plan.commandCount,
    confirmedUploadedPaths: confirmedPaths,
    observedTransferLogLines: observedLines,
    explicitRootFiles: plan.explicitRootFiles.map(file => ({
      path: file.path,
      sha256: file.hash,
      size: file.size,
      result: ftpExitCode === 0 ? 'confirmed-by-command-exit' : 'not-confirmed',
    })),
    remoteManifestUpdated: plan.remoteManifestUpdated && ftpExitCode === 0,
    note: 'Un code de retour nul avec cmd:fail-exit yes confirme que toutes les commandes put exactes du diff validé ont réussi; en cas d’échec, aucun chemin n’est déclaré confirmé.',
  }
}

function readArgs(argv) {
  return Object.fromEntries(argv.map(arg => {
    const index = arg.indexOf('=')
    return index < 0 ? [arg.replace(/^--/, ''), 'true'] : [arg.slice(2, index), arg.slice(index + 1)]
  }))
}

function runCli() {
  const [command, ...rawArgs] = process.argv.slice(2)
  const args = readArgs(rawArgs)
  if (command === 'plan') {
    if (!args.manifest || !args['diff-stats'] || !args['script-file'] || !args.plan) {
      throw new Error('Usage: plan --manifest=... --diff-stats=... --script-file=... --plan=... [--code-only=true] [--history-json-only=true] [--include-rendered-pages=true]')
    }
    const manifest = JSON.parse(fs.readFileSync(args.manifest, 'utf8'))
    const diffStats = JSON.parse(fs.readFileSync(args['diff-stats'], 'utf8'))
    const plan = buildUploadPlan(manifest, {
      codeOnly: args['code-only'] === 'true',
      historyJsonMode: args['history-json-only'] === 'true',
      includeRenderedPages: args['include-rendered-pages'] === 'true',
      diffStats,
    })
    fs.mkdirSync(path.dirname(path.resolve(args['script-file'])), { recursive: true })
    fs.mkdirSync(path.dirname(path.resolve(args.plan)), { recursive: true })
    fs.writeFileSync(args['script-file'], `${plan.commands.join('\n')}\n`)
    fs.writeFileSync(args.plan, `${JSON.stringify(plan, null, 2)}\n`)
    console.log(`[ftp-allowlist] codeOnly=${plan.codeOnly}; historyJsonMode=${plan.historyJsonMode}; renderedPages=${plan.includeRenderedPages}; diff=${plan.diffFileCount}; files=${plan.uploadFileCount}; commands=${plan.commandCount}; bytes=${plan.uploadBytes}; dataExcluded=${plan.excludedDataPaths.length}; roots=${EXPLICIT_ROOT_UPLOADS.join(',')}`)
    return
  }
  if (command === 'report') {
    if (!args.plan || !args.log || !args.output || args['ftp-exit-code'] === undefined) throw new Error('Usage: report --plan=... --log=... --ftp-exit-code=N --output=...')
    const plan = JSON.parse(fs.readFileSync(args.plan, 'utf8'))
    const report = buildTransferReport(plan, fs.readFileSync(args.log, 'utf8'), Number(args['ftp-exit-code']))
    fs.mkdirSync(path.dirname(path.resolve(args.output)), { recursive: true })
    fs.writeFileSync(args.output, `${JSON.stringify(report, null, 2)}\n`)
    console.log(`[ftp-transfer-report] status=${report.status}; confirmed=${report.confirmedUploadedPaths.length}; exit=${report.ftpExitCode}`)
    return
  }
  throw new Error('Commande requise: plan ou report')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    runCli()
  } catch (error) {
    console.error(`[ftp-allowlist] Refus: ${error instanceof Error ? error.message : String(error)}`)
    process.exitCode = 1
  }
}
