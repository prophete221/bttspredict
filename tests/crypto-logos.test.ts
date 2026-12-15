import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Logos officiels des cryptomonnaies du parcours VIP (lot finition visuelle).
 *
 * Contrat :
 * - USDT, TRX, BTC, SOL et DOGE sont rendus avec leurs identités graphiques
 *   officielles (glyphes vectoriels, couleurs officielles des marques) ;
 * - aucun substitut : pas d'emoji, pas de caractère Unicode, pas d'initiale
 *   dans un cercle coloré ;
 * - un composant partagé unique alimente tout le parcours (boutons d'achat,
 *   sélection du checkout, récapitulatif du paiement) ;
 * - les logos des boutons Gold et Diamond+ s'alignent horizontalement à côté
 *   du texte, avec un repli propre à 320 px (aucun débordement, jamais de
 *   chevauchement).
 */

const cryptoLogosSrc = readFileSync(resolve(process.cwd(), 'src/app/vip/CryptoLogos.tsx'), 'utf8')
const checkoutSrc = readFileSync(resolve(process.cwd(), 'src/app/vip/VipCryptoCheckout.tsx'), 'utf8')
const plansSrc = readFileSync(resolve(process.cwd(), 'src/app/vip/VipPlans.tsx'), 'utf8')
const vipCss = readFileSync(resolve(process.cwd(), 'src/app/vip/vip.css'), 'utf8')

/** Fragments des glyphes officiels (Simple Icons, CC0) embarqués dans le composant. */
const OFFICIAL_GLYPH_FRAGMENTS: Record<string, string> = {
  'USDT · Tether': 'M18.7538 10.5176',
  'BTC · Bitcoin': 'M23.638 14.904',
  'SOL · Solana': 'm23.8764 18.0313',
  'DOGE · Dogecoin': 'M12.288 7.908',
}

describe('composant partagé CryptoLogo', () => {
  it('existe et couvre exactement les cinq actifs acceptés (sans en inventer)', () => {
    expect(existsSync(resolve(process.cwd(), 'src/app/vip/CryptoLogos.tsx'))).toBe(true)
    expect(cryptoLogosSrc).toContain("'USDT_TRC20'")
    expect(cryptoLogosSrc).toContain("'TRX'")
    expect(cryptoLogosSrc).toContain("'BTC'")
    expect(cryptoLogosSrc).toContain("'SOL'")
    expect(cryptoLogosSrc).toContain("'DOGE'")
    // Pas d'actif inventé en plus.
    expect(cryptoLogosSrc).not.toMatch(/'USDT_ERC20'|'ETH'|'BSC'|'LTC'|'XRP'/)
  })

  it('embarque les glyphes officiels des marques (Simple Icons, CC0)', () => {
    for (const [, fragment] of Object.entries(OFFICIAL_GLYPH_FRAGMENTS)) {
      expect(cryptoLogosSrc).toContain(fragment)
    }
  })

  it('utilise les couleurs officielles des marques', () => {
    expect(cryptoLogosSrc).toContain('#26A17B') // Tether
    expect(cryptoLogosSrc).toContain('#EF0027') // TRON
    expect(cryptoLogosSrc).toContain('#F7931A') // Bitcoin
    expect(cryptoLogosSrc).toContain('#00FFA3') // Solana (gradient officiel)
    expect(cryptoLogosSrc).toContain('#DC1FFF') // Solana (gradient officiel)
    expect(cryptoLogosSrc).toContain('#C2A633') // Dogecoin
  })

  it('n\'utilise aucun caractère Unicode, emoji ou initiale en substitut de logo', () => {
    expect(checkoutSrc).not.toContain('₮')
    expect(checkoutSrc).not.toContain('₿')
    expect(checkoutSrc).not.toContain('◎')
    expect(checkoutSrc).not.toContain('Ð')
    expect(checkoutSrc).not.toContain('symbols[asset]')
    expect(cryptoLogosSrc).not.toMatch(/>[A-Z]{2,4}</) // pas d'initiales textuelles dans le SVG
    // Aucun élément <text> ni caractère emoji dans les SVG (glyphes purs).
    expect(cryptoLogosSrc).not.toContain('<text')
    expect(cryptoLogosSrc).not.toMatch(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u)
  })

  it('est auto-hébergé : aucun CDN externe ni image bitmap', () => {
    expect(cryptoLogosSrc).not.toMatch(/cdn\.simpleicons|http|<img/)
    expect(cryptoLogosSrc.match(/<svg/g)?.length ?? 0).toBeGreaterThanOrEqual(1)
  })
})

describe('parcours crypto : mêmes identités partout', () => {
  it('le checkout utilise le composant partagé (sélection + récapitulatif)', () => {
    expect(checkoutSrc).toContain("from './CryptoLogos'")
    expect(checkoutSrc).toContain('<CryptoLogo asset={asset} size={24}')
    // Récapitulatif du paiement : le logo accompagne le montant exact.
    expect(checkoutSrc).toContain('<span className="vip-crypto-amount"><CryptoLogo asset={order.asset}')
  })

  it('les boutons d\'achat Gold et Diamond+ utilisent le même composant partagé', () => {
    expect(plansSrc).toContain("from './CryptoLogos'")
    expect((plansSrc.match(/<CryptoLogo asset=/g) ?? []).length).toBeGreaterThanOrEqual(5)
    // Les anciennes images <img> par fichier sont abandonnées au profit du SVG inline partagé.
    expect(plansSrc).not.toContain('/crypto-logos/')
    expect(plansSrc).not.toMatch(/<img[^>]*crypto/)
    // Les deux boutons payants partagent la même rangée de logos.
    expect((plansSrc.match(/<CryptoPaymentMarks \/>/g) ?? []).length).toBe(2)
  })

  it('les anciens SVG statiques publics sont retirés (source unique de vérité)', () => {
    expect(existsSync(resolve(process.cwd(), 'public/crypto-logos/usdt.svg'))).toBe(false)
    expect(existsSync(resolve(process.cwd(), 'public/crypto-logos/tron.svg'))).toBe(false)
  })
})

describe('disposition des boutons d\'achat (logos à côté du texte)', () => {
  it('les logos s\'alignent horizontalement après le texte, avec repli propre à 320 px', () => {
    // Règles GLOBALES (vip.css) : le scoping styled-jsx ne s'applique pas aux
    // éléments rendus par le composant enfant CryptoLogo — c'est la cause du
    // Alignement logique inline-end : droite en LTR, gauche en RTL.
    expect(vipCss).toContain('.vip-plans__button{display:flex;flex-wrap:wrap')
    expect(vipCss).toContain('.vip-plans__button>span:first-child{flex:1 1 auto;min-width:0')
    expect(vipCss).toContain('.vip-plans__crypto-marks{display:inline-flex;align-items:center;gap:5px;margin-inline-start:auto')
    expect(vipCss).toContain('.vip-plans__crypto-logo{display:block;width:22px;height:22px;flex:0 0 22px')
    // Le min-width forcé qui déséquilibrait les boutons a disparu.
    expect(plansSrc).not.toContain('min-width:131px')
    // Uniformisation mobile : logos réduits, jamais déformés.
    expect(vipCss).toContain('.vip-plans__crypto-logo{width:19px;height:19px')
  })

  it('le checkout affiche les logos à taille fixe, sans cercle substitut', () => {
    expect(vipCss).toContain('.vip-crypto-logo{width:24px;height:24px;display:block')
    expect(vipCss).not.toContain('.vip-crypto-mark')
    expect(vipCss).not.toContain('vip-crypto-mark--')
  })

  it('le checkout utilise les accents glacier et conserve l’ambre sémantique, sans ancienne palette jackpot', () => {
    expect(vipCss).not.toContain('#d7b75a')
    expect(vipCss).not.toContain('#282316')
    expect(vipCss).not.toContain('#3a2b16')
    // Refonte VIP 2026-12-15 : accents bleu glacier (#65B9E8 → #3E86D4).
    expect(vipCss).toContain('border-color: var(--at-accent) !important;')
    expect(vipCss).toContain('background: linear-gradient(115deg,#65B9E8,#3E86D4) !important;')
    expect(vipCss).toContain('color: var(--at-pending) !important;')
    expect(vipCss).not.toMatch(/#D6B56C|#F3DFA6|#A98232|#EAD8A5|#A98B4C/i)
    expect(vipCss).not.toContain('rgba(214,181,108')
    expect(vipCss).not.toContain('rgba(214, 181, 108')
    expect(vipCss).not.toContain('rgba(214,182,111')
    expect(vipCss).not.toContain('rgba(214, 182, 111')
  })
})
