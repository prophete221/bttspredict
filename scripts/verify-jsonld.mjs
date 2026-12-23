#!/usr/bin/env node
/**
 * Vérifie la syntaxe de chaque bloc JSON-LD réellement exporté et impose
 * le graphe Organization + WebSite commun à chaque page statique.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const OUT_DIR = join(__dirname, '..', 'out')
const SITE_ENTITY_EXEMPTIONS = new Set([
  'maintenance.html',
  '404.html',
  'vip-admin/admin.html',
  'predictions-archive/index.html',
  // Coquille applicative privee Space VIP (pause) : pas une page SEO publique.
  'space-vip/index.html',
])
const JSON_LD_RE = /<script\b[^>]*\btype\s*=\s*(["'])application\/ld\+json\1[^>]*>([\s\S]*?)<\/script\s*>/gi

export function parseJsonLdScripts(html) {
  const errors = []
  let count = 0
  let hasSiteEntity = false
  for (const match of html.matchAll(JSON_LD_RE)) {
    count += 1
    const raw = match[2].trim()
    try {
      const value = JSON.parse(raw)
      if (!value || typeof value !== 'object') {
        throw new Error('la racine JSON-LD doit être un objet ou un tableau')
      }
      const nodes = Array.isArray(value['@graph']) ? value['@graph'] : [value]
      const types = new Set(nodes.flatMap(node => {
        const type = node && typeof node === 'object' ? node['@type'] : null
        return Array.isArray(type) ? type : typeof type === 'string' ? [type] : []
      }))
      if (types.has('Organization') && types.has('WebSite')) hasSiteEntity = true
    } catch (error) {
      errors.push({
        index: count,
        message: error instanceof Error ? error.message : String(error),
        excerpt: raw.slice(0, 180),
      })
    }
  }
  return { count, errors, hasSiteEntity }
}

function listHtmlFiles(dir, accumulator = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) listHtmlFiles(full, accumulator)
    else if (entry.endsWith('.html') && entry !== 'maintenance.html') accumulator.push(full)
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
  const missingSiteEntity = []
  for (const file of files) {
    const result = parseJsonLdScripts(readFileSync(file, 'utf8'))
    scripts += result.count
    if (result.count > 0) pagesWithJsonLd += 1
    const relativePath = file.slice(OUT_DIR.length + 1).replaceAll('\\', '/')
    if (!result.hasSiteEntity && !SITE_ENTITY_EXEMPTIONS.has(relativePath)) missingSiteEntity.push(relativePath)
    for (const error of result.errors) {
      invalid.push({ file: file.slice(OUT_DIR.length + 1), ...error })
    }
  }

  console.log(`[jsonld] ${files.length} pages HTML; ${pagesWithJsonLd} pages avec JSON-LD; ${scripts} blocs vérifiés; ${invalid.length} invalides; ${missingSiteEntity.length} sans graphe Organization/WebSite.`)
  if (missingSiteEntity.length > 0) {
    for (const file of missingSiteEntity) console.error(`[jsonld] ${file} — graphe Organization + WebSite absent.`)
    process.exit(1)
  }
  if (invalid.length > 0) {
    for (const error of invalid) {
      console.error(`[jsonld] ${error.file} — bloc ${error.index}: ${error.message}`)
      console.error(`  ${error.excerpt}`)
    }
    process.exit(1)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === __filename) main()
