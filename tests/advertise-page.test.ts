import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getAvailableLocales, getStaticLocalesForPath } from '@/lib/locale-route-policy'

const content = fs.readFileSync('src/components/bttsbet/AdvertisePageContent.tsx', 'utf8')

describe('page publicité /advertise', () => {
  it('est trilingue FR/EN/AR', () => {
    expect(getAvailableLocales('/advertise')).toEqual(['fr', 'en', 'ar'])
    expect(getStaticLocalesForPath('/advertise')).toEqual(['en', 'ar'])
    expect(fs.existsSync('src/app/advertise/page.tsx')).toBe(true)
    expect(fs.existsSync('src/app/[locale]/advertise/page.tsx')).toBe(true)
  })

  it('affiche les tarifs et chiffres datés validés', () => {
    for (const price of ['35 USD', '49 USD', '149 USD', '79 USD', '199 USD', '99 USD', '299 USD']) {
      expect(content).toContain(price)
    }
    expect(content).toContain('3 486')
    expect(content).toContain('25 996')
    expect(content).toContain('contact@bttspredict.com')
  })

  it('ne publie ni PayPal personnel ni adresse USDT', () => {
    expect(content).not.toMatch(/paypal\.me/i)
    expect(content).not.toMatch(/\bT[1-9A-HJ-NP-Za-km-z]{33}\b/)
  })
})
