#!/usr/bin/env node
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const CHECKS = [
  { url: 'http://bttspredict.com/', status: 301, location: 'https://bttspredict.com/' },
  { url: 'https://www.bttspredict.com/', status: 301, location: 'https://bttspredict.com/' },
  { url: 'https://bttspredict.com/code-promo-1xbet/', status: 301, location: 'https://bttspredict.com/code-promo-1xbet' },
  { url: 'https://bttspredict.com/code-promo-1xbet', status: 200 },
]

export async function checkCanonicalRedirects(fetchImpl = fetch) {
  const results = []
  for (const check of CHECKS) {
    let response = null
    let lastError = null
    // Public edge requests can fail transiently (DNS/socket reset). Retry only
    // transport failures; a real HTTP status/location mismatch remains a hard fail.
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        response = await fetchImpl(check.url, {
          redirect: 'manual',
          headers: { 'cache-control': 'no-cache' },
          signal: AbortSignal.timeout(12_000),
        })
        lastError = null
        break
      } catch (error) {
        lastError = error instanceof Error ? error.message : String(error)
        if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 500 * (2 ** attempt)))
      }
    }

    if (!response) {
      results.push({
        ...check,
        actualStatus: null,
        actualLocation: null,
        ok: false,
        attempts: 3,
        error: lastError || 'Request failed without an HTTP response',
      })
      continue
    }

    const rawLocation = response.headers.get('location')
    const location = rawLocation ? new URL(rawLocation, check.url).href : null
    const ok = response.status === check.status &&
      (check.location === undefined || location === check.location)
    results.push({
      ...check,
      actualStatus: response.status,
      actualLocation: location,
      ok,
    })
  }
  return {
    checkedAt: new Date().toISOString(),
    passedCount: results.filter(result => result.ok).length,
    failedCount: results.filter(result => !result.ok).length,
    results,
  }
}

async function main() {
  const report = await checkCanonicalRedirects()
  const reportArg = process.argv.find(arg => arg.startsWith('--report='))
  if (reportArg) writeFileSync(reportArg.slice('--report='.length), JSON.stringify(report, null, 2))
  console.log(`[canonical-redirects] ${report.passedCount}/${report.results.length} checks passed.`)
  for (const result of report.results.filter(item => !item.ok)) {
    console.error(`[canonical-redirects] ${result.url}: expected ${result.status}${result.location ? ` -> ${result.location}` : ''}, got ${result.actualStatus}${result.actualLocation ? ` -> ${result.actualLocation}` : ''}${result.error ? ` (${result.error}; ${result.attempts} attempts)` : ''}`)
  }
  if (report.failedCount > 0) process.exit(1)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main()
