import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const page = readFileSync('src/components/bttsbet/CompetitionPageContent.tsx', 'utf8')

describe('competition pages use the shared Glacier Data system', () => {
  it('uses shared surface, text and accent tokens instead of legacy blue palette', () => {
    expect(page).toContain('bg-[var(--at-bg)]')
    expect(page).toContain('var(--at-surface-2)')
    expect(page).toContain('var(--at-line-strong)')
    expect(page).toContain('text-[var(--at-accent-bright)]')
    expect(page).toContain('rounded-full border border-[var(--at-accent-line)]')
    expect(page).not.toContain('#2F7DFF')
    expect(page).not.toContain('#7FB2FF')
    expect(page).not.toContain('#B7D6FF')
  })

  it('presents an accessible empty state without inventing fixtures', () => {
    expect(page).toContain('role="status" aria-live="polite"')
    expect(page).toContain('visibleMatches.length > 0')
    expect(page).toContain("import ConceptCMatchCard from './ConceptCMatchCard'")
    expect(page).toContain('<ConceptCMatchCard')
    expect(page).toContain('copy.empty')
    expect(page).toContain('copy.note')
  })
})
