import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const workflow = readFileSync('.github/workflows/deploy.yml', 'utf8')
const vipStart = workflow.indexOf('  vip-candidates-only:')
const vipEnd = workflow.indexOf('  deploy-routing-config-only:', vipStart)
const vipJob = workflow.slice(vipStart, vipEnd)
const deployStart = workflow.indexOf('\n  deploy:\n')
const deployJob = workflow.slice(deployStart)

describe('public deployment and private VIP pipeline isolation', () => {
  it('keeps private VIP candidate work out of the public deploy job', () => {
    expect(deployJob).not.toContain('Collect fresh ESPN fixtures privately')
    expect(deployJob).not.toContain('Analyze private VIP candidate variants')
    expect(deployJob).not.toContain('Generate private VIP candidate source')
    expect(deployJob).not.toContain('Sync private VIP candidates to durable approval store')
  })

  it('runs private VIP candidate generation as a separate scheduled job', () => {
    expect(vipJob).toContain('needs: deploy')
    expect(vipJob).toContain('always()')
    expect(vipJob).toContain("(github.event_name == 'schedule')")
  })
})
