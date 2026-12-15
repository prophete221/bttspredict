import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const results = readFileSync('src/app/resultats-verifies/ResultatsClient.tsx', 'utf8')
const stats = readFileSync('src/app/statistiques/StatistiquesClient.tsx', 'utf8')

describe('localized labels in public results and statistics tables', () => {
  it('uses French result labels instead of English WIN/LOST badges', () => {
    expect(results).toContain("won: 'Gagné', lost: 'Perdu'")
    expect(results).toContain('{isWon ? copy.won : copy.lost}')
    expect(results).not.toContain("{isWon ? 'WIN' : 'LOST'}")
  })

  it('localizes statistics totals and the composition bar', () => {
    expect(stats).toContain("tableWin: 'Gagnés', tableLost: 'Perdus'")
    expect(stats).toContain("won: 'Gagnés', lost: 'Perdus'")
    expect(stats).toContain('labels={{ won: copy.won, lost: copy.lost }}')
    expect(stats).toContain("tableWin: 'Wins', tableLost: 'Losses'")
    expect(stats).toContain("won: 'فوز', lost: 'خسارة'")
  })

  it('gives the competition table a contained, horizontally scrollable layout', () => {
    expect(stats).toContain('overflow-x-auto rounded-xl border')
    expect(stats).toContain('table-fixed text-sm border-collapse')
    expect(stats).not.toContain('min-w-[560px]')
    expect(stats).toContain('hover:bg-white/[0.025]')
  })
})
