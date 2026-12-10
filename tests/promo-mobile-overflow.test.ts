import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('promo pages stay inside the mobile viewport', () => {
  it('contains wide guide tables in their own horizontal scroll areas', () => {
    const css = readFileSync('src/components/bttsbet/PromoPageRedesign.module.css', 'utf8')
    expect(css).toContain('max-width: 100%;')
    expect(css).toContain('overflow-x: clip;')
    expect(css).toContain('.promoRedesign :global(.bp-promo__main > *)')
    expect(css).toContain('.promoRedesign :global([data-promo-value] .overflow-x-auto)')
    expect(css).toContain('.verificationRedesign dl > div')
    expect(css).toContain('overflow-wrap: anywhere;')
    expect(css).toContain('overscroll-behavior-x: contain;')
    expect(css).toContain('-webkit-overflow-scrolling: touch;')
  })

  it('keeps the partner offer table shrinkable on narrow screens', () => {
    const value = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    expect(value).toContain('w-full min-w-0 max-w-4xl overflow-x-clip')
    expect(value).toContain('min-w-0 max-w-full overflow-x-auto')
    expect(value).toContain('tabIndex={0}')
  })

  it('constrains the legacy bookmaker wrapper as well as the shared shell', () => {
    const css = readFileSync('src/components/bttsbet/PromoBookmakerGlass.module.css', 'utf8')
    const wrapper = css.slice(css.indexOf('.glassPage {'), css.indexOf('}', css.indexOf('.glassPage {')))
    expect(wrapper).toContain('max-width: 100%;')
    expect(wrapper).toContain('overflow-x: clip;')
  })
})
