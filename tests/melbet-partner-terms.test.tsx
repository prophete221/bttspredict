import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PromoRefonte from '@/components/bttsbet/PromoRefonte'
import { promoSeoTitle, promoSeoDescription } from '@/lib/promo-seo'

// Déclaration propriétaire 2026-12-17 : MelBet suit le même barème par pays
// que les autres marques (100 % à 300 %, 99 marchés), exclusions Côte
// d'Ivoire et Royaume-Uni maintenues.
describe('MelBet Bttswin — bonus par pays', () => {
  it('affiche le tableau des marchés sans la Côte d’Ivoire éligible', () => {
    const html = renderToStaticMarkup(createElement(PromoRefonte, { brand: 'melbet', lang: 'fr' }))
    expect(html).toContain('data-country-bonus-table="melbet"')
    expect(html).toContain('Sénégal')
    expect(html).toContain('169')
    expect(html).toContain('Côte d’Ivoire et le Royaume-Uni ne sont pas acceptés')
    expect(html).not.toContain("Côte d'Ivoire")
    expect(html).not.toMatch(/78 000|wagering x5|30 jours|cashback/i)
  })

  it('métadonnées alignées bonus jusqu’à 300 % selon le pays', () => {
    expect(promoSeoTitle('melbet', 'fr')).toContain('bonus jusqu’à 300 %')
    expect(promoSeoTitle('melbet', 'ar')).toContain('مكافأة حتى 300%')
    expect(promoSeoDescription('melbet', 'fr')).toContain('100 à 300 % selon ton pays')
    expect(promoSeoDescription('melbet', 'ar')).toContain('مثال السنغال: 200% حتى 169000 XOF')
  })
})
