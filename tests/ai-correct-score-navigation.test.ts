import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const navbar = readFileSync('src/components/bttsbet/Navbar.tsx', 'utf8')

describe('AI correct-score navigation shortcut', () => {
  it('exposes the localized exact-score destination in the global menu', () => {
    expect(navbar).toContain("id: 'score', label: { fr: 'Score exact IA', en: 'AI Correct Score', ar: 'توقعات النتيجة الدقيقة' }, href: paths.score, icon: 'score'")
    expect(navbar).toContain("score: localizedPath('/ai-correct-score-predictions', nonPromoLocale)")
  })

  it('includes the shortcut in the desktop top navigation', () => {
    expect(navbar).toContain("['home', 'matches', 'predictions', 'score', 'results', 'history', 'method']")
  })
})
