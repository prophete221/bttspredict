import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('liens sociaux du footer', () => {
  it('ne publie pas les trois profils signalés comme inexistants', () => {
    const footer = readFileSync('src/components/bttsbet/Footer.tsx', 'utf8')
    expect(footer).not.toContain('twitter.com/bttspredict')
    expect(footer).not.toContain('www.linkedin.com/company/bttspredict')
    expect(footer).not.toContain('www.youtube.com/@bttspredict')
  })
})
