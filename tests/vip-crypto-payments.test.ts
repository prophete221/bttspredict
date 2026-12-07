// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'
import worker from '../workers/vip-api/src/index.js'

const UI_ORIGIN = 'https://bttspredict.com'
const TOKEN = 'a'.repeat(64)
const ADDRESS = `T${'A'.repeat(33)}`

function orderRequest(body: unknown) {
  return new Request('https://vip-worker.test/crypto/orders', {
    method: 'POST',
    headers: { Origin: UI_ORIGIN, 'CF-Connecting-IP': '203.0.113.20', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

afterEach(() => vi.unstubAllGlobals())

describe('VIP paid crypto checkout', () => {
  it('creates a server-priced USDT TRC20 invoice for the selected paid tier', async () => {
    const inserted: unknown[][] = []
    const DB = {
      prepare(sql: string) {
        return {
          bind(...values: unknown[]) {
            return {
              async first() {
                if (sql.includes('INSERT INTO vip_crypto_rate_limits')) return { hits: 1 }
                throw new Error(`Unexpected first query: ${sql}`)
              },
              async run() {
                if (!sql.includes('INSERT INTO vip_crypto_orders')) throw new Error(`Unexpected run query: ${sql}`)
                inserted.push(values)
                return { meta: { changes: 1 } }
              },
            }
          },
        }
      },
    }
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ tether: { usd: 1 } }), { status: 200 })))
    const response = await worker.fetch(orderRequest({ plan: 'gold', asset: 'USDT_TRC20', telegramUsername: 'vip_test_user' }), {
      DB, UI_ORIGIN, VIP_WALLET_USDT_TRC20: ADDRESS,
    } as never)
    const result = await response.json()
    expect(response.status).toBe(201)
    expect(result).toMatchObject({
      ok: true,
      order: { plan: 'gold', priceUsd: 10, asset: 'USDT_TRC20', network: 'TRON', amount: '10.00', walletAddress: ADDRESS, status: 'awaiting_payment' },
    })
    expect(inserted).toHaveLength(1)
  })

  it('rejects unsupported assets and plans before creating an invoice', async () => {
    const DB = {
      prepare(sql: string) {
        return { bind() { return { async first() { return { hits: 1 } } } } }
      },
    }
    const response = await worker.fetch(orderRequest({ plan: 'diamond', asset: 'SOL', telegramUsername: 'vip_test_user' }), {
      DB, UI_ORIGIN,
    } as never)
    expect(response.status).toBe(422)
    expect(await response.json()).toEqual({ ok: false, error: 'invalid_order' })
  })

  it('accepts a well-formed TXID only for the matching unexpired receipt', async () => {
    const now = Math.floor(Date.now() / 1000)
    const order = { id: '123e4567-e89b-12d3-a456-426614174000', plan: 'gold', asset: 'BTC', expected_amount: '0.0001', telegram_username: 'vip_test_user', status: 'awaiting_payment', expires_at: now + 1200 }
    let updateValues: unknown[] = []
    const DB = {
      prepare(sql: string) {
        return {
          bind(...values: unknown[]) {
            return {
              async first() {
                if (sql.includes('SELECT id, plan, asset, expected_amount')) return order
                throw new Error(`Unexpected first query: ${sql}`)
              },
              async run() {
                if (!sql.includes('UPDATE vip_crypto_orders SET txid')) throw new Error(`Unexpected update query: ${sql}`)
                updateValues = values
                return { meta: { changes: 1 } }
              },
            }
          },
        }
      },
    }
    const txid = 'f'.repeat(64)
    const request = new Request(`https://vip-worker.test/crypto/orders/${order.id}/tx`, {
      method: 'POST',
      headers: { Origin: UI_ORIGIN, Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ txid }),
    })
    const response = await worker.fetch(request, { DB, UI_ORIGIN } as never)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true, status: 'submitted' })
    expect(updateValues[0]).toBe(txid)
  })
})
