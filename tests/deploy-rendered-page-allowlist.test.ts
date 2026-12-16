import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const expectedPromoPrefixes = [
  'code-promo-1xbet',
  'en/code-promo-1xbet',
  'ar/code-promo-1xbet',
  'code-promo-linebet',
  'en/code-promo-linebet',
  'ar/code-promo-linebet',
  'code-promo-linebet-senegal',
  'en/code-promo-linebet-senegal',
  'linebet-promo-code',
  'code-promo-melbet',
  'en/code-promo-melbet',
  'ar/code-promo-melbet',
  'bonus-888starz',
  'en/bonus-888starz',
  'ar/bonus-888starz',
]

const scripts = [
  'scripts/ftp-diff.mjs',
  'scripts/prepare-ftp-upload-allowlist.mjs',
]

describe('code-only rendered promo page allowlist', () => {
  it('keeps the same explicit bookmaker promo routes in diff and upload validation', () => {
    for (const scriptPath of scripts) {
      const source = readFileSync(resolve(process.cwd(), scriptPath), 'utf8')
      const block = source.match(/const CODE_ONLY_RENDERED_PAGE_PREFIXES = \[([\s\S]*?)\n\]/)?.[1]
      expect(block, scriptPath).toBeTruthy()
      for (const prefix of expectedPromoPrefixes) {
        expect(block, scriptPath).toContain(`'${prefix}'`)
      }
    }
  })

  it('does not enable site-wide rendered HTML publication', () => {
    for (const scriptPath of scripts) {
      const source = readFileSync(resolve(process.cwd(), scriptPath), 'utf8')
      const block = source.match(/const CODE_ONLY_RENDERED_PAGE_PREFIXES = \[([\s\S]*?)\n\]/)?.[1] ?? ''
      const entries = [...block.matchAll(/'([^']+)'/g)].map((match) => match[1])
      expect(entries).not.toContain('index')
      expect(entries).not.toContain('en')
      expect(entries).not.toContain('ar')
      expect(entries).not.toContain('')
    }
  })
})
