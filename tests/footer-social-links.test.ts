import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('liens sociaux du footer', () => {
  it('ne publie pas les trois profils signalés comme inexistants', () => {
    const footer = readFileSync('src/components/bttsbet/Footer.tsx', 'utf8')
    expect(footer).not.toContain('twitter.com/bttspredict')
    expect(footer).not.toContain('www.linkedin.com/company/bttspredict')
    expect(footer).not.toContain('www.youtube.com/@bttspredict')
    const social = footer.slice(footer.indexOf('{/* Réseaux sociaux vérifiés */}'), footer.indexOf('{/* Affiliation disclaimer */}'))
    expect((social.match(/<a\\b/g) ?? [])).toHaveLength(2)
    expect((social.match(/<\\/a>/g) ?? [])).toHaveLength(2)
  })
})
