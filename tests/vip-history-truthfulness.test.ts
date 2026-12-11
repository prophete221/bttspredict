import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const history = readFileSync('src/app/vip/VipWinHistory.tsx', 'utf8')

describe('VIP history publication truthfulness', () => {
  it('never presents public main-history wins as private VIP results', () => {
    expect(history).not.toContain("fetch('/win-history.json'")
    expect(history).not.toContain('selectWonMainHistoryEntries')
    expect(history).not.toContain('groupWonMainHistoryByDate')
  })

  it('clearly states in every locale that verified private results are not yet published', () => {
    expect(history).toContain('Aucun résultat privé vérifié n’est actuellement publié.')
    expect(history).toContain('No verified private results are currently published.')
    expect(history).toContain('لا توجد حالياً نتائج خاصة موثقة منشورة')
  })

  it('preserves the VIP history anchor and access action', () => {
    expect(history).toContain('id="historique-vip"')
    expect(history).toContain('data-cta="vip-history-unlock"')
    expect(history).toContain('onClick={onUnlock}')
  })
})
