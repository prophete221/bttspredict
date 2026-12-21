'use client'

import AppErrorFallback from '@/components/bttsbet/AppErrorFallback'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return <AppErrorFallback error={error} reset={reset} />
}
