import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('métadonnées de la page VIP française', () => {
  it('déclare les variantes FR et EN réellement publiées', () => {
    const layout = readFileSync('src/app/vip/layout.tsx', 'utf8')
    expect(layout).toContain("frEnArAlternates('/vip', 'fr')")
  })

  it('ne traite pas les 53 pages GSC comme des pages protégées par le propriétaire', () => {
    const memory = readFileSync('PROJECT_MEMORY.md', 'utf8')
    expect(memory).toContain("`/`")
    expect(memory).toContain("`/en`")
    expect(memory).toContain("`/en/btts-and-over-2-5-predictions-today`")
    expect(memory).toContain("`/en/over-2-5/predictions/today`")
    expect(memory).toContain("`/en/ai-correct-score-predictions`")
    expect(memory).toContain('les 53 pages GSC')
    expect(memory).toContain('PAS des pages protégées par le propriétaire')
    expect(memory).not.toContain('**Pages protégées définies** : 53 pages')
  })
})
