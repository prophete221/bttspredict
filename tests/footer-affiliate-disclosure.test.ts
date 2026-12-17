import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const footerSource = readFileSync(
  new URL('../src/components/bttsbet/Footer.tsx', import.meta.url),
  'utf8',
)

describe('footer affiliate disclosure wording', () => {
  it('keeps the paid-affiliate disclosure without describing operators as partners', () => {
    expect(footerSource).toContain('Les liens vers les opérateurs sont des liens d’affiliation rémunérés.')
    expect(footerSource).toContain('t.common.affiliate')
    expect(footerSource).not.toContain('bookmakers partenaires')
  })
})
