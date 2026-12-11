import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import HeroHologram from '@/components/bttsbet/HeroHologram'

/**
 * Emblème Signal Core du hero :
 * - scène SVG pure, sans image statique ni dépendance d'animation ajoutée ;
 * - décoratif (aria-hidden), n'intercepte aucun pointeur ;
 * - mouvement CSS borné par prefers-reduced-motion et pausable hors écran.
 */

const css = readFileSync(resolve(process.cwd(), 'src/app/hologram-2026.css'), 'utf8')
const source = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/HeroHologram.tsx'), 'utf8')

afterEach(cleanup)

describe('hologramme du hero', () => {
  it('rend une scène SVG décorative sans aucune image statique', () => {
    const { container } = render(<HeroHologram />)
    const root = container.querySelector('.hp-holo')
    expect(root).toBeTruthy()
    expect(root?.getAttribute('aria-hidden')).toBe('true')
    expect(container.querySelector('.hp-holo__scene')).toBeTruthy()
    expect(container.querySelector('.hp-signal-core__mark')).toBeTruthy()
    expect(container.querySelector('.hp-signal-core__scan')).toBeTruthy()
    expect(container.querySelector('.hp-holo__ball')).toBeNull()
    expect(container.querySelector('img')).toBeNull()
  })

  it('fige les animations quand l’onglet est masqué (économie CPU/batterie)', () => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true })
    try {
      const { container } = render(<HeroHologram />)
      expect(container.querySelector('.hp-holo')?.classList.contains('hp-holo--paused')).toBe(true)
    } finally {
      Reflect.deleteProperty(document, 'hidden')
    }
  })

  it('laisse la scène animée quand l’onglet est visible', () => {
    const { container } = render(<HeroHologram />)
    expect(container.querySelector('.hp-holo')?.classList.contains('hp-holo--paused')).toBe(false)
  })

  it('borne tout mouvement par prefers-reduced-motion (fallback statique inclus)', () => {
    expect(css).toContain('@media (prefers-reduced-motion: no-preference)')
    expect(css).toContain('.hp-holo--paused')
    // Toute déclaration d'animation vive se trouve uniquement dans la fenêtre
    // « no-preference » : avant celle-ci, aucune animation n'est déclarée.
    const beforeWindow = css.split('@media (prefers-reduced-motion: no-preference)')[0]
    expect(beforeWindow).not.toMatch(/animation\s*:/)
    expect(css).toMatch(/animation:\s*hp-holo-float/)
  })

  it('n’ajoute aucune bibliothèque d’animation pour cet effet', () => {
    expect(source).not.toContain('framer-motion')
    expect(source).not.toMatch(/from '@?\/?lib\/useAnimations'|useAnimations/)
    expect(source).toContain('IntersectionObserver') // pause hors écran, avec garde
  })
})
