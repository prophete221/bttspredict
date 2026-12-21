import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync('src/app/liquid-glass-2026.css', 'utf8')
const v36 = css.slice(css.indexOf('v36 : COUCHE CANONIQUE FINALE'))

describe('premium limites v36 (présentation seulement)', () => {
  it('documents the canonical CSS layer and safe cleanup', () => {
    expect(v36).toContain('CARTE DES COUCHES CSS')
    expect(v36).toContain('pas de suppression aveugle')
    // Dead archive gauge rules (2nd/3rd cards) removed: only overall renders.
    expect(css).not.toContain('.archive-summary__card:nth-child(2){')
    expect(css).not.toContain('.archive-summary__card:nth-child(3){')
    expect(css).not.toContain('.archive-summary__card:not(.archive-summary__card--overall) .archive-summary__rate')
  })

  it('never truncates the league in the card header and lets countdown breathe', () => {
    expect(v36).toContain('.cc3-league')
    expect(v36).toContain('white-space:normal!important')
    expect(v36).toContain('text-overflow:clip!important')
    expect(v36).toContain('max-width:none!important')
    expect(v36).toContain('.cc3-countdown')
    expect(v36).toContain('margin-inline-start:auto!important')
    expect(v36).not.toContain('max-width:36vw')
    expect(v36).not.toContain('max-width:34vw')
  })

  it('shows only the overall rate gauge, no BTTS/Over gauge under it', () => {
    expect(v36).toContain('.archive-summary__card:not(.archive-summary__card--overall)')
    expect(v36).toContain('display:none!important')
    const archive = readFileSync('src/components/bttsbet/ArchiveSummaryCards.tsx', 'utf8')
    expect(archive.match(/archive-summary__card--overall/g)).toHaveLength(1)
    expect(archive).not.toContain('byType')
  })

  it('compacts the promo sticky bar to one low row above the bottom nav', () => {
    expect(v36).toContain('max-height:54px!important')
    expect(v36).toContain('bottom:calc(64px + env(safe-area-inset-bottom))!important')
    expect(v36).toContain('__stickyCode')
    expect(v36).toContain('__stickyCta')
    expect(v36).toContain('height:40px!important')
  })

  it('locks glass to prediction card roots only, discreet blur 4', () => {
    expect(v36).toContain('backdrop-filter:none!important')
    expect(v36).toContain('backdrop-filter:blur(4px) saturate(103%)!important')
    expect(v36).not.toMatch(/blur\((?:[5-9]|\d{2,})px\)/)
  })
})
