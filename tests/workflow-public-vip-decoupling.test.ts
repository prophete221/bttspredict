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

  it('runs private VIP candidate generation with an independent concurrency lock', () => {
    expect(workflow.split('\n  jobs:\n')[0]).not.toContain('concurrency:')
    expect(vipJob).toContain('needs: deploy')
    expect(vipJob).toContain('always()')
    expect(vipJob).toContain("(github.event_name == 'schedule')")
    expect(vipJob).toContain('group: vip-candidates-only')
    expect(vipJob).toContain('cancel-in-progress: false')
    const deployStart = workflow.indexOf('\n  deploy:\n')
    const routingStart = workflow.indexOf('\n  deploy-routing-config-only:\n')
    const deployEnd = workflow.indexOf('\n  deploy-routing-config-only:', deployStart)
    const deployJob = workflow.slice(deployStart, deployEnd)
    const routingJob = workflow.slice(routingStart)
    expect(deployJob).toContain('group: deploy-${{ github.ref }}')
    expect(routingJob).toContain('group: deploy-${{ github.ref }}')
  })
})
