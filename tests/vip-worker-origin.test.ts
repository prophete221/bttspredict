import { describe, expect, it } from 'vitest'
// Module Worker Cloudflare importé tel quel (ESM pur, testable sous Node).
import worker from '../workers/vip-api/src/index.js'

const APEX = 'https://bttspredict.com'
const WWW = 'https://www.bttspredict.com'
const API = 'https://bttspredict-vip-production-api.luxxdii.workers.dev'

/** Stub D1 minimal : rate limit (first) et INSERT (run) réussissent toujours. */
function d1Stub() {
  return {
    prepare: () => ({
      bind: () => ({
        first: async () => ({ hits: 1 }),
        run: async () => ({}),
      }),
    }),
  }
}

const TRON_WALLET = 'TNxMEchmjUApMKuRhEBu6VvKm8M4j7uVuo'
const env = { UI_ORIGIN: APEX, UI_ORIGIN_WWW: WWW, DB: d1Stub(), VIP_WALLET_USDT_TRC20: TRON_WALLET }

function orderRequest(origin: string | null, body: unknown) {
  return new Request(`${API}/crypto/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(origin ? { Origin: origin } : {}),
    },
    body: JSON.stringify(body),
  })
}

const TELEGRAM_ORDER = { plan: 'gold', asset: 'USDT_TRC20', contactChannel: 'telegram', telegramUsername: 'testuser', whatsappPhone: '', emailAddress: '' }

describe('passerelle d’origine du Worker VIP (correctif achat WhatsApp/Telegram)', () => {
  it('crée une commande Telegram complète depuis l’origine canonique', async () => {
    const response = await worker.fetch(orderRequest(APEX, TELEGRAM_ORDER), env, {})
    expect(response.status).toBe(201)
    const data = await response.json()
    expect(data.ok).toBe(true)
    expect(data.order.contactChannel).toBe('telegram')
    expect(data.order.telegramUsername).toBe('testuser')
    expect(data.order.walletAddress).toBe(TRON_WALLET)
    expect(String(response.headers.get('Access-Control-Allow-Origin'))).toBe(APEX)
  })

  it('accepte l’origine www (avant sa redirection 301) au lieu de renvoyer origin_not_allowed', async () => {
    const response = await worker.fetch(orderRequest(WWW, TELEGRAM_ORDER), env, {})
    expect(response.status).toBe(201)
    const data = await response.json()
    expect(data.ok).toBe(true)
    expect(String(response.headers.get('Access-Control-Allow-Origin'))).toBe(WWW)
  })

  it('laisse le prévol OPTIONS passer pour les deux origines autorisées', async () => {
    for (const origin of [APEX, WWW]) {
      const response = await worker.fetch(new Request(`${API}/crypto/orders`, { method: 'OPTIONS', headers: { Origin: origin } }), env, {})
      expect(response.status).toBe(204)
      expect(String(response.headers.get('Access-Control-Allow-Origin'))).toBe(origin)
    }
  })

  it('exige une origine pour les POST navigateur et refuse les origines étrangères', async () => {
    const withoutOrigin = await worker.fetch(orderRequest(null, TELEGRAM_ORDER), env, {})
    expect(withoutOrigin.status).toBe(403)
    expect((await withoutOrigin.json()).error).toBe('origin_required')

    const foreign = await worker.fetch(orderRequest('https://exemple-malveillant.net', TELEGRAM_ORDER), env, {})
    expect(foreign.status).toBe(403)
    expect((await foreign.json()).error).toBe('origin_not_allowed')
  })

  it('applique toujours la validation des commandes même depuis une origine autorisée', async () => {
    const invalid = await worker.fetch(orderRequest(WWW, { plan: 'gold', asset: 'USDT_TRC20', contactChannel: 'telegram', telegramUsername: 'abc' }), env, {})
    expect(invalid.status).toBe(422)
    expect((await invalid.json()).error).toBe('invalid_order')

    const badPlan = await worker.fetch(orderRequest(WWW, { ...TELEGRAM_ORDER, plan: 'platinum' }), env, {})
    expect(badPlan.status).toBe(422)
    expect((await badPlan.json()).error).toBe('invalid_order')
  })

  it('crée une commande WhatsApp complète depuis l’origine canonique', async () => {
    const response = await worker.fetch(orderRequest(APEX, { plan: 'diamond', asset: 'USDT_TRC20', contactChannel: 'whatsapp', telegramUsername: '', whatsappPhone: '+221771234567', emailAddress: '' }), env, {})
    expect(response.status).toBe(201)
    const data = await response.json()
    expect(data.ok).toBe(true)
    expect(data.order.contactChannel).toBe('whatsapp')
    expect(data.order.whatsappPhone).toBe('+221771234567')
  })
})
