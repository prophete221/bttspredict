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

  it('signale une redirection absente ou une destination incorrecte', async () => {
    let index = 0
    const result = await checkCanonicalRedirects(async () => {
      index += 1
      return new Response(null, { status: index === 4 ? 200 : 302, headers: { location: 'https://example.com/' } })
    })
    expect(result.failedCount).toBe(4)
  })
})
