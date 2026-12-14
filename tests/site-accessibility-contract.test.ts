import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8')

describe('site-wide accessibility contracts', () => {
  it('does not let global link colors override contrast-safe match-card actions', () => {
    const art = read('src/app/art-2026.css')
    const concept = read('src/components/design/ConceptC/concept-c.css')
    expect(art).toContain('.page-design a:not(.fi-nav-link):not(.cc3-btn)')
    expect(art).toContain('.match-analysis-page a:not(.cc3-btn)')
    expect(art).toContain('.bp-site-page a:not(.cc3-btn)')
    expect(concept).toContain('.cc3-btn--solid{background:var(--cc3-cta);color:var(--cc3-cta-txt)}')
  })

  it('keeps the footer brand accessible name aligned with its visible label', () => {
    const footer = read('src/components/bttsbet/Footer.tsx')
    expect(footer).toContain('aria-label="BTTSPredict Match Intelligence"')
    expect(footer).not.toContain('BTTSPredict Match Intelligence — accueil')
    expect(footer).not.toContain('BTTSPredict Match Intelligence — home')
  })

  it('includes the visible count label in the dashboard button accessible name', () => {
    const dashboard = read('src/components/bttsbet/BttsTodayDashboard.tsx')
    expect(dashboard).toContain('`${countLabel} ${animCount}.')
    expect(dashboard).toContain('aria-label={countAriaLabel}')
  })

  it('uses accessible contrast for tomorrow prediction links and the primary CTA', () => {
    const tomorrow = read('src/app/btts/predictions/tomorrow/page.tsx')
    expect(tomorrow).toContain('text-[#80B8FF] font-semibold underline underline-offset-2')
    expect(tomorrow).toContain("backgroundColor: '#2563C9', color: '#FFFFFF'")
  })

  it('visually distinguishes the exact-score breadcrumb link', () => {
    const exactScore = read('src/app/ai-correct-score-predictions/page.tsx')
    expect(exactScore).toContain('underline underline-offset-2 hover:text-primary')
  })

  it('audits heading hierarchy and exercises VIP purchase dialogs without submitting payments', () => {
    const audit = read('scripts/visual-audit-all-pages.mjs')
    expect(audit).toContain('headingIssues')
    expect(audit).toContain('HEADING_ORDER_SKIP')
    expect(audit).toContain('VIP mobile plan order is incorrect')
    expect(audit).toContain('VIP Gold checkout does not show the $10 price')
    expect(audit).toContain('VIP Diamond+ checkout does not show the $30 price')
    expect(audit).toContain('noPaymentSubmission')
  })
})
