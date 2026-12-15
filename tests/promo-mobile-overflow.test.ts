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

  it('constrains the shared free-predictions swipe rail to the mobile viewport', () => {
    const widget = readFileSync('src/components/bttsbet/FreePredictionsWidget.tsx', 'utf8')
    expect(widget).toContain('id="free-predictions-widget" className="box-border w-full min-w-0 max-w-[100vw] overflow-x-clip')
    expect(widget).toContain("maxWidth: '100vw'")
    expect(widget).toContain('mx-auto box-border w-full min-w-0 max-w-2xl')
    expect(widget).toContain('box-border flex w-full min-w-0 max-w-full sm:grid sm:grid-cols-2')
    expect(widget).toContain('overflow-x-auto overscroll-x-contain snap-x snap-mandatory')
  })
})


describe('shared content pages stay within narrow mobile viewports', () => {
  it('allows main content and nested cards to shrink instead of imposing min-content width', () => {
    const css = readFileSync('src/app/bttspredict-rebuild.css', 'utf8')
    expect(css).toContain('#main-content {')
    expect(css).toContain('width: 100%;')
    expect(css).toContain('max-width: 100%;')
    expect(css).toContain('min-width: 0;')
    expect(css).toContain('#main-content .card')
    expect(css).toContain('overflow-wrap: anywhere;')
  })
})
