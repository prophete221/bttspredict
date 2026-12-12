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
    const response = await worker.fetch(orderRequest({ plan: 'gold', asset: 'USDT_TRC20', contactChannel: 'telegram', telegramUsername: 'vip_test_user' }), {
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

  it.each([
    ['SOL', 'HhCZ5RaHQuvaY2BdK7mzHe44iSxt7vqZHTXjS2Ry6fvm', { solana: { usd: 100 } }, '0.100000000'],
    ['DOGE', 'DBeAihhaP42tX8x4bRVMm4MriU5BZfWj1a', { dogecoin: { usd: 0.1 } }, '100.00000000'],
  ] as const)('creates a Gold invoice for %s using its own mainnet wallet and quote', async (asset, wallet, quote, expectedAmount) => {
    let inserted: unknown[] = []
    const DB = {
      prepare(sql: string) {
        return { bind(...values: unknown[]) {
          return {
            async first() {
              if (sql.includes('INSERT INTO vip_crypto_rate_limits')) return { hits: 1 }
              throw new Error(`Unexpected first query: ${sql}`)
            },
            async run() {
              if (!sql.includes('INSERT INTO vip_crypto_orders')) throw new Error(`Unexpected run query: ${sql}`)
              inserted = values
              return { meta: { changes: 1 } }
            },
          }
        } }
      },
    }
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(quote), { status: 200 })))
    const env = {
      DB, UI_ORIGIN,
      ...(asset === 'SOL' ? { VIP_WALLET_SOL: wallet } : { VIP_WALLET_DOGE: wallet }),
    }
    const response = await worker.fetch(orderRequest({ plan: 'gold', asset, contactChannel: 'telegram', telegramUsername: 'vip_test_user' }), env as never)
    const result = await response.json()
    expect(response.status).toBe(201)
    expect(result.order).toMatchObject({
      plan: 'gold', priceUsd: 10, asset, amount: expectedAmount, walletAddress: wallet, status: 'awaiting_payment',
    })
    expect(inserted[5]).toBe(asset === 'SOL' ? 'SOLANA' : 'DOGECOIN')
  })

  it('rejects unsupported assets and plans before creating an invoice', async () => {
    const DB = {
      prepare(sql: string) {
        return { bind() { return { async first() { return { hits: 1 } } } } }
      },
    }
    const response = await worker.fetch(orderRequest({ plan: 'platinum', asset: 'SOL', contactChannel: 'telegram', telegramUsername: 'vip_test_user' }), {
      DB, UI_ORIGIN,
    } as never)
    expect(response.status).toBe(422)
    expect(await response.json()).toEqual({ ok: false, error: 'invalid_order' })
  })

  it('accepts an email address as a delivery channel and stores it', async () => {
    const inserted: unknown[][] = []
    const DB = {
      prepare(sql: string) {
        return { bind(...values: unknown[]) {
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
        } }
      },
    }
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ bitcoin: { usd: 100000 } }), { status: 200 })))
    const response = await worker.fetch(orderRequest({
      plan: 'gold', asset: 'BTC', contactChannel: 'email', emailAddress: ' VIP.User@example.com ',
    }), { DB, UI_ORIGIN, VIP_WALLET_BTC: 'bc1q' + 'a'.repeat(38) } as never)
    const result = await response.json()
    expect(response.status).toBe(201)
    expect(result.order).toMatchObject({ contactChannel: 'email', emailAddress: 'vip.user@example.com' })
    expect(inserted[0][11]).toBe('vip.user@example.com')
  })

  it('confirms payment without asking the customer for a TXID and notifies the owner with the declaration time', async () => {
    const now = Math.floor(Date.now() / 1000)
    const order = {
      id: '123e4567-e89b-12d3-a456-426614174000', plan: 'gold', asset: 'BTC', network: 'BITCOIN',
      expected_amount: '0.0001', telegram_username: 'vip_test_user', contact_channel: 'telegram',
      whatsapp_phone: '', status: 'awaiting_payment', expires_at: now + 1200,
    }
    let updateValues: unknown[] = []
    const DB = {
      prepare(sql: string) {
        return {
          bind(...values: unknown[]) {
            return {
              async first() {
                if (sql.includes('SELECT id, plan, asset, network, expected_amount')) return order
                throw new Error(`Unexpected first query: ${sql}`)
              },
              async run() {
                if (!sql.includes("UPDATE vip_crypto_orders SET status = 'submitted'")) throw new Error(`Unexpected update query: ${sql}`)
                updateValues = values
                return { meta: { changes: 1 } }
              },
            }
          },
        }
      },
    }
    let ownerMessage = ''
    vi.stubGlobal('fetch', vi.fn(async (_url: string, init?: RequestInit) => {
      ownerMessage = String(init?.body || '')
      return new Response(JSON.stringify({ ok: true, result: { chat: { id: 123456789 } } }), { status: 200 })
    }))
    const request = new Request(`https://vip-worker.test/crypto/orders/${order.id}/confirm`, {
      method: 'POST',
      headers: { Origin: UI_ORIGIN, Authorization: `Bearer ${TOKEN}` },
    })
    const response = await worker.fetch(request, { DB, UI_ORIGIN, TELEGRAM_BOT_TOKEN: 't'.repeat(30), TELEGRAM_OWNER_CHAT_ID: '123456789' } as never)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true, status: 'submitted', ownerAlertSent: true })
    expect(updateValues[0]).toBeGreaterThanOrEqual(now)
    expect(ownerMessage).toContain('Nouveau paiement VIP déclaré')
    expect(ownerMessage).toContain('vip_test_user')
    expect(ownerMessage).toContain('0.0001')
    expect(ownerMessage).not.toContain('TXID')
  })

  it('accepts a WhatsApp phone number with country code and stores the selected delivery channel', async () => {
    const inserted: unknown[][] = []
    const DB = {
      prepare(sql: string) {
        return { bind(...values: unknown[]) {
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
        } }
      },
    }
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ bitcoin: { usd: 100000 } }), { status: 200 })))
    const response = await worker.fetch(orderRequest({
      plan: 'gold', asset: 'BTC', contactChannel: 'whatsapp', whatsappPhone: '+221 77 123 45 67',
    }), { DB, UI_ORIGIN, VIP_WALLET_BTC: 'bc1q' + 'a'.repeat(38) } as never)
    expect(response.status).toBe(201)
    expect(inserted[0][9]).toBe('whatsapp')
    expect(inserted[0][10]).toBe('+221771234567')
  })
  it('falls back to the independent Binance USDT market when CoinGecko is rate-limited', async () => {
    const inserted: unknown[][] = []
    const DB = {
      prepare(sql: string) {
        return { bind(...values: unknown[]) {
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
        } }
      },
    }
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response('rate limited', { status: 429 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ symbol: 'TRXUSDT', price: '0.25' }), { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await worker.fetch(orderRequest({
      plan: 'gold', asset: 'TRX', contactChannel: 'telegram', telegramUsername: 'vip_test_user',
    }), { DB, UI_ORIGIN, VIP_WALLET_TRX: ADDRESS } as never)
    const result = await response.json()

    expect(response.status).toBe(201)
    expect(result.order).toMatchObject({ asset: 'TRX', amount: '40.000000', walletAddress: ADDRESS })
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(String(fetchMock.mock.calls[1][0])).toContain('/api/v3/ticker/price?symbol=TRXUSDT')
    expect(inserted).toHaveLength(1)
  })

  it('keeps checkout safe and creates no invoice when both independent price sources fail', async () => {
    let inserted = false
    const DB = {
      prepare(sql: string) {
        return { bind() {
          return {
            async first() {
              if (sql.includes('INSERT INTO vip_crypto_rate_limits')) return { hits: 1 }
              throw new Error(`Unexpected first query: ${sql}`)
            },
            async run() {
              if (sql.includes('INSERT INTO vip_crypto_orders')) inserted = true
              return { meta: { changes: 1 } }
            },
          }
        } }
      },
    }
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response('rate limited', { status: 429 }))
      .mockResolvedValueOnce(new Response('unavailable', { status: 503 }))
    vi.stubGlobal('fetch', fetchMock)

    const response = await worker.fetch(orderRequest({
      plan: 'gold', asset: 'BTC', contactChannel: 'telegram', telegramUsername: 'vip_test_user',
    }), { DB, UI_ORIGIN, VIP_WALLET_BTC: 'bc1q' + 'a'.repeat(38) } as never)

    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({ ok: false, error: 'price_quote_unavailable' })
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(inserted).toBe(false)
  })

})
