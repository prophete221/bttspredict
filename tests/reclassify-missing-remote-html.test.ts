import { describe, expect, it } from 'vitest'
// @ts-expect-error script .mjs sans types
import { reclassifyMissingRemoteHtml } from '../scripts/reclassify-missing-remote-html.mjs'

describe('reclassifyMissingRemoteHtml', () => {
  it('déplace un HTML modifié absent du serveur vers missingOnRemote', () => {
    const stats = {
      changedPaths: ['index.html', 'match/celta-vigo-vs-deportivo-2027-01-03.html', 'app.js'],
      missingOnRemote: ['match/new-2026-12-29.html'],
      changedPathCount: 3,
      missingOnRemoteCount: 1,
      changedCount: 4,
    }
    const { stats: next, missing } = reclassifyMissingRemoteHtml(
      stats,
      (rel: string) => rel !== 'match/celta-vigo-vs-deportivo-2027-01-03.html',
    )
    expect(missing).toEqual(['match/celta-vigo-vs-deportivo-2027-01-03.html'])
    expect(next.changedPaths).toEqual(['index.html', 'app.js'])
    expect(next.missingOnRemote).toEqual([
      'match/new-2026-12-29.html',
      'match/celta-vigo-vs-deportivo-2027-01-03.html',
    ])
    expect(next.changedPathCount).toBe(2)
    expect(next.missingOnRemoteCount).toBe(2)
    // Le total transféré ne change pas : le fichier reste dans le put.
    expect(next.changedCount).toBe(4)
  })

  it('ne touche à rien quand toutes les sauvegardes sont présentes', () => {
    const stats = { changedPaths: ['index.html'], missingOnRemote: [], changedPathCount: 1, missingOnRemoteCount: 0 }
    const { stats: next, missing } = reclassifyMissingRemoteHtml(stats, () => true)
    expect(missing).toEqual([])
    expect(next).toBe(stats)
  })

  it('refuse une reclassification massive (anti-flood probable)', () => {
    const changedPaths = Array.from({ length: 100 }, (_, i) => `match/page-${i}.html`)
    const stats = { changedPaths, missingOnRemote: [], changedPathCount: 100, missingOnRemoteCount: 0 }
    expect(() => reclassifyMissingRemoteHtml(stats, () => false)).toThrow(/anti-flood/)
  })
})
