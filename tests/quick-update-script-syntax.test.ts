import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('ESPN collection script syntax', () => {
  it('parses as a valid Node.js ES module', () => {
    const scriptPath = resolve(process.cwd(), 'scripts/quick-update-predictions.mjs')
    expect(() => execFileSync(process.execPath, ['--check', scriptPath])).not.toThrow()
    const source = readFileSync(scriptPath, 'utf8')
    expect(source).toMatch(/const MAX_PER_DAY_UPCOMING = 8/)
    expect(source).toMatch(/const MAX_UPCOMING_DAYS = 7/)
  })
})
