import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// PartnerSignupBand retiré par la refonte VISIONA validée le 2026-12-21.
// Suppression définitive du fichier différée hors refonte (connecteur sans suppression en lot).
describe('partner event path retiré', () => {
  it('composant absent', () => {
    expect(existsSync('src/components/bttsbet/PartnerSignupBand.tsx')).toBe(false)
  })
})
