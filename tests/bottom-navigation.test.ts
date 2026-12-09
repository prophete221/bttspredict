import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { translationsFor } from '@/lib/i18n'

const component = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/BottomNavigation.tsx'), 'utf8')
const styles = readFileSync(resolve(process.cwd(), 'src/app/matchday-ui.css'), 'utf8')

describe('responsive bottom navigation', () => {
  it('uses full, localized labels for the three primary tabs', () => {
    expect(translationsFor('fr').nav.predictions).toBe('Pronostics')
    expect(translationsFor('en').nav.predictions).toBe('Predictions')
    expect(translationsFor('ar').nav.predictions).toBe('التوقعات')
    expect(translationsFor('fr').nav.history).toBe('Historique')
    expect(translationsFor('en').nav.history).toBe('History')
    expect(translationsFor('ar').nav.history).toBe('السجل')
    expect(component).toContain('t.nav.home')
    expect(component).toContain('t.nav.predictions')
    expect(component).toContain('t.nav.history')
    expect(component).toContain('t.nav.vip')
    expect(component).toContain("href: '/historique'")
    expect(component).toContain('localizedPath(tab.href, lang)')
    expect(component).toContain('aria-current={isActive ?')
  })

  it('keeps exactly the three mandated destinations with distinct icons', () => {
    const ids = [...component.matchAll(/id: '(home|predictions|vip)',/g)].map(m => m[1])
    expect(ids).toEqual(['home', 'predictions', 'vip'])
    for (const icon of ['IconHome', 'IconBall', 'IconVip']) {
      expect(component).toContain(`icon: <${icon} />`)
    }
    // L'onglet VIP porte l'emblème exclusif BTTSPredict, pas une couronne générique.
    expect(component).toContain('VipEmblem')
    expect(component).not.toContain('IconCrown')
  })

  it('omits global navigation from Arabic promo pages and keeps shared tabs LTR', () => {
    expect(component).toContain("if (lang === 'ar') return null")
    expect(component).toContain('dir="ltr"')
    expect(component).toContain('text-[12px] font-semibold')
    expect(component).not.toContain('IconHistory')
    expect(styles).toContain('.bottomnav-shell')
    expect(styles).toContain('color: var(--bp-accent) !important')
    expect(styles).toContain('background: #151515 !important')
    expect(styles).toContain('text-shadow: none !important')
  })
})
