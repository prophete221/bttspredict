import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Emblème VIP exclusif BTTSPredict (lot finition visuelle).
 *
 * Contrat : l'onglet VIP de la navigation (mobile + desktop) n'affiche plus
 * une couronne générique mais un emblème original — « V » taillé en pierre
 * précieuse coiffé d'un éclat à quatre branches — reconnaissable à petite
 * taille, avec une version outline discrète et une version premium lavande.
 * Aucune couleur or ne subsiste sur les éléments VIP de navigation.
 */

const emblemSrc = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/VipEmblem.tsx'), 'utf8')
const bottomNavSrc = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/BottomNavigation.tsx'), 'utf8')
const navbarSrc = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/Navbar.tsx'), 'utf8')
const vipPlansSrc = readFileSync(resolve(process.cwd(), 'src/app/vip/VipPlans.tsx'), 'utf8')
const artCss = readFileSync(resolve(process.cwd(), 'src/app/art-2026.css'), 'utf8')

const GOLD_HEXES = ['#F2D28C', '#f2d28c', '#d8c18e', '#f1d99f', '#d7b75a', '#f2d891', '#d9b65d']
const NAV_CSS_LAYERS = [
  'src/app/globals.css',
  'src/app/football-intelligence.css',
  'src/app/bttspredict-design-system.css',
  'src/app/matchday-ui.css',
  'src/app/refonte-2026.css',
  'src/app/art-2026.css',
]

function readLayer(rel: string): string {
  return readFileSync(resolve(process.cwd(), rel), 'utf8')
}

describe('emblème VIP exclusif BTTSPredict', () => {
  it('existe et n\'est ni une couronne ni une icône de bibliothèque générique', () => {
    expect(existsSync(resolve(process.cwd(), 'src/components/bttsbet/VipEmblem.tsx'))).toBe(true)
    // La couronne générique précédente a disparu de toute la navigation.
    expect(emblemSrc + bottomNavSrc + navbarSrc).not.toContain('M3.5 8.5 6.5 17h11l3-8.5-4.4 2.2L12 5l-4.1 5.7z')
    expect(bottomNavSrc).not.toContain('IconCrown')
    expect(navbarSrc).not.toContain('m3 8 5 3 4-7 4 7 5-3-1.5 10h-15L3 8Z')
  })

  it('propose deux rendus : outline discret au repos, premium lavande à l\'activation', () => {
    expect(emblemSrc).toContain('vip-emblem__outline')
    expect(emblemSrc).toContain('vip-emblem__premium')
    // Le basculement est piloté par le DOM (data-active / .is-active) via art-2026.css.
    expect(artCss).toContain('.vip-emblem__premium { display: none; }')
    expect(artCss).toContain('.bottomnav-tab.is-active .vip-emblem .vip-emblem__premium')
    expect(artCss).toContain('.fi-topbar__vip .vip-emblem .vip-emblem__premium')
    // Gradient lavande du système (pas d'or).
    expect(emblemSrc).toContain('#9B9DEB')
    expect(emblemSrc).toContain('#6E70C9')
  })

  it('est réellement utilisé dans la navigation mobile, la barre desktop et l\'espace VIP', () => {
    expect(bottomNavSrc).toContain('import VipEmblem')
    expect(bottomNavSrc).toContain('<VipEmblem size={22} />')
    expect(navbarSrc).toContain("case 'vip': return <VipEmblem size={22} />")
    expect(navbarSrc).toContain('<VipEmblem size={20} active data-active="true" />')
    expect(vipPlansSrc).not.toContain('vip-plans__motion-art')
    expect(vipPlansSrc).not.toContain('vip-plans__trophy')
    expect(vipPlansSrc).not.toContain("from 'framer-motion'")
    expect(vipPlansSrc).toContain('vip-plans__hero-actions')
  })

  it('reste reconnaissable à petite taille : tracé simple, éclat à quatre branches', () => {
    // Silhouette « V » fermée + deux losanges d'éclat (vertical + horizontal).
    expect(emblemSrc).toContain('M3.6 5.2H8.3L12 14.6 15.7 5.2h4.7L12 21.2Z')
    expect(emblemSrc).toContain('M12 .7l.95 2.4L12 5.5l-.95-2.4Z')
    expect(emblemSrc).toContain('M9.6 3.1 12 2.15l2.4.95L12 4.05Z')
    // Aligné sur la famille d'icônes : trait 1.5.
    expect(emblemSrc).toContain('strokeWidth="1.5"')
  })

  it('génère un identifiant de gradient unique par instance (plusieurs emblèmes par page)', () => {
    expect(emblemSrc).toContain('useId')
    expect(emblemSrc).toMatch(/gradientId/)
  })

  it('n\'introduit aucune animation propre (prefers-reduced-motion respecté par construction)', () => {
    expect(emblemSrc).not.toMatch(/animate|AnimatePresence|whileTap|motion\./)
  })

  it('garde le hero VIP lisible sans illustration Motion qui recouvre le titre', () => {
    expect(vipPlansSrc).not.toContain('vip-plans__motion-art')
    expect(vipPlansSrc).not.toContain('vip-plans__trophy')
    expect(vipPlansSrc).not.toContain('vip-plans__orbit')
    expect(vipPlansSrc).not.toContain("from 'framer-motion'")
    expect(vipPlansSrc).toContain('vip-plans__hero-actions')
    expect(vipPlansSrc).toContain('href="#vip-plans-offers"')
    expect(vipPlansSrc).toContain('href="#historique-vip"')
    expect(vipPlansSrc).toContain('grid-template-columns:1fr 1fr')
    expect(vipPlansSrc).toContain('VIP Hero sans Motion')
  })


  it('présente les offres VIP comme une vitrine premium, avec Diamond+ prioritaire et palette graphite/saphir', () => {
    expect(vipPlansSrc).toContain('VIP storefront refresh: product-first hierarchy')
    expect(vipPlansSrc).toContain('grid-template-columns:minmax(0,.82fr) minmax(0,1fr) minmax(0,1.12fr)')
    expect(vipPlansSrc).toContain('.vip-plans__card--diamond{transform:translateY(-7px)')
    expect(vipPlansSrc).toContain('.vip-plans__card--diamond{order:1;transform:none}')
    expect(vipPlansSrc).toContain('background:linear-gradient(135deg,#438FEA,#2563C9)')
    expect(vipPlansSrc).toContain('.vip-plans__how{grid-template-columns:.62fr 1.38fr')
  })

  it('l\'ancien bandeau VIP doré (jamais rendu) est supprimé du codebase', () => {
    expect(existsSync(resolve(process.cwd(), 'src/components/bttsbet/StickyVipBandeau.tsx'))).toBe(false)
    expect(readLayer('src/components/bttsbet/index.ts')).not.toContain('StickyVipBandeau')
  })

  it('aucune couleur or ne subsiste sur les éléments VIP de navigation (toutes couches CSS)', () => {
    for (const layer of NAV_CSS_LAYERS) {
      const css = readLayer(layer)
      for (const gold of GOLD_HEXES) {
        const hasGoldOnVipNav = new RegExp(`bottomnav-tab--vip[^}]*${gold.replace('#', '#?')}`, 'i').test(css)
        expect(hasGoldOnVipNav, `${layer} contient encore ${gold} sur l'onglet VIP`).toBe(false)
      }
    }
    // L'onglet VIP mobile suit la palette lavande du système art-2026.
    expect(artCss).toContain('.bottomnav-tab--vip { color: #B7B8F3 !important; }')
  })
})
