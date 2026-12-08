'use client'

// Présentation premium responsive issue de la référence visuelle; les actions restent reliées aux parcours réels.

import type { Locale } from '@/lib/i18n'

type Props = { lang: Locale; onStartTrial: () => void; onStartPaid: (plan: 'gold' | 'diamond') => void }

const COPY = {
  fr: {
    eyebrow: 'BTTSPREDICT · ESPACE VIP',
    title: 'Passe au niveau supérieur.',
    subtitle: 'Des pronostics VIP, un accès simple et un paiement crypto sécurisé.',
    trust1: 'Accès après validation',
    trust2: 'Paiement en cryptomonnaies',
    trust3: 'FR · EN · AR',
    trial: 'Découverte',
    trialName: 'Essai gratuit',
    trialPrice: '0 $',
    trialDuration: '72 heures',
    trialBody: 'Découvre l’expérience VIP avec le parcours bookmaker existant.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: '/ 30 jours',
    goldBody: 'Un accès VIP de 30 jours.',
    diamondBody: 'Un accès VIP de 30 jours.',
    popular: 'CHOIX PREMIUM',
    startTrial: 'Commencer gratuitement',
    chooseGold: 'Payer en crypto · Gold',
    chooseDiamond: 'Payer en crypto · Diamond+',
    paymentLabel: 'Paiement crypto',
    paymentDescription: 'Choisis ta monnaie au moment du paiement.',
    assets: 'USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.',
    included: 'Inclus dans ton accès',
    access: 'Accès pendant la durée choisie',
    channel: 'Réception sur Telegram ou WhatsApp',
    validation: 'Activation après vérification du paiement',
    howTitle: 'Un parcours simple',
    how1Title: 'Choisis ton offre',
    how1Body: 'Essai gratuit de 72 h ou abonnement de 30 jours.',
    how2Title: 'Choisis ton canal',
    how2Body: 'Indique ton compte Telegram ou ton numéro WhatsApp.',
    how3Title: 'Finalise le paiement',
    how3Body: 'Pour Gold et Diamond+, sélectionne une cryptomonnaie et suis les instructions.',
    note: 'Le parcours bookmaker avec dépôt de 3 $ reste réservé à l’essai gratuit de 72 heures. Gold et Diamond+ se règlent séparément en crypto. L’accès payant est activé uniquement après vérification réelle du paiement.',
    risk: '18+ · Les paris comportent des risques. Aucun gain n’est garanti.',
  },
  en: {
    eyebrow: 'BTTSPREDICT · VIP AREA',
    title: 'Take your predictions further.',
    subtitle: 'VIP picks, a simple access flow and cryptocurrency payments.',
    trust1: 'Access after approval',
    trust2: 'Cryptocurrency payments',
    trust3: 'EN · FR · AR',
    trial: 'DISCOVER',
    trialName: 'Free trial',
    trialPrice: '$0',
    trialDuration: '72 hours',
    trialBody: 'Discover the VIP experience through the existing bookmaker flow.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: '/ 30 days',
    goldBody: 'VIP access for 30 days.',
    diamondBody: 'VIP access for 30 days.',
    popular: 'PREMIUM CHOICE',
    startTrial: 'Start for free',
    chooseGold: 'Pay with crypto · Gold',
    chooseDiamond: 'Pay with crypto · Diamond+',
    paymentLabel: 'Crypto payment',
    paymentDescription: 'Choose your currency at checkout.',
    assets: 'USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.',
    included: 'Included with your access',
    access: 'Access for the selected period',
    channel: 'Delivery through Telegram or WhatsApp',
    validation: 'Activation after payment verification',
    howTitle: 'Three simple steps',
    how1Title: 'Choose your plan',
    how1Body: 'A 72-hour free trial or a 30-day subscription.',
    how2Title: 'Choose your channel',
    how2Body: 'Enter your Telegram username or WhatsApp number.',
    how3Title: 'Complete payment',
    how3Body: 'For Gold and Diamond+, select a cryptocurrency and follow the instructions.',
    note: 'The bookmaker route with a $3 deposit is exclusive to the 72-hour free trial. Gold and Diamond+ are paid separately in crypto and activated only after the payment is actually verified.',
    risk: '18+ · Betting involves risk. No winnings are guaranteed.',
  },
  ar: {
    eyebrow: 'BTTSPREDICT · مساحة VIP',
    title: 'ارتقِ بتجربة التوقعات.',
    subtitle: 'توقعات VIP وطريقة وصول سهلة والدفع بالعملات الرقمية.',
    trust1: 'تفعيل بعد التحقق',
    trust2: 'الدفع بالعملات الرقمية',
    trust3: 'AR · EN · FR',
    trial: 'اكتشف',
    trialName: 'تجربة مجانية',
    trialPrice: '0 $',
    trialDuration: '72 ساعة',
    trialBody: 'اكتشف تجربة VIP عبر مسار شركة المراهنات الحالي.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: '/ 30 يومًا',
    goldBody: 'وصول VIP لمدة 30 يومًا.',
    diamondBody: 'وصول VIP لمدة 30 يومًا.',
    popular: 'الخيار المميز',
    startTrial: 'ابدأ مجانًا',
    chooseGold: 'ادفع بالعملات الرقمية · Gold',
    chooseDiamond: 'ادفع بالعملات الرقمية · Diamond+',
    paymentLabel: 'الدفع الرقمي',
    paymentDescription: 'اختر العملة عند الدفع.',
    assets: 'USDT TRC20 · TRX · BTC · SOL · DOGE',
    included: 'ما يتضمنه الوصول',
    access: 'الوصول طوال المدة المختارة',
    channel: 'الاستلام عبر تيليجرام أو واتساب',
    validation: 'التفعيل بعد التحقق من الدفع',
    howTitle: 'ثلاث خطوات بسيطة',
    how1Title: 'اختر الباقة',
    how1Body: 'تجربة مجانية لمدة 72 ساعة أو اشتراك لمدة 30 يومًا.',
    how2Title: 'اختر وسيلة الاستلام',
    how2Body: 'أدخل اسم المستخدم في تيليجرام أو رقم واتساب.',
    how3Title: 'أكمل الدفع',
    how3Body: 'في Gold وDiamond+ اختر العملة الرقمية واتبع التعليمات.',
    note: 'تحتفظ التجربة المجانية لمدة 72 ساعة بمسار شركة المراهنات الحالي وإيداعه الأدنى البالغ 3 دولارات. يتم دفع Gold وDiamond+ بشكل منفصل ولا يتم التفعيل إلا بعد التحقق من الدفع.',
    risk: '18+ · المراهنات تنطوي على مخاطر. لا توجد أرباح مضمونة.',
  },
} satisfies Record<Locale, Record<string, string>>

function CheckIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function CryptoPaymentMarks() {
  return <span className="vip-plans__crypto-marks" aria-label="Logos USDT, TRON, Bitcoin, Solana et Dogecoin">
    <svg className="vip-plans__crypto-logo" viewBox="0 0 32 32" role="img" aria-label="Tether USDT"><circle cx="16" cy="16" r="15" fill="#26A17B"/><path fill="#fff" d="M8 8h16v4h-6v3.1c4.2.2 7.3.9 7.3 1.8s-3.1 1.6-7.3 1.8V25h-4v-6.3c-4.2-.2-7.3-.9-7.3-1.8s3.1-1.6 7.3-1.8V12H8V8zm8 6.8c-4.8 0-8.7.7-8.7 1.6s3.9 1.6 8.7 1.6 8.7-.7 8.7-1.6-3.9-1.6-8.7-1.6z"/></svg>
    <svg className="vip-plans__crypto-logo" viewBox="0 0 32 32" role="img" aria-label="TRON TRX"><circle cx="16" cy="16" r="15" fill="#E5092A"/><path d="M7 7.5 25.5 11 18 25 7 7.5zm0 0 7.5 8.2L25.5 11M14.5 15.7 18 25" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round"/></svg>
    <svg className="vip-plans__crypto-logo" viewBox="0 0 32 32" role="img" aria-label="Bitcoin"><circle cx="16" cy="16" r="15" fill="#F7931A"/><path fill="#fff" d="M19.9 14.8c1.7-.8 2.4-2 2-3.7-.5-2-2.2-2.8-4.8-3V5h-2v3h-1.5V5h-2v3H8.8v2.3h1.5v11.4H8.8V24h2.8v3h2v-3h1.5v3h2v-3.1c3.4-.3 5.3-1.6 5.5-4.1.2-2.2-.8-3.5-2.7-4.1zM13 10.9h3.4c1.7 0 2.5.6 2.5 1.8s-.9 1.8-2.5 1.8H13v-3.6zm3.8 10H13v-4.1h3.8c1.9 0 2.8.7 2.8 2s-.9 2.1-2.8 2.1z"/></svg>
    <svg className="vip-plans__crypto-logo" viewBox="0 0 32 32" role="img" aria-label="Solana"><circle cx="16" cy="16" r="15" fill="#17151F"/><path d="M7 10h18l-3 3H4l3-3zm3 5h18l-3 3H7l3-3zm-3 5h18l-3 3H4l3-3z" fill="url(#vip-solana-gradient)"/><defs><linearGradient id="vip-solana-gradient" x1="4" y1="10" x2="27" y2="23" gradientUnits="userSpaceOnUse"><stop stopColor="#80F5C5"/><stop offset="1" stopColor="#9945FF"/></linearGradient></defs></svg>
    <svg className="vip-plans__crypto-logo" viewBox="0 0 32 32" role="img" aria-label="Dogecoin"><circle cx="16" cy="16" r="15" fill="#C2A633"/><path d="M11 7h5.2c5.2 0 8.1 3.2 8.1 9s-2.9 9-8.1 9H11v-7H8v-3h3V7zm4 4v10h1.2c2.7 0 4.1-1.6 4.1-5s-1.4-5-4.1-5H15z" fill="#fff"/></svg>
  </span>
}

export default function VipPlans({ lang, onStartTrial, onStartPaid }: Props) {
  const t = COPY[lang]
  return (
    <section className="vip-plans vipx-shell" aria-labelledby="vip-plans-title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="vip-plans__hero">
        <div className="vip-plans__hero-copy">
          <span className="vipx-eyebrow"><i />{t.eyebrow}</span>
          <h1 id="vip-plans-title">{t.title}</h1>
          <p className="vip-plans__subtitle">{t.subtitle}</p>
          <div className="vip-plans__trust">
            <span><CheckIcon />{t.trust1}</span>
            <span><CheckIcon />{t.trust2}</span>
            <span><CheckIcon />{t.trust3}</span>
          </div>
        </div>
        <div className="vip-plans__emblem" aria-hidden="true">
          <div className="vip-plans__emblem-ring"><span>VIP</span><strong>✦</strong></div>
          <small>BTTSPREDICT</small>
        </div>
      </div>

      <div className="vip-plans__section-head">
        <div><span className="vipx-eyebrow"><i />{lang === 'fr' ? 'LES FORMULES' : lang === 'ar' ? 'الباقات' : 'MEMBERSHIP PLANS'}</span>
          <h2>{lang === 'fr' ? 'Choisis ton accès.' : lang === 'ar' ? 'اختر وصولك.' : 'Choose your access.'}</h2></div>
          <span className="vip-plans__billing">30 {lang === 'fr' ? 'jours par abonnement' : lang === 'ar' ? 'يومًا لكل اشتراك' : 'days per subscription'}</span>
      </div>

      <div className="vip-plans__grid">
        <article className="vip-plans__card vip-plans__card--trial">
          <div className="vip-plans__card-top"><span className="vip-plans__tag">{t.trial}</span><span className="vip-plans__plan-mark">01</span></div>
          <h3>{t.trialName}</h3>
          <div className="vip-plans__price">{t.trialPrice}<small>{t.trialDuration}</small></div>
          <p className="vip-plans__description">{t.trialBody}</p>
          <ul className="vip-plans__features"><li><CheckIcon />{t.access}</li><li><CheckIcon />{t.channel}</li></ul>
          <button type="button" className="vip-plans__button vip-plans__button--outline" onClick={onStartTrial}>{t.startTrial}</button>
        </article>

        <article className="vip-plans__card vip-plans__card--gold">
          <div className="vip-plans__card-top"><span className="vip-plans__tag">GOLD ACCESS</span><span className="vip-plans__plan-mark">02</span></div>
          <h3>{t.gold}</h3>
          <div className="vip-plans__price">$10<small>{t.month}</small></div>
          <p className="vip-plans__description">{t.goldBody}</p>
          <ul className="vip-plans__features"><li><CheckIcon />{t.access}</li><li><CheckIcon />{t.channel}</li><li><CheckIcon />{t.validation}</li></ul>
          <div className="vip-plans__payment"><strong>{t.paymentLabel}</strong><span>{t.assets}</span></div>
          <button type="button" className="vip-plans__button" onClick={() => onStartPaid('gold')}><span>{t.chooseGold}</span><CryptoPaymentMarks /></button>
        </article>

        <article className="vip-plans__card vip-plans__card--diamond">
          <div className="vip-plans__popular">{t.popular}</div>
          <div className="vip-plans__card-top"><span className="vip-plans__tag">DIAMOND ACCESS</span><span className="vip-plans__plan-mark">03</span></div>
          <h3>{t.diamond}</h3>
          <div className="vip-plans__price">$30<small>{t.month}</small></div>
          <p className="vip-plans__description">{t.diamondBody}</p>
          <ul className="vip-plans__features"><li><CheckIcon />{t.access}</li><li><CheckIcon />{t.channel}</li><li><CheckIcon />{t.validation}</li></ul>
          <div className="vip-plans__payment"><strong>{t.paymentLabel}</strong><span>{t.assets}</span></div>
          <button type="button" className="vip-plans__button" onClick={() => onStartPaid('diamond')}><span>{t.chooseDiamond}</span><CryptoPaymentMarks /></button>
        </article>
      </div>

      <section className="vip-plans__how" aria-labelledby="vip-plans-how">
        <div className="vip-plans__how-heading"><span className="vipx-eyebrow"><i />{lang === 'fr' ? 'COMMENT ÇA MARCHE' : lang === 'ar' ? 'كيف يعمل' : 'HOW IT WORKS'}</span><h2 id="vip-plans-how">{t.howTitle}</h2></div>
        <div className="vip-plans__steps">
          {[{n:'01',title:t.how1Title,body:t.how1Body},{n:'02',title:t.how2Title,body:t.how2Body},{n:'03',title:t.how3Title,body:t.how3Body}].map(step => <article key={step.n}><span>{step.n}</span><div><strong>{step.title}</strong><p>{step.body}</p></div></article>)}
        </div>
      </section>

      <div className="vip-plans__disclaimer"><span aria-hidden="true">ⓘ</span><p>{t.note}<br /><strong>{t.risk}</strong></p></div>

      <style jsx>{`
        .vip-plans{padding-top:30px;padding-bottom:34px;color:#f4f1e9}
        .vip-plans__hero{position:relative;display:flex;align-items:center;justify-content:space-between;gap:28px;min-height:230px;padding:34px 38px;border:1px solid rgba(226,190,105,.2);border-radius:25px;overflow:hidden;background:radial-gradient(ellipse at 78% 45%,rgba(210,171,83,.16),transparent 38%),linear-gradient(125deg,#14131a 0%,#0d0d12 58%,#17140e 100%);box-shadow:0 22px 60px rgba(0,0,0,.26)}
        .vip-plans__hero:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.025) 50%,transparent 65%)}
        .vip-plans__hero-copy{position:relative;z-index:1;max-width:670px}
        .vip-plans__hero h1{margin:16px 0 10px;font-size:clamp(2rem,5vw,3.6rem);font-weight:850;line-height:1.04;letter-spacing:-.055em;background:linear-gradient(110deg,#fff 20%,#f2d891 82%);background-clip:text;-webkit-background-clip:text;color:transparent}
        .vip-plans__subtitle{margin:0;color:#b9b5aa;font-size:clamp(.9rem,1.6vw,1.05rem);line-height:1.6}
        .vip-plans__trust{display:flex;flex-wrap:wrap;gap:9px 18px;margin-top:22px}
        .vip-plans__trust span{display:inline-flex;align-items:center;gap:7px;color:#d2c9b4;font-size:.76rem;font-weight:650}
        .vip-plans__trust :global(svg){width:16px;height:16px;color:#d9b65d}
        .vip-plans__emblem{position:relative;z-index:1;flex:0 0 190px;display:grid;justify-items:center;gap:10px;color:#d8b45b}
        .vip-plans__emblem-ring{width:142px;height:142px;border-radius:50%;display:grid;place-items:center;position:relative;border:1px solid rgba(226,190,105,.55);box-shadow:0 0 0 10px rgba(226,190,105,.035),0 0 60px rgba(226,190,105,.12),inset 0 0 35px rgba(226,190,105,.08);background:radial-gradient(circle,#282115,#100f12 68%)}
        .vip-plans__emblem-ring:before,.vip-plans__emblem-ring:after{content:'';position:absolute;inset:9px;border:1px solid rgba(226,190,105,.18);border-radius:50%}
        .vip-plans__emblem-ring:after{inset:18px;border-style:dashed;opacity:.55}
        .vip-plans__emblem-ring span{font-size:2rem;font-weight:900;letter-spacing:.12em}
        .vip-plans__emblem-ring strong{position:absolute;top:19px;right:34px;font-size:1.15rem}
        .vip-plans__emblem small{font-size:.62rem;font-weight:800;letter-spacing:.24em}
        .vip-plans__section-head{display:flex;align-items:end;justify-content:space-between;gap:18px;margin:38px 0 18px}
        .vip-plans__section-head h2,.vip-plans__how h2{margin:9px 0 0;font-size:clamp(1.4rem,3vw,2rem);font-weight:800;letter-spacing:-.04em}
        .vip-plans__billing{color:#928d81;font-size:.76rem}
        .vip-plans__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;align-items:stretch}
        .vip-plans__card{position:relative;min-width:0;display:flex;flex-direction:column;padding:23px;border-radius:20px;border:1px solid rgba(255,255,255,.09);background:linear-gradient(160deg,#17171e,#101015 78%);box-shadow:0 16px 42px rgba(0,0,0,.2);overflow:hidden}
        .vip-plans__card--trial{border-color:rgba(226,190,105,.24)}
        .vip-plans__card--gold{border-color:rgba(226,190,105,.42);background:radial-gradient(ellipse at 90% 0%,rgba(215,180,91,.12),transparent 42%),linear-gradient(160deg,#1a1918,#101015 78%)}
        .vip-plans__card--diamond{border-color:rgba(196,177,244,.3);background:radial-gradient(ellipse at 90% 0%,rgba(151,126,215,.16),transparent 42%),linear-gradient(160deg,#191722,#101015 78%)}
        .vip-plans__popular{position:absolute;top:0;right:0;padding:7px 13px;border-radius:0 0 0 12px;background:linear-gradient(110deg,#e7d5a3,#b99449);color:#19140a;font-size:.58rem;font-weight:900;letter-spacing:.1em}
        .vip-plans__card-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .vip-plans__tag{font-size:.62rem;font-weight:850;letter-spacing:.16em;color:#d8b45b}
        .vip-plans__plan-mark{font-size:.72rem;font-weight:800;color:#6f6b63}
        .vip-plans__card h3{margin:21px 0 8px;font-size:1.15rem;font-weight:800;letter-spacing:-.02em}
        .vip-plans__price{display:flex;align-items:baseline;gap:7px;font-size:2.65rem;font-weight:900;letter-spacing:-.07em;color:#f5e5bc}
        .vip-plans__price small{font-size:.72rem;font-weight:550;letter-spacing:0;color:#a7a196}
        .vip-plans__description{min-height:44px;margin:8px 0 15px;color:#a8a49b;font-size:.81rem;line-height:1.55}
        .vip-plans__features{list-style:none;display:grid;gap:10px;margin:0;padding:15px 0;border-top:1px solid rgba(255,255,255,.07)}
        .vip-plans__features li{display:flex;align-items:flex-start;gap:8px;color:#d2cec4;font-size:.75rem;line-height:1.45}
        .vip-plans__features :global(svg){width:15px;height:15px;flex:0 0 15px;color:#d8b45b}
        .vip-plans__payment{display:grid;gap:6px;margin-top:auto;padding:13px 0 12px;border-top:1px solid rgba(255,255,255,.07)}
        .vip-plans__payment strong{font-size:.7rem;color:#e7d5a3}
        .vip-plans__payment span{font-size:.67rem;line-height:1.5;color:#928d81;overflow-wrap:anywhere}
        .vip-plans__button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;margin-top:12px;padding:13px 15px;border:0;border-radius:11px;background:linear-gradient(115deg,#ead8a6,#bd994d);color:#17130b;font-size:.78rem;font-weight:850;cursor:pointer;transition:transform .18s,filter .18s}
        .vip-plans__button:hover{transform:translateY(-2px);filter:brightness(1.07)}
        .vip-plans__button>span:first-child{min-width:0}.vip-plans__crypto-marks{display:flex;align-items:center;gap:4px;flex:0 0 auto}.vip-plans__crypto-logo{display:block;width:23px;height:23px;flex:0 0 23px;border-radius:50%;filter:drop-shadow(0 1px 2px rgba(0,0,0,.28))}
        .vip-plans__button--outline{border:1px solid rgba(226,190,105,.45);background:rgba(226,190,105,.07);color:#e7d5a3}
        .vip-plans__how{display:grid;grid-template-columns:.7fr 1.3fr;gap:28px;align-items:center;margin-top:42px;padding:24px;border:1px solid rgba(255,255,255,.08);border-radius:20px;background:rgba(255,255,255,.025)}
        .vip-plans__steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
        .vip-plans__steps article{display:flex;gap:10px;align-items:flex-start}
        .vip-plans__steps article>span{display:grid;place-items:center;flex:0 0 31px;height:31px;border:1px solid rgba(226,190,105,.35);border-radius:9px;color:#d8b45b;font-size:.65rem;font-weight:850}
        .vip-plans__steps strong{display:block;font-size:.75rem;color:#eee8d9}
        .vip-plans__steps p{margin:5px 0 0;color:#928d81;font-size:.68rem;line-height:1.5}
        .vip-plans__disclaimer{display:flex;gap:11px;align-items:flex-start;margin-top:18px;padding:14px 16px;border:1px solid rgba(255,255,255,.07);border-radius:13px;background:rgba(255,255,255,.02);color:#9d988e}
        .vip-plans__disclaimer>span{color:#d8b45b;font-size:1rem}
        .vip-plans__disclaimer p{margin:0;font-size:.69rem;line-height:1.6}
        .vip-plans__disclaimer strong{color:#c3bba9;font-weight:650}
        @media(max-width:850px){.vip-plans__hero{padding:28px}.vip-plans__emblem{flex-basis:145px}.vip-plans__emblem-ring{width:120px;height:120px}.vip-plans__grid{gap:9px}.vip-plans__card{padding:16px}.vip-plans__price{font-size:2.15rem}.vip-plans__how{grid-template-columns:1fr;gap:18px}}
        @media(max-width:620px){.vip-plans{padding-top:15px;padding-bottom:24px}.vip-plans__hero{min-height:0;padding:23px 18px;border-radius:19px}.vip-plans__hero h1{font-size:2rem;margin:13px 0 8px}.vip-plans__subtitle{font-size:.82rem}.vip-plans__emblem{flex-basis:86px}.vip-plans__emblem-ring{width:78px;height:78px;box-shadow:0 0 0 5px rgba(226,190,105,.035),0 0 28px rgba(226,190,105,.1)}.vip-plans__emblem-ring:before{inset:5px}.vip-plans__emblem-ring:after{inset:10px}.vip-plans__emblem-ring span{font-size:1.1rem}.vip-plans__emblem-ring strong{top:8px;right:19px;font-size:.7rem}.vip-plans__emblem small{font-size:.42rem;letter-spacing:.12em}.vip-plans__trust{gap:7px 10px;margin-top:15px}.vip-plans__trust span{font-size:.62rem}.vip-plans__trust :global(svg){width:13px;height:13px}.vip-plans__section-head{margin:25px 0 13px;align-items:flex-end}.vip-plans__section-head h2{font-size:1.35rem}.vip-plans__billing{font-size:.58rem;text-align:end}.vip-plans__grid{grid-template-columns:1fr;gap:11px}.vip-plans__card{padding:17px;border-radius:16px}.vip-plans__card h3{margin:14px 0 6px;font-size:1.05rem}.vip-plans__price{font-size:2.3rem}.vip-plans__description{min-height:0;margin:6px 0 12px;font-size:.76rem}.vip-plans__features{gap:8px;padding:12px 0}.vip-plans__features li{font-size:.72rem}.vip-plans__payment{padding:10px 0}.vip-plans__button{padding:12px 14px}.vip-plans__how{margin-top:24px;padding:17px;border-radius:16px}.vip-plans__how h2{font-size:1.35rem}.vip-plans__steps{grid-template-columns:1fr;gap:14px}.vip-plans__steps strong{font-size:.76rem}.vip-plans__steps p{font-size:.7rem}.vip-plans__disclaimer{padding:12px;margin-top:12px}.vip-plans__disclaimer p{font-size:.65rem}}
        @media(prefers-reduced-motion:reduce){.vip-plans__button{transition:none}.vip-plans__button:hover{transform:none}}
      `}</style>
    </section>
  )
}
