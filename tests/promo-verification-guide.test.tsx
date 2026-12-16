import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PromoVerificationGuide from '@/components/bttsbet/PromoVerificationGuide'

const brands = [
  ['linebet', 'VISION221'],
  ['1xbet', 'vipbtts'],
  ['melbet', 'Bttswin'],
  ['888starz', 'btts221'],
] as const
const languages = ['fr', 'en', 'ar'] as const

describe('compact promo verification component', () => {
  for (const [bookmaker, code] of brands) {
    for (const lang of languages) {
      it(`renders ${bookmaker}/${lang} with the exact code and language direction`, () => {
        const html = renderToStaticMarkup(<PromoVerificationGuide bookmaker={bookmaker} lang={lang} />)
        expect(html).toContain(`data-promo-verification="${bookmaker}-${lang}-offer"`)
        expect(html).toContain(`lang="${lang}"`)
        expect(html).toContain(`dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`)
        expect(html).toContain(`<bdi dir="ltr">${code}</bdi>`)
        expect(html).toMatch(/international|internationaux|دولية/i)
        expect(html).toMatch(/account country|pays du compte|بلد الحساب/i)
        expect(html).not.toMatch(/usable in every country|utilisable dans tous les pays|cashback|weekly bonuses|free spins/i)
        expect(html).not.toMatch(/not confirm|ne confirme pas|لا تؤكد/)
      })
    }
  }

  it('keeps the code-only variant distinct in its data attribute', () => {
    const html = renderToStaticMarkup(<PromoVerificationGuide bookmaker="888starz" lang="ar" variant="code" />)
    expect(html).toContain('data-promo-verification="888starz-ar-code"')
  })

  it('is no longer appended to promo route page trees', async () => {
    const { readFileSync } = await import('node:fs')
    const routes = [
      'src/app/[locale]/code-promo-linebet-senegal/page.tsx',
      'src/app/[locale]/code-promo-1xbet/page.tsx',
      'src/app/[locale]/code-promo-melbet/page.tsx',
      'src/app/[locale]/bonus-888starz/page.tsx',
      'src/app/[locale]/bonus-888starz-btts221/page.tsx',
      'src/app/code-promo-1xbet/page.tsx',
      'src/app/code-promo-linebet/page.tsx',
      'src/app/code-promo-linebet-senegal/page.tsx',
      'src/app/code-promo-melbet/page.tsx',
      'src/app/bonus-888starz/page.tsx',
      'src/app/bonus-888starz-btts221/page.tsx',
    ]
    for (const file of routes) expect(readFileSync(file, 'utf8')).not.toContain('PromoVerificationGuide')
  })
})
