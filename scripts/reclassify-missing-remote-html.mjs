#!/usr/bin/env node
/**
 * Reclasse les pages HTML « modifiées » mais absentes du serveur FTP.
 *
 * Contexte (2026-12-29) : le manifeste distant listait des fiches match
 * (ex. match/celta-vigo-vs-deportivo-2027-01-03.html) qui répondaient 404
 * en production. Le diff les classait en changedPaths, puis l'étape de
 * sauvegarde rollback du workflow faisait un `get` FTP sur ces fichiers
 * inexistants avec fail-exit : tout le déploiement complet échouait avant
 * le moindre transfert, et les pages match du jour restaient en 404.
 *
 * Le préflight télécharge donc chaque HTML modifié en mode tolérant
 * (out/rollback-presence-check.lftp, généré par prepare-ftp-deploy-plan).
 * Ici, un HTML dont la sauvegarde est absente ou vide est déplacé de
 * changedPaths vers missingOnRemote : il reste dans le transfert (put),
 * mais le rollback le traitera comme un nouveau fichier (rm) au lieu de
 * tenter de restaurer une sauvegarde impossible.
 *
 * Garde de sécurité : si une part anormale des sauvegardes échoue
 * (anti-flood LWS probable plutôt que fichiers réellement absents), on
 * refuse de reclasser en masse et le déploiement s'arrête avant transfert,
 * production intacte, plutôt que de risquer un rollback destructeur.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const MAX_MISSING_HTML = 20
export const MAX_MISSING_HTML_RATIO = 0.25

export function reclassifyMissingRemoteHtml(stats, isPresent) {
  if (!stats || typeof stats !== 'object') throw new Error('Stats de diff invalides')
  for (const field of ['changedPaths', 'missingOnRemote']) {
    if (!Array.isArray(stats[field])) throw new Error(`Stats de diff invalides: ${field} doit être un tableau`)
  }
  const changedHtml = stats.changedPaths.filter((rel) => /\.html$/i.test(rel))
  const missing = changedHtml.filter((rel) => !isPresent(rel))
  if (missing.length > MAX_MISSING_HTML && missing.length > changedHtml.length * MAX_MISSING_HTML_RATIO) {
    throw new Error(
      `${missing.length}/${changedHtml.length} sauvegardes HTML absentes ou vides: ` +
        'part anormale, anti-flood FTP probable; refus de reclasser en masse, arrêt avant transfert.',
    )
  }
  if (!missing.length) return { stats, missing }
  const missingSet = new Set(missing)
  const next = {
    ...stats,
    changedPaths: stats.changedPaths.filter((rel) => !missingSet.has(rel)),
    missingOnRemote: [...stats.missingOnRemote, ...missing],
  }
  next.changedPathCount = next.changedPaths.length
  next.missingOnRemoteCount = next.missingOnRemote.length
  return { stats: next, missing }
}

function readArgs(argv) {
  const args = Object.fromEntries(
    argv.map((arg) => {
      const index = arg.indexOf('=')
      return index < 0 ? [arg.replace(/^--/, ''), 'true'] : [arg.slice(2, index), arg.slice(index + 1)]
    }),
  )
  for (const name of ['stats', 'plan', 'backup-dir']) {
    if (!args[name]) throw new Error(`Argument requis : --${name}=...`)
  }
  return args
}

function main() {
  const args = readArgs(process.argv.slice(2))
  const statsPath = path.resolve(args.stats)
  const planPath = path.resolve(args.plan)
  const backupDir = path.resolve(args['backup-dir'])
  const stats = JSON.parse(fs.readFileSync(statsPath, 'utf8'))
  const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'))
  if (!Array.isArray(plan.checkedHtml)) throw new Error('Plan de présence invalide: checkedHtml absent')
  const checked = new Set(plan.checkedHtml)
  const isPresent = (rel) => {
    if (!checked.has(rel)) return true
    try {
      return fs.statSync(path.join(backupDir, rel)).size > 0
    } catch {
      return false
    }
  }
  const { stats: next, missing } = reclassifyMissingRemoteHtml(stats, isPresent)
  if (missing.length) {
    fs.writeFileSync(statsPath, `${JSON.stringify(next, null, 2)}\n`)
    console.log(
      `[rollback-presence] ${missing.length} page(s) HTML absente(s) du serveur reclassée(s) en missingOnRemote: ${missing.join(', ')}`,
    )
  } else {
    console.log(`[rollback-presence] ${plan.checkedHtml.length} page(s) HTML modifiée(s) présente(s) sur le serveur; aucune reclassification.`)
  }
}

const directPath = process.argv[1] ? path.resolve(process.argv[1]) : ''
if (directPath === fileURLToPath(import.meta.url)) {
  try {
    main()
  } catch (error) {
    console.error(`[rollback-presence] Refus : ${error instanceof Error ? error.message : String(error)}`)
    process.exitCode = 1
  }
}
