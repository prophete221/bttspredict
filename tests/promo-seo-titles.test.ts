import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { promoSeoH1, promoSeoTitle, promoSeoDescription } from '../src/lib/promo-seo'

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

  it('keeps promo copy server-rendered and isolates only the code actions in the client', () => {
    const shell = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoLandingShell.tsx'), 'utf8')
    const actions = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoCodeActions.tsx'), 'utf8')
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    const star = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    const starActions = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoActions.tsx'), 'utf8')
    expect(shell).not.toMatch(/^['"]use client['"]/)
    expect(shell).not.toContain('useState')
    expect(shell).toContain('<details open={index === 0}>')
    expect(actions).toMatch(/^['"]use client['"]/)
    expect(actions).toContain('copyTextToClipboard(p.code)')
    expect(localized).not.toMatch(/^['"]use client['"]/)
    expect(localized).toContain("lang: 'fr' | 'en' | 'ar'")
    expect(star).not.toMatch(/^['"]use client['"]/)
    expect(star).not.toContain('useState')
    expect(starActions).toMatch(/^['"]use client['"]/)
    expect(starActions).toContain('copyTextToClipboard(p.code)')
    for (const file of [
      'src/app/code-promo-1xbet/XbetClient.tsx',
      'src/app/code-promo-linebet/LinebetClient.tsx',
      'src/app/code-promo-linebet-senegal/LinebetClient.tsx',
      'src/app/code-promo-melbet/MelbetClient.tsx',
    ]) {
      expect(readFileSync(resolve(ROOT, file), 'utf8')).not.toMatch(/^['"]use client['"]/)
    }
  })

  it('states the owner-confirmed partner benefits on both shared promo clients', () => {
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    const star = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    const source = [localized, star].join('\n')
    expect(source).toMatch(/Avantages partenaires confirmés/)
    expect(source).toMatch(/Confirmed partner benefits/)
    expect(source).toMatch(/المزايا الشريكة المؤكدة/)
    expect(source).toMatch(/bonus de 300 %|300% bonus|مكافأة 300%/)
    expect(source).toMatch(/cashback/)
    expect(source).toMatch(/bonus hebdomadaires|weekly bonuses|مكافآت أسبوعية/)
    expect(source).toMatch(/free spins|لفات مجانية/)
    expect(source).toMatch(/tous les pays du monde|every country worldwide|جميع دول العالم/)
  })

  it('applies the owner-confirmed benefits uniformly in the three languages on every shared client', () => {
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    const star = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    const status = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoValueContent.tsx'), 'utf8')
    for (const [source, fr, en, ar] of [
      [localized, 'Avantages partenaires confirmés : bonus de 300 %', 'Confirmed partner benefits: 300% bonus', 'المزايا الشريكة المؤكدة: مكافأة 300%'],
      [star, 'Avantages partenaires confirmés : bonus de 300 %', 'Confirmed partner benefits: 300% bonus', 'المزايا الشريكة المؤكدة: مكافأة 300%'],
    ] as Array<[string, string, string, string]>) {
      expect(source).toContain(fr)
      expect(source).toContain(en)
      expect(source).toContain(ar)
      expect(source).toMatch(/tous les pays du monde|every country worldwide|جميع دول العالم/)
    }
    expect(status).toContain('Avant de valider le code')
    expect(status).toContain('Before you confirm the code')
    expect(status).toContain('قبل تأكيد الرمز')
    expect(status).toMatch(/conditions|terms|الشروط/)
    expect(status).toContain('bonus de 300 %')
    expect(status).toContain('300% bonus')
    expect(status).toContain('مكافأة 300%')
    expect(status).toContain('tous les pays du monde')
    expect(status).toContain('every country worldwide')
    expect(status).toContain('جميع دول العالم')
    expect(status).toMatch(/cashback/)
    expect(status).toMatch(/bonus hebdomadaires/)
    expect(status).toMatch(/weekly bonuses/)
    expect(status).toMatch(/مكافآت أسبوعية/)
    expect(status).toMatch(/free spins/)
    expect(status).toMatch(/لفات مجانية/)
    expect(status).not.toMatch(/n’avons pas confirmé|not been independently confirmed|لم نؤكد|ne confirme pas|does not confirm|لا تؤكد/)
  })

  it('keeps localized Article JSON-LD descriptions aligned with page metadata', () => {
    const localizedPages = [
      ['src/app/[locale]/code-promo-1xbet/page.tsx', "promoSeoDescription('1xbet', 'en')", "promoSeoDescription('1xbet', 'ar')"],
      ['src/app/[locale]/code-promo-melbet/page.tsx', "promoSeoDescription('melbet', 'en')", "promoSeoDescription('melbet', 'ar')"],
      ['src/app/[locale]/bonus-888starz/page.tsx', "promoSeoDescription('888starz', 'en')", "promoSeoDescription('888starz', 'ar')"],
      ['src/app/[locale]/code-promo-linebet-senegal/page.tsx', "promoSeoDescription('linebet', 'en', 'senegal')", "promoSeoDescription('linebet', 'ar', 'senegal')"],
    ] as const
    for (const [file, english, arabic] of localizedPages) {
      const source = readFileSync(resolve(ROOT, file), 'utf8')
      expect(source).toContain(`description: locale === 'en' ? ${english} : ${arabic}`)
    }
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

  it('keeps the Senegal Linebet page market-specific with the confirmed worldwide benefits', () => {
    const client = readFileSync(resolve(ROOT, 'src/app/code-promo-linebet-senegal/LinebetClient.tsx'), 'utf8')
    // Le H1 visible provient du module SEO transactionnel, variante Sénégal.
    expect(client).toContain("promoSeoH1('linebet', 'fr', 'senegal')")
    const h1 = promoSeoH1('linebet', 'fr', 'senegal')
    expect(h1).toContain('Code promo Linebet Sénégal')
    expect(h1).toContain('VISION221')
    expect(client).toContain('SÉNÉGAL')
    expect(client).toMatch(/les recherches liées au Sénégal/)
    expect(client).toMatch(/bonus de 300 %/)
    expect(client).toMatch(/tous les pays du monde, Sénégal inclus/)
    expect(client).not.toMatch(/ne confirme|disponibilité.*non confirmée|éligibilité non confirmée/)
  })
})

describe('Promo metadata quality', () => {
  it('keeps every promo title concise and every description within snippet length', () => {
    const languages = ['fr', 'en', 'ar'] as const
    const brands = ['linebet', '1xbet', 'melbet', '888starz'] as const
    for (const lang of languages) {
      for (const brand of brands) {
        const title = promoSeoTitle(brand, lang)
        const description = promoSeoDescription(brand, lang)
        expect(title.length, `${brand}/${lang} title: ${title}`).toBeLessThanOrEqual(46)
        expect(description.length, `${brand}/${lang} description: ${description}`).toBeLessThanOrEqual(160)
        expect(title).toContain(brand === '1xbet' ? '1xBet' : brand === '888starz' ? '888Starz' : brand === 'melbet' ? 'Melbet' : 'Linebet')
        expect(description).toContain(brand === 'linebet' ? 'VISION221' : brand === '1xbet' ? 'vipbtts' : brand === 'melbet' ? 'Bttswin' : 'btts221')
      }
      for (const variant of ['senegal', 'tutorial'] as const) {
        const title = promoSeoTitle(variant === 'senegal' ? 'linebet' : '888starz', lang, variant)
        const description = promoSeoDescription(variant === 'senegal' ? 'linebet' : '888starz', lang, variant)
        expect(title.length, `${variant}/${lang} title: ${title}`).toBeLessThanOrEqual(46)
        expect(description.length, `${variant}/${lang} description: ${description}`).toBeLessThanOrEqual(160)
      }
    }
  })

  it('uses immutable caching only for fingerprinted static assets and keeps HTML uncached', () => {
    const rules = readFileSync(resolve(ROOT, 'public/.htaccess'), 'utf8')
    expect(rules).toContain('SetEnvIf Request_URI "^/_next/static/" immutable_next_asset')
    expect(rules).toContain('Header set Cache-Control "public, max-age=31536000, immutable" env=immutable_next_asset')
    expect(rules).toContain('Header always set Cache-Control "no-cache, no-store, must-revalidate"')
  })

  it('keeps both promotional hubs within metadata snippet limits', () => {
    for (const file of ['src/app/codes-promo/page.tsx', 'src/app/en/promo-codes/page.tsx']) {
      const source = readFileSync(resolve(ROOT, file), 'utf8')
      const title = source.match(/const TITLE = '([^']+)'/)?.[1]
      const description = source.match(/const DESCRIPTION = '([^']+)'/)?.[1]
      expect(title, file).toBeTruthy()
      expect(description, file).toBeTruthy()
      expect(title!.length, `${file} title: ${title}`).toBeLessThanOrEqual(46)
      expect(description!.length, `${file} description: ${description}`).toBeLessThanOrEqual(160)
      for (const code of ['vipbtts', 'VISION221', 'Bttswin', 'btts221']) {
        expect(source).toContain(code)
      }
    }
  })

  it('keeps each bookmaker intent distinct in French titles', () => {
    const titles = ['linebet', '1xbet', 'melbet', '888starz'].map(brand => promoSeoTitle(brand as 'linebet' | '1xbet' | 'melbet' | '888starz', 'fr'))
    expect(new Set(titles).size).toBe(4)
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
