'use client'

import { useEffect, useState } from 'react'
import { getAppScrollTop, getAppScrollHeight, onAppScroll } from '@/lib/app-scroll'

/**
 * ScrollProgressBar — fixed top progress bar that fills as the user scrolls
 * down the page. Provides a subtle "platform app" feel that's missing on
 * traditional blog-style sites. Works on both desktop and mobile.
 */
export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = 0
    const update = () => {
      rafId = 0
      const scrollTop = getAppScrollTop()
      const docHeight = getAppScrollHeight()
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setProgress(pct)
    }
    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(update)
    }
    update()
    const offScroll = onAppScroll(onScroll)
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      offScroll()
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none"
    >
      <div
        className="h-full origin-left transition-transform duration-100 ease-out"
        style={{
          transform: `scaleX(${progress})`,
          background:
            'linear-gradient(90deg, #2F7DFF 0%, #2F7DFF 30%, #2F7DFF 60%, #2F7DFF 85%, #2F7DFF 100%)',
          boxShadow: '0 0 8px rgba(47, 125, 255, 0.5), 0 0 20px rgba(47, 125, 255, 0.2)',
        }}
      />
    </div>
  )
}
