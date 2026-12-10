import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ROOT = resolve(__dirname, '..')
const OUT = resolve(ROOT, 'out')

/** Exact affiliate codes must remain correct; editorial wording is intentionally not frozen. */
const PROMO_FILES: Array<{ file: string; code: string }> = [
  { file: 'src/app/code-promo-1xbet/page.tsx', code: 'vipbtts' },
  { file: 'src/app/code-promo-1xbet/XbetClient.tsx', code: 'vipbtts' },
  { file: 'src/app/code-promo-linebet/page.tsx', code: 'VISION221' },
  { file: 'src/app/code-promo-linebet/LinebetClient.tsx', code: 'VISION221' },
  { file: 'src/app/code-promo-melbet/page.tsx', code: 'Bttswin' },
  { file: 'src/app/code-promo-melbet/MelbetClient.tsx', code: 'Bttswin' },
  { file: 'src/app/bonus-888starz/page.tsx', code: 'btts221' },
  { file: 'src/app/bonus-888starz-btts221/page.tsx', code: 'btts221' },
  { file: 'src/app/linebet-promo-code/page.tsx', code: 'VISION221' },
  { file: 'src/app/[locale]/code-promo-1xbet/page.tsx', code: 'vipbtts' },
  { file: 'src/app/[locale]/code-promo-linebet/page.tsx', code: 'VISION221' },
  { file: 'src/app/[locale]/code-promo-melbet/page.tsx', code: 'Bttswin' },
  { file: 'src/app/[locale]/bonus-888starz/page.tsx', code: 'btts221' },
  { file: 'src/app/[locale]/bonus-888starz-btts221/page.tsx', code: 'btts221' },
  { file: 'src/components/bttsbet/LocalizedPromoClient.tsx', code: 'VISION221' },
  { file: 'src/components/bttsbet/Star888PromoClient.tsx', code: 'btts221' },
  { file: 'src/components/bttsbet/PromoGuideContent.tsx', code: 'VISION221' },
  { file: 'src/components/bttsbet/PromoGuideContent.tsx', code: 'vipbtts' },
  { file: 'src/components/bttsbet/PromoGuideContent.tsx', code: 'Bttswin' },
  { file: 'src/components/bttsbet/PromoGuideContent.tsx', code: 'btts221' },
]

const PROMO_COPY_FILES = [
  'src/app/code-promo-1xbet/page.tsx',
  'src/app/code-promo-1xbet/XbetClient.tsx',
  'src/app/code-promo-linebet/page.tsx',
  'src/app/code-promo-linebet/LinebetClient.tsx',
  'src/app/code-promo-melbet/page.tsx',
  'src/app/code-promo-melbet/MelbetClient.tsx',
  'src/app/bonus-888starz/page.tsx',
  'src/app/bonus-888starz-btts221/page.tsx',
  'src/app/linebet-promo-code/page.tsx',
  'src/app/[locale]/code-promo-1xbet/page.tsx',
  'src/app/[locale]/code-promo-linebet/page.tsx',
  'src/app/[locale]/code-promo-melbet/page.tsx',
  'src/app/[locale]/bonus-888starz/page.tsx',
  'src/app/[locale]/bonus-888starz-btts221/page.tsx',
  'src/components/bttsbet/LocalizedPromoClient.tsx',
  'src/components/bttsbet/Star888PromoClient.tsx',
  'src/components/bttsbet/LinebetInternationalGuide.tsx',
  'src/components/bttsbet/PromoLandingShell.tsx',
  'src/components/bttsbet/PromoVerificationGuide.tsx',
  'src/components/bttsbet/PromoGuideContent.tsx',
  'src/components/bttsbet/PromoCodeFeedback.tsx',
  'src/lib/promo-faq.ts',
] as const

describe('Promo page integrity', () => {
  it.each(PROMO_FILES)('$file retains the exact affiliate code', ({ file, code }) => {
    expect(readFileSync(resolve(ROOT, file), 'utf8')).toContain(code)
  })

  it('does not invent unconfirmed bonus terms or claim partner verification', () => {
    const source = PROMO_COPY_FILES.map(file => readFileSync(resolve(ROOT, file), 'utf8')).join('\n')
    expect(source).not.toMatch(/partner confirms|partner-confirmed|according to the partner|le partenaire confirme|confirmé par le partenaire|selon le partenaire|يؤكد الشريك|وفقًا للشريك/i)
    expect(source).not.toMatch(/100\s*free spins|100\s*لفة مجانية|no wagering requirements|sans condition de mise|بدون شروط مراهنة|first deposit|premier dépôt|dépôt de 1\s*€/i)
  })

  it('does not state that 1xBet or Melbet codes are accepted in every country served', () => {
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    expect(localized).not.toMatch(/it applies in the countries served by 1xBet|s'applique dans les pays desservis par 1xBet|يُطبق في البلدان التي تخدمها 1xBet/i)
    expect(localized).not.toMatch(/it applies in the countries served by Melbet|s'applique dans les pays desservis par Melbet|يُطبق في البلدان التي تخدمها Melbet/i)
    expect(localized).toMatch(/Acceptance is not guaranteed in every country or account/)
    expect(localized).toMatch(/Son acceptation et l’éligibilité dépendent du pays et du compte/)
  })

  it('does not invent mandatory bonus activation or confirmed post-deposit credit', () => {
    const faq = readFileSync(resolve(ROOT, 'src/lib/promo-faq.ts'), 'utf8')
    expect(faq).not.toMatch(/must appear on your bonus balance|doit apparaître sur votre solde bonus|s’active au dépôt d’ouverture|activates at the opening deposit|تُفعّل المكافأة.*إيداع الافتتاح/i)
    expect(faq).not.toMatch(/tick “Participate in bonus offers” at sign-up|cochez « Participer aux offres bonus » à l’inscription|ضع علامة في خانة « المشاركة في عروض المكافآت » عند التسجيل/i)
    expect(faq).toMatch(/only if a promo-code field is displayed/i)
  })

  it('does not present an unverified bonus checkbox as mandatory', () => {
    const localized = readFileSync(resolve(ROOT, 'src/components/bttsbet/LocalizedPromoClient.tsx'), 'utf8')
    const xbet = readFileSync(resolve(ROOT, 'src/app/code-promo-1xbet/XbetClient.tsx'), 'utf8')
    const melbet = readFileSync(resolve(ROOT, 'src/app/code-promo-melbet/MelbetClient.tsx'), 'utf8')
    expect(localized).not.toMatch(/case .*active le bonus|box .*activates the bonus|خانة .*تفعّل المكافأة/i)
    expect(xbet).not.toMatch(/cocher les offres bonus|tick the bonus offers box/i)
    expect(melbet).not.toMatch(/Cocher « Participer aux offres bonus »/)
  })

  it('keeps the Linebet Senegal page useful without asserting country availability or fake registration methods', () => {
    const page = readFileSync(resolve(ROOT, 'src/app/code-promo-linebet-senegal/page.tsx'), 'utf8')
    const client = readFileSync(resolve(ROOT, 'src/app/code-promo-linebet-senegal/LinebetClient.tsx'), 'utf8')
    expect(page).toContain('Code promo Linebet Sénégal VISION221')
    expect(client).toContain('Vérifier l’accès depuis le Sénégal')
    expect(client).not.toMatch(/du Sénégal à la Côte d’Ivoire|Kenya et le Maroc|tous mènent au même formulaire|cocher « Participer aux offres bonus »/)
  })

  it('qualifies the 888Starz worldwide offer as an advertised claim, not guaranteed account eligibility', () => {
    const star888 = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    const faq = readFileSync(resolve(ROOT, 'src/lib/promo-faq.ts'), 'utf8')
    expect(star888).toMatch(/worldwide claim|portée mondiale annoncée|نطاق عالمي معلن/i)
    expect(faq).toMatch(/not guaranteed in every country or account|ne sont pas garanties dans chaque pays|غير مضمونين في كل بلد/i)
  })

  it('uses the international Linebet route and does not restrict the code to Senegal', () => {
    const page = readFileSync(resolve(ROOT, 'src/app/code-promo-linebet/page.tsx'), 'utf8')
    const client = readFileSync(resolve(ROOT, 'src/app/code-promo-linebet/LinebetClient.tsx'), 'utf8')
    expect(page).toContain("const PAGE_URL = `${SITE_URL}/code-promo-linebet`")
    expect(client).not.toMatch(/réservé(?:e)? au Sénégal|uniquement au Sénégal/i)
    const guide = readFileSync(resolve(ROOT, 'src/components/bttsbet/LinebetInternationalGuide.tsx'), 'utf8')
    expect(guide).toMatch(/code promo Linebet/i)
    expect(guide).not.toMatch(/Sénégal|Senegal|Orange Money|Wave|MTN|M-Pesa|rollover|cote minimale/i)
  })

  it('keeps affiliate disclosure in the shared promo shell and the standalone 888Starz client', () => {
    const shell = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoLandingShell.tsx'), 'utf8')
    expect(shell).toMatch(/affiliateDisclosure|data-affiliate-disclosure/)

    const star888 = readFileSync(resolve(ROOT, 'src/components/bttsbet/Star888PromoClient.tsx'), 'utf8')
    expect(star888).toMatch(/affiliateDisclosure|data-affiliate-disclosure/)
  })

  it('locks the phase-2 guide sections (code list, monthly bonus, sign-up, app, coupon check) in all languages', () => {
    const source = readFileSync(resolve(ROOT, 'src/components/bttsbet/PromoGuideContent.tsx'), 'utf8')
    const ids = [
      // FR
      'liste-codes', 'bonus-mensuel', 'inscription', 'application-apk', 'verifier-coupon',
      // EN
      'code-list', 'monthly-bonus', 'sign-up', 'mobile-app', 'coupon-check',
      // AR
      'قائمة-الرموز', 'المكافأة-الشهرية', 'التسجيل', 'التطبيق', 'فحص-القسيمة',
    ]
    for (const id of ids) {
      expect(source).toContain(`id: '${id}'`)
    }
    // Sommaire étendu : 12 entrées dans les trois langues.
    for (const anchors of [
      "'le-code-aujourdhui', 'les-bonus', 'activation', 'pays', 'liste-codes', 'bonus-mensuel', 'depot', 'inscription', 'application-apk', 'verifier-coupon', 'code-refuse', 'verdict'",
      "'the-code-today', 'the-bonuses', 'activation', 'countries', 'code-list', 'monthly-bonus', 'deposit', 'sign-up', 'mobile-app', 'coupon-check', 'code-rejected', 'verdict'",
    ]) {
      expect(source).toContain(anchors)
    }
  })

  it('keeps the honest single-code answer (no invented per-country or per-month codes)', () => {
    const faq = readFileSync(resolve(ROOT, 'src/lib/promo-faq.ts'), 'utf8')
    // La liste par pays et le calendrier mensuel affirment un code unique international.
    expect(faq).toMatch(/un seul code est présenté par BTTSPredict/)
    expect(faq).toMatch(/a single code is presented by BTTSPredict/)
  })

  it('does not claim unverified local payment methods or country eligibility', () => {
    const files = [
      'src/app/code-promo-1xbet/page.tsx',
      'src/app/code-promo-melbet/page.tsx',
      'src/app/[locale]/code-promo-1xbet/page.tsx',
      'src/app/[locale]/code-promo-melbet/page.tsx',
      'src/app/[locale]/code-promo-linebet-senegal/page.tsx',
      'src/app/code-promo-linebet-senegal/LinebetClient.tsx',
    ]
    const source = files.map(file => readFileSync(resolve(ROOT, file), 'utf8')).join('\\n')
    expect(source).not.toMatch(/Mobile Money|Orange Money|Wave|MTN|M-Pesa|African countries|pays africains|بلدان إفريقيا|المحفظة النقالة|17 African countries|17 بلدًا إفريقيًا/i)
  })

  it('adds dateModified freshness to the promo Article JSON-LD (FR root + localized pages)', () => {
    for (const page of [
      'src/app/code-promo-1xbet/page.tsx',
      'src/app/code-promo-linebet/page.tsx',
      'src/app/code-promo-melbet/page.tsx',
      'src/app/bonus-888starz/page.tsx',
      'src/app/[locale]/code-promo-1xbet/page.tsx',
      'src/app/[locale]/code-promo-linebet/page.tsx',
      'src/app/[locale]/code-promo-melbet/page.tsx',
      'src/app/[locale]/bonus-888starz/page.tsx',
      'src/app/[locale]/bonus-888starz-btts221/page.tsx',
    ]) {
      expect(readFileSync(resolve(ROOT, page), 'utf8')).toContain('dateModified')
    }
  })
})

describe('Routes SEO protégées hors pages promotionnelles', () => {
  const baselineFile = resolve(ROOT, 'tests/fixtures/seo-protected-baseline.json')
  const baseline = JSON.parse(readFileSync(baselineFile, 'utf8')) as Record<string, {
    path: string
    title: string | null
    canonical: string | null
  }>
  const hasExport = existsSync(OUT)

  it.each(Object.entries(baseline))('%s conserve son URL, son titre et son canonical', (key, expected) => {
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
