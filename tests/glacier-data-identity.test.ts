import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ROOT = resolve(__dirname, '..')

describe('Glacier Data identity', () => {
  it('uses the two-goals and central-ball mark in the glacier/lavender palette', () => {
    const mark = readFileSync(resolve(ROOT, 'src/components/bttsbet/BrandMark.tsx'), 'utf8')
    expect(mark).toContain('className="brand-mark__ball"')
    expect(mark).toContain('stroke="#65B9E8"')
    expect(mark).toContain('fill="#9B9DEB"')
    expect(mark).not.toContain('linearGradient')
    expect(mark).not.toContain('#D29312')
  })

  it('keeps the logo animation subtle and respects reduced-motion preferences', () => {
    const theme = readFileSync(resolve(ROOT, 'src/app/art-2026.css'), 'utf8')
    expect(theme).toMatch(/\.brand-mark__ball\s*\{[^}]*animation:\s*brand-mark-orbit/)
    expect(theme).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[^}]*\.brand-mark__ball\s*\{\s*animation:\s*none/s)
  })

  it('aligns VIP surfaces and primary actions with the global Glacier Data tokens', () => {
    const theme = readFileSync(resolve(ROOT, 'src/app/art-2026.css'), 'utf8')
    expect(theme).toContain('--vipx-bg: var(--at-bg)')
    expect(theme).toContain('--vipx-gold: var(--at-lav)')
    expect(theme).toMatch(/\.vipx \.vipx-btn--gold\s*\{[^}]*background:\s*var\(--at-lav\)/s)
    expect(theme).toContain('.vipx .vipx-hero__aura { display: none !important; }')
  })
})
