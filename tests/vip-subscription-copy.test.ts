import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const page = readFileSync('src/app/vip/page.tsx', 'utf8')
const plans = readFileSync('src/app/vip/VipPlans.tsx', 'utf8')
const checkout = readFileSync('src/app/vip/VipCryptoCheckout.tsx', 'utf8')
const history = readFileSync('src/app/vip/VipWinHistory.tsx', 'utf8')

describe('VIP subscription offer copy', () => {
  it('does not promise lifetime access in any supported locale', () => {
    expect(page).not.toMatch(/à vie|Lifetime|مدى الحياة/i)
  })

  it('keeps the 72-hour discovery access and paid plans at their approved prices', () => {
    expect(plans).toContain('72 heures')
    expect(plans).toContain('72 hours')
    expect(plans).toContain('$10')
    expect(plans).toContain('$30')
    expect(plans).toContain('/ 30 jours')
  })

  it('keeps the trial bookmaker route separate from paid crypto checkout', () => {
    expect(plans).toContain('L’accès découverte de 72 heures suit le parcours bookmaker et nécessite un dépôt de 3 $ auprès du bookmaker, pas auprès de BTTSPredict.')
    expect(plans).toContain('USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.')
    expect(plans).toContain('Pay with crypto')
    expect(plans).toContain('Payer en crypto')
  })
  it('explains crypto checkout rate limits and infrastructure failures in all locales', () => {
    expect(checkout).toContain('rateLimited:')
    expect(checkout).toContain('price_quote_unavailable: t.quoteUnavailable')
    expect(checkout).toContain('wallet_not_configured: t.walletUnavailable')
    expect(checkout).toContain('order_storage_unavailable: t.orderUnavailable')
    expect(checkout).toContain('Attends 15 minutes')
    expect(checkout).toContain('انتظر 15 دقيقة')
  })

  it('centers crypto checkout above the page and only shows the pending receipt after confirmation', () => {
    expect(checkout).toContain('createPortal')
    expect(checkout).toContain('document.body')
    expect(checkout).toContain("order.status !== 'awaiting_payment'")
  })

  it('keeps VIP history below the plans while preserving the homepage anchor target', () => {
    expect(page.indexOf('<VipPlans')).toBeGreaterThan(-1)
    expect(page.indexOf('<VipWinHistory')).toBeGreaterThan(page.indexOf('<VipPlans'))
    expect(history).toContain('id="historique-vip"')
    expect(page).toContain("window.location.hash !== '#historique-vip'")
    expect(page).toContain("document.getElementById('historique-vip')?.scrollIntoView")
    expect(page).toContain("window.addEventListener('hashchange', scrollToVipHistory)")
  })

  it('shows a focused three-plan landing page without legacy tutorials or video sections', () => {
    expect(page).toContain('<VipPlans')
    expect(page).not.toContain('vip-hero-walkthrough-video')
    expect(page).toContain("import VipWinHistory from './VipWinHistory'")
    expect(page).toContain('<VipWinHistory onUnlock={() => setTrialOpen(true)} />')
    expect(page).not.toContain('vipx-benefits')
    expect(page).not.toContain('vipx-faq')
  })
})
