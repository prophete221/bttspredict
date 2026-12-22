import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { buildPromoRelatedLinks } from '@/components/bttsbet/PromoRelatedLinks'
import { parseMatchesPayload } from '@/components/bttsbet/FreePredictions'
import { GEMINI_MODEL_ID } from '@/lib/gemini-predictions'

describe('corrections promo sûres 2026-12-22', () => {
  it('rend le footer sur les huit pages promo EN/AR', () => {
    for (const path of [
      'src/app/[locale]/code-promo-1xbet/page.tsx',
      'src/app/[locale]/code-promo-linebet/page.tsx',
      'src/app/[locale]/code-promo-melbet/page.tsx',
      'src/app/[locale]/bonus-888starz/page.tsx',
    ]) {
      const source = readFileSync(path, 'utf8')
      expect(source, path).toContain("import Footer from '@/components/bttsbet/Footer'")
      expect(source, path).toContain('<Footer initialLocale={lang} />')
    }
  })

  it('place le consentement sous modale/navigation/sticky et au-dessus des barres mobiles', () => {
    const css = readFileSync('src/app/liquid-glass-2026.css', 'utf8')
    expect(css).toContain('html body .cookie-consent-panel{\n  z-index:35!important;')
    expect(css).toContain('inset-block-end:calc(152px + env(safe-area-inset-bottom,0px))!important')
    expect(css).toContain('body:has(.cookie-consent-panel) #main-content')
  })

  it('garde vipbtts et btts221 en minuscules visuelles dans les H1', () => {
    const css = readFileSync('src/components/bttsbet/OneXbetRefonte.module.css', 'utf8')
    const onexbet = readFileSync('src/components/bttsbet/OneXbetRefonte.tsx', 'utf8')
    const promo = readFileSync('src/components/bttsbet/PromoRefonte.tsx', 'utf8')
    expect(css).toContain('h1.title .titleCode { text-transform: none !important; }')
    expect(onexbet).toContain('className={styles.titleCode}>{code}</bdi>')
    expect(promo).toContain('className={styles.titleCode}>{b.code}</bdi>')
  })

  it('pointe la navigation arabe vers les routes AR restaurées', () => {
    const navbar = readFileSync('src/components/bttsbet/Navbar.tsx', 'utf8')
    for (const path of ['/', '/btts/predictions/today', '/over-2-5/predictions/today', '/btts-and-over-2-5-predictions-today', '/ai-correct-score-predictions', '/statistiques', '/methodologie', '/jouer-responsable']) {
      expect(navbar).toContain(`localizedPath('${path}', lang)`)
    }
    expect(navbar).toContain('const promoLocale: Locale = lang')
    expect(navbar).toContain("results: localizedPath('/resultats-verifies', nonPromoLocale)")
  })

  it('ajoute les guides même langue à LineBet et 888Starz sans retirer les liens actuels', () => {
    expect(buildPromoRelatedLinks('linebet', 'fr').map((link) => link.href)).toEqual(expect.arrayContaining([
      '/en/code-promo-linebet', '/codes-promo', '/code-promo-1xbet', '/code-promo-melbet', '/bonus-888starz',
    ]))
    expect(buildPromoRelatedLinks('888starz', 'en').map((link) => link.href)).toEqual(expect.arrayContaining([
      '/en/bonus-888starz-btts221', '/en/promo-codes', '/en/code-promo-1xbet', '/en/code-promo-linebet', '/en/code-promo-melbet',
    ]))
  })

  it('corrige les libellés FR taux de taux et L’taux issus du flux', () => {
    const matches = parseMatchesPayload({
      free: [{
        match: 'A vs B', home: 'A', away: 'B', league: 'Test', date: '2099-01-01', time: '20:00',
        ai_source: 'gemini-stats-v1', ai_abstain: false, ai_model: GEMINI_MODEL_ID,
        ai_response_status: 'pick', ai_market: 'BTTS', modelEngine: 'gemini-stats-v1',
        type: 'BTTS', prediction: 'Oui', proba: 0.6,
        ai_reasons: ['Le taux de btts_rate est élevé.', "L'btts_rate confirme."],
        predictions: [{ modelEngine: GEMINI_MODEL_ID, type: 'BTTS', prediction: 'Oui', proba: 0.6 }],
      }],
    })
    expect(matches[0]?.aiReasons).toEqual(['Le taux BTTS est élevé.', 'Le taux BTTS confirme.'])
  })
})
