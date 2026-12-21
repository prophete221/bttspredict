'use client'

import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { BOOKMAKERS } from '@/lib/constants'
import LanguageSwitcher, { useLanguage } from './LanguageSwitcher'
import { localizedPath, translationsFor, type Locale } from '@/lib/i18n'
import { isArabicPromoPath } from '@/lib/arabic-promo-routes'
import { isVipAvailable } from '@/lib/locale-route-policy'
import { trackAffiliateCodeCopy } from '@/lib/affiliateTracking'
import { copyTextToClipboard } from '@/lib/clipboard'
import { GlobalNavigationContext } from './NavigationContext'
import BrandMark from './BrandMark'
import VipEmblem from './VipEmblem'
import PremiumIcon from './PremiumIcon'
import { buildContactMailto, contactCopy } from '@/lib/contact-mailto'

type NavLink = { id: string; label: Record<Locale, string>; href: string; icon: string }
type NavGroup = { id: string; label: Record<Locale, string>; links: NavLink[] }

const copy = (lang: Locale, fr: string, en: string, ar: string) => ({ fr, en, ar })[lang]

function NavIcon({ kind }: { kind: string }) {
  const common = { viewBox: '0 0 24 24', 'aria-hidden': true as const }
  switch (kind) {
    case 'home': return <svg {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg>
    case 'btts': return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="m12 3 2.4 3.2-1 3.2h-3l-1-3.2L12 3ZM3.5 8.5l3.8.2 1.6 2.7-2 2.5-3.6-.8M20.5 8.5l-3.8.2-1.6 2.7 2 2.5 3.6-.8M7 18l1-4.1h8l1 4.1M12 9.4v.1"/></svg>
    case 'over': return <svg {...common}><path d="M5 5h14M5 12h14M5 19h14"/><circle cx="2.5" cy="5" r=".5"/><circle cx="2.5" cy="12" r=".5"/><circle cx="2.5" cy="19" r=".5"/></svg>
    case 'combined': return <svg {...common}><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>
    case 'score': return <svg {...common}><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3"/><path d="M8 12h8M12 8v8"/></svg>
    case 'trophy': return <svg {...common}><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/></svg>
    case 'stats': return <svg {...common}><path d="M4 20V11M10 20V4M16 20v-6M22 20H2"/></svg>
    case 'history': return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>
    case 'method': return <svg {...common}><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="5"/><path d="m12 9 1.7 3-3 1.7"/></svg>
    case 'vip': return <VipEmblem size={22} />
    case 'info': return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>
    default: return <svg {...common}><circle cx="12" cy="12" r="8"/></svg>
  }
}

function NavItems({ groups, lang, isActive, onNavigate, partnerRoutes }: {
  groups: NavGroup[]
  lang: Locale
  isActive: (href: string) => boolean
  onNavigate?: () => void
  partnerRoutes: Record<string, string>
}) {
  const partnerIds = ['1xbet', 'linebet', 'melbet', '888starz'] as const
  return (
    <>
      {groups.map(group => (
        <section className="fi-nav-group" key={group.id} aria-label={group.label[lang]}>
          <p className="fi-nav-group__label">{group.label[lang]}</p>
          {group.links.map(link => (
            <a
              className="fi-nav-link"
              href={link.href}
              key={link.id}
              aria-current={isActive(link.href) ? 'page' : undefined}
              onClick={onNavigate}
              title={link.label[lang]}
            >
              <span className="fi-nav-icon"><NavIcon kind={link.icon} /></span>
              <span className="fi-nav-link__label">{link.label[lang]}</span>
            </a>
          ))}
          {group.id === 'partners' && partnerIds.map(id => {
            const partner = BOOKMAKERS.find(item => item.id === id)
            if (!partner) return null
            const name: Record<typeof id, string> = { '1xbet': '1xBet', linebet: 'Linebet', melbet: 'MelBet', '888starz': '888Starz' }
            return (
              <a className="fi-nav-link fi-nav-partner" href={partnerRoutes[id]} key={id} onClick={onNavigate} title={name[id]}>
                <span className="fi-nav-partner__logo"><img src={partner.logoFull} alt={`${name[id]} logo`} loading="lazy" /></span>
                <span className="fi-nav-link__label">{name[id]}</span>
                
              </a>
            )
          })}
        </section>
      ))}
    </>
  )
}

export default function Navbar({ global = false }: { global?: boolean }) {
  const insideGlobalShell = useContext(GlobalNavigationContext)
  if (insideGlobalShell && !global) return null
  return <NavigationContent />
}

function NavigationContent() {
  const { lang } = useLanguage()
  const t = translationsFor(lang)
  const pathname = usePathname() || '/'
  const [copied, setCopied] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [dataToday, setDataToday] = useState(false)
  const nonPromoLocale: Locale = lang === 'ar' ? 'en' : lang
  const promoLocale: Locale = lang === 'ar' && isArabicPromoPath(pathname) ? 'ar' : nonPromoLocale

  const paths = useMemo(() => ({
    home: localizedPath('/', nonPromoLocale),
    btts: localizedPath('/btts/predictions/today', nonPromoLocale),
    over: localizedPath('/over-2-5/predictions/today', nonPromoLocale),
    combined: localizedPath('/btts-and-over-2-5-predictions-today', nonPromoLocale),
    score: localizedPath('/ai-correct-score-predictions', nonPromoLocale),
    results: localizedPath('/resultats-verifies', nonPromoLocale),
    stats: localizedPath('/statistiques', nonPromoLocale),
    history: localizedPath('/historique', nonPromoLocale),
    method: localizedPath('/methodologie', nonPromoLocale),
    vip: localizedPath('/vip', lang),
    promo1xbet: localizedPath('/code-promo-1xbet', promoLocale),
    promolinebet: localizedPath('/code-promo-linebet', promoLocale),
    promomelbet: localizedPath('/code-promo-melbet', promoLocale),
    promo888: localizedPath('/bonus-888starz', promoLocale),
    guide: localizedPath('/btts-c-est-quoi', nonPromoLocale),
    responsible: localizedPath('/jouer-responsable', nonPromoLocale),
    terms: localizedPath('/cgu', nonPromoLocale),
    privacy: localizedPath('/politique-confidentialite', nonPromoLocale),
    legal: localizedPath('/mentions-legales', nonPromoLocale),
  }), [lang, nonPromoLocale, promoLocale])

  const groups = useMemo<NavGroup[]>(() => [
    {
      id: 'main', label: { fr: 'BTTSPredict', en: 'BTTSPredict', ar: 'BTTSPredict' }, links: [
        { id: 'home', label: { fr: 'Accueil', en: 'Home', ar: 'الرئيسية' }, href: paths.home, icon: 'home' },
        { id: 'matches', label: { fr: 'Matchs', en: 'Matches', ar: 'المباريات' }, href: `${paths.home}#matchs`, icon: 'btts' },
        { id: 'predictions', label: { fr: 'Pronostics', en: 'Predictions', ar: 'التوقعات' }, href: paths.btts, icon: 'over' },
        { id: 'score', label: { fr: 'Score exact IA', en: 'AI Correct Score', ar: 'توقعات النتيجة الدقيقة' }, href: paths.score, icon: 'score' },
        { id: 'results', label: { fr: 'Résultats', en: 'Results', ar: 'النتائج' }, href: paths.results, icon: 'trophy' },
        { id: 'vip', label: { fr: 'VIP', en: 'VIP', ar: 'VIP' }, href: paths.vip, icon: 'vip' },
      ],
    },
    {
      id: 'partners', label: { fr: 'Explorer & opérateurs', en: 'Explore & operators', ar: 'استكشف والمشغّلون' }, links: [
        { id: 'stats', label: { fr: 'Statistiques', en: 'Statistics', ar: 'الإحصائيات' }, href: paths.stats, icon: 'stats' },
        { id: 'history', label: { fr: 'Historique', en: 'History', ar: 'السجل' }, href: paths.history, icon: 'history' },
        { id: 'method', label: { fr: 'Méthode', en: 'Method', ar: 'المنهجية' }, href: paths.method, icon: 'method' },
        { id: 'guide', label: { fr: 'Guide BTTS', en: 'BTTS guide', ar: 'دليل BTTS' }, href: paths.guide, icon: 'info' },
      ],
    },
  ], [paths])

  const partnerRoutes = useMemo(() => ({ '1xbet': paths.promo1xbet, linebet: paths.promolinebet, melbet: paths.promomelbet, '888starz': paths.promo888 }), [paths])
  const visibleGroups = useMemo(() => !isVipAvailable(lang)
    ? groups.map(group => ({ ...group, links: group.links.filter(link => link.id !== 'vip') }))
    : groups, [groups, lang])
  const flatLinks = visibleGroups.flatMap(group => group.links)
  const desktopLinks = flatLinks.filter(link => ['home', 'matches', 'predictions', 'score', 'results', 'history', 'method'].includes(link.id))
  const activePage = flatLinks.find(link => isActive(link.href))
  const pageTitle = activePage?.label[lang] ?? (lang === 'ar' ? 'الرئيسية' : lang === 'en' ? 'Home' : 'Accueil')

  const currentPartner = useMemo(() => {
    if (pathname.includes('code-promo-1xbet')) return BOOKMAKERS.find(item => item.id === '1xbet')
    if (pathname.includes('code-promo-linebet') || pathname.includes('linebet-promo-code')) return BOOKMAKERS.find(item => item.id === 'linebet')
    if (pathname.includes('code-promo-melbet')) return BOOKMAKERS.find(item => item.id === 'melbet')
    if (pathname.includes('bonus-888starz')) return BOOKMAKERS.find(item => item.id === '888starz')
    return undefined
  }, [pathname])

  useEffect(() => {
    // LOT 3 (C3) : la navbar ne lit que la date de fraîcheur — elle consulte le
    // micro-flux predictions-meta.json (~50 o généré au build) au lieu de
    // télécharger tout predictions.json (~709 Ko) sur chaque page.
    let cancelled = false
    fetch('/predictions-meta.json')
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (cancelled || !data?.lastUpdated) return
        setDataToday(String(data.lastUpdated).slice(0, 10) === new Date().toISOString().slice(0, 10))
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const copyCode = useCallback(async () => {
    if (!currentPartner) return
    const ok = await copyTextToClipboard(currentPartner.promoCode)
    if (!ok) return
    trackAffiliateCodeCopy(currentPartner.id, 'global-navigation-promo-code')
    setCopied(true)
    navigator.vibrate?.(15)
    window.setTimeout(() => setCopied(false), 2000)
  }, [currentPartner])

  function isActive(href: string) {
    if (href.includes('#')) return false
    const clean = href.replace(/\/$/, '') || '/'
    const current = pathname.replace(/\/$/, '') || '/'
    if (clean === paths.home.replace(/\/$/, '') || clean === '') return current === clean
    return current === clean || current.startsWith(`${clean}/`)
  }

  const appName = 'BTTSPredict'
  const menuLabel = copy(lang, 'Navigation principale', 'Main navigation', 'التنقل الرئيسي')
  const mobileOpenLabel = copy(lang, 'Ouvrir le menu', 'Open menu', 'فتح القائمة')
  const mobileCloseLabel = copy(lang, 'Fermer le menu', 'Close menu', 'إغلاق القائمة')
  const footerLabel = copy(lang, 'Jeu responsable · 18+', 'Play responsibly · 18+', 'العب بمسؤولية · 18+')
  const copiedText = copy(lang, 'Copié', 'Copied', 'تم النسخ')
  const copyCodeLabel = currentPartner ? copy(lang, `Copier le code ${currentPartner.promoCode}`, `Copy code ${currentPartner.promoCode}`, `نسخ الرمز ${currentPartner.promoCode}`) : ''

  return (
    <div className={`fi-navigation${collapsed ? ' is-collapsed' : ''}`}>
      <aside className="fi-sidebar" data-collapsed={collapsed ? 'true' : 'false'} aria-label={menuLabel}>
        <a className="fi-sidebar__brand" href={paths.home} aria-label={`${appName} — ${groups[0].links[0].label[lang]}`}>
          <BrandMark size={40} />
          <span className="fi-brand-copy"><strong>{appName}</strong></span>
        </a>
        <nav className="fi-sidebar__scroll" aria-label={menuLabel}>
          <NavItems groups={visibleGroups} lang={lang} isActive={isActive} partnerRoutes={partnerRoutes} />
          <a className="fi-nav-contact" href={buildContactMailto(lang)}>{contactCopy(lang).contact}</a>
        </nav>
        <div className="fi-sidebar__foot" title={footerLabel}>
          <span className={`fi-status-dot${dataToday ? ' is-fresh' : ''}`} aria-hidden="true" />
          <span className="fi-sidebar__foot-note">{footerLabel}</span>
          <span className="fi-sidebar__foot-age">{dataToday ? copy(lang, 'À JOUR', 'UPDATED', 'محدّث') : '18+'}</span>
        </div>
      </aside>

      <header className="fi-topbar">
        <div className="fi-topbar__left">
          <button
            type="button"
            className="fi-icon-button fi-mobile-menu"
            aria-label={menuOpen ? mobileCloseLabel : mobileOpenLabel}
            aria-expanded={menuOpen}
            aria-controls="fi-mobile-navigation"
            onClick={() => setMenuOpen(value => !value)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={menuOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
          </button>
          <a className="fi-mobile-brand" href={paths.home} aria-label={`${appName} — ${groups[0].links[0].label[lang]}`}>
            <BrandMark size={30} /><strong>{appName}</strong>
          </a>
          <div className="fi-topbar__context">
            <span className="fi-topbar__page">{pageTitle}</span>
          </div>
        </div>
        <nav className="fi-desktop-links" aria-label={menuLabel}>
          {desktopLinks.map(link => (
            <a key={link.id} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined} title={link.label[lang]}>
              <span>{link.label[lang]}</span>
            </a>
          ))}
        </nav>
        <div className="fi-topbar__actions">
          {dataToday && <span className="fi-topbar__fresh"><span className="fi-status-dot" aria-hidden="true" />{copy(lang, 'Données actualisées', 'Data updated', 'تم تحديث البيانات')}</span>}
          {currentPartner && <button type="button" onClick={copyCode} className="fi-topbar__promo" aria-label={copyCodeLabel}>{copied ? <><PremiumIcon name="check" size={13} /> {copiedText}</> : currentPartner.promoCode}</button>}
          <LanguageSwitcher compact />
          {isVipAvailable(lang) && (
            <a className="fi-topbar__vip" href={paths.vip} aria-label={lang === 'fr' ? 'Ouvrir l’accès VIP' : 'Open VIP access'}>
              <VipEmblem size={20} active data-active="true" /><span>{t.nav.vip}</span>
            </a>
          )}
          <button
            type="button"
            className="fi-icon-button fi-collapse-toggle"
            aria-label={collapsed ? copy(lang, 'Développer la navigation', 'Expand navigation', 'توسيع القائمة') : copy(lang, 'Replier la navigation', 'Collapse navigation', 'طيّ القائمة')}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(value => !value)}
            title={collapsed ? copy(lang, 'Développer la navigation', 'Expand navigation', 'توسيع القائمة') : copy(lang, 'Replier la navigation', 'Collapse navigation', 'طيّ القائمة')}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={collapsed ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} /></svg>
          </button>
        </div>
      </header>

      {menuOpen && <>
        <button type="button" className="fi-nav-backdrop" aria-label={mobileCloseLabel} onClick={() => setMenuOpen(false)} />
        <aside className="fi-nav-drawer" id="fi-mobile-navigation" role="dialog" aria-modal="true" aria-label={menuLabel}>
          <div className="fi-nav-drawer__head">
            <a className="fi-mobile-brand" href={paths.home} onClick={() => setMenuOpen(false)}>
              <BrandMark size={30} /><strong>{appName}</strong>
            </a>
            <div className="fi-topbar__actions"><LanguageSwitcher compact /><button type="button" className="fi-icon-button" aria-label={mobileCloseLabel} onClick={() => setMenuOpen(false)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button></div>
          </div>
          <nav className="fi-nav-drawer__scroll" aria-label={menuLabel}>
            <NavItems groups={visibleGroups} lang={lang} isActive={isActive} onNavigate={() => setMenuOpen(false)} partnerRoutes={partnerRoutes} />
            <a className="fi-nav-contact" href={buildContactMailto(lang)} onClick={() => setMenuOpen(false)}>{contactCopy(lang).contact}</a>
          </nav>
          <div className="fi-nav-drawer__foot"><div className="fi-sidebar__foot"><span className={`fi-status-dot${dataToday ? ' is-fresh' : ''}`} aria-hidden="true"/><span className="fi-sidebar__foot-note">{footerLabel}</span><span className="fi-sidebar__foot-age">{dataToday ? copy(lang, 'À JOUR', 'UPDATED', 'محدّث') : '18+'}</span></div></div>
        </aside>
      </>}
    </div>
  )
}
