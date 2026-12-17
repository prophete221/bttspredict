import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const footerSource = readFileSync('src/components/bttsbet/Footer.tsx', 'utf8')
const translationsSource = readFileSync('src/lib/i18n.ts', 'utf8')

describe('footer affiliate disclosure wording', () => {
  it('renders the operator-based affiliate disclosure from the shared footer', () => {
    expect(footerSource).toContain('data-affiliate-disclosure="operator"')
    expect(footerSource).toContain('Les liens vers les opérateurs sont des liens d’affiliation rémunérés.')
    expect(footerSource).toContain('t.common.affiliate')
  })

  it('does not retain the legacy bookmaker-partner disclosure in translations', () => {
    expect(translationsSource).not.toContain('Les liens vers les bookmakers partenaires sont des liens d’affiliation rémunérés.')
  })
})
