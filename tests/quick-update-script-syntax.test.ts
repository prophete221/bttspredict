import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('ESPN collection script syntax', () => {
  it('parses as a valid Node.js ES module', () => {
    const scriptPath = resolve(process.cwd(), 'scripts/quick-update-predictions.mjs')
    expect(() => execFileSync(process.execPath, ['--check', scriptPath])).not.toThrow()
  })
})
