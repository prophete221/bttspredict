#!/usr/bin/env node
/**
 * Check internal links and JSON-LD URLs on the Arabic promo pages.
 * Arabic is intentionally published only for the five allowlisted promo routes.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ARABIC_PROMO_PATHS, RESTORED_AR_PATHS } from './prune-arabic-nonpromo.mjs'

const root = process.cwd()
// LOT 1 : la garde couvre les pages AR publiées = promos + routes restaurées.
const allowed = new Set([...ARABIC_PROMO_PATHS, ...RESTORED_AR_PATHS])
const errors = []
function checkUrl(raw, page) {
  if (typeof raw !== 'string' || !raw) return
  let url
  try { url = new URL(raw, 'https://bttspredict.com') } catch { return }
  if (url.hostname !== 'bttspredict.com' || (url.pathname !== '/ar' && !url.pathname.startsWith('/ar/'))) return
  const route = url.pathname.slice(3).replace(/\/+$/, '') || '/'
  if (!allowed.has(route)) errors.push(page + ': invalid Arabic internal URL ' + url.pathname)
}
function visitJson(value, page) {
  if (typeof value === 'string') {
    if (value.startsWith('https://bttspredict.com/ar') || value.startsWith('/ar')) checkUrl(value, page)
    return
  }
  if (Array.isArray(value)) { value.forEach(item => visitJson(item, page)); return }
  if (value && typeof value === 'object') Object.values(value).forEach(item => visitJson(item, page))
}
for (const route of allowed) {
  const candidates = route === '/'
    ? [join(root, 'out', 'ar.html'), join(root, 'out', 'ar', 'index.html')]
    : [
        join(root, 'out/ar' + route + '.html'),
        join(root, 'out/ar' + route, 'index.html'),
      ]
  const file = candidates.find(existsSync)
  if (!file) {
    errors.push('Missing exported Arabic promo page: /ar' + route)
    continue
  }
  const page = file.slice(root.length + 1)
  const html = readFileSync(file, 'utf8')
  for (const match of html.matchAll(/\bhref=["']([^"']+)["']/gi)) checkUrl(match[1], page)
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { visitJson(JSON.parse(match[1]), page) }
    catch { errors.push(page + ': invalid JSON-LD block') }
  }
}
if (errors.length) {
  errors.forEach(error => console.error('[ar-links] ' + error))
  process.exit(1)
}
console.log('[ar-links] OK — all five Arabic promo pages exist and link only to published Arabic routes.')
