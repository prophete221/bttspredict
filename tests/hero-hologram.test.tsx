import { describe, expect, it } from 'vitest'

// HeroHologram retiré par la refonte VISIONA validée le 2026-12-21.
// Suppression définitive du fichier différée hors refonte (connecteur sans suppression en lot).
describe('hero hologram retiré', () => {
  it('composant absent du rendu', async () => {
    await expect(import('@/components/bttsbet/HeroHologram')).rejects.toThrow()
  })
})
