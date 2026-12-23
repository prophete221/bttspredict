import { describe, expect, it } from 'vitest'
import siteEntity from '@/lib/site-structured-data'

describe('identité structurée BTTSPredict', () => {
  it('publie une entité Organization reliée au WebSite sans revendication non vérifiée', () => {
    const organization = siteEntity['@graph'][0]
    const website = siteEntity['@graph'][1]
    expect(organization).toMatchObject({
      '@id': 'https://bttspredict.com/#organization',
      name: 'BTTSPredict',
      url: 'https://bttspredict.com/',
    })
    expect(website).toMatchObject({
      '@id': 'https://bttspredict.com/#website',
      publisher: { '@id': 'https://bttspredict.com/#organization' },
    })
    expect(organization.sameAs).toEqual(['https://www.facebook.com/bttspredict', 'https://www.instagram.com/bttspredict'])
    expect(organization.contactPoint[0].email).toBe('contact@bttspredict.com')
    expect(organization?.description).toContain('BTTS and Over 2.5')
  })
})
