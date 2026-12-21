import { describe, expect, it } from 'vitest'

// PartnerSignupBand et PremiumButton retirés par la refonte VISIONA validée le 2026-12-21.
// Suppression définitive du fichier différée hors refonte (connecteur sans suppression en lot).
describe('partner event path retiré', () => {
  it('composants absents du rendu', async () => {
    await expect(import('@/components/bttsbet/PartnerSignupBand')).rejects.toThrow()
  })
})
