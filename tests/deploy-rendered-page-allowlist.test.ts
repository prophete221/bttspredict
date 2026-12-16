import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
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
]

const scripts = [
  new URL('../scripts/ftp-diff.mjs', import.meta.url),
  new URL('../scripts/prepare-ftp-upload-allowlist.mjs', import.meta.url),
]

describe('code-only rendered promo page allowlist', () => {
  it('keeps the same explicit 1xBet and LineBet routes in diff and upload validation', () => {
    for (const scriptUrl of scripts) {
      const source = readFileSync(fileURLToPath(scriptUrl), 'utf8')
      const block = source.match(/const CODE_ONLY_RENDERED_PAGE_PREFIXES = \[([\s\S]*?)\n\]/)?.[1]
      expect(block, String(scriptUrl)).toBeTruthy()
      for (const prefix of expectedPromoPrefixes) {
        expect(block, String(scriptUrl)).toContain(`'${prefix}'`)
      }
    }
  })

  it('does not enable site-wide rendered HTML publication', () => {
    for (const scriptUrl of scripts) {
      const source = readFileSync(scriptUrl, 'utf8')
      const block = source.match(/const CODE_ONLY_RENDERED_PAGE_PREFIXES = \[([\s\S]*?)\n\]/)?.[1] ?? ''
      const entries = [...block.matchAll(/'([^']+)'/g)].map((match) => match[1])
      expect(entries).not.toContain('index')
      expect(entries).not.toContain('en')
      expect(entries).not.toContain('ar')
      expect(entries).not.toContain('')
    }
  })
})
