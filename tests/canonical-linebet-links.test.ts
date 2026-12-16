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

  it('consolide le maillage sur la page internationale et redirige les anciens slugs', () => {
    const related = readFileSync('src/components/bttsbet/PromoRelatedLinks.tsx', 'utf8')
    const page = readFileSync('src/app/code-promo-linebet-senegal/page.tsx', 'utf8')
    const international = related.split("if (bookmaker === 'linebet')")[1]?.split("if (bookmaker === '888starz')")[0] ?? ''
    const htaccess = readFileSync('public/.htaccess', 'utf8')
    expect(page).toContain('PromoRelatedLinks bookmaker="linebet"')
    expect(international).not.toContain('/code-promo-linebet-senegal')
    expect(related).not.toContain("if (bookmaker === 'linebet-senegal')")
    expect(htaccess).toContain('RewriteRule ^code-promo-linebet-senegal/?$ /code-promo-linebet [R=301,L]')
    expect(htaccess).toContain('RewriteRule ^en/code-promo-linebet-senegal/?$ /en/code-promo-linebet [R=301,L]')
  })
})
