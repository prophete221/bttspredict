import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ROOT = resolve(__dirname, '..')
const OUT = resolve(ROOT, 'out')

const PROMO_FILES: Array<{ file: string; code: string }> = [
  { file: 'src/app/code-promo-1xbet/page.tsx', code: 'vipbtts' },
  { file: 'src/app/code-promo-1xbet/XbetClient.tsx', code: 'vipbtts' },
  { file: 'src/app/code-promo-linebet/page.tsx', code: 'VISION221' },
  { file: 'src/app/code-promo-linebet/LinebetClient.tsx', code: 'VISION221' },
  { file: 'src/app/code-promo-linebet-senegal/page.tsx', code: 'VISION221' },
  { file: 'src/app/code-promo-linebet-senegal/LinebetClient.tsx', code: 'VISION221' },
  { file: 'src/app/code-promo-melbet/page.tsx', code: 'Bttswin' },
  { file: 'src/app/code-promo-melbet/MelbetClient.tsx', code: 'Bttswin' },
  { file: 'src/app/bonus-888starz/page.tsx', code: 'btts221' },
  { file: 'src/app/bonus-888starz-btts221/page.tsx', code: 'btts221' },
  { file: 'src/app/linebet-promo-code/page.tsx', code: 'VISION221' },
  { file: 'src/app/[locale]/code-promo-1xbet/page.tsx', code: 'vipbtts' },
  { file: 'src/app/[locale]/code-promo-linebet/page.tsx', code: 'VISION221' },
  { file: 'src/app/[locale]/code-promo-linebet-senegal/page.tsx', code: 'VISION221' },
  { file: 'src/app/[locale]/code-promo-melbet/page.tsx', code: 'Bttswin' },
  { file: 'src/app/[locale]/bonus-888starz/page.tsx', code: 'btts221' },
  { file: 'src/app/[locale]/bonus-888starz-btts221/page.tsx', code: 'btts221' },
  { file: 'src/components/bttsbet/LocalizedPromoClient.tsx', code: 'VISION221' },
  { file: 'src/components/bttsbet/Star888PromoClient.tsx', code: 'btts221' },
]

const ROUTE_FILES = [
  'src/app/code-promo-1xbet/page.tsx',
  'src/app/code-promo-linebet/page.tsx',
  'src/app/code-promo-linebet-senegal/page.tsx',
  'src/app/code-promo-melbet/page.tsx',
  'src/app/bonus-888starz/page.tsx',
  'src/app/bonus-888starz-btts221/page.tsx',
  'src/app/[locale]/code-promo-1xbet/page.tsx',
  'src/app/[locale]/code-promo-linebet/page.tsx',
  'src/app/[locale]/code-promo-linebet-senegal/page.tsx',
  'src/app/[locale]/code-promo-melbet/page.tsx',
  'src/app/[locale]/bonus-888starz/page.tsx',
  'src/app/[locale]/bonus-888starz-btts221/page.tsx',
]

describe('Promo page integrity', () => {
  it.each(PROMO_FILES)('$file keeps the exact partner code', ({ file, code }) => {
    expect(readFileSync(resolve(ROOT, file), 'utf8')).toContain(code)
  })

  it('keeps partner-benefit mentions qualified and avoids unsupported worldwide guarantees', () => {
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    const star = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    const source = [localized, star].join('\\n')

    // Advertised benefits may be mentioned, but not as guaranteed activation of a partner code.
    expect(source).toMatch(/Bonus jusqu’à 300 %/)
    expect(source).toMatch(/Bonus up to 300%/)
    expect(source).toMatch(/cashback et bonus hebdomadaires annoncés/i)
    expect(source).toMatch(/cashback and weekly bonuses are announced/i)
    expect(source).toMatch(/Vérifiez votre éligibilité et les conditions/i)
    expect(source).toMatch(/Check your eligibility and the terms/i)
    expect(source).toMatch(/We have not confirmed that it activates a specific promotion/)
    expect(source).toMatch(/Nous n’avons pas confirmé qu’il active une promotion précise/)
    expect(source).not.toMatch(/worldwide bonus|portée mondiale annoncée|offre internationale garantie|رمز دولي: btts221/i)
  })

  it('clearly separates partner codes from operator-confirmed promotions in all languages', () => {
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    const star = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    const status = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoValueContent.tsx'), 'utf8')
    expect(localized).toMatch(/not (?:been )?independently confirmed|have not confirmed/)
    expect(localized).toMatch(/n’ont pas été confirmées indépendamment|n’avons pas confirmé/)
    expect(localized).toMatch(/لم نؤكد/)
    expect(star).toMatch(/not (?:been )?independently confirmed|have not confirmed/)
    expect(star).toMatch(/n’avons pas confirmé/)
    expect(star).toMatch(/لم نؤكد/)
    expect(status).toMatch(/No amount, cashback, weekly bonus or free bet is confirmed/)
    expect(status).toMatch(/Aucun montant, cashback, bonus hebdomadaire ou pari gratuit n’est confirmé/)
    expect(status).toMatch(/لم يتم تأكيد أي مبلغ/)
  })

  it('keeps Arabic content RTL and Latin partner codes isolated', () => {
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    const star = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    const status = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoValueContent.tsx'), 'utf8')
    expect(localized).toContain("dir={langKey === 'ar' ? 'rtl' : 'ltr'}")
    expect(star).toContain('dir={copy.dir}')
    expect(star).toContain('<bdi dir="ltr">')
    expect(status).toContain('<bdi dir="ltr">')
  })

  it('does not publish a generated date as proof of editorial verification', () => {
    for (const file of ROUTE_FILES) {
      const source = readFileSync(resolve(ROOT, file), 'utf8')
      expect(source).not.toContain('getDakarDateString')
      expect(source).not.toContain('dateModified')
    }
    const value = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoValueContent.tsx'), 'utf8')
    expect(value).not.toContain('Page generated on')
    expect(value).not.toContain('تاريخ إنشاء الصفحة')
  })

  it('does not append the duplicated generic verification section to promo routes', () => {
    for (const file of ROUTE_FILES) {
      expect(readFileSync(resolve(ROOT, file), 'utf8')).not.toContain('PromoVerificationGuide')
    }
  })

  it('keeps the Senegal Linebet page market-specific without claiming availability', () => {
    const client = readFileSync(resolve(ROOT, 'src/app/code-promo-linebet-senegal/LinebetClient.tsx'), 'utf8')
    expect(client).toContain('Code promo Linebet Sénégal')
    expect(client).toMatch(/ne confirme ni l’accès au service depuis le pays ni l’acceptation du code/)
    expect(client).not.toMatch(/international|disponible partout|tous les pays/i)
  })
})

describe('Protected SEO routes', () => {
  const baselineFile = resolve(ROOT, 'tests/fixtures/seo-protected-baseline.json')
  const baseline = JSON.parse(readFileSync(baselineFile, 'utf8')) as Record<string, {
    path: string
    title: string | null
    canonical: string | null
  }>
  const hasExport = existsSync(OUT)

  it.each(Object.entries(baseline))('%s keeps its URL, title and canonical', (key, expected) => {
    expect(expected.title).toBeTruthy()
    expect(expected.canonical).toBeTruthy()
    if (!hasExport) return
    const file = resolve(OUT, expected.path.replace(/^\//, ''))
    expect(existsSync(file)).toBe(true)
    const html = readFileSync(file, 'utf8')
    expect(html.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim() ?? null).toBe(expected.title)
    expect(html.match(/<link rel="canonical" href="(.*?)"/)?.[1].trim() ?? null).toBe(expected.canonical)
    expect(key).toBeTruthy()
  })
})
