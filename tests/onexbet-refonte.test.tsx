import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import OneXbetRefonte from '@/components/bttsbet/OneXbetRefonte'
import { AFFILIATE } from '@/lib/constants'
import { ONEXBET_COUNTRY_BONUSES } from '@/lib/onexbet-country-data'

const ROOT = resolve(__dirname, '..')

describe('refonte 1xBet — bonus par pays', () => {
  it('contient les 99 marchés du tableau, sans doublon', () => {
    expect(ONEXBET_COUNTRY_BONUSES).toHaveLength(99)
    const keys = ONEXBET_COUNTRY_BONUSES.map((row) => `${row.country}|${row.currency}`)
    expect(new Set(keys).size).toBe(99)
  })

  it('reproduit fidèlement des lignes de contrôle du tableau', () => {
    const byCountry = new Map(ONEXBET_COUNTRY_BONUSES.map((row) => [row.country, row]))
    expect(byCountry.get('Senegal')).toMatchObject({ percent: 200, currency: 'XOF', maxBonus: 130000, maxWithPromoCode: 169000 })
    expect(byCountry.get("Côte d'Ivoire")).toMatchObject({ percent: 100, currency: 'XOF', maxBonus: 65000, maxWithPromoCode: 84500 })
    expect(byCountry.get('Nigeria')).toMatchObject({ percent: 300, currency: 'NGN', maxBonus: 145600, maxWithPromoCode: 189280 })
    expect(byCountry.get('France')).toMatchObject({ percent: 100, currency: 'EUR', maxBonus: 100, maxWithPromoCode: 130 })
    expect(byCountry.get('Morocco') ?? byCountry.get('Marocco')).toMatchObject({ percent: 200, currency: 'MAD', maxBonus: 2000, maxWithPromoCode: 2600 })
  })

  it('ne contient que les quatre niveaux du tableau', () => {
    expect([...new Set(ONEXBET_COUNTRY_BONUSES.map((row) => row.percent))].sort()).toEqual([100, 120, 200, 300])
  })

  it.each(['fr', 'en', 'ar'] as const)('affiche code exact, liens affiliés inchangés et RTL correct en %s', (lang) => {
    const html = renderToStaticMarkup(createElement(OneXbetRefonte, { lang }))
    expect(html).toContain('vipbtts')
    expect(html).toContain(`href="${AFFILIATE.oneXbet.replaceAll('&', '&amp;')}"`)
    expect(html).toContain(`href="${AFFILIATE.oneXbetDownload.replaceAll('&', '&amp;')}"`)
    expect(html).toContain('rel="sponsored nofollow noopener noreferrer"')
    expect(html).toContain(lang === 'ar' ? 'dir="rtl"' : 'dir="ltr"')
    expect(html).toContain('data-affiliate-disclosure')
    expect(html).not.toMatch(/cashback|free spins|tours gratuits|bonus hebdomadaires/i)
  })

  it('ne révèle aucune information interne sur la page publique', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      const html = renderToStaticMarkup(createElement(OneXbetRefonte, { lang }))
      expect(html).not.toMatch(/manager|barème transmis|17 décembre 2026|17 December 2026|مسؤول 1xBet|المصدر:/i)
    }
  })

  it('les pages 1xBet utilisent la refonte isolée, sans composant partagé modifié', () => {
    const fr = readFileSync(resolve(ROOT, 'src/app/code-promo-1xbet/XbetClient.tsx'), 'utf8')
    const localized = readFileSync(resolve(ROOT, 'src/app/[locale]/code-promo-1xbet/page.tsx'), 'utf8')
    expect(fr).toContain('OneXbetRefonte')
    expect(fr).toContain('vipbtts')
    expect(localized).toContain('OneXbetRefonte')
    expect(localized).toContain('vipbtts')
  })
})
