import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'

const roots: string[] = []
afterEach(() => roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true })))

describe('code-only deployment preserves rendered production documents', () => {
  it('does not upload HTML or RSC text generated from stale local prediction data', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'btts-code-only-'))
    roots.push(root)
    const out = path.join(root, 'out')
    const scripts = path.join(root, 'scripts')
    mkdirSync(out, { recursive: true })
    mkdirSync(scripts, { recursive: true })
    copyFileSync('scripts/ftp-diff.mjs', path.join(scripts, 'ftp-diff.mjs'))
    copyFileSync('scripts/protected-promo-routes.mjs', path.join(scripts, 'protected-promo-routes.mjs'))

    const files: Record<string, string> = {
      'index.html': 'stale rendered homepage',
      'btts/predictions/today.html': 'stale rendered predictions',
      'btts/predictions/today/__next._full.txt': 'stale RSC payload',
      'predictions.json': '{"predictions":[]}',
      'app.js': 'new application code',
      '_next/static/chunks/app.js': 'new hashed bundle',
      'robots.txt': 'User-agent: *',
    }
    const previous: Record<string, { hash: string; size: number }> = {}
    let totalBytes = 0
    for (const [name, value] of Object.entries(files)) {
      const target = path.join(out, name)
      mkdirSync(path.dirname(target), { recursive: true })
      writeFileSync(target, value)
      const old = Buffer.from('old:' + value)
      previous[name] = { hash: createHash('sha256').update(old).digest('hex').slice(0, 16), size: old.length }
      totalBytes += old.length
    }
    writeFileSync(path.join(out, 'deploy-manifest.prev.json'), JSON.stringify({
      version: 2, fileCount: Object.keys(previous).length, totalBytes, files: previous,
    }))

    execFileSync(process.execPath, [
      path.join(scripts, 'ftp-diff.mjs'), 'prepare', '--require-prev', '--code-only',
    ], { cwd: root, encoding: 'utf8' })

    const stats = JSON.parse(readFileSync(path.join(out, 'deploy-diff-stats.json'), 'utf8'))
    const upload = readFileSync(path.join(out, 'deploy-list.txt'), 'utf8')
    expect(stats.codeOnlyExcludedPaths).toEqual([
      'btts/predictions/today.html',
      'btts/predictions/today/__next._full.txt',
      'index.html',
      'predictions.json',
    ])
    expect(upload).not.toContain('index\\.html')
    expect(upload).not.toContain('today\\.html')
    expect(upload).not.toContain('__next\\._full\\.txt')
    expect(upload).toContain('^app\\.js$')
    expect(upload).toContain('_next/static/chunks/app\\.js')
    expect(upload).toContain('^robots\\.txt$')
  })
})
