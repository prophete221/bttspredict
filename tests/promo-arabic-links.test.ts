import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('liens des pages promotionnelles arabes', () => {
  it('envoie les liens vers les pages non traduites vers leurs équivalents anglais', () => {
    const guide = readFileSync('src/components/bttsbet/PromoGuideContent.tsx', 'utf8')
    const value = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    const star = readFileSync('src/components/bttsbet/Star888PromoClient.tsx', 'utf8')
    expect(guide).toContain("const publicPrefix = lang === 'ar' ? '/en' : prefix")
    expect(value).toContain("const publicPrefix = lang === 'ar' ? '/en' : prefix")
    expect(guide).toContain('href={`${publicPrefix}/resultats-verifies`}')
    expect(guide).toContain('href={`${publicPrefix}/methodologie`}')
    expect(value).toContain('href={`${publicPrefix}/historique`}')
    expect(star).toContain("href={lang === 'fr' ? '/jouer-responsable' : '/en/jouer-responsable'}")
  })
})
