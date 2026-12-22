import fs from 'node:fs'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { classifyFixtureLevel, matchLevelCopy } from '@/lib/match-levels'
import { getWinHistory } from '@/app/historique/getWinHistory'
import { getArchiveSummary } from '@/app/historique/getArchiveSummary'

describe('lot unique 2026-12-22 — barre fixe, chiffres, 3 niveaux', () => {
  it('classifie analysables vs calendrier sans inventer de pick', () => {
    expect(classifyFixtureLevel('Liga Portugal', 'Braga', 'Estoril')).toBe('analysable')
    expect(classifyFixtureLevel('Club Friendly', 'Tigres UANL', 'FC Juárez')).toBe('calendar')
    expect(classifyFixtureLevel('EFL Trophy', 'Luton Town', 'Crystal Palace U21')).toBe('calendar')
    expect(matchLevelCopy('fr').analysableReason).toContain('Pas de pronostic validé')
    expect(matchLevelCopy('ar').calendar).toBe('الجدول')
  })

  it('un seul taux global public, aligné résumé archives et projection', () => {
    const summary = getArchiveSummary()
    const history = getWinHistory()
    expect(summary).not.toBeNull()
    expect(history?.stats.total).toBe(summary?.total)
    expect(history?.stats.won).toBe(summary?.won)
    expect(history?.stats.lost).toBe(summary?.lost)
    expect(history?.stats.rate).toBe(summary?.rate)
    expect(history?.pickStats.total).toBe(summary?.total)
    expect(history?.pickStats.rate).toBe(summary?.rate)
    expect(JSON.stringify(history?.stats)).not.toContain('67.2')
    expect(JSON.stringify(history?.pickStats)).not.toContain('67.2')
    expect(JSON.stringify(history?.pickStats)).not.toContain('67.1')
    const client = fs.readFileSync('src/app/statistiques/StatistiquesClient.tsx', 'utf8')
    expect(client).toContain("fetch('/win-history-public.json')")
  })

  it('shell mobile contenu seul défilant, barre hors scroll, desktop inchangé', () => {
    const layout = readFileSync(resolve(process.cwd(), 'src/app/layout.tsx'), 'utf8')
    const css = readFileSync(resolve(process.cwd(), 'src/app/liquid-glass-2026.css'), 'utf8')
    const nav = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/BottomNavigation.tsx'), 'utf8')
    expect(layout).toContain('app-scroll-shell')
    expect(css).toContain('@media (max-width:1023px)')
    expect(css).toContain('.app-scroll-shell{')
    expect(css).toContain('overflow-y:auto')
    expect(css).toContain('@media (min-width:1024px)')
    expect(nav).not.toContain("if (lang === 'ar') return null")
  })
})
