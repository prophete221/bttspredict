import { describe, expect, it } from 'vitest'
import siteEntity from '@/lib/site-structured-data'

describe('identité structurée BTTSPredict', () => {
  it('publie une entité Organization reliée au WebSite sans revendication non vérifiée', () => {
    const organization = siteEntity['@graph'].find(node => node['@type'] === 'Organization')
    const website = siteEntity['@graph'].find(node => node['@type'] === 'WebSite')
    expect(organization).toMatchObject({
      '@id': 'https://bttspredict.com/#organization',
      name: 'BTTSPredict',
      url: 'https://bttspredict.com/',
    })
    expect(website).toMatchObject({
      '@id': 'https://bttspredict.com/#website',
      publisher: { '@id': 'https://bttspredict.com/#organization' },
    })
    expect(organization).not.toHaveProperty('sameAs')
    expect(organization?.description).toContain('BTTS and Over 2.5')
  })
})
