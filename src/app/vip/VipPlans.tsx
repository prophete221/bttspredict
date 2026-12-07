'use client'

import type { Locale } from '@/lib/i18n'

type Props = { lang: Locale; onStartTrial: () => void; onStartPaid: (plan: 'gold' | 'diamond') => void }

const COPY = {
  fr: {
    eyebrow: 'ABONNEMENTS VIP',
    title: 'Choisis ton accès VIP.',
    subtitle: 'Essai gratuit 72 h · Gold 10 $ · Diamond+ 30 $.',
    trial: 'Essai gratuit',
    trialPrice: '0 $',
    trialDuration: '72 heures',
    trialBody: 'Découvre l’espace VIP pendant 72 heures.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: ' / 30 jours',
    goldBody: 'Accès VIP pendant 30 jours.',
    diamondBody: 'Accès VIP pendant 30 jours.',
    paymentLabel: 'Paiement des abonnements',
    paymentDescription: 'USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.',
    soon: 'Payer en crypto',
    start: 'Demander l’essai gratuit',
    note: 'Choisis ton canal de réception, effectue le paiement et confirme-le sur le site. Le parcours bookmaker avec dépôt de 3 $ reste réservé à l’essai gratuit de 72 heures.',
  },
  en: {
    eyebrow: 'VIP SUBSCRIPTIONS',
    title: 'Choose your VIP access.',
    subtitle: 'Free 72-hour trial · Gold $10 · Diamond+ $30.',
    trial: 'Free trial',
    trialPrice: '$0',
    trialDuration: '72 hours',
    trialBody: 'Explore the VIP area for 72 hours.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: ' / 30 days',
    goldBody: 'VIP access for 30 days.',
    diamondBody: 'VIP access for 30 days.',
    paymentLabel: 'Subscription payment',
    paymentDescription: 'USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.',
    soon: 'Pay with crypto',
    start: 'Request free trial',
    note: 'Choose your delivery channel, make the payment and confirm it on the website. The bookmaker route with a $3 deposit remains exclusive to the 72-hour free trial.',
  },
  ar: {
    eyebrow: 'اشتراكات VIP',
    title: 'اختر طريقة الوصول.',
    subtitle: 'خطتان شهريتان وتجربة مجانية لمدة 72 ساعة.',
    trial: 'تجربة مجانية',
    trialPrice: '0 $',
    trialDuration: '72 ساعة',
    trialBody: 'اكتشف مساحة VIP لمدة 72 ساعة.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: ' / 30 يومًا',
    goldBody: 'وصول VIP لمدة 30 يومًا.',
    diamondBody: 'وصول VIP لمدة 30 يومًا.',
    paymentLabel: 'دفع الاشتراك',
    paymentDescription: 'USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.',
    soon: 'الدفع بالعملات الرقمية',
    start: 'طلب التجربة المجانية',
    note: 'اختر قناة الاستلام، وأرسل المبلغ، ثم أكد الدفع على الموقع. يظل مسار شركة المراهنات مع إيداع 3 دولارات مخصصاً للتجربة المجانية لمدة 72 ساعة.',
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
          <div className="vip-plans__payment"><span>{t.paymentDescription}</span><button type="button" onClick={() => onStartPaid('gold')}>{t.soon}</button></div>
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
        .vip-plans{padding-top:18px;padding-bottom:20px}
        .vip-plans__heading{margin-bottom:20px}
        .vip-plans__heading h2{font-size:clamp(1.5rem,4vw,2.25rem);font-weight:800;letter-spacing:-.04em;margin:8px 0}
        .vip-plans__heading p,.vip-plans__card p{color:var(--muted-foreground,#9ca3af);line-height:1.55}
        .vip-plans__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
        .vip-plans__card{min-width:0;padding:20px;display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:rgba(255,255,255,.035)}
        .vip-plans__card--trial{border-color:rgba(212,175,55,.55)}
        .vip-plans__card--diamond{background:linear-gradient(145deg,rgba(115,91,190,.14),rgba(255,255,255,.035))}
        .vip-plans__card h3{font-size:1.05rem;font-weight:750;margin:0 0 12px}
        .vip-plans__card>h3+.vip-plans__price{margin-top:8px}
        .vip-plans__price,.vip-plans__card>h3~strong{font-size:2rem;font-weight:850;letter-spacing:-.04em}
        .vip-plans__price span{font-size:.8rem;font-weight:500;letter-spacing:0;color:#9ca3af}
        .vip-plans__tag{display:inline-block;color:#e7c96c;font-size:.72rem;font-weight:800;text-transform:uppercase;letter-spacing:.08em;margin-bottom:12px}
        .vip-plans__card button{width:100%;border:0;border-radius:10px;padding:12px 14px;background:#d7b75a;color:#151515;font-weight:800;cursor:pointer;margin-top:12px}
        .vip-plans__payment{display:grid;gap:6px;margin-top:auto;padding-top:14px;border-top:1px solid rgba(255,255,255,.1);font-size:.83rem}
        .vip-plans__payment span{color:#b9bdc7;line-height:1.5}
        .vip-plans__payment button{border:0;border-radius:9px;padding:10px 12px;background:#d7b75a;color:#151515;font-weight:800;cursor:pointer}
        .vip-plans__note{font-size:.78rem;line-height:1.5;color:#9ca3af;margin-top:14px}
        @media(max-width:760px){.vip-plans{padding-top:12px}.vip-plans__heading{margin-bottom:12px}.vip-plans__heading h2{font-size:1.35rem}.vip-plans__heading p{font-size:.76rem}.vip-plans__grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.vip-plans__card{padding:10px 7px;border-radius:12px}.vip-plans__card h3{font-size:.76rem;line-height:1.2;min-height:2.1em;margin-bottom:7px}.vip-plans__card p{font-size:.68rem;line-height:1.35;margin:6px 0 9px}.vip-plans__price,.vip-plans__card>h3~strong{font-size:1.45rem}.vip-plans__price span{display:block;font-size:.58rem;line-height:1.2;margin-top:3px}.vip-plans__tag{font-size:.57rem;margin-bottom:7px}.vip-plans__card button{font-size:.62rem;line-height:1.2;padding:8px 4px;margin-top:auto;min-height:37px}.vip-plans__payment{gap:5px;margin-top:auto;padding-top:8px;font-size:.58rem}.vip-plans__payment span{font-size:.58rem;line-height:1.3}.vip-plans__payment button{font-size:.62rem;padding:8px 4px}.vip-plans__note{font-size:.66rem;margin-top:9px}}
      `}</style>
    </section>
  )
}
