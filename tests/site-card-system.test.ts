import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
const read = (path: string) => readFileSync(path, 'utf8')
const css = read('src/app/site-card-system.css')
const layout = read('src/app/layout.tsx')
describe('Concept C global card system', () => {
  it('loads after the canonical art system', () => {
    expect(layout.indexOf('import "./art-2026.css"')).toBeGreaterThan(-1)
    expect(layout.indexOf('import "./site-card-system.css"')).toBeGreaterThan(layout.indexOf('import "./art-2026.css"'))
  })
  it('uses the graphite surface, hairline, 14px radius and restrained depth', () => {
    expect(css).toContain('linear-gradient(180deg,var(--at-surface-1),var(--at-surface-2))')
    expect(css).toContain('--at-line')
    expect(css).toContain('--site-card-radius:14px')
    expect(css).toContain('--site-card-shadow:var(--id-shadow-card)')
    expect(css).toContain('--site-card-shadow-hover:0 1px 0 rgba(255,255,255,.05) inset,var(--id-shadow-pop)')
    expect(css).toContain('transform:none!important')
  })
  it('covers the production card families', () => {
    for (const selector of ['.cc3-card','.prediction-match-card','.hp-mc-card','.btx-card','.correct-score-card','.competition-match-card','.match-dashboard-panel','.stats-card','.result-card','.vipx .vipx-history-card','.vip-plans__card','[data-slot="card"]','[data-site-card]']) expect(css).toContain(selector)
  })
  it('keeps VIP accents and inset tiles distinct', () => {
    expect(css).toContain('[data-site-card="vip"]')
    expect(css).toContain('var(--at-lav-line)')
    expect(css).toContain('[data-site-card="sub"]')
    expect(css).toContain('var(--at-inset)')
  })
  it('marks shared archive, history, promo and methodology cards', () => {
    for (const [path, marker] of [['src/components/bttsbet/ArchiveSummaryCards.tsx','data-site-card'],['src/components/bttsbet/WinHistory.tsx','data-site-card'],['src/components/bttsbet/PromoCodeSection.tsx','data-site-card'],['src/components/bttsbet/PromoValueContent.tsx','data-site-card'],['src/app/methodologie/LocalizedMethodologieClient.tsx','data-site-card'],['src/app/vip/VipPlans.tsx','data-site-card="vip"']] as const) expect(read(path)).toContain(marker)
  })
  it('retains explicit code-only deployment controls', () => {
    const deploy = read('.github/workflows/deploy.yml')
    expect(deploy).toContain("inputs.mode == 'code'")
    expect(deploy).toContain('[code-only]')
    expect(deploy).toContain('CODE_ONLY_MODE')
    expect(deploy).toContain('SITE_WIDE_CODE_ONLY_MODE')
    expect(deploy).toContain('[site-wide-cards]')
    const planner = read('scripts/prepare-ftp-deploy-plan.mjs')
    expect(planner).toContain("diffArgs.push('--include-rendered-pages')")
  })
})

describe('VIP visual consistency — Glacier Premium (refonte 2026-12-15)', () => {
  const vipCss = read('src/app/vip/vip.css')
  it('aligns VIP accents and surfaces with the glacier/graphite tokens', () => {
    const finalContract = vipCss.slice(vipCss.lastIndexOf('FINAL VIP VISUAL CONTRACT'))
    expect(finalContract).toContain('--vipx-gold: var(--at-accent) !important')
    expect(finalContract).toContain('--vipx-gold-hi: #79C3F2 !important')
    expect(finalContract).toContain('background: linear-gradient(135deg,#65B9E8,#3E86D4)')
    expect(finalContract).toContain('var(--at-surface-1)')
  })
  it('styles the crypto checkout portal with shared tokens and keeps WhatsApp green', () => {
    const finalContract = vipCss.slice(vipCss.lastIndexOf('FINAL VIP VISUAL CONTRACT'))
    expect(finalContract).toContain('.vip-crypto-dialog')
    expect(finalContract).toContain('.vip-crypto-channels button.selected')
    expect(finalContract).toContain('var(--at-accent)')
    expect(finalContract).toContain('.vipx .vipx-btn--wa:hover')
    expect(finalContract).toContain('background: var(--vipx-wa)')
    expect(finalContract).toContain('var(--at-pending)')
  })
})

describe('VIP plan component visual tokens', () => {
  const plans = read('src/app/vip/VipPlans.tsx')
  const styleBlock = plans.split('<style jsx>{`')[1]?.split('`}</style>')[0] ?? ''
  it('uses the shared glacier/graphite palette instead of legacy champagne gold', () => {
    expect(styleBlock).toContain('var(--at-accent)')
    expect(styleBlock).toContain('var(--site-card-surface)')
    expect(styleBlock).not.toContain('#D6B56C')
    expect(styleBlock).not.toContain('#F3DFA6')
    expect(styleBlock).not.toContain('#A98232')
  })
  it('keeps warning semantics and mirrors the premium badge in RTL', () => {
    expect(styleBlock).toContain('var(--at-pending)')
    expect(styleBlock).toContain('.vip-plans[dir="rtl"] .vip-plans__popular')
    expect(read('src/app/vip/vip.css')).toContain('margin-inline-start:auto')
  })
  it('ne positionne aucun décor en absolu hors du reflet 2D du hero (anti-chevauchement)', () => {
    // Seul le :after du hero (reflet, inset:0, pointer-events:none) peut être absolu.
    expect(styleBlock).toMatch(/\.vip-plans__hero:after\{content:'';position:absolute;inset:0;pointer-events:none/)
    const absoluteRules = styleBlock.match(/\.[a-z-]+(?:__[a-z-]+)?\{[^}]*position:absolute[^}]*/g) ?? []
    const allowed = absoluteRules.filter(rule =>
      rule.startsWith('.vip-plans__hero:after') || rule.startsWith('.vip-plans__popular') || rule.startsWith('.vip-plans__card:before'))
    expect(absoluteRules.filter(rule => !allowed.includes(rule))).toEqual([])
  })
})

describe('VIP stylesheet palette contract', () => {
  const vipCss = read('src/app/vip/vip.css')
  it('uses the graphite/glacier palette and preserves the blue/WhatsApp semantic accents', () => {
    expect(vipCss).toMatch(/--vipx-gold:\s*var\(--at-accent\)\s*!important/)
    expect(vipCss).toMatch(/--vipx-gold-deep:\s*#3E86D4\s*!important/)
    expect(vipCss).toMatch(/--vipx-red:\s*var\(--at-accent\)\s*!important/)
    expect(vipCss).toMatch(/--vipx-wa:\s*#25d366/i)
    expect(vipCss).not.toMatch(/#D6B56C|#F3DFA6|#A98232|#EAD8A5|#A98B4C|rgba\(\s*214\s*,\s*181\s*,\s*108|rgba\(\s*214\s*,\s*182\s*,\s*111/i)
  })
})


describe('Cross-site card family and visual audit coverage', () => {
  const audit = read('scripts/visual-audit-all-pages.mjs')
  const free = read('src/components/bttsbet/FreePredictions.tsx')
  const combined = read('src/components/bttsbet/LocalizedCombinedPredictionsClient.tsx')
  const plans = read('src/app/vip/VipPlans.tsx')
  it('audits all six required responsive widths and the current card families', () => {
    for (const width of [320, 360, 390, 768, 1024, 1440]) expect(audit).toContain(`width: ${width}`)
    for (const selector of ['.cc3-card', '.prediction-match-card', '.pcv2', '.vip-plans__card']) expect(audit).toContain(selector)
  })
  it('classifies aborted ESPN logo image requests as browser cancellations, not HTTP failures', () => {
    expect(audit).toContain('error.resourceType === "image" && abortedHost === "a.espncdn.com"')
    expect(audit).toContain('"fetch", "script", "stylesheet", "other", "image"')
    expect(audit).toContain('genuine DNS, timeout and 4xx/5xx failures retain their own error codes')
  })
  it('clears stale screenshots and identifies the exact commit/run in each audit artifact', () => {
    expect(audit).toContain('fs.rm(DEST, { recursive: true, force: true })')
    expect(audit.indexOf('await fs.rm(DEST')).toBeLessThan(audit.indexOf('await walk(ROOT)'))
    expect(audit).toContain('const requestedRoutes = (process.env.VISUAL_AUDIT_ROUTES || "")')
    expect(audit).toContain('VISUAL_AUDIT_EXPECTED_ROUTE_COUNT')
    expect(audit).toContain('expected exactly ${expectedRouteCount} routes')
    expect(audit).toContain('headSha: process.env.GITHUB_SHA || null')
    expect(audit).toContain('workflowRunId: process.env.GITHUB_RUN_ID || null')
  })
  it('removes the legacy champagne accent from the remaining prediction card families', () => {
    expect(free).not.toMatch(/#D7B875|#E9D3A5|#F2D49A/i)
    expect(free).toContain('text-[var(--at-pending)]')
    expect(free).toContain('text-[var(--at-lav-bright)]')
    expect(combined).not.toMatch(/#D7B875|#F2D49A|rgba\(215,184,117/i)
    expect(combined).toContain('text-[var(--at-lav-bright)]')
    expect(combined).not.toContain('bg-[var(--site-card-surface)]')
    expect(plans).toContain('box-shadow:var(--site-card-shadow)!important')
  })
})
