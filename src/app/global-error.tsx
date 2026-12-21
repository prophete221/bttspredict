'use client'

import AppErrorFallback from '@/components/bttsbet/AppErrorFallback'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, background: '#0b1017' }}>
        <AppErrorFallback error={error} reset={reset} />
      </body>
    </html>
  )
}
