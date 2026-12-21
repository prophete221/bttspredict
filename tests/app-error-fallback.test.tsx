import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AppErrorFallback, {
  isChunkLoadError,
  localeFromPath,
} from '@/components/bttsbet/AppErrorFallback'

afterEach(() => {
  window.history.replaceState({}, '', '/')
  sessionStorage.clear()
  vi.restoreAllMocks()
})

describe('AppErrorFallback', () => {
  it.each([
    ['/', 'La page se recharge', 'Pronostics du jour'],
    ['/en/vip', 'This page is refreshing', 'Today’s predictions'],
    ['/ar/code-promo-1xbet', 'جارٍ تحديث الصفحة', 'توقعات اليوم'],
  ])('shows a clean localized fallback for %s', (path, title, predictions) => {
    window.history.replaceState({}, '', path)
    render(<AppErrorFallback error={new Error('secret raw failure')} reset={() => {}} />)

    expect(screen.getByRole('heading', { name: title })).toBeTruthy()
    expect(screen.getByRole('link', { name: predictions })).toBeTruthy()
    expect(document.body.textContent).not.toContain('Application error')
    expect(document.body.textContent).not.toContain('client-side exception')
    expect(document.body.textContent).not.toContain('secret raw failure')
  })

  it('recognizes deployment chunk failures for guarded recovery', () => {
    expect(localeFromPath('/en/vip')).toBe('en')
    expect(localeFromPath('/ar/vip')).toBe('ar')
    expect(isChunkLoadError(Object.assign(new Error('Loading chunk 42 failed'), { name: 'ChunkLoadError' }))).toBe(true)
    expect(isChunkLoadError(new Error('Failed to fetch dynamically imported module'))).toBe(true)
    expect(isChunkLoadError(new Error('ordinary render failure'))).toBe(false)
  })
})
