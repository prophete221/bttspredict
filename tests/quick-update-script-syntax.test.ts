import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

describe('ESPN collection script syntax', () => {
  it('parses as a valid Node.js ES module', () => {
    const scriptPath = fileURLToPath(new URL('../scripts/quick-update-predictions.mjs', import.meta.url))
    expect(() => execFileSync(process.execPath, ['--check', scriptPath])).not.toThrow()
  })
})
