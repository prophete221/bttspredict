import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const fr = readFileSync('src/app/codes-promo/page.tsx', 'utf8')
const en = readFileSync('src/app/en/promo-codes/page.tsx', 'utf8')
const styles = readFileSync('src/components/bttsbet/PromoHub.module.css', 'utf8')

describe('promo hubs — professional Glacier Data presentation', () => {
  it('uses the shared responsive design system in French and English', () => {
    for (const page of [fr, en]) {
      expect(page).toContain('PromoHub.module.css')
      expect(page).toContain('styles.page')
      expect(page).toContain('styles.grid')
      expect(page).toContain('styles.card')
      expect(page).toContain('styles.cta')
      expect(page).not.toMatch(/(?:bg|text|decoration)-emerald/)
    }
    expect(styles).toContain('var(--at-bg')
    expect(styles).toContain('var(--at-accent')
    expect(styles).toContain('grid-template-columns: repeat(2, minmax(0, 1fr))')
    expect(styles).toContain('@media (max-width: 760px)')
    expect(styles).toContain(':focus-visible')
    expect(styles).toContain('prefers-reduced-motion')
  })

  it('keeps activation guidance while avoiding unverified universal bonus claims', () => {
    expect(fr).toContain('saisissez le code dans le champ promotionnel affiché')
    expect(en).toContain('enter the code in the displayed promo-code field')
    expect(fr).toMatch(/Retrouvez les codes partenaires de 1xBet Global, LineBet, MelBet et 888Starz/)
    expect(en).toMatch(/Find the partner codes for 1xBet Global, LineBet, MelBet and 888Starz/)
    expect(fr).toMatch(/varient selon le pays/)
    expect(en).toMatch(/vary by country/)
    expect(fr).not.toMatch(/bonus de 300 %|cashback|free spins/i)
    expect(en).not.toMatch(/300% bonus|cashback|free spins/i)
    // Restent interdits : inventer un libellé de champ précis ou un « bonus sur les pertes ».
    expect(fr).not.toContain('renseignez le code dans le champ « code promo » du formulaire')
    expect(fr).not.toContain('bonus sur les pertes')
    expect(en).not.toContain('losses bonus')
    expect(en).not.toContain('enter the code in the “promo code” field of the sign-up form')
    expect(en).not.toContain('The 888Starz promo field appears during sign-up')
  })

  it('keeps exact partner codes, canonical URLs, language alternates and structured data', () => {
    for (const [page, codes] of [[fr, ['VISION221', 'vipbtts', 'Bttswin', 'btts221']], [en, ['VISION221', 'vipbtts', 'Bttswin', 'btts221']]] as const) {
      for (const code of codes) expect(page).toContain(code)
      expect(page).toContain('canonical')
      expect(page).toContain('languages:')
      expect(page).toContain("'@type': 'CollectionPage'")
      expect(page).toContain("'@type': 'BreadcrumbList'")
      expect(page).toContain("'@type': 'FAQPage'")
    }
  })
})
