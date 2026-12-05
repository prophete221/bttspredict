import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('métadonnées de la page VIP française', () => {
  it('déclare les variantes FR et EN réellement publiées', () => {
    const layout = readFileSync('src/app/vip/layout.tsx', 'utf8')
    expect(layout).toContain("frEnAlternates('/vip', 'fr')")
  })
})
