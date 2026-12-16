import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { promoSeoTitle, promoSeoDescription, promoSeoH1, promoUpdatedLabel, promoUpdatedMonth } from '../src/lib/promo-seo'
import { PROMO_REVIEW_DATE, PROMO_CURRENT_YEAR } from '../src/lib/promo-build-date.generated'

const ROOT = resolve(__dirname, '..')
const BOOKMAKERS = [
  { key: 'linebet', brand: 'Linebet', code: 'VISION221' },
  { key: '1xbet', brand: '1xBet Global', code: 'vipbtts' },
  { key: 'melbet', brand: 'Melbet', code: 'Bttswin' },
  { key: '888starz', brand: '888Starz', code: 'btts221' },
] as const

describe('titles SEO des quatre partenariats internationaux', () => {
  it.each(BOOKMAKERS)('$brand : title FR conserve la requête et le code exact', ({ key, brand, code }) => {
    const title = promoSeoTitle(key, 'fr')
    expect(title).toContain(`Code promo ${brand} ${PROMO_CURRENT_YEAR}`)
    expect(title).toContain(code)
    if (key === '1xbet') expect(title).toContain('bonus 300 %')
    if (key === 'linebet') expect(title).toContain('bonus 200 %')
    if (key === 'melbet' || key === '888starz') expect(title).toContain('partenariat international')
    expect(title.length).toBeLessThanOrEqual(70)
  })

  it.each(BOOKMAKERS)('$brand : title EN et AR cohérents', ({ key, brand, code }) => {
    const en = promoSeoTitle(key, 'en')
    const ar = promoSeoTitle(key, 'ar')
    expect(en).toContain(`${brand} Promo Code ${PROMO_CURRENT_YEAR}`)
    expect(en).toContain(code)
    expect(ar).toContain('برومو كود')
    expect(ar).toContain(code)
    if (key === 'melbet' || key === '888starz') {
      expect(en).toContain('International Partner')
      expect(en).not.toMatch(/300% Bonus/)
      expect(ar).toContain('شراكة دولية')
    }
  })

  it('garde les anciennes variantes de route LineBet alignées sur le titre international', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      expect(promoSeoTitle('linebet', lang, 'senegal')).toBe(promoSeoTitle('linebet', lang))
      expect(promoSeoH1('linebet', lang, 'senegal')).toBe(promoSeoH1('linebet', lang))
    }
  })

  it('garde la page tutoriel 888Starz distincte de la page partenaire', () => {
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).toMatch(/^Tutoriel 888Starz/)
    expect(promoSeoTitle('888starz', 'en', 'tutorial')).toMatch(/^888Starz code tutorial/)
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).not.toBe(promoSeoTitle('888starz', 'fr'))
  })
})

describe('descriptions SEO sans fausse disponibilité universelle ni bonus inventé', () => {
  it('identifie 1xBet Global et l’offre annoncée sans plafond national', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      const d = promoSeoDescription('1xbet', lang)
      expect(d).toContain('vipbtts')
      expect(d).toMatch(/300%|300 %/)
      expect(d).not.toMatch(/Sénégal|Senegal|78 000|130 €|XOF 78,000|€130/)
      expect(d).not.toMatch(/every country|tous les pays|جميع الدول/)
    }
  })

  it('conserve LineBet 200 % annoncé sans inventer de plafond ou de disponibilité universelle', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      const d = promoSeoDescription('linebet', lang)
      expect(d).toContain('VISION221')
      expect(d).toMatch(/200%|200 %/)
      expect(d).not.toMatch(/130 000|130,000|every country|tous les pays|جميع الدول/)
    }
  })

  it('ne publie aucun pourcentage non confirmé pour MelBet ou 888Starz', () => {
    for (const key of ['melbet', '888starz'] as const) {
      for (const lang of ['fr', 'en', 'ar'] as const) {
        const d = promoSeoDescription(key, lang)
        expect(d).toContain(key === 'melbet' ? 'Bttswin' : 'btts221')
        expect(d).toMatch(/18\\+|\\+18/)
        expect(d).not.toMatch(/300%|300 %|200%|200 %|cashback|free spins|tous les pays|every country/)
      }
    }
  })

  it('conserve les descriptions tutoriel distinctes', () => {
    expect(promoSeoDescription('888starz', 'fr', 'tutorial')).toContain('Tutoriel')
    expect(promoSeoDescription('888starz', 'en', 'tutorial')).toContain('Step-by-step')
  })
})

describe('H1 des pages partenaires', () => {
  it.each(BOOKMAKERS)('$brand : H1 contient marque, année et code', ({ key, brand, code }) => {
    expect(promoSeoH1(key, 'fr')).toBe(`Code promo ${brand} ${PROMO_CURRENT_YEAR} : ${code}`)
    expect(promoSeoH1(key, 'en')).toBe(`${brand} Promo Code ${PROMO_CURRENT_YEAR}: ${code}`)
    expect(promoSeoH1(key, 'ar')).toBe(`برومو كود ${brand} ${PROMO_CURRENT_YEAR}: ${code}`)
  })
})

describe('fraîcheur éditoriale honnête', () => {
  it('dérive la date affichée de la date de build', () => {
    const [y, m, d] = PROMO_REVIEW_DATE.split('-').map(Number)
    expect(promoUpdatedLabel('fr')).toContain(`Mis à jour le ${d}`)
    expect(promoUpdatedLabel('en')).toMatch(/^Updated /)
    expect(promoUpdatedLabel('ar')).toMatch(/^آخر تحديث:/)
    expect(promoUpdatedMonth('fr')).toContain(String(y))
    expect(m).toBeGreaterThan(0)
  })
  it('ne présente jamais la date de build comme vérification d’offre', () => {
    expect(promoUpdatedLabel('fr')).not.toMatch(/vérifi|confirm|valid/)
    expect(promoUpdatedLabel('en')).not.toMatch(/verified|confirmed/i)
  })
})

describe('gel des pages SEO protégées', () => {
  const protectedFiles = [
    'src/app/page.tsx',
    'src/app/[locale]/en/page.tsx',
    'src/app/[locale]/en/btts-and-over-2-5-predictions-today/page.tsx',
    'src/app/[locale]/en/over-2-5/predictions/today/page.tsx',
    'src/app/[locale]/en/ai-correct-score-predictions/page.tsx',
    'src/app/en/page.tsx',
    'src/app/en/btts-and-over-2-5-predictions-today/page.tsx',
    'src/app/en/over-2-5/predictions/today/page.tsx',
    'src/app/en/ai-correct-score-predictions/page.tsx',
  ]
  it.each(protectedFiles)('%s ne dépend pas du module promo-seo', (file) => {
    let source = ''
    try { source = readFileSync(resolve(ROOT, file), 'utf8') } catch { return }
    expect(source).not.toContain('promo-seo')
    expect(source).not.toContain('promoSeoTitle')
    expect(source).not.toContain('PROMO_CURRENT_YEAR')
  })
})
