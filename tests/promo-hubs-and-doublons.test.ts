import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import sitemap from '@/app/sitemap'
import { ARABIC_PROMO_PATHS } from '@/lib/arabic-promo-routes'
import { buildPromoRelatedLinks } from '@/components/bttsbet/PromoRelatedLinks'

const HUB_FR = 'https://bttspredict.com/codes-promo'
const HUB_EN = 'https://bttspredict.com/en/promo-codes'
const SENEGAL_FR = 'https://bttspredict.com/code-promo-linebet-senegal'
const SENEGAL_EN = 'https://bttspredict.com/en/code-promo-linebet-senegal'

describe('hubs promotionnels FR/EN', () => {
  const entries = sitemap()

  it('publie les deux hubs avec hreflang réciproques et x-default FR', () => {
    const fr = entries.find((entry) => entry.url === HUB_FR)
    const en = entries.find((entry) => entry.url === HUB_EN)
    expect(fr).toBeDefined()
    expect(en).toBeDefined()
    const expected = { fr: HUB_FR, en: HUB_EN, 'x-default': HUB_FR }
    expect(fr?.alternates?.languages).toEqual(expected)
    expect(en?.alternates?.languages).toEqual(expected)
  })

  it('garde le nombre d’entrées arabes strictement égal aux cinq routes promo autorisées', () => {
    const arabicEntries = entries.filter((entry) => entry.url.startsWith('https://bttspredict.com/ar'))
    expect(arabicEntries).toHaveLength(ARABIC_PROMO_PATHS.length)
    expect(entries.some((entry) => entry.url === 'https://bttspredict.com/ar/codes-promo')).toBe(false)
  })

  it('affiche les quatre codes exacts et la casse verrouillée sur le hub FR', () => {
    const source = readFileSync('src/app/codes-promo/page.tsx', 'utf8')
    for (const code of ['vipbtts', 'VISION221', 'Bttswin', 'btts221']) {
      expect(source).toContain(code)
    }
    expect(source).toContain('canonical: PAGE_URL')
    expect(source).toContain('rel="sponsored nofollow noopener"')
    // Confiance : les avantages partenaires confirmés sont affichés sur le hub FR.
    expect(source).toMatch(/Avantages confirmés pour tous les partenaires|avantages partenaires confirmés/)
    expect(source).toMatch(/bonus de 300 %/)
    expect(source).toMatch(/cashback/)
    expect(source).toMatch(/tous les pays\s*\n?\s*du monde|tous les pays du monde/)
    expect(source).not.toMatch(/garanti|guaranteed/i)
    expect(source).not.toMatch(/non confirmées|pas confirmées|n’ont pas été confirmées/)
  })

  it('affiche les quatre codes exacts sur le hub EN et renvoie vers le hub FR', () => {
    const source = readFileSync('src/app/en/promo-codes/page.tsx', 'utf8')
    for (const code of ['vipbtts', 'VISION221', 'Bttswin', 'btts221']) {
      expect(source).toContain(code)
    }
    expect(source).toContain('canonical: PAGE_URL')
    expect(source).toContain('rel="sponsored nofollow noopener"')
    expect(source).toMatch(/300% bonus, cashback, weekly bonuses and free spins every week/)
    expect(source).toMatch(/every country worldwide/)
    expect(source).not.toMatch(/guaranteed|not independently confirmed/i)
  })


  it('ne rend qu’un seul bloc de liens contextuels et évite la promesse « vérifiés »', () => {
    const shell = readFileSync('src/components/bttsbet/PromoLandingShell.tsx', 'utf8')
    const related = readFileSync('src/components/bttsbet/PromoRelatedLinks.tsx', 'utf8')
    expect(shell).not.toContain('crossLinks')
    expect(shell).not.toContain('bp-promo__other')
    expect(related).toContain('Tous les codes promo partenaires')
    expect(related).toContain('All partner promo codes')
    expect(related).toContain('Page générée le')
    expect(related).not.toContain('Page vérifiée le')
    expect(related).not.toMatch(/300\s*%|cashback.{0,35}weekly bonus|bonus annoncé.{0,35}300|advertised bonus.{0,35}300|all countries/i)
    expect(related).not.toContain('emerald')
  })

  it('expose les deux pages hub comme routes Next existantes', () => {
    expect(readFileSync('src/app/codes-promo/page.tsx', 'utf8')).toContain('export default function')
    expect(readFileSync('src/app/en/promo-codes/page.tsx', 'utf8')).toContain('export default function')
  })
})

describe('résolution du doublon Linebet (Sénégal vs international)', () => {
  it('supprime les 301 Sénégal du .htaccess et conserve la redirection legacy plate', () => {
    const htaccess = readFileSync('public/.htaccess', 'utf8')
    expect(htaccess).not.toContain('code-promo-linebet-senegal/?$ /code-promo-linebet')
    expect(htaccess).not.toContain('en/code-promo-linebet-senegal/?$ /en/code-promo-linebet')
    expect(htaccess).toContain('RewriteRule ^linebet-promo-code/?$ /en/code-promo-linebet [R=301,L]')
    expect(htaccess).toContain('RewriteRule ^faille-fifa/?$ / [R=301,L]')
  })

  it('liste les deux pages Sénégal (FR + EN) dans le sitemap', () => {
    const urls = new Set(sitemap().map((entry) => entry.url))
    expect(urls.has(SENEGAL_FR)).toBe(true)
    expect(urls.has(SENEGAL_EN)).toBe(true)
  })

  it('croise les deux pages Sénégal et internationales avec des ancres descriptives', () => {
    const fr = buildPromoRelatedLinks('linebet-senegal', 'fr')
    expect(fr.map((link) => link.href)).toContain('/code-promo-linebet')
    const intlFr = buildPromoRelatedLinks('linebet', 'fr')
    // La page internationale ne doit pas renvoyer vers l’ancienne page locale :
    // cela brouillerait l’intention principale et recréerait un lien croisé inutile.
    expect(intlFr.map((link) => link.href)).not.toContain('/code-promo-linebet-senegal')
    expect(intlFr.map((link) => link.href)).toContain('/en/code-promo-linebet')
    const en = buildPromoRelatedLinks('linebet-senegal', 'en')
    expect(en.map((link) => link.href)).toContain('/en/code-promo-linebet')
  })
})

describe('résolution du doublon 888Starz (offre vs tutoriel btts221)', () => {
  it('croise la page offre et la page tutoriel dans chaque langue', () => {
    expect(buildPromoRelatedLinks('888starz', 'fr').map((link) => link.href)).toContain('/bonus-888starz-btts221')
    expect(buildPromoRelatedLinks('888starz-tutorial', 'fr').map((link) => link.href)).toContain('/bonus-888starz')
    expect(buildPromoRelatedLinks('888starz', 'en').map((link) => link.href)).toContain('/en/bonus-888starz-btts221')
    expect(buildPromoRelatedLinks('888starz-tutorial', 'en').map((link) => link.href)).toContain('/en/bonus-888starz')
  })
})

describe('maillage interne des pages promo', () => {
  const wiredPages = [
    'src/app/code-promo-linebet/page.tsx',
    'src/app/code-promo-linebet-senegal/page.tsx',
    'src/app/code-promo-1xbet/page.tsx',
    'src/app/code-promo-melbet/page.tsx',
    'src/app/bonus-888starz/page.tsx',
    'src/app/bonus-888starz-btts221/page.tsx',
    'src/app/[locale]/code-promo-linebet/page.tsx',
    'src/app/[locale]/code-promo-linebet-senegal/page.tsx',
    'src/app/[locale]/code-promo-1xbet/page.tsx',
    'src/app/[locale]/code-promo-melbet/page.tsx',
    'src/app/[locale]/bonus-888starz/page.tsx',
    'src/app/[locale]/bonus-888starz-btts221/page.tsx',
  ]

  it.each(wiredPages)('câble PromoRelatedLinks dans %s', (path) => {
    const source = readFileSync(path, 'utf8')
    expect(source).toContain("import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'")
    expect(source).toMatch(/<PromoRelatedLinks bookmaker="[a-z0-9-]+" (lang=\{lang\}|lang="[a-z]+") \/>/)
  })

  it('ne place aucun lien hub dans les pages arabes (routes AR verrouillées aux cinq promos)', () => {
    for (const lang of ['fr', 'en'] as const) {
      // sanity : les hubs existent bien côté FR/EN
      expect(buildPromoRelatedLinks('1xbet', lang).map((link) => link.href)).toContainEqual(
        expect.stringMatching(/^\/(codes-promo|en\/promo-codes)$/),
      )
    }
    const arHrefs = buildPromoRelatedLinks('1xbet', 'ar').map((link) => link.href)
    expect(arHrefs.length).toBeGreaterThan(0)
    for (const href of arHrefs) {
      expect(href).toMatch(/^\/ar\/(code-promo-(1xbet|linebet|melbet)|bonus-888starz(-btts221)?)$/)
    }
  })
})
