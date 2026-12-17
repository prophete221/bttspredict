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
  { key: 'linebet', brand: 'LineBet', code: 'VISION221' },
  { key: '1xbet', brand: '1xBet', code: 'vipbtts' },
  { key: 'melbet', brand: 'MelBet', code: 'Bttswin' },
  { key: '888starz', brand: '888Starz', code: 'btts221' },
] as const

describe('titles SEO transactionnels', () => {
  it.each(BOOKMAKERS)('$brand : title FR contient la requête et le code exact', ({ key, brand, code }) => {
    const title = promoSeoTitle(key, 'fr')
    expect(title).toMatch(new RegExp(`^Code promo ${brand} [a-zéû]+ ${PROMO_CURRENT_YEAR} :`))
    expect(title).toContain(code)
    expect(title.length).toBeLessThanOrEqual(65)
    if (key === 'melbet' || key === '888starz') expect(title).toContain('bonus 200 %')
    else if (key === '1xbet') expect(title).toContain('vipbtts, bonus jusqu’à 300 %')
    else expect(title).not.toMatch(/bonus de 300 ?%|bonus 200 ?%/)
  })

  it.each(BOOKMAKERS)('$brand : title EN contient la requête et le code exact', ({ key, brand, code }) => {
    const title = promoSeoTitle(key, 'en')
    expect(title).toMatch(new RegExp(`^${brand} Promo Code [A-Z][a-z]+ ${PROMO_CURRENT_YEAR}:`))
    expect(title).toContain(code)
    expect(title.length).toBeLessThanOrEqual(70)
    if (key === 'melbet' || key === '888starz') expect(title).toContain('200% Bonus')
    else if (key === '1xbet') expect(title).toContain('vipbtts, Welcome Bonus up to 300%')
    else expect(title).not.toMatch(/300% Bonus|200% bonus/)
  })

  it.each(BOOKMAKERS)('$brand : title AR contient la requête et le code exact', ({ key, brand, code }) => {
    const title = promoSeoTitle(key, 'ar')
    expect(title).toContain(`برومو كود ${brand}`)
    expect(title).toContain(code)
    if (key === 'melbet' || key === '888starz') expect(title).toContain('بونص 200%')
    else if (key === '1xbet') expect(title).toContain('vipbtts — مكافأة ترحيب حتى 300%')
    else expect(title).not.toMatch(/بونص 300%|بونص 200%/)
  })

  it('dérive l’année exclusivement du module de date de build', () => {
    expect(PROMO_CURRENT_YEAR).toBe(Number(PROMO_REVIEW_DATE.slice(0, 4)))
    expect(promoSeoTitle('linebet', 'fr')).toContain(String(PROMO_CURRENT_YEAR))
  })

  it('garde la route LineBet Sénégal sans lui attribuer des conditions non prouvées', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      expect(promoSeoTitle('linebet', lang, 'senegal')).toBe(promoSeoTitle('linebet', lang))
      expect(promoSeoDescription('linebet', lang, 'senegal')).toBe(promoSeoDescription('linebet', lang))
    }
  })

  it('garde la variante tutoriel 888Starz distincte de la page principale', () => {
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).toMatch(/^Tutoriel 888Starz/)
    expect(promoSeoTitle('888starz', 'en', 'tutorial')).toMatch(/^888Starz code tutorial/)
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).not.toBe(promoSeoTitle('888starz', 'fr'))
    expect(promoSeoTitle('888starz', 'fr', 'tutorial')).toContain('btts221')
  })
})

describe('descriptions promotionnelles sans conditions inventées', () => {
  it.each(BOOKMAKERS)('$brand : description FR contient le code et 18+', ({ key, code }) => {
    const description = promoSeoDescription(key, 'fr')
    expect(description).toContain(code)
    expect(description).toContain('18+')
    expect(description.length).toBeLessThanOrEqual(180)
    if (key === 'melbet' || key === '888starz') expect(description).toContain('200 %')
    else if (key === '1xbet') {
      expect(description).toContain('bonus de bienvenue de 100 % à 300 % selon le pays')
      expect(description).not.toMatch(/78 ?000|wagering x5|30 jours/)
    } else expect(description).not.toMatch(/300 ?%|200 ?%|78 ?000|130 ?000|wagering x5|30 jours/)
  })

  it.each(BOOKMAKERS)('$brand : description EN contient le code et 18+', ({ key, brand, code }) => {
    const description = promoSeoDescription(key, 'en')
    expect(description.toLowerCase()).toContain(`${brand.toLowerCase()} promo code`)
    expect(description).toContain(code)
    expect(description).toContain('18+')
    expect(description.length).toBeLessThanOrEqual(180)
    if (key === 'melbet' || key === '888starz') expect(description).toContain('200%')
    else if (key === '1xbet') {
      expect(description).toContain('100% to 300% welcome bonus depending on the country')
      expect(description).not.toMatch(/78,000|x5 wagering|30 days/)
    } else expect(description).not.toMatch(/300%|200%|78,000|130,000|x5 wagering|30 days/)
  })

  it.each(BOOKMAKERS)('$brand : description AR contient le code et +18', ({ key, code }) => {
    const description = promoSeoDescription(key, 'ar')
    expect(description).toContain('برومو كود')
    expect(description).toContain(code)
    expect(description).toContain('+18')
    if (key === 'melbet' || key === '888starz') expect(description).toContain('200%')
    else if (key === '1xbet') {
      expect(description).toContain('مكافأة ترحيب من 100% إلى 300% حسب البلد')
      expect(description).not.toMatch(/78,000/)
    } else expect(description).not.toMatch(/300%|200%|78,000|130,000/)
  })

  it('ne contient aucune promesse universelle ni condition commerciale ancienne', () => {
    for (const key of ['linebet'] as const) {
      for (const lang of ['fr', 'en', 'ar'] as const) {
        const text = `${promoSeoTitle(key, lang)} ${promoSeoDescription(key, lang)}`
        expect(text).not.toMatch(/tous les pays du monde|every country worldwide|جميع دول العالم|300 ?%|bonus 200 ?%|78 ?000|130 ?000|wagering x5|x5 wagering|30 jours|30 days/)
      }
    }
  })

  it('888Starz : bonus 200 % établi, jamais 300 % ni cashback', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      const text = `${promoSeoTitle('888starz', lang)} ${promoSeoDescription('888starz', lang)}`
      expect(text).toMatch(/200 ?%/)
      expect(text).not.toMatch(/300 ?%|cashback|tours gratuits|free spins/i)
    }
  })

  it('n’utilise pas les anciens titles de vérification', () => {
    for (const key of ['linebet', '1xbet', 'melbet', '888starz'] as const) {
      for (const lang of ['fr', 'en', 'ar'] as const) {
        expect(promoSeoTitle(key, lang)).not.toMatch(/où le saisir|where to enter and check|مكان إدخاله/)
      }
    }
  })
})

describe('H1 visibles des pages partenaires', () => {
  it.each(BOOKMAKERS)('$brand : H1 = requête exacte + année + code', ({ key, brand, code }) => {
    expect(promoSeoH1(key, 'fr')).toBe(`Code promo ${brand} ${PROMO_CURRENT_YEAR} : ${code}`)
    expect(promoSeoH1(key, 'en')).toBe(`${brand} Promo Code ${PROMO_CURRENT_YEAR}: ${code}`)
    expect(promoSeoH1(key, 'ar')).toBe(`برومو كود ${brand} ${PROMO_CURRENT_YEAR}: ${code}`)
  })

  it('conserve la variante H1 Sénégal de LineBet', () => {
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
      return
    }
    expect(source).not.toContain('promo-seo')
    expect(source).not.toContain('promoSeoTitle')
    expect(source).not.toContain('PROMO_CURRENT_YEAR')
  })
})
