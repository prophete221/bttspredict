import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(process.cwd(), 'src/app/art-2026.css'), 'utf8')
const hero = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/Hero.tsx'), 'utf8')
const sectionStart = css.indexOf('14. HERO MOBILE + SIGNAL CORE')
const mobileStart = css.indexOf('@media (max-width: 640px)', sectionStart)
const reducedMotionStart = css.indexOf('@media (prefers-reduced-motion: reduce)', mobileStart)
const mobileRules = css.slice(mobileStart, reducedMotionStart > -1 ? reducedMotionStart : undefined)
const globalCtaRules = [...css.slice(0, mobileStart).matchAll(/\.page-design--home \.hp-hero__cta-zone\s*\{([^}]*)\}/g)].map(match => match[1]).join('\n')

describe('homepage hero responsive layout', () => {
  it('keeps the compact CTA grid inside the mobile breakpoint', () => {
    expect(sectionStart).toBeGreaterThan(-1)
    expect(mobileStart).toBeGreaterThan(-1)
    expect(mobileRules).toMatch(/\.page-design--home \.hp-hero__cta-zone\s*\{[^}]*display:\s*grid !important/)
  })

  it('uses a compact two-row CTA grid only at mobile widths', () => {
    expect(mobileStart).toBeGreaterThan(-1)
    expect(mobileRules).toMatch(/\.page-design--home \.hp-hero__cta-zone\s*\{[^}]*display:\s*grid !important/)
    expect(mobileRules).toContain('grid-template-columns: repeat(2, minmax(0, 1fr))')
    expect(mobileRules).toContain('min-height: 44px !important')
  })

  it('activates the three-column trust strip as an actual grid on mobile', () => {
    expect(mobileRules).toMatch(/\.page-design--home \.hp-hero__trust\s*\{[^}]*display:\s*grid !important/)
    expect(mobileRules).toContain('grid-template-columns: repeat(3, minmax(0, 1fr)) !important')
  })

  it('keeps the VIP history CTA readable without a duplicate badge on narrow screens', () => {
    expect(mobileRules).toContain('.page-design--home .hp-hero__cta-zone > .hp-btn-vip-history')
    expect(mobileRules).toContain('gap: 4px !important')
    expect(mobileRules).toContain('padding-inline: 6px !important')
    expect(mobileRules).toMatch(/\.hp-btn-vip-history__tag\s*\{\s*display:\s*none !important/)
  })

  it('replaces the oversized featured card with a compact scrolling signal ticker', () => {
    expect(hero).toContain('hp-signal-ticker__track')
    expect(hero).not.toContain('<article className="hp-live">')
    expect(css).toContain('hp-signal-ticker-scroll')
  })

  it('compacts the featured match card while preserving teams, markets and partner links', () => {
    expect(mobileRules).toContain('padding: 6px 14px !important')
    expect(mobileRules).toContain('font-size: 11px !important')
    expect(mobileRules).toContain('.page-design--home .hp-live__markets')
    expect(mobileRules).toContain('.page-design--home .fi-bookmaker-links')
    expect(mobileRules).toContain('max-height: 16px !important')
    expect(mobileRules).toContain('min-height: 40px !important')
    expect(mobileRules).not.toMatch(/hp-live__team span[^}]*display:\s*none/)
  })

  it('removes the oversized decorative ball scene from the featured match card', () => {
    expect(css).toMatch(/\.page-design--home \.hp-live__lab-scene,[\s\S]*?display:\s*none !important/)
  })

  it('always reserves distinct BTTS and Over 2.5 market tiles without fabricating selections', () => {
    expect(hero).toContain("label: 'BTTS'")
    expect(hero).toContain("label: 'Over 2.5'")
    expect(hero).toContain('Not published')
    expect(hero).toContain('Non publié')
    expect(hero).toContain('formatOdds')
    expect(hero).toContain('coteProposee')
  })

  it('keeps real match details and market values in the compact ticker', () => {
    expect(hero).toContain('hp-signal-ticker__match')
    expect(hero).toContain('hp-signal-ticker__market')
    expect(hero).toContain('liveHref')
    expect(hero).not.toContain('hp-live__vip-slot')
  })


  it('groups public and VIP history actions in a dedicated two-column row on mobile', () => {
    expect(css).toMatch(/\.page-design--home \.hp-hero__cta-zone\s*\{\s*display:\s*grid !important;\s*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\) !important;/)
    expect(css).toContain('.page-design--home .hp-hero__cta-zone > .hp-btn-ghost')
    expect(hero).toContain('hp-hero__history-actions')
    expect(css).toContain('.page-design--home .hp-hero__history-actions')
    expect(css).toContain('grid-template-columns:repeat(2,minmax(0,1fr))')
  })

})
