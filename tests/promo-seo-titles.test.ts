import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { promoSeoDescription, promoSeoH1, promoSeoTitle } from '../src/lib/promo-seo'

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

  it('uses partner-announced language and operator eligibility caveats in shared clients', () => {
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    const star = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    const status = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoValueContent.tsx'), 'utf8')
    const source = [localized, star, status].join('\\n')
    expect(source).toMatch(/Avantages partenaires annoncés/)
    expect(source).toMatch(/Advertised partner benefits/)
    expect(source).toMatch(/المزايا الشريكة المعلنة/)
    expect(source).toMatch(/bonus de 300 %|300% bonus|مكافأة 300%/)
    expect(source).toMatch(/cashback/)
    expect(source).toMatch(/bonus hebdomadaires|weekly bonuses|مكافآت أسبوعية/)
    expect(source).toMatch(/free spins|لفات مجانية/)
    expect(source).toMatch(/éligibilité.*pays|eligibility.*country|الأهلية.*البلد/i)
    expect(source).toMatch(/ne garantit pas son activation|does not guarantee activation|لا يضمن التفعيل/)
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

  it('publishes only the honest build date as freshness signal, never as offer verification', () => {
    for (const file of ROUTE_FILES) {
      const source = readFileSync(resolve(ROOT, file), 'utf8')
      expect(source).not.toContain('getDakarDateString')
      // JSON-LD dateModified must come from the single generated build-date module.
      if (source.includes('dateModified')) {
        expect(source).toContain("from '@/lib/promo-build-date.generated'")
      }
    }
    const value = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoValueContent.tsx'), 'utf8')
    expect(value).not.toContain('Page generated on')
    expect(value).not.toContain('تاريخ إنشاء الصفحة')
    expect(value).not.toMatch(/offer verified|offre vérifiée|تم التحقق من العرض/)
    const generated = readFileSync(resolve(ROOT, 'src/lib/promo-build-date.generated.ts'), 'utf8')
    expect(generated).toMatch(/not a claim that an operator offer was verified/)
  })

  it('does not append the duplicated generic verification section to promo routes', () => {
    for (const file of ROUTE_FILES) {
      expect(readFileSync(resolve(ROOT, file), 'utf8')).not.toContain('PromoVerificationGuide')
    }
  })

  it('keeps the Senegal Linebet page market-specific with conditional eligibility', () => {
    const client = readFileSync(resolve(ROOT, 'src/app/code-promo-linebet-senegal/LinebetClient.tsx'), 'utf8')
    const localized = readFileSync(resolve(ROOT, 'src/app/[locale]/code-promo-linebet-senegal/page.tsx'), 'utf8')
    expect(client).toContain("promoSeoH1('linebet', 'fr', 'senegal')")
    const h1 = promoSeoH1('linebet', 'fr', 'senegal')
    expect(h1).toContain('Code promo Linebet Sénégal')
    expect(h1).toContain('VISION221')
    expect(client).toMatch(/recherches liées au Sénégal/)
    expect(client).toMatch(/usage international/)
    expect(client).toMatch(/éligibilité.*pays.*compte/)
    expect(localized).toContain('variant="senegal"')
    expect(localized).toContain("promoSeoTitle('linebet', 'en', 'senegal')")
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


describe('distinction des intentions SEO 888Starz', () => {
  it('distingue la page code partenaire de la page tutoriel sans changer les URL', () => {
    const main = readFileSync(resolve(ROOT, 'src/app/bonus-888starz/page.tsx'), 'utf8')
    const tutorial = readFileSync(resolve(ROOT, 'src/app/bonus-888starz-btts221/page.tsx'), 'utf8')
    const localized = readFileSync(resolve(ROOT, 'src/app/[locale]/bonus-888starz-btts221/page.tsx'), 'utf8')
    // La page principale garde l'intention transactionnelle ; la variante btts221
    // est un tutoriel (variante « tutorial » du module promo-seo).
    expect(main).toContain("promoSeoTitle('888starz'")
    expect(main).not.toContain("'tutorial'")
    expect(main).toContain('Code promo 888Starz btts221')
    expect(tutorial).toContain("promoSeoTitle('888starz', 'fr', 'tutorial')")
    expect(localized).toContain("promoSeoTitle('888starz', 'en', 'tutorial')")
    expect(tutorial).toContain('const PAGE_URL = `\u0024{SITE_URL}/\u0024{SLUG}`')
    expect(localized).toContain('const SLUG = \'bonus-888starz-btts221\'')
  })
})


describe('Promo metadata budgets', () => {
  it('keeps promo titles at or below 60 characters and descriptions at or below 160', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      for (const brand of ['linebet', '1xbet', 'melbet', '888starz'] as const) {
        expect(promoSeoTitle(brand, lang).length).toBeLessThanOrEqual(60)
        expect(promoSeoDescription(brand, lang).length).toBeLessThanOrEqual(160)
      }
      expect(promoSeoTitle('linebet', lang, 'senegal').length).toBeLessThanOrEqual(60)
      expect(promoSeoDescription('linebet', lang, 'senegal').length).toBeLessThanOrEqual(160)
      expect(promoSeoTitle('888starz', lang, 'tutorial').length).toBeLessThanOrEqual(60)
      expect(promoSeoDescription('888starz', lang, 'tutorial').length).toBeLessThanOrEqual(160)
    }
    for (const path of ['src/app/codes-promo/page.tsx', 'src/app/en/promo-codes/page.tsx']) {
      const source = readFileSync(resolve(ROOT, path), 'utf8')
      const title = source.match(/const TITLE = '([^']+)'/)?.[1] ?? ''
      const description = source.match(/const DESCRIPTION = '([^']+)'/)?.[1] ?? ''
      expect(title.length).toBeGreaterThan(0)
      expect(title.length).toBeLessThanOrEqual(60)
      expect(description.length).toBeGreaterThan(0)
      expect(description.length).toBeLessThanOrEqual(160)
    }
  })
})