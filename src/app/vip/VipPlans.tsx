'use client'

import type { Locale } from '@/lib/i18n'

type Props = { lang: Locale; onStartTrial: () => void; onStartPaid: (plan: 'gold' | 'diamond') => void }

const COPY = {
  fr: {
    eyebrow: 'ABONNEMENTS VIP',
    title: 'Choisissez votre accès.',
    subtitle: 'Deux formules mensuelles et un essai gratuit de 72 heures, soumis à validation.',
    trial: 'Essai gratuit',
    trialPrice: '0 $',
    trialDuration: '72 heures',
    trialBody: 'Demande examinée manuellement. Le parcours bookmaker existant reste requis.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: ' / 30 jours',
    goldBody: 'Accès VIP pendant 30 jours.',
    diamondBody: 'Accès VIP pendant 30 jours.',
    paymentLabel: 'Paiement des abonnements',
    paymentDescription: 'USDT TRC20 · TRX · Bitcoin. Paiement vérifié avant activation.',
    soon: 'Payer en crypto',
    start: 'Demander l’essai gratuit',
    note: 'Les paiements Gold et Diamond+ se font par crypto. L’accès est activé après vérification du TXID. Le parcours bookmaker avec dépôt de 3 $ reste réservé à l’essai gratuit de 72 heures.',
  },
  en: {
    eyebrow: 'VIP SUBSCRIPTIONS',
    title: 'Choose your access.',
    subtitle: 'Two monthly plans and a free 72-hour trial, subject to approval.',
    trial: 'Free trial',
    trialPrice: '$0',
    trialDuration: '72 hours',
    trialBody: 'Manually reviewed request. The existing bookmaker application process remains required.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: ' / 30 days',
    goldBody: 'VIP access for 30 days.',
    diamondBody: 'VIP access for 30 days.',
    paymentLabel: 'Subscription payment',
    paymentDescription: 'USDT TRC20 · TRX · Bitcoin. Payment is verified before activation.',
    soon: 'Pay with crypto',
    start: 'Request free trial',
    note: 'Gold and Diamond+ are paid in crypto. Access is activated after TXID verification. The bookmaker route with a $3 deposit remains exclusive to the 72-hour free trial.',
  },
  ar: {
    eyebrow: 'اشتراكات VIP',
    title: 'اختر طريقة الوصول.',
    subtitle: 'خطتان شهريتان وتجربة مجانية لمدة 72 ساعة بعد الموافقة.',
    trial: 'تجربة مجانية',
    trialPrice: '0 $',
    trialDuration: '72 ساعة',
    trialBody: 'تتم مراجعة الطلب يدويًا. تبقى خطوات التسجيل الحالية مطلوبة.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: ' / 30 يومًا',
    goldBody: 'وصول VIP لمدة 30 يومًا.',
    diamondBody: 'وصول VIP لمدة 30 يومًا.',
    paymentLabel: 'دفع الاشتراك',
    paymentDescription: 'USDT TRC20 · TRX · Bitcoin. يتم التحقق من الدفع قبل التفعيل.',
    soon: 'الدفع بالعملات الرقمية',
    start: 'طلب التجربة المجانية',
    note: 'يتم دفع Gold وDiamond+ بالعملات الرقمية. يتم تفعيل الوصول بعد التحقق من TXID. يظل مسار شركة المراهنات مع إيداع 3 دولارات مخصصاً للتجربة المجانية لمدة 72 ساعة.',
  },
} satisfies Record<Locale, Record<string, string>>

export default function VipPlans({ lang, onStartTrial, onStartPaid }: Props) {
  const t = COPY[lang]
  return (
    <section className="vip-plans vipx-shell" aria-labelledby="vip-plans-title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="vip-plans__heading">
        <span className="vipx-eyebrow">{t.eyebrow}</span>
        <h2 id="vip-plans-title">{t.title}</h2>
        <p>{t.subtitle}</p>
      </div>
      <div className="vip-plans__grid">
        <article className="vip-plans__card vip-plans__card--trial">
          <span className="vip-plans__tag">{t.trial}</span>
          <h3>{t.trialPrice}</h3>
          <strong>{t.trialDuration}</strong>
          <p>{t.trialBody}</p>
          <button type="button" onClick={onStartTrial}>{t.start}</button>
        </article>
        <article className="vip-plans__card">
          <h3>{t.gold}</h3>
          <div className="vip-plans__price">$10<span>{t.month}</span></div>
          <p>{t.goldBody}</p>
          <div className="vip-plans__payment"><strong>{t.paymentLabel}</strong><span>{t.paymentDescription}</span><button type="button" onClick={() => onStartPaid('gold')}>{t.soon}</button></div>
        </article>
        <article className="vip-plans__card vip-plans__card--diamond">
          <h3>{t.diamond}</h3>
          <div className="vip-plans__price">$30<span>{t.month}</span></div>
          <p>{t.diamondBody}</p>
          <div className="vip-plans__payment"><strong>{t.paymentLabel}</strong><span>{t.paymentDescription}</span><button type="button" onClick={() => onStartPaid('diamond')}>{t.soon}</button></div>
        </article>
      </div>
      <p className="vip-plans__note">{t.note}</p>
      <style jsx>{`
        .vip-plans{padding-top:34px;padding-bottom:28px}
        .vip-plans__heading{margin-bottom:20px}
        .vip-plans__heading h2{font-size:clamp(1.5rem,4vw,2.25rem);font-weight:800;letter-spacing:-.04em;margin:8px 0}
        .vip-plans__heading p,.vip-plans__card p{color:var(--muted-foreground,#9ca3af);line-height:1.55}
        .vip-plans__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
        .vip-plans__card{min-width:0;padding:20px;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:rgba(255,255,255,.035)}
        .vip-plans__card--trial{border-color:rgba(212,175,55,.55)}
        .vip-plans__card--diamond{background:linear-gradient(145deg,rgba(115,91,190,.14),rgba(255,255,255,.035))}
        .vip-plans__card h3{font-size:1.05rem;font-weight:750;margin:0 0 12px}
        .vip-plans__card>h3+.vip-plans__price{margin-top:8px}
        .vip-plans__price,.vip-plans__card>h3~strong{font-size:2rem;font-weight:850;letter-spacing:-.04em}
        .vip-plans__price span{font-size:.8rem;font-weight:500;letter-spacing:0;color:#9ca3af}
        .vip-plans__tag{display:inline-block;color:#e7c96c;font-size:.72rem;font-weight:800;text-transform:uppercase;letter-spacing:.08em;margin-bottom:12px}
        .vip-plans__card button{width:100%;border:0;border-radius:10px;padding:12px 14px;background:#d7b75a;color:#151515;font-weight:800;cursor:pointer;margin-top:12px}
        .vip-plans__payment{display:grid;gap:6px;margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1);font-size:.83rem}
        .vip-plans__payment span{color:#b9bdc7;line-height:1.5}
        .vip-plans__payment button{border:0;border-radius:9px;padding:10px 12px;background:#d7b75a;color:#151515;font-weight:800;cursor:pointer}
        .vip-plans__note{font-size:.78rem;line-height:1.5;color:#9ca3af;margin-top:14px}
        @media(max-width:760px){.vip-plans__grid{grid-template-columns:1fr}.vip-plans__card{padding:17px}}
      `}</style>
    </section>
  )
}
