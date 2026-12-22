'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import styles from './VisionaMiniGuide.module.css'

/* VISIONA miniature — seule présence IA du site (ancien chatbot retiré).
   Toutes les pages : à chaque ouverture, elle dit bonjour dans la langue
   de la page. Un tap la ferme pour toute la session et redirige vers le
   VIP de la langue ; elle revient à la nouvelle session. Masquée sur la
   page VIP, où le grand VISIONA vivant accueille déjà le visiteur. */
const COPY = {
  fr: { welcome: 'Bonjour ! Je suis VISIONA, touche-moi pour découvrir le VIP.', label: 'VISIONA — découvrir le VIP' },
  en: { welcome: 'Hello! I am VISIONA, tap me to discover VIP.', label: 'VISIONA — discover VIP' },
  ar: { welcome: 'مرحباً! أنا VISIONA، المسني لاكتشاف VIP.', label: 'VISIONA — اكتشف VIP' },
} as const

export default function VisionaMiniGuide() {
  const pathname = usePathname() || '/'
  const locale = pathname.startsWith('/en') ? 'en' : pathname.startsWith('/ar') ? 'ar' : 'fr'
  const [welcome, setWelcome] = useState(false)
  const [cookieVisible, setCookieVisible] = useState(false)
  const [dismissed, setDismissed] = useState(() => {
    try { return typeof window !== 'undefined' && sessionStorage.getItem('visiona-dismissed') === '1' } catch { return false }
  })
  const [prevPathname, setPrevPathname] = useState(pathname)
  if (pathname !== prevPathname) { setPrevPathname(pathname); setWelcome(false) }
  const onVip = /(^|\/)vip(\/|$)/.test(pathname)

  useEffect(() => {
    const syncCookie = () => setCookieVisible(Boolean(document.querySelector('.cookie-consent-panel')))
    syncCookie()
    const observer = new MutationObserver(syncCookie)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (onVip || dismissed || cookieVisible) return
    const show = window.setTimeout(() => setWelcome(true), 650)
    const hide = window.setTimeout(() => setWelcome(false), 3200)
    return () => { window.clearTimeout(show); window.clearTimeout(hide) }
  }, [onVip, pathname, dismissed, cookieVisible])

  if (onVip || dismissed || cookieVisible) return null
  const t = COPY[locale]
  const vipHref = locale === 'en' ? '/en/vip' : locale === 'ar' ? '/ar/vip' : '/vip'
  return (
    <a href={vipHref} className={styles.guide} onClick={() => { try { sessionStorage.setItem('visiona-dismissed', '1') } catch {} setDismissed(true) }} aria-label={t.label} data-testid="visiona-mini-guide">
      {welcome && !cookieVisible && <span className={styles.bubble} role="status" lang={locale} dir={locale === 'ar' ? 'rtl' : undefined}>{t.welcome}</span>}
      <span className={styles.robot}>
        <img src="/visiona-logo.svg" alt="" aria-hidden="true" width={54} height={54} draggable={false} />
        <span className={styles.tag}>VISIONA · VIP</span>
      </span>
    </a>
  )
}
