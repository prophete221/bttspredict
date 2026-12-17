import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { publicationConfigured } from '../workers/vip-api/src/vip-publication-config.js'

const wrangler = JSON.parse(readFileSync(resolve(process.cwd(), 'workers/vip-api/wrangler.jsonc'), 'utf8'))

describe('VIP publication safety defaults', () => {
  it('uses the exact policy version required by the trilingual production publisher', () => {
    expect(wrangler.vars.VIP_PUBLICATION_POLICY).toBe('verified-auto-v1')
    expect(wrangler.vars.UI_ORIGIN_WWW).toBe('https://www.bttspredict.com')
  })

  it('enables only the verified policy and rejects the former paused value', () => {
    const bindings = {
      UI_ORIGIN: 'https://bttspredict.com',
      TELEGRAM_BOT_TOKEN: '1234567890:abcdefghijklmnopqrstuvwxyzABCDEFG',
      TELEGRAM_CHANNEL_ID: '-10012345678',
    }
    expect(publicationConfigured({ ...bindings, VIP_PUBLICATION_POLICY: 'verified-auto-v1' })).toBe(true)
    expect(publicationConfigured({ ...bindings, VIP_PUBLICATION_POLICY: 'paused-trilingual-required' })).toBe(false)
    expect(publicationConfigured({ ...bindings, VIP_PUBLICATION_POLICY: 'disabled' })).toBe(false)
  })
})
