import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8')
const extract = (source: string, pattern: RegExp) => {
  const match = source.match(pattern)
  if (!match?.[1]) throw new Error(`Metadata value not found for ${pattern}`)
  return match[1]
}

describe('site-wide metadata quality', () => {
  it('keeps non-protected page descriptions within 160 characters', () => {
    const descriptions = [
      extract(read('src/app/ai-correct-score-predictions/layout.tsx'), /description:\s*'([^']+)'/),
      extract(read('src/app/btts-and-over-2-5-predictions-today/page.tsx'), /description:\s*'([^']+)'/),
      extract(read('src/app/statistiques/page.tsx'), /description:\s*"([^"]+)"/),
      extract(read('src/app/[locale]/cgu/page.tsx'), /description:\s*'([^']+)'/),
      extract(read('src/app/[locale]/jouer-responsable/page.tsx'), /description:\s*'([^']+)'/),
      extract(read('src/app/[locale]/mentions-legales/page.tsx'), /description:\s*'([^']+)'/),
      extract(read('src/app/[locale]/statistiques/page.tsx'), /description:\s*'([^']+)'/),
      extract(read('src/app/[locale]/politique-confidentialite/page.tsx'), /description:\s*'([^']+)'/),
    ]
    for (const description of descriptions) {
      expect(description.length, description).toBeGreaterThanOrEqual(70)
      expect(description.length, description).toBeLessThanOrEqual(160)
    }
  })

  it('keeps non-protected page titles concise after the site title template is applied', () => {
    const ai = read('src/app/ai-correct-score-predictions/layout.tsx')
    const combo = read('src/app/btts-and-over-2-5-predictions-today/page.tsx')
    const bttsStats = read('src/app/btts/statistics/page.tsx')
    const privacy = read('src/app/politique-confidentialite/page.tsx')
    const aviator = read('src/components/bttsbet/AviatorPageContent.tsx')
    const titles = [
      extract(ai, /title:\s*'([^']+)'/),
      extract(combo, /title:\s*'([^']+)'/),
      extract(bttsStats, /title:\s*'([^']+)'/),
      extract(privacy, /const TITLE = '([^']+)'/),
      ...[...aviator.match(/const title = locale === 'fr'([\s\S]*?)const description/)?.[1]?.matchAll(/'([^']+)'/g) ?? []].map(match => match[1]),
    ]
    for (const title of titles) {
      expect(`${title} | BTTSPredict`.length, title).toBeLessThanOrEqual(60)
    }
    expect(ai).not.toContain('Pronostics de score exact par IA | BTTSPredict | BTTSPredict')
  })
})
