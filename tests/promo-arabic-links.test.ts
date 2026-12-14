import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('liens des pages promotionnelles arabes', () => {
  it('envoie les liens non traduits vers les équivalents anglais', () => {
    const value = readFileSync('src/components/bttsbet/PromoValueContent.tsx', 'utf8')
    const star = readFileSync('src/components/bttsbet/Star888PromoClient.tsx', 'utf8')
    const actions = readFileSync('src/components/bttsbet/Star888PromoActions.tsx', 'utf8')
    expect(value).toContain("const publicPrefix = lang === 'ar' ? '/en' : prefix")
    expect(value).toContain('href={`${publicPrefix}/resultats-verifies`}')
    expect(value).toContain('href={`${publicPrefix}/historique`}')
    expect(value).toContain('href={`${publicPrefix}/methodologie`}')
    expect(value).toContain("const hubHref = lang === 'fr' ? '/codes-promo' : '/en/promo-codes'")
    expect(value).toContain("{lang !== 'ar' && <a href={hubHref}")
    expect(star).toContain("responsibleHref={lang === 'fr' ? '/jouer-responsable' : '/en/jouer-responsable'}")
    expect(actions).toContain('href={p.responsibleHref}')
  })
})
