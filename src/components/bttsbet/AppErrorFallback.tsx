'use client'

import { useEffect, useState } from 'react'

type Locale = 'fr' | 'en' | 'ar'

const COPY: Record<Locale, {
  title: string
  body: string
  retry: string
  home: string
  predictions: string
  homeHref: string
  predictionsHref: string
}> = {
  fr: {
    title: 'La page se recharge',
    body: 'Une mise à jour vient de se terminer. Rechargez la page ou continuez vers les pronostics, sans perdre votre navigation.',
    retry: 'Recharger la page',
    home: 'Accueil',
    predictions: 'Pronostics du jour',
    homeHref: '/',
    predictionsHref: '/btts/predictions/today',
  },
  en: {
    title: 'This page is refreshing',
    body: 'An update has just finished. Reload this page or continue to today’s predictions without losing your place.',
    retry: 'Reload page',
    home: 'Home',
    predictions: 'Today’s predictions',
    homeHref: '/en',
    predictionsHref: '/en/btts/predictions/today',
  },
  ar: {
    title: 'جارٍ تحديث الصفحة',
    body: 'انتهى تحديث للتو. أعد تحميل الصفحة أو تابع إلى توقعات اليوم دون أن تفقد مكانك.',
    retry: 'إعادة تحميل الصفحة',
    home: 'الرئيسية',
    predictions: 'توقعات اليوم',
    homeHref: '/ar',
    predictionsHref: '/en/btts/predictions/today',
  },
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0]
  return first === 'en' || first === 'ar' ? first : 'fr'
}

export function isChunkLoadError(error: unknown): boolean {
  const value = error as { name?: string; message?: string } | null
  const text = `${value?.name ?? ''} ${value?.message ?? ''}`
  return /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(text)
}

export default function AppErrorFallback({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset?: () => void
}) {
  const [locale, setLocale] = useState<Locale>('fr')

  useEffect(() => {
    const currentLocale = localeFromPath(window.location.pathname)
    setLocale(currentLocale)
    document.documentElement.lang = currentLocale
    document.documentElement.dir = currentLocale === 'ar' ? 'rtl' : 'ltr'

    // Deployment/rebuild race: an already-open HTML shell can reference a
    // hashed chunk that has just been replaced. One guarded reload fetches
    // the matching HTML + assets; the timestamp prevents reload loops.
    if (isChunkLoadError(error)) {
      try {
        const key = 'bttspredict-chunk-reload-at'
        const last = Number(sessionStorage.getItem(key) || 0)
        if (Date.now() - last > 30_000) {
          sessionStorage.setItem(key, String(Date.now()))
          window.location.reload()
        }
      } catch {
        // Storage can be unavailable in private/embedded browsers. The clean
        // fallback below remains fully usable with manual retry/navigation.
      }
    }
  }, [error])

  const copy = COPY[locale]
  const rtl = locale === 'ar'

  return (
    <main
      dir={rtl ? 'rtl' : 'ltr'}
      style={{
        boxSizing: 'border-box',
        minHeight: '100dvh',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        placeItems: 'center',
        padding: '24px 16px 96px',
        background: '#0b1017',
        color: '#f2f6fa',
        fontFamily: 'var(--font-body), system-ui, sans-serif',
      }}
    >
      <section
        role="alert"
        aria-live="polite"
        style={{
          boxSizing: 'border-box',
          width: 'min(100%, 440px)',
          minWidth: 0,
          justifySelf: 'center',
          padding: '24px 20px',
          borderRadius: 18,
          background: '#111a26',
          border: '1px solid rgba(154,219,227,.22)',
          textAlign: rtl ? 'right' : 'left',
        }}
      >
        <p style={{ margin: '0 0 8px', color: '#9adbe3', fontSize: 12, fontWeight: 800, letterSpacing: '.08em' }}>
          BTTSPREDICT
        </p>
        <h1 style={{ margin: '0 0 10px', fontSize: 24, lineHeight: 1.15 }}>{copy.title}</h1>
        <p style={{ margin: '0 0 20px', color: '#b8c6d4', fontSize: 14, lineHeight: 1.55 }}>{copy.body}</p>
        <div style={{ display: 'grid', gap: 10 }}>
          <button
            type="button"
            onClick={() => (reset ? reset() : window.location.reload())}
            style={{
              minHeight: 44,
              border: 0,
              borderRadius: 12,
              background: '#ffd166',
              color: '#231a05',
              fontSize: 14,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {copy.retry}
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 10 }}>
            <a href={copy.homeHref} style={linkStyle}>{copy.home}</a>
            <a href={copy.predictionsHref} style={linkStyle}>{copy.predictions}</a>
          </div>
        </div>
      </section>
    </main>
  )
}

const linkStyle: React.CSSProperties = {
  boxSizing: 'border-box',
  minHeight: 44,
  display: 'grid',
  placeItems: 'center',
  padding: '8px 10px',
  borderRadius: 12,
  background: '#17232e',
  border: '1px solid rgba(154,219,227,.2)',
  color: '#f2f6fa',
  fontSize: 13,
  fontWeight: 700,
  textAlign: 'center',
  textDecoration: 'none',
  minWidth: 0,
  overflowWrap: 'anywhere',
}
