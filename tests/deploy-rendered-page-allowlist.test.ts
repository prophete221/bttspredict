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
]

const scripts = [
  'scripts/ftp-diff.mjs',
  'scripts/prepare-ftp-upload-allowlist.mjs',
]

describe('code-only rendered promo page allowlist', () => {
  it('publie les shells VIP FR/EN/AR en code-only (checkout lisible partout)', () => {
    for (const scriptPath of scripts) {
      const source = readFileSync(resolve(process.cwd(), scriptPath), 'utf8')
      const block = source.match(/const CODE_ONLY_RENDERED_PAGE_PREFIXES = \[([\s\S]*?)\n\]/)?.[1] ?? ''
      for (const prefix of ['vip', 'en/vip', 'ar/vip']) {
        expect(block, scriptPath).toContain(`'${prefix}'`)
      }
    }
  })

  it('keeps the same explicit 1xBet and LineBet routes in diff and upload validation', () => {
    for (const scriptPath of scripts) {
      const source = readFileSync(resolve(process.cwd(), scriptPath), 'utf8')
      const block = source.match(/const CODE_ONLY_RENDERED_PAGE_PREFIXES = \[([\s\S]*?)\n\]/)?.[1]
      expect(block, scriptPath).toBeTruthy()
      for (const prefix of expectedPromoPrefixes) {
        expect(block, scriptPath).toContain(`'${prefix}'`)
      }
    }
  })

  it('publie les fiches match FR/EN en code-only (liées depuis l’accueil)', () => {
    for (const scriptPath of scripts) {
      const source = readFileSync(resolve(process.cwd(), scriptPath), 'utf8')
      const block = source.match(/const CODE_ONLY_RENDERED_PAGE_PREFIXES = \[([\s\S]*?)\n\]/)?.[1] ?? ''
      for (const prefix of ['match', 'en/match']) {
        expect(block, scriptPath).toContain(`'${prefix}'`)
      }
      expect(block, scriptPath).not.toContain("'ar/match'")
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
