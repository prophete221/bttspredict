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

  it('keeps payment methods private until checkout opens', () => {
    expect(plans).toContain('Moyen de paiement annoncé à l’ouverture du service.')
    expect(plans).toContain('Payment method will be announced when the service opens.')
    expect(plans).toContain('Do not send any payment')
    expect(plans).toContain('Aucun paiement ne doit être envoyé')
  })
})
