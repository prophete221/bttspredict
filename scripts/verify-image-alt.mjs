#!/usr/bin/env node
/**
 * Vérifie que chaque image HTML exportée déclare un attribut alt.
 * alt="" reste autorisé pour les images purement décoratives.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const OUT_DIR = join(__dirname, '..', 'out')
const IMG_RE = /<img\b[^>]*>/gi

export function findImagesWithoutAlt(html) {
  const missing = []
  let index = 0
  for (const match of html.matchAll(IMG_RE)) {
    index += 1
    if (!/\balt\s*=/i.test(match[0])) {
      const src = match[0].match(/\bsrc\s*=\s*(["'])(.*?)\1/i)?.[2] ?? '(src absent)'
      missing.push({ index, src })
    }
  }
  return missing
}

function listHtmlFiles(dir, accumulator = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) listHtmlFiles(full, accumulator)
    else if (entry.endsWith('.html')) accumulator.push(full)
  }
  return accumulator
}

function main() {
  const files = listHtmlFiles(OUT_DIR)
  if (files.length === 0) {
    console.error('Aucun fichier HTML trouvé dans out/.')
    process.exit(1)
  }

  const missing = []
  let imageCount = 0
  for (const file of files) {
    const html = readFileSync(file, 'utf8')
    const images = [...html.matchAll(IMG_RE)]
    imageCount += images.length
    for (const issue of findImagesWithoutAlt(html)) {
      missing.push({ file: file.slice(OUT_DIR.length + 1), ...issue })
    }
  }

  console.log(`[image-alt] ${files.length} pages HTML; ${imageCount} images; ${missing.length} sans attribut alt.`)
  if (missing.length > 0) {
    for (const issue of missing) {
      console.error(`[image-alt] ${issue.file} — image ${issue.index}: ${issue.src}`)
    }
    process.exit(1)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === __filename) main()
