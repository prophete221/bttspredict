import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const page = readFileSync('src/app/vip/page.tsx', 'utf8')
const plans = readFileSync('src/app/vip/VipPlans.tsx', 'utf8')

describe('VIP subscription offer copy', () => {
  it('does not promise lifetime access in any supported locale', () => {
    expect(page).not.toMatch(/à vie|Lifetime|مدى الحياة/i)
  })

  it('keeps the free trial at 72 hours and paid plans at their approved prices', () => {
    expect(plans).toContain('72 heures')
    expect(plans).toContain('72 hours')
    expect(plans).toContain('$10')
    expect(plans).toContain('$30')
    expect(plans).toContain('/ 30 jours')
  })

  it('keeps the trial bookmaker route separate from paid crypto checkout', () => {
    expect(plans).toContain('Le parcours bookmaker avec dépôt de 3 $ reste réservé à l’essai gratuit de 72 heures.')
    expect(plans).toContain('USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.')
    expect(plans).toContain('Pay with crypto')
    expect(plans).toContain('Payer en crypto')
  })
  it('shows a focused three-plan landing page without legacy tutorials or video sections', () => {
    expect(page).toContain('<VipPlans')
    expect(page).not.toContain('vip-hero-walkthrough-video')
    expect(page).not.toContain('VipWinHistory')
    expect(page).not.toContain('vipx-benefits')
    expect(page).not.toContain('vipx-faq')
  })
})
