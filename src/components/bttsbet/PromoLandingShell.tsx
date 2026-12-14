import type { CSSProperties } from 'react'
import { promoUpdatedLabel } from '@/lib/promo-seo'
import PromoCodeFeedback from './PromoCodeFeedback'
import PromoCodeActions from './PromoCodeActions'
import styles from './PromoPageRedesign.module.css'

export type PromoLandingProps = {
  brand: string
  code: string
  bookmakerId: '1xbet' | 'linebet' | 'melbet' | '888starz'
  accent: string
  accentSoft?: string
  logo: string
  logoBg: string
  logoW?: number
  logoH?: number
  signupUrl: string
  downloadUrl: string
  lang: 'fr' | 'en' | 'ar'
  title: string
  badge: string
  intro: string
  offerHeadline: string
  offerSub: string
  benefits: string[]
  steps: { n: string; title: string; desc: string }[]
  faq: { q: string; a: string }[]
  labels?: Partial<{
    copy: string; copied: string; copyFailed: string; signup: string; download: string
    codeLabel: string; howTitle: string; faqTitle: string
    stickySignup: string; responsible: string; affiliateDisclosure: string
  }>
}

function renderTitleWithCode(title: string, code: string) {
  const index = title.indexOf(code)
  if (index < 0) return title
  return <>{title.slice(0, index)}<bdi dir="ltr">{code}</bdi>{title.slice(index + code.length)}</>
}

export default function PromoLandingShell(p: PromoLandingProps) {
  const L = {
    copy: p.labels?.copy ?? (p.lang === 'en' ? 'Copy code' : p.lang === 'ar' ? 'نسخ الرمز' : 'Copier le code'),
    copied: p.labels?.copied ?? (p.lang === 'en' ? 'Copied!' : p.lang === 'ar' ? 'تم النسخ!' : 'Copié !'),
    copyFailed: p.labels?.copyFailed ?? (p.lang === 'en' ? 'Copy failed — select the code' : p.lang === 'ar' ? 'فشل النسخ' : 'Copie échouée — sélectionne le code'),
    signup: p.labels?.signup ?? (p.lang === 'en' ? `Open ${p.brand}` : p.lang === 'ar' ? `افتح ${p.brand}` : `Consulter ${p.brand}`),
    download: p.labels?.download ?? (p.lang === 'en' ? 'Download APK' : p.lang === 'ar' ? 'تحميل APK' : 'Télécharger l’APK'),
    codeLabel: p.labels?.codeLabel ?? (p.lang === 'en' ? 'Your promo code' : p.lang === 'ar' ? 'الرمز الترويجي' : 'Votre code promo'),
    howTitle: p.labels?.howTitle ?? (p.lang === 'en' ? 'How to use the code' : p.lang === 'ar' ? 'طريقة استخدام الرمز' : 'Comment utiliser le code'),
    faqTitle: p.labels?.faqTitle ?? (p.lang === 'en' ? 'Frequently asked questions' : p.lang === 'ar' ? 'الأسئلة الشائعة' : 'Questions fréquentes'),
    responsible: p.labels?.responsible ?? (p.lang === 'en' ? 'Play responsibly' : p.lang === 'ar' ? 'العب بمسؤولية' : 'Jouez responsable'),
    affiliateDisclosure: p.labels?.affiliateDisclosure ?? (p.lang === 'en'
      ? 'Operator links are affiliate links. BTTSPredict may receive a commission; this does not change the price you pay.'
      : p.lang === 'ar'
        ? 'روابط المشغّل تابعة؛ قد تحصل BTTSPredict على عمولة، دون تغيير السعر الذي تدفعه.'
        : 'Les liens vers l’opérateur sont affiliés. BTTSPredict peut percevoir une commission, sans modifier le prix payé.'),
  }

  return (
    <div
      data-promo-shell
      data-bookmaker={p.bookmakerId}
      lang={p.lang}
      dir={p.lang === 'ar' ? 'rtl' : 'ltr'}
      className={`${styles.promoRedesign} bp-promo`}
      style={{ '--bp-promo-accent': p.accent, '--bp-promo-logo-bg': p.logoBg } as CSSProperties}
    >
      <div className="bp-promo__main min-w-0">
        <section className="bp-promo__hero" aria-labelledby="promo-page-title">
          <header className="bp-promo__copy">
            <div className="bp-promo__identity">
              <span className="bp-promo__badge"><i />{p.badge}</span>
              <div className="bp-promo__logo"><img src={p.logo} alt={`${p.brand} logo`} width={p.logoW ?? 200} height={p.logoH ?? 56} fetchPriority="high" decoding="async" /></div>
            </div>
            <p className="bp-promo__overline">BTTSPredict <span>·</span> {p.brand} <span aria-hidden="true">·</span> <span className="bp-promo__updated">{promoUpdatedLabel(p.lang)}</span></p>
            <h1 id="promo-page-title">{renderTitleWithCode(p.title, p.code)}</h1>
            <p className="bp-promo__intro">{p.intro}</p>
          </header>

          <div className="bp-promo__code-wrap">
            <PromoCodeActions
              brand={p.brand}
              code={p.code}
              bookmakerId={p.bookmakerId}
              logo={p.logo}
              signupUrl={p.signupUrl}
              downloadUrl={p.downloadUrl}
              lang={p.lang}
              codeLabel={L.codeLabel}
              copyLabel={L.copy}
              copiedLabel={L.copied}
              copyFailedLabel={L.copyFailed}
              signupLabel={L.signup}
              downloadLabel={L.download}
              affiliateDisclosure={L.affiliateDisclosure}
            />
            <PromoCodeFeedback lang={p.lang} bookmaker={p.bookmakerId} />
          </div>
        </section>

        <section className="bp-promo__offer" aria-labelledby="promo-offer-title">
          <div><span>{p.brand}</span><h2 id="promo-offer-title">{p.offerHeadline}</h2><p>{p.offerSub}</p></div>
          {p.benefits.length > 0 && <ul>{p.benefits.map(item => <li key={item}><i aria-hidden="true">✓</i>{item}</li>)}</ul>}
        </section>

        <section className="bp-promo__steps" aria-labelledby="promo-steps-title">
          <header><p>{p.brand}</p><h2 id="promo-steps-title">{L.howTitle}</h2></header>
          <ol>{p.steps.map(step => <li key={step.n}><span>{step.n}</span><div><h3>{step.title}</h3><p>{step.desc}</p></div></li>)}</ol>
        </section>

        <section className="bp-promo__faq" aria-labelledby="promo-faq-title">
          <h2 id="promo-faq-title">{L.faqTitle}</h2>
          <div>{p.faq.map((item, index) => (
            <article key={item.q}>
              <details open={index === 0}>
                <summary><span>{item.q}</span><b aria-hidden="true">+</b></summary>
                <p>{item.a}</p>
              </details>
            </article>
          ))}</div>
        </section>

        <footer className="bp-promo__footer">
          <p>18+ · {L.responsible} · {p.lang === 'en' ? 'No future result is guaranteed.' : p.lang === 'ar' ? 'لا توجد ضمانات مستقبلية.' : 'Aucun résultat futur n’est garanti.'}</p>
        </footer>
      </div>
    </div>
  )
}
