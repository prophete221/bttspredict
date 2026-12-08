import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const linkSources = [
  'src/components/bttsbet/Navbar.tsx',
  'src/components/bttsbet/PartnerSignupBand.tsx',
  'src/components/bttsbet/FreePredictionsWidget.tsx',
  'src/app/vip/VipJourneyModal.tsx',
  'src/app/code-promo-linebet-senegal/LinebetClient.tsx',
  'src/app/code-promo-1xbet/XbetClient.tsx',
  'src/app/code-promo-melbet/MelbetClient.tsx',
]

describe('liens internes Linebet canoniques', () => {
  it('utilise /code-promo-linebet au lieu de l’ancien slug redirigé', () => {
    for (const file of linkSources) {
      const source = readFileSync(file, 'utf8')
      expect(source, file).toContain('/code-promo-linebet')
      expect(source, file).not.toContain('/code-promo-linebet-senegal')
    }
  })
})
