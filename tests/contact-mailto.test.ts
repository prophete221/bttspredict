import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { buildContactMailto, CONTACT_EMAIL } from '@/lib/contact-mailto'

describe('contact mailto FR/EN/AR', () => {
  it('préremplit destinataire, objet et corps dans chaque langue', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      const href = buildContactMailto(lang)
      expect(href.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true)
      expect(href).toContain('&body=')
      expect(decodeURIComponent(href)).toContain('BTTSPredict')
    }
    expect(decodeURIComponent(buildContactMailto('fr'))).toContain('Assistance BTTSPredict')
    expect(decodeURIComponent(buildContactMailto('en'))).toContain('BTTSPredict support')
    expect(decodeURIComponent(buildContactMailto('ar'))).toContain('مساعدة BTTSPredict')
  })

  it('bouton Assistance page VIP et bouton Contact du menu', () => {
    expect(readFileSync('src/app/vip/page.tsx', 'utf8')).toContain('vip-assistance__button')
    expect(readFileSync('src/app/vip/page.tsx', 'utf8')).toContain('CONTACT_EMAIL')
    expect(readFileSync('src/components/bttsbet/Navbar.tsx', 'utf8')).toContain('fi-nav-contact')
  })
})
