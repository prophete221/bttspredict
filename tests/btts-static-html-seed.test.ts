import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const frenchPage = readFileSync('src/app/btts/predictions/today/page.tsx', 'utf8')
const englishPage = readFileSync('src/app/[locale]/btts/predictions/today/page.tsx', 'utf8')

describe('BTTS static HTML seed', () => {
  it('builds the French dashboard from the validated public feed before hydration', () => {
    expect(frenchPage).toContain('buildTimePredictions')
    expect(frenchPage).toContain('buildBttsTodayDashboardData(buildTimePredictions, new Date(initialNow))')
    expect(frenchPage).toContain('application/ld+json')
    expect(frenchPage).toContain('initialDashboard={initialDashboard}')
  })

  it('builds and server-renders the English dashboard from the same validated feed', () => {
    expect(englishPage).toContain('buildTimePredictions')
    expect(englishPage).toContain('buildBttsTodayDashboardData(buildTimePredictions, new Date(initialNow))')
    expect(englishPage).toContain('application/ld+json')
    expect(englishPage).toContain('ssr: true')
    expect(englishPage).toContain('initialDashboard={initialDashboard}')
  })
})
