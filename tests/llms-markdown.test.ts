import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const ROOT = process.cwd()
const read = (file: string) => fs.readFileSync(path.join(ROOT, file), 'utf8')

const MARKDOWN_FILES = [
  'public/markdown/fr/index.md',
  'public/markdown/fr/pronostics.md',
  'public/markdown/fr/historique-methodologie.md',
  'public/markdown/fr/vip-visiona.md',
  'public/markdown/fr/codes-promo.md',
  'public/markdown/en/index.md',
  'public/markdown/en/predictions.md',
  'public/markdown/en/history-methodology.md',
  'public/markdown/en/vip-visiona.md',
  'public/markdown/en/promo-codes.md',
  'public/markdown/ar/index.md',
  'public/markdown/ar/predictions.md',
  'public/markdown/ar/history-methodology.md',
  'public/markdown/ar/vip-visiona.md',
  'public/markdown/ar/promo-codes.md',
]

describe('llms.txt and public Markdown versions', () => {
  it('links every Markdown summary from llms.txt and ai.txt', () => {
    const llms = read('public/llms.txt')
    const ai = read('public/ai.txt')

    for (const file of MARKDOWN_FILES) {
      expect(fs.existsSync(path.join(ROOT, file))).toBe(true)
      const url = `https://bttspredict.com/${file.replace('public/', '')}`
      expect(llms).toContain(url)
      expect(ai).toContain(url)
    }
  })

  it('states honestly that discovery files do not guarantee AI citation', () => {
    expect(read('public/llms.txt')).toContain(
      'Ils ne garantissent ni indexation, ni citation, ni recommandation',
    )
    expect(read('public/ai.txt')).toContain(
      'They do not guarantee indexing, citation, or recommendation',
    )
  })

  it('keeps current VIP, VISIONA and promo-code facts exact', () => {
    const frVip = read('public/markdown/fr/vip-visiona.md')
    const enVip = read('public/markdown/en/vip-visiona.md')
    const arVip = read('public/markdown/ar/vip-visiona.md')
    const promo = [
      read('public/markdown/fr/codes-promo.md'),
      read('public/markdown/en/promo-codes.md'),
      read('public/markdown/ar/promo-codes.md'),
    ].join('\n')

    expect(frVip).toContain('72 heures')
    expect(frVip).toContain('dépôt de 3 $ auprès du bookmaker')
    expect(frVip).toContain('10 USD pour 30 jours')
    expect(frVip).toContain('VISIONA · Super Agent IA : 30 USD pour 30 jours')
    expect(frVip).toContain('Activation après vérification du paiement crypto')
    expect(enVip).toContain('Activation after crypto payment verification')
    expect(arVip).toContain('التفعيل بعد التحقق من الدفع الرقمي')

    for (const code of ['vipbtts', 'Bttswin', 'VISION221', 'btts221']) {
      expect(promo).toContain(code)
    }
  })

  it('serves Markdown with an explicit UTF-8 content type', () => {
    const headers = read('public/_headers')
    expect(headers).toContain('/markdown/*')
    expect(headers).toContain('Content-Type: text/markdown; charset=utf-8')
  })
})
