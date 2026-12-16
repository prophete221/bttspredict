import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  promoSeoTitle,
  promoSeoDescription,
  promoSeoH1,
  promoUpdatedLabel,
  promoUpdatedMonth,
} from '../src/lib/promo-seo'
import { PROMO_REVIEW_DATE, PROMO_CURRENT_YEAR } from '../src/lib/promo-build-date.generated'

const ROOT = resolve(__dirname, '..')

const BOOKMAKERS = [
  { key: 'linebet', brand: 'Linebet', code: 'VISION221' },
  { key: '1xbet', brand: '1xBet', code: 'vipbtts' },
  { key: 'melbet', brand: 'Melbet', code: 'Bttswin' },
  { key: '888starz', brand: '888Starz', code: 'btts221' },
] as const

describe('titles SEO transactionnels (requête exacte + année + code)', () => {
  it.each(BOOKMAKERS)('$brand : title FR aligné sur la requête « code promo »', ({ key, brand, code }) => {
    const title = promoSeoTitle(key, 'fr')
    expect(title).toContain(`Code promo ${brand} ${PROMO_CURRENT_YEAR}`)
    expect(title).toContain(code)
    if (key === '888starz') expect(title).not.toMatch(/300 ?%/)
    else expect(title).toMatch(key === 'linebet' || key === 'melbet' ? /bonus (?:de )?200 %/ : /bonus de 300 %/)
    expect(title.length).toBeLessThanOrEqual(65)
  })

  it.each(BOOKMAKERS)('$brand : title EN aligné sur la requête « Promo Code »', ({ key, brand, code }) => {
    const title = promoSeoTitle(key, 'en')
    expect(title).toContain(`${brand} Promo Code ${PROMO_CURRENT_YEAR}`)
    expect(title).toContain(code)
    if (key === '888starz') expect(title).not.toMatch(/300%/)
    else expect(title).toMatch(key === 'linebet' || key === 'melbet' ? /200% Bonus/ : /300% Bonus/)
    expect(title.length).toBeLessThanOrEqual(65)
  })

  it.each(BOOKMAKERS)('$brand : title AR aligné sur « برومو كود »', ({ key, brand, code }) => {
    const title = promoSeoTitle(key, 'ar')
    expect(title).toContain(`برومو كود ${brand} ${PROMO_CURRENT_YEAR}`)
    expect(title).toContain(code)
    if (key === '888starz') expect(title).not.toMatch(/300%/)
    else expect(title).toMatch(key === 'linebet' || key === 'melbet' ? /بونص 200%/ : /بونص 300%/)
  })

  it('dérive l’année exclusivement du module de date de build', () => {
    expect(PROMO_CURRENT_YEAR).toBe(Number(PROMO_REVIEW_DATE.slice(0, 4)))
    expect(promoSeoTitle('linebet', 'fr')).toContain(String(PROMO_CURRENT_YEAR))
  })

  it('harmonise l’ancien title Sénégal sur le title international LineBet', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      expect(promoSeoTitle('linebet', lang, 'senegal')).toBe(promoSeoTitle('linebet', lang))
      expect(promoSeoTitle('linebet', lang, 'senegal')).toContain('VISION221')
    }
    expect(promoSeoTitle('linebet', 'fr', 'senegal')).toContain('bonus 200 %')
  })

  it('garde la variante tutoriel 888Starz distincte de la page principale', () => {
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).toMatch(/^Tutoriel 888Starz/)
    expect(promoSeoTitle('888starz', 'en', 'tutorial')).toMatch(/^888Starz code tutorial/)
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).not.toBe(promoSeoTitle('888starz', 'fr'))
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).toContain('btts221')
  })
})

describe('descriptions qui vendent le clic sans inventer de conditions', () => {
  it.each(BOOKMAKERS)('$brand : description FR adaptée à l’offre connue, 18+', ({ key, code }) => {
    const description = promoSeoDescription(key, 'fr')
    expect(description).toContain(code)
    if (key === '888starz') expect(description).not.toMatch(/300 ?%/)
    else expect(description).toContain(key === 'linebet' ? 'bonus 200 %' : key === 'melbet' ? 'bonus annoncé de 200 %' : 'bonus de 300 %')
    expect(description).toContain('18+')
    if (key === '1xbet') {
      expect(description).toContain('78 000 XOF')
      expect(description).toContain('130 €')
      expect(description).toContain('éligibilité')
      expect(description).not.toContain('cashback')
    } else if (key === 'linebet') {
      expect(description).toContain('130 000 XOF')
      expect(description).toContain('wagering x5')
    } else {
      expect(description).toContain('conditions')
      expect(description).toContain('éligibilité')
      expect(description).not.toMatch(/cashback|free spins|tous les pays/)
    }
    expect(description.length).toBeLessThanOrEqual(165)
  })

  it.each(BOOKMAKERS)('$brand : description EN adaptée à l’offre connue', ({ key, brand }) => {
    const description = promoSeoDescription(key, 'en')
    expect(description).toContain(`${brand} promo code`)
    if (key === '888starz') expect(description).not.toMatch(/300%/)
    else expect(description).toContain(key === 'linebet' || key === 'melbet' ? '200% bonus' : '300% bonus')
    expect(description).toContain('18+')
    if (key === '1xbet') {
      expect(description).toContain('XOF 78,000')
      expect(description).toContain('€130')
      expect(description).toContain('eligibility')
      expect(description).not.toContain('every country')
    } else if (key === 'linebet') {
      expect(description).toContain('XOF 130,000')
      expect(description).toContain('x5 wagering')
    } else {
      expect(description).toContain('terms')
      expect(description).toContain('eligibility')
      expect(description).not.toMatch(/cashback|free spins|every country/)
    }
    expect(description.length).toBeLessThanOrEqual(165)
  })

  it.each(BOOKMAKERS)('$brand : description AR adaptée à l’offre connue', ({ key }) => {
    const description = promoSeoDescription(key, 'ar')
    expect(description).toContain('برومو كود')
    if (key === '888starz') expect(description).not.toMatch(/300%/)
    else expect(description).toContain(key === 'linebet' ? 'بونص 200%' : key === 'melbet' ? 'مكافأة معلنة 200%' : 'بونص 300%')
    expect(description).toContain('+18')
    if (key === '1xbet') expect(description).toContain('130 يورو')
  })

  it('n’ajoute aucun montant non confirmé aux autres pages promo', () => {
    for (const key of ['linebet', 'melbet', '888starz'] as const) {
      for (const lang of ['fr', 'en', 'ar'] as const) {
        for (const variant of ['main', 'senegal', 'tutorial'] as const) {
          const text = `${promoSeoTitle(key, lang, variant)} ${promoSeoDescription(key, lang, variant)}`
          expect(text).not.toMatch(/1000|2000|5000|€\\s?\\d|\\$\\s?\\d{3,}|1 ?000 ?€|130 ?€|195 ?€/)
        }
      }
    }
    for (const lang of ['fr', 'en', 'ar'] as const) {
      const description = promoSeoDescription('1xbet', lang)
      expect(description).toContain('vipbtts')
      expect(description).toMatch(/300%|300 %/)
    }
  })

  it('n’utilise plus les anciens titles de vérification', () => {
    for (const key of ['linebet', '1xbet', 'melbet', '888starz'] as const) {
      for (const lang of ['fr', 'en', 'ar'] as const) {
        const title = promoSeoTitle(key, lang)
        expect(title).not.toMatch(/où le saisir|where to enter and check|مكان إدخاله/)
      }
    }
  })
})

describe('H1 visibles des pages partenaires', () => {
  it.each(BOOKMAKERS)('$brand : H1 = requête exacte + année + code, sans promesse de vérification', ({ key, brand, code }) => {
    const h1 = promoSeoH1(key, 'fr')
    expect(h1).toBe(`Code promo ${brand} ${PROMO_CURRENT_YEAR} : ${code}`)
    expect(promoSeoH1(key, 'en')).toBe(`${brand} Promo Code ${PROMO_CURRENT_YEAR}: ${code}`)
    expect(promoSeoH1(key, 'ar')).toBe(`برومو كود ${brand} ${PROMO_CURRENT_YEAR}: ${code}`)
  })

  it('H1 Sénégal distinct du H1 international', () => {
    expect(promoSeoH1('linebet', 'fr', 'senegal')).toContain('Sénégal')
    expect(promoSeoH1('linebet', 'fr', 'senegal')).not.toBe(promoSeoH1('linebet', 'fr'))
  })
})

describe('fraîcheur éditoriale honnête', () => {
  it('libellé de mise à jour dérivé de la date de build Dakar', () => {
    const [y, m, d] = PROMO_REVIEW_DATE.split('-').map(Number)
    expect(promoUpdatedLabel('fr')).toBe(`Mis à jour le ${d} décembre ${y}`)
    expect(promoUpdatedLabel('en')).toMatch(/^Updated (January|February|March|April|May|June|July|August|September|October|November|December)/)
    expect(promoUpdatedLabel('ar')).toMatch(/^آخر تحديث:/)
    expect(promoUpdatedMonth('fr')).toMatch(/^(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) \d{4}$/)
    expect(promoUpdatedMonth('fr')).toContain(String(y))
  })

  it('la date affichée reste une actualisation éditoriale, jamais une vérification d’offre', () => {
    expect(promoUpdatedLabel('fr')).not.toMatch(/vérifi|confirm|valid/)
    expect(promoUpdatedLabel('en')).not.toMatch(/verified|confirmed/i)
  })
})

describe('gel des cinq pages SEO protégées', () => {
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
  it.each(protectedFiles)('%s n’importe pas le module promo-seo', (file) => {
    let source = ''
    try {
      source = readFileSync(resolve(ROOT, file), 'utf8')
    } catch {
      return // variante de route non existante : rien à geler
    }
    expect(source).not.toContain('promo-seo')
    expect(source).not.toContain('promoSeoTitle')
    expect(source).not.toContain('PROMO_CURRENT_YEAR')
  })
})
