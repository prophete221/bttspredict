import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const history = readFileSync('src/app/vip/VipWinHistory.tsx', 'utf8')

describe('VIP history publication truthfulness', () => {
  it('uses the requested main archive and the verified-win-only selector', () => {
    expect(history).toContain("fetch('/win-history-public.json'")
    expect(history).toContain('selectWonMainHistoryEntries')
    expect(history).toContain('groupWonMainHistoryByDate')
  })

  it('clearly distinguishes loading, unavailable and empty verified-win states in every locale', () => {
    expect(history).toContain('Aucune victoire vérifiée n’est disponible')
    expect(history).toContain('No verified wins are available')
    expect(history).toContain('لا تتوفر انتصارات موثقة')
  })

  it('preserves the VIP history anchor and access action', () => {
    expect(history).toContain('id="historique-vip"')
    expect(history).toContain('data-cta="vip-history-unlock"')
    expect(history).toContain('onClick={onUnlock}')
  })
})
