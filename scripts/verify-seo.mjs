#!/usr/bin/env node
/**
 * Post-build metadata audit.
 *
 * Google does not prescribe fixed character limits for title links or meta
 * descriptions. Google may also generate a query-specific snippet from page
 * content. This audit therefore checks for a usable title element and reports
 * metadata coverage; it does not fail a build because text exceeds an arbitrary
 * character count.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const OUT_DIR = join(__dirname, '..', 'out')

function listHtmlFiles(dir, accumulator = []) {
  const entries = readdirSync(dir)
  for (const entry of entries) {
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) listHtmlFiles(full, accumulator)
    else if (entry.endsWith('.html')) accumulator.push(full)
  }
  return accumulator
}

function extractTitle(html) {
  return html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? null
}

function extractDescription(html) {
  return html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)?.[1]?.trim() ?? null
}

function extractCanonical(html) {
  return html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i)?.[1]?.trim() ?? null
}

// Next.js exports the same logical 404 page twice (404.html and _not-found.html):
// same URL never indexed, not a real duplicate.
const SAME_LOGICAL_PAGE_FILES = new Set(['404.html', '_not-found.html'])

function main() {
  try {
    const files = listHtmlFiles(OUT_DIR)
    if (files.length === 0) {
      console.error('❌ Aucun fichier HTML trouvé dans out/.')
      process.exit(1)
    }

    const missingTitles = []
    const missingDescriptions = []
    let descriptions = 0
    // relPath -> { title, canonical } ; only indexable, real pages participate
    // in duplicate detection (canonical-consolidated aliases are reported,
    // never warned about).
    const pageMeta = new Map()

    for (const file of files) {
      const html = readFileSync(file, 'utf8')
      const relPath = file.slice(OUT_DIR.length + 1)
      const title = extractTitle(html)
      const description = extractDescription(html)

      if (!title) missingTitles.push(relPath)
      else pageMeta.set(relPath, { title, canonical: extractCanonical(html) })

      if (description) descriptions += 1
      else missingDescriptions.push(relPath)
    }

    const titleCounts = new Map()
    for (const { title } of pageMeta.values()) {
      titleCounts.set(title, (titleCounts.get(title) ?? 0) + 1)
    }

    console.log(`🔎 Audit metadata : ${files.length} pages HTML analysées.`)
    console.log(`   Titles présents : ${files.length - missingTitles.length}/${files.length}`)
    console.log(`   Meta descriptions présentes : ${descriptions}/${files.length}`)
    if (missingDescriptions.length) {
      console.warn('⚠️ Fichiers HTML sans meta description :')
      for (const file of missingDescriptions) console.warn(`   - ${file}`)
    }
    console.log('   Aucune limite fixe de caractères appliquée aux titles ou descriptions.')

    if (missingTitles.length > 0) {
      console.error('❌ Pages sans title exploitable :')
      for (const file of missingTitles) console.error(`   - ${file}`)
      process.exit(1)
    }

    // Duplicates are only real when pages sharing a title do NOT consolidate
    // on one canonical URL. Aliases (same canonical) and the 404 twins are
    // intentional; self-canonical pages with the same title compete on Google.
    const realDuplicates = []
    const aliases = []
    for (const [title, count] of titleCounts.entries()) {
      if (count <= 1) continue
      const sharers = [...pageMeta.entries()].filter(([, meta]) => meta.title === title)
      const relevant = sharers.filter(([path]) => !SAME_LOGICAL_PAGE_FILES.has(path))
      if (relevant.length <= 1) {
        aliases.push({ title, files: sharers.map(([path]) => path) })
        continue
      }
      const canonicals = new Set(relevant.map(([, meta]) => meta.canonical ?? path))
      if (canonicals.size <= 1) {
        aliases.push({ title, files: relevant.map(([path]) => path) })
      } else {
        realDuplicates.push({ title, files: relevant.map(([path]) => path) })
      }
    }
    for (const alias of aliases) {
      console.log(`   Alias consolidés (même canonical, volontaire) : ${alias.files.join(', ')}`)
    }
    if (realDuplicates.length > 0) {
      console.warn(`⚠️ ${realDuplicates.length} title(s) réellement dupliqué(s) entre URL canoniques distinctes :`)
      for (const dup of realDuplicates) console.warn(`   - "${dup.title}" : ${dup.files.join(', ')}`)
    }
    console.log('✅ Audit metadata terminé.')
  } catch (error) {
    console.error('❌ Audit metadata impossible :', error instanceof Error ? error.message : String(error))
    process.exit(1)
  }
}

main()
