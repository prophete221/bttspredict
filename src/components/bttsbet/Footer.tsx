'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { useLanguage } from './LanguageSwitcher'
import { localizedPath, translationsFor, type Locale } from '@/lib/i18n'
import { LEGAL, FAQ_ITEMS, HOME_FAQ_ITEMS } from '@/lib/constants'
import BrandMark from './BrandMark'

/**
 * Footer plateforme — bloc marque (logo + positionnement + liens produit),
 * liens légaux réels uniquement, transparence, FAQ, 18+ visible,
 * réseaux sociaux, disclaimer affiliation et éditeur.
 */
export default function Footer({ initialLocale }: { initialLocale?: Locale } = {}) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const { lang: detectedLang } = useLanguage()
  const lang = initialLocale ?? detectedLang
  const linkLocale: Locale = lang === 'ar' ? 'en' : lang
  const pathname = usePathname()
  const t = translationsFor(lang)
  const home = localizedPath('/', linkLocale)
  const isCorrectScorePage = pathname?.endsWith('/ai-correct-score-predictions') ?? false
  const isHomepage = pathname === '/' || pathname === '/en'
  const visibleFaqItems = lang === 'fr'
    ? pathname === '/' ? HOME_FAQ_ITEMS : FAQ_ITEMS.slice(0, 4)
    : t.faqItems

  const productLinks = [
    { label: t.home2.ftMatchs, href: `${home}#matchs` },
    { label: t.home2.ftHistory, href: localizedPath('/historique', linkLocale) },
    { label: t.home2.ftResults, href: localizedPath('/resultats-verifies', linkLocale) },
    { label: t.home2.ftMethod, href: localizedPath('/methodologie', linkLocale) },
    { label: t.home2.ftStats, href: localizedPath('/statistiques', linkLocale) },
  ]

  const legalLinks = lang === 'fr'
    ? [{ label: 'CGU', href: '/cgu' }, { label: 'Mentions légales', href: '/mentions-legales' }, { label: 'Politique de confidentialité', href: '/politique-confidentialite' }, { label: 'Jeu responsable', href: '/jouer-responsable' }]
    : lang === 'en'
      ? [{ label: 'Terms', href: '/cgu' }, { label: 'Legal notice', href: '/mentions-legales' }, { label: 'Privacy policy', href: '/politique-confidentialite' }, { label: 'Play responsibly', href: '/jouer-responsable' }]
      : [{ label: 'الشروط', href: '/cgu' }, { label: 'الإشعار القانوني', href: '/mentions-legales' }, { label: 'سياسة الخصوصية', href: '/politique-confidentialite' }, { label: 'العب بمسؤولية', href: '/jouer-responsable' }]

  return (
    <>
      <footer id="faq" className="border-t pt-10 pb-20 lg:pb-8 px-4 sm:px-6" style={{ borderColor: '#223041', backgroundColor: 'transparent' }}>
        <div className="max-w-[1280px] mx-auto">
          {/* ═══ Bloc marque + liens plateforme ═══ */}
          <div className="hp-footer-brand">
            <div className="hp-footer-brand__id">
              <a href={home} className="flex items-center gap-2.5" aria-label={lang === 'en' ? 'BTTSPredict Match Intelligence — home' : lang === 'ar' ? 'BTTSPredict Match Intelligence — الرئيسية' : 'BTTSPredict Match Intelligence — accueil'}>
              <BrandMark size={31} />
              <span>
                <span className="nav-brand-name block text-sm font-bold text-papier tracking-tight">BTTSPredict</span>
                <span className="nav-brand-sub block">Match Intelligence</span>
                </span>
              </a>
              <p className="hp-footer-tagline">{t.home2.ftTagline}</p>
            </div>
            <nav className="hp-footer-col" aria-label={t.home2.ftPlatform}>
              <span className="hp-footer-col__title">{t.home2.ftPlatform}</span>
              {productLinks.map(l => (
                <a key={l.href} href={l.href} className="hp-footer-link">{l.label}</a>
              ))}
            </nav>
            <nav className="hp-footer-col" aria-label="Legal">
              <span className="hp-footer-col__title">{lang === 'en' ? 'Legal' : lang === 'ar' ? 'قانوني' : 'Légal'}</span>
              {legalLinks.map(l => (
                <a key={l.href + l.label} href={localizedPath(l.href, linkLocale)} className="hp-footer-link">{l.label}</a>
              ))}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('cookie-consent-reopen'))}
                className="hp-footer-link text-start bg-transparent border-0 p-0 cursor-pointer"
                aria-label={lang === 'fr' ? 'Ouvrir les préférences de mesure d’audience' : lang === 'en' ? 'Open analytics preferences' : 'فتح تفضيلات التحليلات'}
              >
                {lang === 'fr' ? 'Préférences de mesure d’audience' : lang === 'en' ? 'Analytics preferences' : 'تفضيلات التحليلات'}
              </button>
            </nav>
          </div>

          {!isHomepage && <p className="hp-footer-disclaimer">{t.home2.ftDisclaimer}</p>}

          {!isHomepage && (
          <>
          {/* Note de transparence (remplace les témoignages non vérifiables) */}
          <div className="hp-footer-block">
            <div className="text-center mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">{t.common.transparency}</span>
            </div>
            <div className="p-4 sm:p-5 rounded-xl text-center" style={{ backgroundColor: '#141C25', border: '1px solid #223041' }}>
              <p className="text-sm text-cendre leading-relaxed">
                {lang === 'fr' ? (
                  <>Consultez notre <a href={localizedPath('/resultats-verifies', linkLocale)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">historique des pronostics</a> et notre <a href={localizedPath('/methodologie', linkLocale)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">méthodologie</a> pour comprendre comment les sélections sont publiées et suivies.</>
                ) : lang === 'en' ? (
                  <>Explore our <a href={localizedPath('/resultats-verifies', linkLocale)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">prediction history</a> and <a href={localizedPath('/methodologie', linkLocale)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">methodology</a> to see how selections are published and tracked.</>
                ) : (
                  <>اطّلع على <a href={localizedPath('/resultats-verifies', linkLocale)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">سجل التوقعات</a> و<a href={localizedPath('/methodologie', linkLocale)} className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary">منهجية العمل</a> لمعرفة كيفية نشر الاختيارات ومتابعة نتائجها.</>
                )}
              </p>
            </div>
          </div>
          </>
          )}

          {!isCorrectScorePage && (
          <div className="hp-footer-block">
            <div className="text-center mb-4">
              <h3 className="text-base font-bold text-papier">{t.common.faq}</h3>
            </div>
            <div className="space-y-2">
              {visibleFaqItems.map((item, i) => (
                <div key={item.q} className="rounded-xl overflow-hidden" style={{ backgroundColor: '#141C25', border: '1px solid #223041' }}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} className="w-full text-left px-4 py-3.5 text-sm font-semibold text-papier hover:bg-white/[0.03] transition-colors">
                    {item.q}
                  </button>
                  {openFaq === i && (
                    <div className="px-4 pb-4 text-sm text-cendre leading-relaxed">{item.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
          )}

          {/* Liens légaux — grille mobile-friendly */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
            {legalLinks.map(link => (
              <a key={link.href} href={localizedPath(link.href, linkLocale)} className="text-center text-xs text-cendre hover:text-papier transition-colors py-2">
                {link.label}
              </a>
            ))}
          </div>

          {/* Texte légal + 18+ */}
          <div className="rounded-xl p-4 sm:p-5 mb-4" style={{ backgroundColor: '#141C25', border: '1px solid #223041' }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lose font-bold text-xs">18+</span>
              <span className="text-xs text-cendre">| {t.common.responsible}</span>
            </div>
            <p className="text-xs text-cendre leading-relaxed">
              <strong className="text-lose">{t.common.warning} :</strong> {lang === 'fr' ? LEGAL.disclaimer : t.legal.risk + ' ' + t.legal.noGuarantee + ' ' + t.legal.eighteen}
            </p>
          </div>

          {/* Contact */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <a
              href="mailto:contact@bttspredict.com"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors"
              style={{
                backgroundColor: 'rgba(47, 125, 255, 0.10)',
                color: '#4A90FF',
                border: '1px solid rgba(47, 125, 255, 0.30)',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              contact@bttspredict.com
            </a>
          </div>

          {/* Réseaux sociaux vérifiés */}
          <div className="flex items-center justify-center gap-4 mb-5">
            <a href="https://www.facebook.com/bttspredict" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="opacity-60 hover:opacity-100 transition-opacity">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#9DABBB"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073"/></svg>
            </a>
            <a href="https://www.instagram.com/bttspredict" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="opacity-60 hover:opacity-100 transition-opacity">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#9DABBB"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
          </div>

          {/* Affiliation disclaimer */}
          <p data-affiliate-disclosure="operator" className="text-center text-xs text-cendre mb-2 leading-relaxed">
            {t.common.affiliate} {lang === 'fr' ? 'Les liens vers les opérateurs sont des liens d’affiliation rémunérés. BTTSPredict n’est pas affilié aux sociétés de paris mentionnées.' : ''}
          </p>

          {/* Identité éditeur */}
          <div className="text-center text-xs text-cendre mt-4 space-y-1.5">
            <div>{t.common.publisher} · {lang === 'en' ? 'Compliance contact:' : lang === 'ar' ? 'جهة الاتصال للامتثال:' : 'Contact conformité:'} {' '}
              <a href="mailto:contact@bttspredict.com" className="underline hover:text-papier transition-colors">contact@bttspredict.com</a>
            </div>
            <div>{t.legal.noGuarantee} — 18+ {t.common.responsible}</div>
          </div>

          <div className="text-center text-xs text-cendre opacity-70 mt-3">
            {lang === 'en' ? `© ${new Date().getFullYear()} BTTSPredict. All rights reserved.` : lang === 'ar' ? `© ${new Date().getFullYear()} BTTSPredict. جميع الحقوق محفوظة.` : LEGAL.copyright}
          </div>
        </div>
      </footer>
    </>
  )
}
