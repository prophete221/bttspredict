#!/usr/bin/env node
// ═════════════════════════════════════════════════════════════════════════════
// LOT 3 (M3.1, C1) — Précompression gzip + Brotli des flux JSON statiques
// ═════════════════════════════════════════════════════════════════════════════
// Le .htaccess de production ne peut pas compter sur mod_deflate pour
// application/json (constat Phase 2 : /predictions.json servi sans compression,
// 709 313 o). Ce script précompressé chaque *.json racine du répertoire donné :
//   - fichier.json.gz  (gzip niveau 9)
//   - fichier.json.br  (Brotli qualité 7 — servi seulement si Accept-Encoding: br)
// Le .htaccess sert la variante précompressée quand le navigateur l'accepte
// (Content-Type: application/json + Content-Encoding), sinon le fichier brut.
//
// Fraîcheur garantie : exécuté en postbuild sur out/ — or le pipeline CI
// exécute TOUJOURS le build après chaque mise à jour de données
// (quick-update → build → déploiement), donc les variantes compressées sont
// régénérées à chaque déploiement avec les données à publier.

import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export function precompressPublicJson(rootDir) {
  const root = path.resolve(rootDir)
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    throw new Error(`Répertoire introuvable : ${root}`)
  }
  const results = []
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.json')) continue
    // Ne re-compresse jamais une variante déjà compressée ni un fichier minuscule.
    if (entry.name.endsWith('.gz') || entry.name.endsWith('.br')) continue
    const source = path.join(root, entry.name)
    const stat = fs.statSync(source)
    if (stat.size < 1024) continue

    const base = path.join(root, entry.name.slice(0, -'.json'.length))
    const gzTarget = `${base}.json.gz`
    const brTarget = `${base}.json.br`

    const raw = fs.readFileSync(source)
    const gz = zlib.gzipSync(raw, { level: 9 })
    fs.writeFileSync(gzTarget, gz)
    let brSize = null
    try {
      const br = zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 7 } })
      fs.writeFileSync(brTarget, br)
      brSize = br.length
    } catch {
      // Brotli indisponible : le .htaccess ne servira que la variante gzip.
      fs.rmSync(brTarget, { force: true })
    }
    results.push({ file: entry.name, original: stat.size, gzip: gz.length, brotli: brSize })
  }
  return results
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const target = path.resolve(process.argv[2] || 'out')
  const results = precompressPublicJson(target)
  for (const r of results) {
    const gain = Math.round((1 - (r.brotli ?? r.gzip) / r.original) * 100)
    console.log(`[precompress] ${r.file}: ${r.original} o → gzip ${r.gzip} o${r.brotli ? ` · brotli ${r.brotli} o` : ''} (−${gain} %)`)
  }
  console.log(`[precompress] ${results.length} fichier(s) JSON précompressé(s) dans ${target}`)
}
