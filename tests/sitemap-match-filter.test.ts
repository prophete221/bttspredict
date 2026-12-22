import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { generateMatchSlug } from '@/lib/match-slug'

const sourceScript = path.resolve('scripts/filter-sitemap-match-urls.mjs')
const tempRoots: string[] = []
const oldSlug = 'west-ham-united-vs-queens-park-rangers-2026-10-09'

function runFilter(deletions: Array<{ path: string; status: string }>, currentPaths: string[] = []) {
  const root = mkdtempSync(path.join(tmpdir(), 'btts-sitemap-filter-'))
  tempRoots.push(root)
  const builtPath = path.join(root, 'built-sitemap.xml')
  const previousPath = path.join(root, 'remote-sitemap.xml')
  const reportPath = path.join(root, 'stale-match-pages.json')
  const outputPath = path.join(root, 'sitemap.xml')
  const filterReportPath = path.join(root, 'sitemap-filter-report.json')
  const manifestPath = path.join(root, 'deploy-manifest.json')
  const oldUntrackedSlug = 'manual-delete-vs-team-2026-10-05'
  const alternateSlug = 'alternate-vs-team-2026-11-04'
  const finishedTodaySlug = generateMatchSlug('Today Finished', 'Opponent', '2026-11-04')
  const liveTodaySlug = generateMatchSlug('Today Live', 'Opponent', '2026-11-04')
  const upcomingTodaySlug = generateMatchSlug('Today Upcoming', 'Opponent', '2026-11-04')

  const built = [
    '<?xml version="1.0" encoding="UTF-8"?>\n',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n',
    '  <url><loc>https://bttspredict.com/</loc><lastmod>2026-11-04</lastmod><changefreq>daily</changefreq><priority>1</priority></url>\n',
    '  <url><loc>https://bttspredict.com/en/btts-and-over-2-5-predictions-today</loc><lastmod>2026-11-04</lastmod><changefreq>daily</changefreq><priority>0.97</priority></url>\n',
    '  <url><loc>https://bttspredict.com/new-build-route</loc><lastmod>2026-11-04</lastmod><priority>0.8</priority></url>\n',
    `  <url><loc>https://bttspredict.com/match/${liveTodaySlug}</loc><lastmod>2026-11-04</lastmod><priority>0.8</priority></url>\n`,
    `  <url><loc>https://bttspredict.com/en/match/${liveTodaySlug}/</loc><lastmod>2026-11-04</lastmod><priority>0.8</priority></url>\n`,
    '  <url><loc>https://bttspredict.com/ar/match.html</loc><lastmod>2026-11-04</lastmod><priority>0.8</priority></url>\n',
    '</urlset>\n',
  ].join('')
  const previous = [
    '<?xml version="1.0" encoding="UTF-8"?>\n',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n',
    '  <url><loc>https://bttspredict.com/</loc><lastmod>2026-10-01</lastmod><changefreq>weekly</changefreq><priority>1</priority></url>\n',
    '  <url><loc>https://bttspredict.com/en/btts-and-over-2-5-predictions-today</loc><lastmod>2026-10-01</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>\n',
    `  <url><loc>https://bttspredict.com/match/${oldSlug}</loc><lastmod>2026-10-23</lastmod><xhtml:link rel="alternate" hreflang="en" href="https://bttspredict.com/en/match/${oldSlug}" /></url>\n`,
    `  <url><loc>https://bttspredict.com/en/match/${oldSlug}/</loc><lastmod>2026-10-23</lastmod><xhtml:link rel="alternate" hreflang="fr" href="https://bttspredict.com/match/${oldSlug}" /></url>\n`,
    `  <url><loc>https://bttspredict.com/ar/match/${oldSlug}/</loc><lastmod>2026-10-23</lastmod><xhtml:link rel="alternate" hreflang="fr" href="https://bttspredict.com/match/${oldSlug}" /></url>\n`,
    `  <url><loc>https://bttspredict.com/fr/match/${oldSlug}</loc><lastmod>2026-10-23</lastmod></url>\n`,
    `  <url><loc>https://bttspredict.com/ar/match/${oldUntrackedSlug}</loc><lastmod>2026-10-05</lastmod><priority>0.8</priority></url>\n`,
    `  <url><loc>https://bttspredict.com/match/${finishedTodaySlug}</loc><lastmod>2026-11-04</lastmod><priority>0.8</priority></url>\n`,
    `  <url><loc>https://bttspredict.com/legacy-valid-route</loc><lastmod>2026-10-23</lastmod><priority>0.8</priority><xhtml:link rel="alternate" hreflang="ar" href="https://bttspredict.com/ar/match/${alternateSlug}" /></url>\n`,
    `  <url><loc>https://bttspredict.com/match/${liveTodaySlug}</loc><lastmod>2026-11-04</lastmod><priority>0.8</priority></url>\n`,
    `  <url><loc>https://bttspredict.com/match/${upcomingTodaySlug}</loc><lastmod>2026-11-04</lastmod><priority>0.8</priority></url>\n`,
    '  <url><loc>https://bttspredict.com/match/future-vs-team-2026-11-05</loc><lastmod>2026-11-04</lastmod><priority>0.9</priority></url>\n',
    `  <url><loc>https://external.example/match/${oldSlug}</loc><lastmod>2026-10-23</lastmod></url>\n`,
    '</urlset>\n',
  ].join('')
  writeFileSync(builtPath, built)
  writeFileSync(previousPath, previous)
  writeFileSync(reportPath, JSON.stringify({ deletions }))
  writeFileSync(manifestPath, JSON.stringify({ files: Object.fromEntries(currentPaths.map(path => [path, { hash: 'current', size: 1 }])) }))
  execFileSync(process.execPath, [
    '--experimental-strip-types',
    sourceScript,
    `--input=${builtPath}`,
    `--previous=${previousPath}`,
    `--deletions=${reportPath}`,
    `--current-manifest=${manifestPath}`,
    `--output=${outputPath}`,
    `--report=${filterReportPath}`,
    '--now=2026-11-04T10:00:00.000Z',
  ], { cwd: path.resolve('.'), encoding: 'utf8' })
  return {
    built,
    previous,
    output: readFileSync(outputPath, 'utf8'),
    builtAfter: readFileSync(builtPath, 'utf8'),
    filterReport: JSON.parse(readFileSync(filterReportPath, 'utf8')),
    oldSlug,
    oldUntrackedSlug,
    alternateSlug,
    liveTodaySlug,
    upcomingTodaySlug,
    finishedTodaySlug,
  }
}

afterEach(() => {
  for (const root of tempRoots.splice(0)) rmSync(root, { recursive: true, force: true })
})

describe('filtre sitemap Match sans suppression des pages du site', () => {
  it('exclut toutes les routes Match du build et du sitemap précédent, ainsi que leurs alternates', () => {
    const result = runFilter([
      { path: `en/match/${oldSlug}.html`, status: 'finished' },
      { path: `ar/match/${oldSlug}/index.html`, status: 'finished' },
    ])
    expect(result.output).toContain('<loc>https://bttspredict.com/</loc><lastmod>2026-11-04</lastmod><changefreq>daily</changefreq>')
    expect(result.output).not.toContain('<loc>https://bttspredict.com/</loc><lastmod>2026-10-01</lastmod>')
    expect(result.output).toContain('<loc>https://bttspredict.com/en/btts-and-over-2-5-predictions-today</loc><lastmod>2026-11-04</lastmod>')
    expect(result.output).toContain('https://bttspredict.com/new-build-route')
    expect(result.output).toContain('https://bttspredict.com/legacy-valid-route')
    expect(result.output).toContain(`https://external.example/match/${result.oldSlug}`)
    expect(result.output).not.toMatch(/https:\/\/(?:www\.)?bttspredict\.com\/(?:[a-z]{2}\/)?match(?:\/|\.html?\b)/iu)
    expect(result.output).toContain('</urlset>')
    expect(result.builtAfter).toBe(result.built)
    expect(result.filterReport.timezone).toBe('Africa/Dakar')
    expect(result.filterReport.today).toBe('2026-11-04')
    expect(result.filterReport.removedUrlCount).toBe(2)
    expect(result.filterReport.removedUrlPaths).toEqual([
      `/ar/match/${result.oldSlug}`,
      `/en/match/${result.oldSlug}`,
    ])
    expect(result.filterReport.excludedMatchUrlCount).toBe(result.filterReport.excludedMatchUrlPaths.length)
    expect(result.filterReport.excludedMatchUrlPaths).toEqual(expect.arrayContaining([
      `/match/${result.oldSlug}`,
      `/en/match/${result.oldSlug}`,
      `/ar/match/${result.oldSlug}`,
      `/fr/match/${result.oldSlug}`,
      `/ar/match/${result.oldUntrackedSlug}`,
      `/match/${result.finishedTodaySlug}`,
      `/match/${result.liveTodaySlug}`,
      `/en/match/${result.liveTodaySlug}`,
      `/match/${result.upcomingTodaySlug}`,
      '/match/future-vs-team-2026-11-05',
      '/ar/match.html',
      `/ar/match/${result.alternateSlug}`,
    ]))
    expect(result.filterReport.removedAlternateCount).toBe(1)
    expect(result.filterReport.addedBuildUrlCount).toBe(1)
    expect(result.filterReport.retainedPreviousUrlCount).toBe(2)
    expect(result.filterReport.fileDeletionTargetsNotInSitemap).toEqual([])
  })

  it('refuse un fichier déclaré supprimable qui n’est pas marqué terminé', () => {
    expect(() => runFilter([
      { path: `en/match/${oldSlug}.html`, status: 'upcoming' },
    ])).toThrow()
  })

  it('refuse toute suppression demandée sur le root /match hors périmètre', () => {
    expect(() => runFilter([
      { path: `match/${oldSlug}.html`, status: 'finished' },
    ])).toThrow(/hors périmètre|invalide/)
  })

  it('refuse un plan de suppression qui vise encore une page Match présente dans le build courant', () => {
    expect(() => runFilter([
      { path: `en/match/${oldSlug}.html`, status: 'finished' },
    ], [`en/match/${oldSlug}.html`])).toThrow()
  })
})

describe('nettoyage des anciennes routes arabes du sitemap', () => {
  it('conserve les routes AR restaurées et promos, retire tutoriel et statistiques hors sitemap', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'btts-sitemap-ar-filter-'))
    tempRoots.push(root)
    const builtPath = path.join(root, 'built.xml')
    const previousPath = path.join(root, 'previous.xml')
    const deletionPath = path.join(root, 'deletions.json')
    const manifestPath = path.join(root, 'manifest.json')
    const outputPath = path.join(root, 'output.xml')
    const reportPath = path.join(root, 'report.json')
    const built = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>https://bttspredict.com/</loc></url>
  <url><loc>https://bttspredict.com/ar/code-promo-1xbet</loc></url>
  <url><loc>https://bttspredict.com/ar/code-promo-melbet</loc></url>
</urlset>`
    const previous = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>https://bttspredict.com/</loc></url>
  <url><loc>https://bttspredict.com/ar</loc></url>
  <url><loc>https://bttspredict.com/ar.html</loc></url>
  <url><loc>https://bttspredict.com/ar/vip</loc></url>
  <url><loc>https://bttspredict.com/ar/code-promo-melbet</loc></url>
  <url><loc>https://bttspredict.com/bonus-888starz-btts221</loc></url>
  <url><loc>https://bttspredict.com/en/bonus-888starz-btts221</loc></url>
  <url><loc>https://bttspredict.com/ar/bonus-888starz-btts221</loc></url>
  <url><loc>https://bttspredict.com/over-2-5/statistics</loc></url>
  <url><loc>https://bttspredict.com/code-promo-linebet-senegal</loc><priority>0.9</priority></url>
  <url><loc>https://bttspredict.com/en/code-promo-linebet-senegal</loc><priority>0.9200000000000001</priority></url>
  <url><loc>https://bttspredict.com/en/methodologie</loc><priority>0.8200000000000001</priority></url>
  <url><loc>https://bttspredict.com/ar/route-inconnue</loc></url>
  <url><loc>https://bttspredict.com/legacy-valid-route</loc><xhtml:link rel="alternate" hreflang="ar" href="https://bttspredict.com/ar/vip" /><xhtml:link rel="alternate" hreflang="ar" href="https://bttspredict.com/ar/code-promo-1xbet" /></url>
</urlset>`
    writeFileSync(builtPath, built)
    writeFileSync(previousPath, previous)
    writeFileSync(deletionPath, JSON.stringify({ deletions: [] }))
    writeFileSync(manifestPath, JSON.stringify({ files: {} }))
    execFileSync(process.execPath, [
      '--experimental-strip-types',
      sourceScript,
      `--input=${builtPath}`,
      `--previous=${previousPath}`,
      `--deletions=${deletionPath}`,
      `--current-manifest=${manifestPath}`,
      `--output=${outputPath}`,
      `--report=${reportPath}`,
      '--now=2026-12-05T12:00:00.000Z',
    ], { cwd: path.resolve('.'), encoding: 'utf8' })
    const output = readFileSync(outputPath, 'utf8')
    const report = JSON.parse(readFileSync(reportPath, 'utf8'))
    expect(output).toContain('https://bttspredict.com/ar/code-promo-1xbet')
    expect(output).toContain('https://bttspredict.com/ar/code-promo-melbet')
    expect(output).toContain('<loc>https://bttspredict.com/ar</loc>')
    expect(output).not.toContain('<loc>https://bttspredict.com/ar.html</loc>')
    expect(output).toContain('<loc>https://bttspredict.com/ar/vip</loc>')
    expect(output).toContain('href="https://bttspredict.com/ar/vip"')
    expect(output).toContain('href="https://bttspredict.com/ar/code-promo-1xbet"')
    expect(output).not.toContain('bonus-888starz-btts221')
    expect(output).not.toContain('/over-2-5/statistics')
    expect(output).not.toContain('code-promo-linebet-senegal')
    expect(output).toContain('<priority>0.82</priority>')
    expect(output).not.toContain('0.8200000000000001')
    expect(output).not.toContain('/ar/route-inconnue')
    expect(report.removedArabicUrlCount).toBe(8)
    expect(report.removedArabicUrlPaths).toEqual([
      '/ar.html',
      '/ar/bonus-888starz-btts221',
      '/ar/route-inconnue',
      '/bonus-888starz-btts221',
      '/code-promo-linebet-senegal',
      '/en/bonus-888starz-btts221',
      '/en/code-promo-linebet-senegal',
      '/over-2-5/statistics',
    ])
    expect(report.removedArabicAlternateCount).toBe(0)
  })
})
