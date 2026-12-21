import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import sitemap from '@/app/sitemap'

describe('décisions spécifiques 2026-12-21', () => {
  it('sitemap sans tutoriel 888Starz dupliqué ni statistiques Over noindex', () => {
    const urls = sitemap().map((entry) => entry.url)
    expect(urls.some((url) => url.includes('/bonus-888starz-btts221'))).toBe(false)
    expect(urls.some((url) => url.includes('/over-2-5/statistics'))).toBe(false)
    expect(urls).toContain('https://bttspredict.com/bonus-888starz')
  })
  it('pages et codes conservés, GiftPopup retiré du layout', () => {
    expect(existsSync('src/app/bonus-888starz-btts221/page.tsx')).toBe(true)
    expect(existsSync('src/app/over-2-5/statistics/page.tsx')).toBe(true)
    expect(readFileSync('src/app/layout.tsx','utf8')).not.toContain('GiftPopup')
    expect(existsSync('src/components/bttsbet/GiftPopup.tsx')).toBe(false)
  })
  it('toutes les listes passent par MatchList', () => {
    const walk=(dir:string):string[]=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)])
    const offenders=walk('src/app').filter(f=>f.endsWith('.tsx')).filter(f=>/<(BttsTodayDashboard|MatchCenter|FreePredictions|FreePredictionsWidget)[\s/>]/.test(readFileSync(f,'utf8')))
    expect(offenders).toEqual([])
    expect(readFileSync('src/components/bttsbet/MatchList.tsx','utf8')).toContain("variant: 'dashboard'")
  })
})
