import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('promo pages stay inside the mobile viewport', () => {
  it('keeps the status panel shrinkable without wide tables', () => {
    const value = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    expect(value).toContain('w-full min-w-0 max-w-4xl overflow-x-clip')
    expect(value).toContain('min-w-0')
    expect(value).toContain('overflow-x-clip')
    expect(value).not.toContain('<table')
  })

  it('keeps the shared promo shell and legacy wrapper clipped on narrow screens', () => {
    const shell = readFileSync('src/components/bttsbet/PromoLandingShell.tsx', 'utf8')
    const css = readFileSync('src/components/bttsbet/PromoBookmakerGlass.module.css', 'utf8')
    expect(shell).toContain('min-w-0')
    expect(css).toContain('overflow-x: clip;')
    expect(css).toContain('max-width: 100%;')
  })

  it('keeps the 888Starz three-column cards responsive', () => {
    const star = readFileSync('src/components/bttsbet/Star888PromoClient.tsx', 'utf8')
    expect(star).toContain('grid gap-2 sm:grid-cols-3')
    expect(star).toContain('min-w-0')
    expect(star).toContain('overflow-wrap')
  })
})
