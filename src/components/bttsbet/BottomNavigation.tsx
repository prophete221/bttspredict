'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { localizedPath, translationsFor } from '@/lib/i18n'
import { useLanguage } from './LanguageSwitcher'
import styles from './BottomNavigation.module.css'

type TabId = 'home' | 'predictions' | 'vip'

interface Tab {
  id: TabId
  label: string
  href: string
  icon: React.ReactNode
  matchPath: (pathname: string) => boolean
}

/** Logos navigation dessinés sur mesure : matière, reflets et ombres.
    Aucune icône filaire générique, aucun emoji. */
function IconHome() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bnav-home-roof" x1="8" y1="7" x2="40" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8fd2ff" /><stop offset=".48" stopColor="#3d8bff" /><stop offset="1" stopColor="#1559c9" />
        </linearGradient>
        <linearGradient id="bnav-home-body" x1="13" y1="22" x2="35" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f4f9ff" /><stop offset=".55" stopColor="#bfd7ee" /><stop offset="1" stopColor="#7fa3c4" />
        </linearGradient>
        <linearGradient id="bnav-home-door" x1="20" y1="29" x2="28" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#274b73" /><stop offset="1" stopColor="#0b203c" />
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="43" rx="13" ry="2.4" fill="#000" opacity=".28" />
      <path d="M10.5 24.5 24 12l13.5 12.5v15.2c0 1.5-1.2 2.8-2.8 2.8H13.3c-1.6 0-2.8-1.3-2.8-2.8V24.5Z" fill="url(#bnav-home-body)" />
      <path d="M5.8 24.2 22.2 8.7c1-1 2.6-1 3.6 0l16.4 15.5c.8.8.3 2.2-.9 2.2H38l-14-12.7L10 26.4H6.7c-1.2 0-1.7-1.4-.9-2.2Z" fill="url(#bnav-home-roof)" />
      <path d="M10 26.4 24 13.7l14 12.7-2.1 1.8L24 17.3 12.1 28.2 10 26.4Z" fill="#0d397e" opacity=".32" />
      <path d="M20.2 42.5V32.2c0-2.1 1.7-3.8 3.8-3.8s3.8 1.7 3.8 3.8v10.3h-7.6Z" fill="url(#bnav-home-door)" />
      <circle cx="26.2" cy="35.4" r="1" fill="#ffd166" />
      <path d="M13.4 28.6h4.2v4.2h-4.2zM30.4 28.6h4.2v4.2h-4.2z" fill="#57b6f2" opacity=".9" />
      <path d="M14.5 15.5 22 8.9" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".55" />
    </svg>
  )
}

function IconBall() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="bnav-ball-body" cx="35%" cy="28%" r="78%">
          <stop stopColor="#ffffff" /><stop offset=".42" stopColor="#eef4f8" />
          <stop offset=".76" stopColor="#b9c9d6" /><stop offset="1" stopColor="#72879a" />
        </radialGradient>
        <linearGradient id="bnav-ball-panel" x1="17" y1="15" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34465c" /><stop offset=".5" stopColor="#101d2d" /><stop offset="1" stopColor="#020912" />
        </linearGradient>
        <clipPath id="bnav-ball-clip"><circle cx="24" cy="24" r="19" /></clipPath>
      </defs>
      <ellipse cx="24" cy="44" rx="13" ry="2.5" fill="#000" opacity=".3" />
      <circle cx="24" cy="24" r="19" fill="url(#bnav-ball-body)" />
      <g clipPath="url(#bnav-ball-clip)">
        <path d="M24 15.6l7.6 5.5-2.9 8.9h-9.4l-2.9-8.9 7.6-5.5Z" fill="url(#bnav-ball-panel)" />
        <path d="M24 4.2l5.8 4.3-2.2 6.8h-7.2L18.2 8.5 24 4.2ZM43.5 17.4l-2.2 7-7.1-.1-2.3-6.9 5.7-4.2 5.9 4.2ZM36.5 40.6l-7.3-.1-2.2-6.8 5.8-4.2 5.8 4.2-2.1 6.9ZM11.5 40.6l-2.1-6.9 5.8-4.2 5.8 4.2-2.2 6.8-7.3.1ZM4.5 17.4l5.9-4.2 5.7 4.2-2.3 6.9-7.1.1-2.2-7Z" fill="url(#bnav-ball-panel)" opacity=".96" />
        <path d="M24 15.6V8.5M31.6 21.1l6.8-3.7M28.7 30l4.1 6.5M19.3 30l-4.1 6.5M16.4 21.1l-6.8-3.7" stroke="#43576c" strokeWidth="1.35" />
        <path d="M18.2 8.5h9.4M37.6 13.2l3.6 11.2M38.6 33.7l-9.5 6.9M19 40.6l-9.6-6.9M6.8 24.4l3.6-11.2" fill="none" stroke="#7d93a7" strokeWidth="1" opacity=".72" />
        <ellipse cx="16.5" cy="13.5" rx="8.5" ry="4.2" fill="#fff" opacity=".5" transform="rotate(-28 16.5 13.5)" />
        <path d="M7 35c6 5.4 11.5 7.6 17 7.6S35 40.4 41 35c-1.8 5.4-8.5 8.6-17 8.6S8.8 40.4 7 35Z" fill="#38506a" opacity=".18" />
      </g>
      <circle cx="24" cy="24" r="19" fill="none" stroke="#d9e7f2" strokeWidth="1.15" opacity=".85" />
    </svg>
  )
}

function IconVip() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bnav-vip-gold" x1="7" y1="9" x2="41" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff3bd" /><stop offset=".24" stopColor="#ffd166" />
          <stop offset=".55" stopColor="#d99a24" /><stop offset=".78" stopColor="#8a5510" /><stop offset="1" stopColor="#f2c14e" />
        </linearGradient>
        <linearGradient id="bnav-vip-gold-dark" x1="10" y1="18" x2="38" y2="39" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f7c948" /><stop offset="1" stopColor="#7c4a08" />
        </linearGradient>
        <radialGradient id="bnav-vip-ruby" cx="35%" cy="28%" r="80%">
          <stop stopColor="#ffd7de" /><stop offset=".35" stopColor="#f43f5e" /><stop offset="1" stopColor="#881337" />
        </radialGradient>
        <radialGradient id="bnav-vip-sapphire" cx="35%" cy="28%" r="80%">
          <stop stopColor="#dbeafe" /><stop offset=".38" stopColor="#38bdf8" /><stop offset="1" stopColor="#075985" />
        </radialGradient>
      </defs>
      <ellipse cx="24" cy="43.5" rx="14" ry="2.4" fill="#000" opacity=".3" />
      <path d="M7.5 35.2 5.2 16.8c-.2-1.8 1.9-2.9 3.3-1.7l7.2 6.2 6.1-11c.9-1.7 3.5-1.7 4.4 0l6.1 11 7.2-6.2c1.4-1.2 3.5-.1 3.3 1.7l-2.3 18.4h-33Z" fill="url(#bnav-vip-gold)" />
      <path d="M15.7 21.3 24 35.2H7.5L5.2 16.8l10.5 4.5ZM32.3 21.3l10.5-4.5-2.3 18.4H24l8.3-13.9Z" fill="url(#bnav-vip-gold-dark)" opacity=".48" />
      <path d="M21.8 10.3 24 35.2l2.2-24.9c-.9-1.7-3.5-1.7-4.4 0Z" fill="#fff7d6" opacity=".48" />
      <circle cx="6.8" cy="13.7" r="3.1" fill="url(#bnav-vip-gold)" stroke="#fff0bd" strokeWidth=".8" />
      <circle cx="24" cy="8.2" r="3.6" fill="url(#bnav-vip-gold)" stroke="#fff0bd" strokeWidth=".9" />
      <circle cx="41.2" cy="13.7" r="3.1" fill="url(#bnav-vip-gold)" stroke="#fff0bd" strokeWidth=".8" />
      <path d="M24 20.4 28.2 26 24 32.2 19.8 26 24 20.4Z" fill="url(#bnav-vip-ruby)" stroke="#ffe4e6" strokeWidth=".8" />
      <path d="M13.2 25.2 16 28.4 13.2 31.6 10.4 28.4l2.8-3.2ZM34.8 25.2l2.8 3.2-2.8 3.2-2.8-3.2 2.8-3.2Z" fill="url(#bnav-vip-sapphire)" stroke="#e0f2fe" strokeWidth=".7" />
      <path d="M7.2 35.2h33.6l-.7 5.2c-.2 1.4-1.4 2.4-2.8 2.4H10.7c-1.4 0-2.6-1-2.8-2.4l-.7-5.2Z" fill="url(#bnav-vip-gold-dark)" />
      <path d="M8.1 36.7h31.8" stroke="#fff0bd" strokeWidth="1.2" opacity=".75" />
      <circle cx="14" cy="39.5" r="1.25" fill="#fff3bd" /><circle cx="24" cy="39.5" r="1.45" fill="#fff3bd" /><circle cx="34" cy="39.5" r="1.25" fill="#fff3bd" />
      <path d="m39.8 5.8.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8.8-2.1Z" fill="#fff7d6" />
    </svg>
  )
}

const TABS: Tab[] = [
  {
    id: 'home',
    label: 'Accueil',
    href: '/',
    icon: <IconHome />,
    matchPath: (p) => p === '/',
  },
  {
    id: 'predictions',
    label: 'Pronostics',
    href: '/btts/predictions/today',
    icon: <IconBall />,
    matchPath: (p) => p === '/btts/predictions/today' || p.startsWith('/btts/') || p.startsWith('/match/') || p.includes('/over-2-5') || p.includes('/btts-and-over'),
  },
  {
    id: 'vip',
    label: 'VIP',
    href: '/vip',
    icon: <IconVip />,
    matchPath: (p) => p.startsWith('/vip'),
  },
]

export default function BottomNavigation() {
  const pathname = usePathname() || '/'
  const { lang } = useLanguage()
  const t = translationsFor(lang)
  const normalizedPathname = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/'
  const tabs = TABS.map(tab => ({
    ...tab,
    href: localizedPath(tab.href, lang),
    label: tab.id === 'home' ? (lang === 'fr' ? 'Accueil' : t.nav.home)
      : tab.id === 'predictions' ? (lang === 'fr' ? 'Pronostics' : t.nav.predictions)
        : t.nav.vip,
  }))
  const [active, setActive] = useState<TabId>('home')

  useEffect(() => {
    const matched = TABS.find(tab => tab.matchPath(normalizedPathname))
    queueMicrotask(() => setActive(matched ? matched.id : 'home'))
  }, [normalizedPathname])

  // L’arabe est conservé uniquement sur les pages promo; les trois onglets
  // globaux n’ont donc pas de destinations arabes publiées.
  if (lang === 'ar') return null

  return (
    <nav
      className={styles.shell}
      dir="ltr"
      aria-label={lang === 'fr' ? 'Navigation principale' : lang === 'en' ? 'Main navigation' : 'التنقل الرئيسي'}
    >
      {tabs.map(tab => {
        const isActive = active === tab.id
        return (
          <a
            key={tab.id}
            href={tab.href}
            className={`${styles.tab} ${tab.id === 'vip' ? styles.vip : ''} ${isActive ? styles.active : ''}`}
            aria-label={tab.label}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className={styles.icon}>{tab.icon}</span>
            <span className={styles.label}>{tab.label}</span>
          </a>
        )
      })}
    </nav>
  )
}
