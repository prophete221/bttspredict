import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '..')
const css = readFileSync(resolve(root, 'src/app/identite-signal-noir-2026.css'), 'utf8')
const layout = readFileSync(resolve(root, 'src/app/layout.tsx'), 'utf8')

describe('identité Signal Noir — couche artistique globale', () => {
  it('est chargée en dernier, après site-card-system', () => {
    expect(layout.indexOf('./identite-signal-noir-2026.css')).toBeGreaterThan(
      layout.indexOf('./site-card-system.css'),
    )
  })
  it('définit la palette signal, sarcelle et champagne', () => {
    for (const token of ['--sn-bg: #06090a', '--sn-signal: #b7e332', '--sn-teal: #2dd4bf', '--sn-champagne: #e6bc5a']) {
      expect(css).toContain(token)
    }
  })
  it('remappe les tokens hérités sans renommer de classe', () => {
    for (const token of ['--at-accent: var(--sn-signal)', '--at-lav: var(--sn-teal)', '--vipx-gold: var(--sn-champagne)']) {
      expect(css).toContain(token)
    }
  })
  it('logo et déclinaisons présents', () => {
    for (const file of ['logo-signal-noir.svg', 'logo-signal-noir-monochrome.svg', 'logo-signal-noir-vip.svg']) {
      expect(existsSync(resolve(root, 'public/brand', file))).toBe(true)
    }
  })
  it('respecte le mouvement réduit et le RTL', () => {
    expect(css).toContain('prefers-reduced-motion')
    expect(css).toContain('[dir="rtl"]')
  })
})
