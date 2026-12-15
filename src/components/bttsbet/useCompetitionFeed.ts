'use client'

import { useEffect, useMemo, useState } from 'react'
import { readCurrentCompetitionFeed, type CompetitionFeedSnapshot } from '@/lib/competition-pages'

const EMPTY_FEED: CompetitionFeedSnapshot = { lastUpdated: null, matches: {} }

export function useCompetitionFeed(initialFeed?: CompetitionFeedSnapshot) {
  const [payload, setPayload] = useState<unknown>(null)
  const [now, setNow] = useState<Date | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(initialFeed ? 'ready' : 'loading')
  useEffect(() => {
    let active = true
    const controller = new AbortController()
    // LOT 3 (C5) : flux compact compétitions (projection publique du même flux,
    // quelques Ko) au lieu du flux complet (~709 Ko) — élimine le second
    // téléchargement complet constaté sur /competitions (cache: no-store conservé).
    fetch('/predictions-competitions.json', { cache: 'no-store', signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Public feed unavailable')
        return response.json()
      })
      .then(data => {
        if (!data || typeof data !== 'object' || (!Array.isArray(data.free) && !Array.isArray(data.predictions))) throw new Error('Invalid public feed')
        if (active) { setPayload(data); setNow(new Date()); setStatus('ready') }
      })
      .catch(() => { if (active) setStatus('error') })
    const timer = window.setInterval(() => setNow(new Date()), 60_000)
    return () => { active = false; controller.abort(); window.clearInterval(timer) }
  }, [])
  const feed = useMemo(() => {
    if (payload !== null) return readCurrentCompetitionFeed(payload, now || new Date())
    return initialFeed || EMPTY_FEED
  }, [payload, now, initialFeed])
  return { ...feed, status }
}
