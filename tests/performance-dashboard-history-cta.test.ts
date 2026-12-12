import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const dashboard = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/PerformanceDashboard.tsx'), 'utf8')
const translations = readFileSync(resolve(process.cwd(), 'src/lib/i18n.ts'), 'utf8')

describe('public performance dashboard history access', () => {
  it('does not expose the full-history navigation or download CTA', () => {
    expect(dashboard).not.toContain('perf-explore-history')
    expect(dashboard).not.toContain('localizedPath')
    expect(dashboard).not.toContain('perfExplore')
    expect(translations).not.toMatch(/perfExplore\s*:/)
    expect(translations).not.toContain('Explore the full history')
    expect(translations).not.toContain('Explorer l’historique complet')
  })
})
