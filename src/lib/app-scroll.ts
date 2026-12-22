/**
 * Scroll applicatif : sur mobile (<1024px) seul le contenu défile dans
 * `.app-scroll-shell` (barre basse strictement fixe hors scroll, demande
 * propriétaire 2026-12-22). Sur desktop le document défile normalement.
 */
export function getAppScrollContainer(): HTMLElement | null {
  if (typeof document === 'undefined') return null
  if (typeof window !== 'undefined' && window.innerWidth >= 1024) return null
  return document.querySelector<HTMLElement>('.app-scroll-shell')
}

export function getAppScrollTop(): number {
  const shell = getAppScrollContainer()
  return shell ? shell.scrollTop : (typeof window !== 'undefined' ? window.scrollY : 0)
}

export function getAppScrollHeight(): number {
  const shell = getAppScrollContainer()
  return shell ? shell.scrollHeight - shell.clientHeight
    : (typeof document !== 'undefined' ? document.documentElement.scrollHeight - window.innerHeight : 0)
}

export function appScrollTo(top: number) {
  const shell = getAppScrollContainer()
  if (shell) shell.scrollTop = top
  else if (typeof window !== 'undefined') window.scrollTo(0, top)
}

/** Écoute le scroll du conteneur mobile et du document desktop. */
export function onAppScroll(handler: () => void): () => void {
  document.addEventListener('scroll', handler, { passive: true, capture: true })
  window.addEventListener('scroll', handler, { passive: true })
  return () => {
    document.removeEventListener('scroll', handler, { capture: true })
    window.removeEventListener('scroll', handler)
  }
}
