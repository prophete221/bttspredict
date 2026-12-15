/**
 * Tests de scripts/fix-html-lang.mjs — correction <html lang> sur l’export local.
 *
 * Garanties vérifiées :
 *  1. out/en/**  passe de lang="fr" à lang="en", rien d'autre ne change ;
 *  2. out/ar.html et out/ar/** passent à lang="ar" dir="rtl" (RTL conservé) ;
 *  3. idempotence (second passage = zéro modification) ;
 *  4. les fichiers hors en//ar/ ne sont jamais touchés ;
 *  5. textes, metas et canonical restent octet-pour-octer identiques.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { fixHtmlLang, rewriteHtmlTag, verifyHtmlLang } from '../scripts/fix-html-lang.mjs'

const FR_PAGE = `<!DOCTYPE html><html lang="fr" className="dark"><head><meta charset="utf-8"><meta name="description" content="desc FR"><link rel="canonical" href="https://bttspredict.com/en"><title>EN page</title></head><body><div lang="en" dir="ltr">Hello</div></body></html>`
const AR_PAGE = `<!DOCTYPE html><html lang="fr" className="dark"><head><meta charset="utf-8"><link rel="canonical" href="https://bttspredict.com/ar"><title>صفحة</title></head><body><div lang="ar" dir="rtl">مرحبا</div></body></html>`

function makeTmpOut() {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'out-lang-'))
  fs.mkdirSync(path.join(out, 'en', 'match'), { recursive: true })
  fs.mkdirSync(path.join(out, 'ar'), { recursive: true })
  fs.writeFileSync(path.join(out, 'index.html'), FR_PAGE)
  fs.writeFileSync(path.join(out, 'en.html'), FR_PAGE)
  fs.writeFileSync(path.join(out, 'ar.html'), AR_PAGE)
  fs.writeFileSync(path.join(out, 'en', 'index.html'), FR_PAGE)
  fs.writeFileSync(path.join(out, 'en', 'match', 'x-1.html'), FR_PAGE)
  fs.writeFileSync(path.join(out, 'ar', 'index.html'), AR_PAGE)
  return out
}

describe('fix-html-lang', () => {
  it('runs the language correction in the standard static-export postbuild', () => {
    const packageJson = JSON.parse(fs.readFileSync(path.resolve('package.json'), 'utf8'))
    expect(packageJson.scripts.postbuild).toContain('node scripts/fix-html-lang.mjs out')
  })

  it('rewrites only the html tag lang for en/ and adds dir=rtl for ar/', () => {
    const fixedEn = rewriteHtmlTag(FR_PAGE, 'en')
    expect(fixedEn).toContain('<html lang="en"')
    expect(fixedEn).not.toContain('lang="fr"')
    // seul l'attribut html change — tout le reste est identique
    expect(fixedEn.replace('<html lang="en"', '<html lang="fr"')).toBe(FR_PAGE)

    const fixedAr = rewriteHtmlTag(FR_PAGE, 'ar')
    expect(fixedAr).toContain('<html lang="ar" dir="rtl"')
    expect(fixedAr.replace('<html lang="ar" dir="rtl"', '<html lang="fr"')).toBe(FR_PAGE)
  })
  it('fixes en.html, ar.html and every localized html file without touching FR', () => {
    const out = makeTmpOut()
    const result = fixHtmlLang(out)
    expect(result.en.fixed).toBe(3)
    expect(result.ar.fixed).toBe(2)
    expect(result.errors).toEqual([])

    // racine (fr) inchangée
    expect(fs.readFileSync(path.join(out, 'index.html'), 'utf8')).toBe(FR_PAGE)
    // route plate /en uniquement : le reste du HTML est identique
    const englishRoot = fs.readFileSync(path.join(out, 'en.html'), 'utf8')
    expect(englishRoot).toContain('<html lang="en"')
    expect(englishRoot.replace('<html lang="en"', '<html lang="fr"')).toBe(FR_PAGE)
    // /ar plat : la route historique racine reçoit elle aussi lang + RTL.
    const arabicRoot = fs.readFileSync(path.join(out, 'ar.html'), 'utf8')
    expect(arabicRoot).toContain('<html lang="ar" dir="rtl"')
    expect(arabicRoot.replace('<html lang="ar" dir="rtl"', '<html lang="fr"')).toBe(AR_PAGE)
    // en corrigé
    const enTag = fs.readFileSync(path.join(out, 'en', 'index.html'), 'utf8').match(/<html[^>]*>/)?.[0] ?? ''
    expect(enTag).toContain('lang="en"')
    expect(enTag).not.toContain('dir="rtl"')
    // ar corrigé avec RTL
    const arTag = fs.readFileSync(path.join(out, 'ar', 'index.html'), 'utf8').match(/<html[^>]*>/)?.[0] ?? ''
    expect(arTag).toContain('lang="ar"')
    expect(arTag).toContain('dir="rtl"')
    // corps et metas inchangés
    const arBody = fs.readFileSync(path.join(out, 'ar', 'index.html'), 'utf8')
    expect(arBody).toContain('<div lang="ar" dir="rtl">مرحبا</div>')
    expect(arBody).toContain('rel="canonical" href="https://bttspredict.com/ar"')
    fs.rmSync(out, { recursive: true, force: true })
  })

  it('is idempotent and verifyHtmlLang accepts the result', () => {
    const out = makeTmpOut()
    fixHtmlLang(out)
    const second = fixHtmlLang(out)
    expect(second.en.fixed).toBe(0)
    expect(second.ar.fixed).toBe(0)
    expect(second.en.alreadyOk).toBe(3)
    expect(second.ar.alreadyOk).toBe(2)
    expect(verifyHtmlLang(out)).toEqual([])
    fs.rmSync(out, { recursive: true, force: true })
  })

  it('leaves an existing dir attribute on html untouched for non-ar locales', () => {
    const withDir = FR_PAGE.replace('<html lang="fr"', '<html lang="fr" dir="ltr"')
    const fixed = rewriteHtmlTag(withDir, 'en')
    expect(fixed).toContain('lang="en"')
    expect(fixed).toContain('dir="ltr"')
  })

  it('normalizes a wrong existing dir attribute for ar to rtl', () => {
    const wrongDir = FR_PAGE.replace('<html lang="fr"', '<html lang="fr" dir="ltr"')
    const fixed = rewriteHtmlTag(wrongDir, 'ar')
    const htmlTag = fixed.match(/<html[^>]*>/)?.[0] ?? ''
    expect(htmlTag).toContain('lang="ar"')
    expect(htmlTag).toContain('dir="rtl"')
    expect(htmlTag).not.toContain('dir="ltr"')
  })

  it('(LOT 4 correctif) la normalisation hreflang survit à la réécriture lang sur un même fichier', () => {
    // Cas réel M4.3 : un fichier EN peut nécessiter LES DEUX correctifs
    // (lang="fr" → "en" ET hrefLang camelCase → hreflang). L'ancienne
    // implémentation écrivait la normalisation puis l'écrasait avec la
    // réécriture lang dérivée du contenu ORIGINAL non normalisé.
    const pageWithCamel = FR_PAGE.replace(
      '<title>EN page</title>',
      '<link rel="alternate" hrefLang="en" href="https://bttspredict.com/en"/><link rel="alternate" hrefLang="x-default" href="https://bttspredict.com/en"/><title>EN page</title>',
    )
    const out = fs.mkdtempSync(path.join(os.tmpdir(), 'out-lang-'))
    fs.mkdirSync(path.join(out, 'en'), { recursive: true })
    fs.writeFileSync(path.join(out, 'en.html'), pageWithCamel)
    fs.writeFileSync(path.join(out, 'ar.html'), AR_PAGE)
    fs.writeFileSync(path.join(out, 'en', 'index.html'), pageWithCamel)
    fs.writeFileSync(path.join(out, 'index.html'), FR_PAGE)

    const result = fixHtmlLang(out)
    expect(result.en.fixed).toBe(2)
    expect(result.hreflangNormalized).toBe(2)
    expect(result.errors).toEqual([])

    for (const file of ['en.html', 'en/index.html']) {
      const html = fs.readFileSync(path.join(out, file), 'utf8')
      expect(html).toContain('<html lang="en"')
      expect(html).not.toContain('hrefLang=')
      expect(html).toContain('<link rel="alternate" hreflang="en" href="https://bttspredict.com/en"/>')
      expect(html).toContain('<link rel="alternate" hreflang="x-default" href="https://bttspredict.com/en"/>')
    }
    // Fichier racine FR : ni lang ni hreflang modifiés.
    expect(fs.readFileSync(path.join(out, 'index.html'), 'utf8')).toBe(FR_PAGE)
    fs.rmSync(out, { recursive: true, force: true })
  })
})
