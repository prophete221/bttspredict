import { describe, expect, it } from 'vitest'
import { checkCanonicalRedirects } from '../scripts/verify-live-canonical-redirects.mjs'

describe('contrôle des redirections canoniques', () => {
  it('accepte les trois redirections 301 et la page canonique 200', async () => {
    const expected = [
      ['http://bttspredict.com/', 'https://bttspredict.com/'],
      ['https://www.bttspredict.com/', 'https://bttspredict.com/'],
      ['https://bttspredict.com/code-promo-1xbet/', 'https://bttspredict.com/code-promo-1xbet'],
    ]
    let index = 0
    const result = await checkCanonicalRedirects(async () => {
      if (index < expected.length) {
        const [, location] = expected[index++]
        return new Response(null, { status: 301, headers: { location } })
      }
      return new Response('<html></html>', { status: 200 })
    })
    expect(result.passedCount).toBe(4)
    expect(result.failedCount).toBe(0)
  })

  it('relance une erreur réseau transitoire puis valide la réponse', async () => {
    let attempts = 0
    const result = await checkCanonicalRedirects(async () => {
      attempts += 1
      if (attempts === 1) throw new Error('temporary socket reset')
      if (attempts <= 4) {
        const locations = [
          'https://bttspredict.com/',
          'https://bttspredict.com/',
          'https://bttspredict.com/code-promo-1xbet',
        ]
        return new Response(null, { status: 301, headers: { location: locations[attempts - 2] } })
      }
      return new Response('<html></html>', { status: 200 })
    })
    expect(attempts).toBe(5)
    expect(result.passedCount).toBe(4)
    expect(result.failedCount).toBe(0)
  })

  it('expose clairement les erreurs réseau persistantes après trois tentatives', async () => {
    const result = await checkCanonicalRedirects(async () => {
      throw new Error('DNS lookup failed')
    })
    expect(result.failedCount).toBe(4)
    expect(result.results[0]).toMatchObject({ attempts: 3, error: 'DNS lookup failed', actualStatus: null })
  }, 15000)

  it('signale une redirection absente ou une destination incorrecte', async () => {
    const result = await checkCanonicalRedirects(async () => (
      new Response(null, { status: 302, headers: { location: 'https://example.com/' } })
    ))
    expect(result.failedCount).toBe(4)
  })
})
