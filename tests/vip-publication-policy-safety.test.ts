import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { publicationConfigured } from '../workers/vip-api/src/vip-publication-config.js'

const wrangler = JSON.parse(readFileSync(resolve(process.cwd(), 'workers/vip-api/wrangler.jsonc'), 'utf8'))

describe('VIP publication safety defaults', () => {
  it('keeps the production Worker policy paused until explicit approval', () => {
    expect(wrangler.vars.VIP_PUBLICATION_POLICY).toBe('paused-trilingual-required')
    expect(wrangler.vars.UI_ORIGIN_WWW).toBe('https://www.bttspredict.com')
  })

  it('does not treat the paused policy as automatic publication approval', () => {
    expect(publicationConfigured({
      UI_ORIGIN: 'https://bttspredict.com',
      VIP_PUBLICATION_POLICY: 'paused-trilingual-required',
      TELEGRAM_BOT_TOKEN: '1234567890:abcdefghijklmnopqrstuvwxyzABCDEFG',
      TELEGRAM_CHANNEL_ID: '-10012345678',
    })).toBe(false)
  })
})
