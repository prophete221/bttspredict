#!/usr/bin/env node
// ═════════════════════════════════════════════════════════════════════════════
// LOT 2 (M2.3) — Inventaire LECTURE SEULE des répertoires match résiduels FTP
// ═════════════════════════════════════════════════════════════════════════════
// Contexte : le déploiement FTP différentiel retire les index.html expirés mais
// laisse les répertoires /match/<slug>/ et /en/match/<slug>/ sur le serveur.
// Avec Options -Indexes, ces répertoires sans index.html répondaient 403.
//
// Ce script ne modifie RIEN : il liste les répertoires match sans index.html
// et écrit un CSV d'inventaire horodaté dans reports/glm-audit/. La suppression
// éventuelle (opération S1) reste une action serveur séparée, listée ici et
// soumise à autorisation explicite — JAMAIS un rm récursif non listé, jamais un
// répertoire contenant un index.html, jamais /predictions-archive/, les
// données, les historiques ou les archives.
//
// Usage (exécuté uniquement par l'opérateur, hors CI) :
//   FTP_HOST=ftp.example.com FTP_USER=... FTP_PASS=... node scripts/inventory-ftp-residual-dirs.mjs
//
// Sortie : reports/glm-audit/FTP_RESIDUAL_MATCH_DIRS_<date>.csv
// Colonnes : type;path;reason  (type: residual_dir_without_index | dir_with_index | other_file)

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPORT_DIR = path.join(__dirname, '..', 'reports', 'glm-audit')

function readEnv(name) {
  const value = process.env[name]
  if (!value) {
    console.error(`Variable d'environnement manquante : ${name}`)
    process.exit(1)
  }
  return value
}

async function main() {
  const host = readEnv('FTP_HOST')
  const user = readEnv('FTP_USER')
  const password = readEnv('FTP_PASS')

  // Client FTP natif Node (sans dépendance externe nouvelle) : basic-ftp n'est
  // pas installée ; on utilise ftp, sinon on s'appuie sur lftp/curl si présent.
  let listRemote
  try {
    const { Client } = await import('basic-ftp')
    listRemote = async (remoteRoot) => {
      const client = new Client()
      const entries = []
      client.ftp.verbose = false
      await client.access({ host, user, password, secure: false })
      const walk = async (dir) => {
        const list = await client.list(dir)
        for (const entry of list) {
          const full = `${dir}/${entry.name}`.replace(/\/+/g, '/')
          if (entry.isDirectory) {
            entries.push({ path: full, isDir: true })
            if (/(^|\/)((en\/)?match)(\/|$)/.test(full) || dir === remoteRoot || /^(en|ar|match)$/.test(entry.name)) {
              await walk(full)
            }
          } else {
            entries.push({ path: full, isDir: false })
          }
        }
      }
      await walk(remoteRoot)
      await client.close()
      return entries
    }
  } catch {
    console.error('Dépendance FTP indisponible (basic-ftp). Installée uniquement par l’opérateur : npm i --no-save basic-ftp')
    process.exit(2)
  }

  const remoteRoot = process.env.FTP_ROOT || '/'
  const entries = await listRemote(remoteRoot)

  const dirsWithIndex = new Set()
  const dirPaths = new Map(entries.filter(e => e.isDir).map(e => [e.path, e]))
  const residual = []
  const rows = []
  for (const entry of entries) {
    const isMatchDir = /(^|\/)match\/[^/]+(\/|$)/.test(entry.path) || /(^|\/)match$/.test(entry.path)
    if (entry.isDir && isMatchDir) {
      const hasIndex = entries.some(e => !e.isDir && (e.path === `${entry.path}/index.html`))
      if (hasIndex) dirsWithIndex.add(entry.path)
      else residual.push(entry.path)
    }
  }
  for (const p of residual.sort()) rows.push({ type: 'residual_dir_without_index', path: p, reason: 'répertoire match sans index.html → 403 avant correctif S2 ; cible de la suppression S1' })
  for (const p of [...dirsWithIndex].sort()) rows.push({ type: 'dir_with_index', path: p, reason: 'match vivant — NE JAMAIS SUPPRIMER' })
  const protectedPaths = entries
    .filter(e => /(^|\/)predictions-archive(\/|$)/.test(e.path) || /win-history\.json$/.test(e.path) || /predictions\.json$/.test(e.path))
    .map(e => ({ type: e.isDir ? 'dir_with_index' : 'other_file', path: e.path, reason: 'donnée/archives — intouchable' }))
  rows.push(...protectedPaths)

  const date = new Date().toISOString().slice(0, 10)
  const outFile = path.join(REPORT_DIR, `FTP_RESIDUAL_MATCH_DIRS_${date}.csv`)
  fs.mkdirSync(REPORT_DIR, { recursive: true })
  const csv = ['type;path;reason', ...rows.map(r => `${r.type};${r.path};${r.reason}`)].join('\n') + '\n'
  fs.writeFileSync(outFile, csv, 'utf8')
  console.log(`Inventaire écrit : ${outFile}`)
  console.log(`Répertoires match résiduels (sans index.html) : ${residual.length}`)
  console.log(`Répertoires match vivants (avec index.html) : ${dirsWithIndex.size}`)
  console.log('AUCUNE modification effectuée sur le serveur (lecture seule).')
}

main().catch(error => {
  console.error('Inventaire interrompu :', error?.message || error)
  process.exit(1)
})
