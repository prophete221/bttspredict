import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import PromoValueContent from '@/components/bttsbet/PromoValueContent'

describe('contenu éditorial promo par marque et langue', () => {
  it('affiche le code exact et les conditions distinctes de LineBet et MelBet', () => {
    const linebet = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'fr' }))
    const melbet = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'fr' }))
    expect(linebet).toContain('VISION221')
    expect(linebet).toContain('100 %, plafond 65 597,74 XOF')
    expect(linebet).toContain('5 fois le bonus')
    expect(linebet).toContain('30 jours')
    expect(linebet).toContain('acceptation de VISION221 non testée')
    expect(melbet).toContain('Bttswin')
    expect(melbet).toContain('200 %, plafond 130 000 XOF')
    expect(melbet).toContain('600 XOF')
    expect(melbet).toContain('8 fois le bonus')
    expect(melbet).toContain('rattachement à cette offre non confirmé')
    expect(linebet).not.toContain('Bonus de 300 %, cashback')
    expect(melbet).not.toContain('Bonus de 300 %, cashback')
  })

  it('n’invente pas de chiffres pour 1xBet et 888Starz', () => {
    const xbet = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: '1xbet', lang: 'fr' }))
    const star = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: '888starz', lang: 'fr' }))
    expect(xbet).toContain('vipbtts')
    expect(xbet).toContain('Montant et plafond non confirmés')
    expect(xbet).toContain('Dépend de l’offre affichée dans le compte')
    expect(star).toContain('btts221')
    expect(star).toContain('jusqu’à 400 USD/EUR, 200 % sur les 4 premiers dépôts')
    expect(star).toContain('Non confirmé pour ce code')
  })

  it('rend les conditions dans la langue demandée et conserve le RTL arabe', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'melbet', lang: 'ar' }))
    expect(fr).toContain('dir="ltr"')
    expect(fr).toContain('https://melbet-sn.com/en/bonus/rules/1st')
    expect(en).toContain('Read official rules')
    expect(en).toContain('200%, capped at XOF 130,000')
    expect(ar).toContain('dir="rtl"')
    expect(ar).toContain('قراءة القواعد الرسمية')
    expect(ar).toContain('200%')
    expect(ar).toContain('Bttswin')
  })

  it('conserve le maillage FR/EN et ne crée pas de hub arabe', () => {
    const fr = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'fr' }))
    const en = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'en' }))
    const ar = renderToStaticMarkup(createElement(PromoValueContent, { bookmaker: 'linebet', lang: 'ar' }))
    expect(fr).toContain('href="/codes-promo"')
    expect(en).toContain('href="/en/promo-codes"')
    expect(ar).not.toContain('href="/en/promo-codes"')
    expect(ar).toContain('href="/en/resultats-verifies"')
  })

  it('utilise les tokens Glacier, garde le tableau défilant et la carte mobile compacte', () => {
    const source = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    expect(source).toContain('var(--at-surface-1)')
    expect(source).toContain('var(--at-accent-bright)')
    expect(source).toContain('w-full min-w-0 max-w-4xl overflow-x-clip')
    expect(source).toContain('overflow-x-auto')
    expect(source).toContain('data-site-card="true"')
    expect(source).toContain('min-w-[460px]')
    expect(source).not.toContain('#63D471')
    expect(source).not.toContain('#303030')
  })
})
