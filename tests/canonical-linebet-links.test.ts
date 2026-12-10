import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const linkSources = [
  'src/components/bttsbet/Navbar.tsx',
  'src/components/bttsbet/PartnerSignupBand.tsx',
  'src/components/bttsbet/FreePredictionsWidget.tsx',
  'src/app/vip/VipJourneyModal.tsx',
]

describe('liens internes Linebet canoniques', () => {
  it('utilise /code-promo-linebet dans les composants globaux', () => {
    for (const file of linkSources) {
      const source = readFileSync(file, 'utf8')
      expect(source, file).toContain('/code-promo-linebet')
      expect(source, file).not.toContain('/code-promo-linebet-senegal')
    }
  })

  it('garde le lien international depuis la page Sénégal, sans lien retour depuis la page internationale', () => {
    const related = readFileSync('src/components/bttsbet/PromoRelatedLinks.tsx', 'utf8')
    const page = readFileSync('src/app/code-promo-linebet-senegal/page.tsx', 'utf8')
    const legacyClient = readFileSync('src/app/code-promo-linebet-senegal/LinebetClient.tsx', 'utf8')
    const international = related.split("if (bookmaker === 'linebet')")[1]?.split("if (bookmaker === 'linebet-senegal')")[0] ?? ''
    const senegal = related.split("if (bookmaker === 'linebet-senegal')")[1]?.split("if (bookmaker === '888starz')")[0] ?? ''
    expect(page).toContain('PromoRelatedLinks bookmaker="linebet-senegal"')
    expect(legacyClient).not.toContain('crossLinks')
    expect(legacyClient).not.toContain('ALL_LINKS')
    expect(international).not.toContain('/code-promo-linebet-senegal')
    expect(senegal).toContain("href: '/code-promo-linebet'")
    expect(related).toContain("href: lang === 'fr' ? '/code-promo-linebet' : '/en/code-promo-linebet'")
  })
})
