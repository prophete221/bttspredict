import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'

const brands = [
  ['linebet', 'VISION221'],
  ['1xbet', 'vipbtts'],
  ['melbet', 'Bttswin'],
  ['888starz', 'btts221'],
] as const

describe('contenu promotionnel public', () => {
  it.each(brands)('affiche le bon code et des conditions locales vérifiables pour %s', (bookmaker, code) => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      const html = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker, lang }))
      expect(html).toContain(code)
      expect(html).toContain('data-promo-editorial')
      expect(html).toContain(lang === 'ar' ? 'dir="rtl"' : 'dir="ltr"')
      expect(html).toMatch(/offers|offre|promotion|العروض/i)
      expect(html).toMatch(/country|pays|بلد/i)
      expect(html).not.toMatch(/78 ?000|130 ?000|300 ?%|wagering x5|30 days|30 jours|8 times the bonus|8 fois le bonus/i)
      expect(html).not.toMatch(/cashback|free spins|bonus hebdomadaires/i)
    }
  })

  it('conserve les liens officiels et les parcours d’inscription existants', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'en' }))
    const star = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: '888starz', lang: 'fr' }))
    expect(fr).toContain('https://melbet-sn.com/en/bonus/rules/1st')
    expect(fr).toContain('https://melbet-sn.com/en/registration')
    expect(en).toContain('https://linebet.com/en/promotions/1st')
    expect(en).toContain('https://linebet.com/en/registration')
    expect(star).toContain('https://888starz.com/web-api/rulespdf')
    expect(star).toContain('https://888starz.com/en/registration')
  })

  it('conserve le maillage FR/EN et la destination anglaise déjà utilisée pour les ressources AR', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'ar' }))
    expect(fr).toContain('href="/codes-promo"')
    expect(en).toContain('href="/en/promo-codes"')
    expect(ar).not.toContain('href="/en/promo-codes"')
    expect(ar).toContain('href="/en/resultats-verifies"')
  })

  it('conserve les tokens visuels et la mise en page responsive sans ancien tableau horizontal', () => {
    const source = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    expect(source).toContain('var(--at-surface-1)')
    expect(source).toContain('var(--at-accent-bright)')
    expect(source).toContain('w-full min-w-0 max-w-4xl overflow-x-clip')
    expect(source).toContain('data-site-card="true"')
    expect(source).toContain('sm:grid-cols-2')
    expect(source).not.toContain('OneXbetCountryCaps')
    expect(source).not.toContain('min-w-[460px]')
  })
})
