#!/usr/bin/env node
/**
 * Vérifie la syntaxe de chaque bloc JSON-LD réellement exporté.
 * L'absence de données structurées n'est pas une erreur : seuls les blocs
 * présents doivent contenir du JSON valide.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const OUT_DIR = join(__dirname, '..', 'out')
const JSON_LD_RE = /<script\b[^>]*\btype\s*=\s*(["'])application\/ld\+json\1[^>]*>([\s\S]*?)<\/script\s*>/gi

export function parseJsonLdScripts(html) {
  const errors = []
  let count = 0
  for (const match of html.matchAll(JSON_LD_RE)) {
    count += 1
    const raw = match[2].trim()
    try {
      const value = JSON.parse(raw)
      if (!value || typeof value !== 'object') {
        throw new Error('la racine JSON-LD doit être un objet ou un tableau')
      }
    } catch (error) {
      errors.push({
        index: count,
        message: error instanceof Error ? error.message : String(error),
        excerpt: raw.slice(0, 180),
      })
    }
  }
  return { count, errors }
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

  let scripts = 0
  let pagesWithJsonLd = 0
  const invalid = []
  for (const file of files) {
    const result = parseJsonLdScripts(readFileSync(file, 'utf8'))
    scripts += result.count
    if (result.count > 0) pagesWithJsonLd += 1
    for (const error of result.errors) {
      invalid.push({ file: file.slice(OUT_DIR.length + 1), ...error })
    }
  }

  console.log(`[jsonld] ${files.length} pages HTML; ${pagesWithJsonLd} pages avec JSON-LD; ${scripts} blocs vérifiés; ${invalid.length} invalides.`)
  if (invalid.length > 0) {
    for (const error of invalid) {
      console.error(`[jsonld] ${error.file} — bloc ${error.index}: ${error.message}`)
      console.error(`  ${error.excerpt}`)
    }
    process.exit(1)
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main()
