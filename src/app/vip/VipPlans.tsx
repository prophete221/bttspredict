'use client'

// Présentation premium responsive issue de la référence visuelle; les actions restent reliées aux parcours réels.

import type { Locale } from '@/lib/i18n'
import { CryptoLogo } from './CryptoLogos'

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
    trialName: 'Accès découverte',
    trialPrice: '0 $',
    trialDuration: '72 heures',
    trialBody: 'Accès VIP pendant 72 heures. Le parcours bookmaker nécessite un dépôt de 3 $ auprès du bookmaker.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: '/ 30 jours',
    goldBody: 'Un accès VIP de 30 jours.',
    diamondBody: 'Un accès VIP de 30 jours.',
    popular: 'CHOIX PREMIUM',
    startTrial: 'Activer l’accès découverte',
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
    how1Body: 'Accès découverte de 72 h avec dépôt bookmaker de 3 $, ou abonnement de 30 jours.',
    how2Title: 'Choisis ton canal',
    how2Body: 'Indique ton compte Telegram ou ton numéro WhatsApp.',
    how3Title: 'Finalise le paiement',
    how3Body: 'Pour Gold et Diamond+, sélectionne une cryptomonnaie et suis les instructions.',
    note: 'L’accès découverte de 72 heures suit le parcours bookmaker et nécessite un dépôt de 3 $ auprès du bookmaker, pas auprès de BTTSPredict. Gold et Diamond+ se règlent séparément en crypto. L’accès payant est activé uniquement après vérification du paiement.',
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
    trialName: 'Discovery access',
    trialPrice: '$0',
    trialDuration: '72 hours',
    trialBody: 'VIP access for 72 hours. The bookmaker route requires a $3 deposit with the bookmaker.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: '/ 30 days',
    goldBody: 'VIP access for 30 days.',
    diamondBody: 'VIP access for 30 days.',
    popular: 'PREMIUM CHOICE',
    startTrial: 'Activate discovery access',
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
    how1Body: '72-hour discovery access with a $3 bookmaker deposit, or a 30-day subscription.',
    how2Title: 'Choose your channel',
    how2Body: 'Enter your Telegram username or WhatsApp number.',
    how3Title: 'Complete payment',
    how3Body: 'For Gold and Diamond+, select a cryptocurrency and follow the instructions.',
    note: 'The 72-hour discovery access follows the bookmaker route and requires a $3 deposit with the bookmaker, not BTTSPredict. Gold and Diamond+ are paid separately in crypto and activated only after payment verification.',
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
    trialName: 'وصول تجريبي',
    trialPrice: '0 $',
    trialDuration: '72 ساعة',
    trialBody: 'وصول VIP لمدة 72 ساعة. يتطلب مسار شركة المراهنات إيداع 3 دولارات لدى الشركة.',
    gold: 'VIP Gold',
    diamond: 'VIP Diamond+',
    month: '/ 30 يومًا',
    goldBody: 'وصول VIP لمدة 30 يومًا.',
    diamondBody: 'وصول VIP لمدة 30 يومًا.',
    popular: 'الخيار المميز',
    startTrial: 'تفعيل الوصول التجريبي',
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
    how1Body: 'وصول تجريبي لمدة 72 ساعة مع إيداع 3 دولارات لدى شركة المراهنات، أو اشتراك لمدة 30 يومًا.',
    how2Title: 'اختر وسيلة الاستلام',
    how2Body: 'أدخل اسم المستخدم في تيليجرام أو رقم واتساب.',
    how3Title: 'أكمل الدفع',
    how3Body: 'في Gold وDiamond+ اختر العملة الرقمية واتبع التعليمات.',
    note: 'يتم الوصول التجريبي لمدة 72 ساعة عبر مسار شركة المراهنات، ويتطلب إيداع 3 دولارات لديها وليس لدى BTTSPredict. يتم دفع Gold وDiamond+ بشكل منفصل ولا يتم التفعيل إلا بعد التحقق من الدفع.',
    risk: '18+ · المراهنات تنطوي على مخاطر. لا توجد أرباح مضمونة.',
  },
} satisfies Record<Locale, Record<string, string>>

function CheckIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function CryptoPaymentMarks() {
  // Logos officiels vectoriels partagés (même composant que le checkout) :
  // rendu identique sur les deux écrans d'achat.
  return <span className="vip-plans__crypto-marks" aria-hidden="true">
    <CryptoLogo asset="USDT_TRC20" size={22} className="vip-plans__crypto-logo" />
    <CryptoLogo asset="TRX" size={22} className="vip-plans__crypto-logo" />
    <CryptoLogo asset="BTC" size={22} className="vip-plans__crypto-logo" />
    <CryptoLogo asset="SOL" size={22} className="vip-plans__crypto-logo" />
    <CryptoLogo asset="DOGE" size={22} className="vip-plans__crypto-logo" />
  </span>
}

export default function VipPlans({ lang, onStartTrial, onStartPaid }: Props) {
  const t = COPY[lang]
  return (
    <section className="vip-plans vipx-shell" aria-labelledby="vip-plans-title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <section className="vip-plans__hero">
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

        <div className="vip-plans__hero-actions">
          <a className="vip-plans__hero-action vip-plans__hero-action--primary" href="#vip-plans-offers">{lang === 'fr' ? 'Voir les formules' : lang === 'ar' ? 'عرض الباقات' : 'View plans'}</a>
          <a className="vip-plans__hero-action vip-plans__hero-action--secondary" href="#historique-vip">{lang === 'fr' ? 'Historique VIP' : lang === 'ar' ? 'سجل VIP' : 'VIP history'}</a>
        </div>
      </section>

      <div className="vip-plans__section-head" id="vip-plans-offers">
        <div><span className="vipx-eyebrow"><i />{lang === 'fr' ? 'LES FORMULES' : lang === 'ar' ? 'الباقات' : 'MEMBERSHIP PLANS'}</span>
          <h2>{lang === 'fr' ? 'Choisis ton accès.' : lang === 'ar' ? 'اختر وصولك.' : 'Choose your access.'}</h2></div>
          <span className="vip-plans__billing">30 {lang === 'fr' ? 'jours par abonnement' : lang === 'ar' ? 'يومًا لكل اشتراك' : 'days per subscription'}</span>
      </div>

      <div className="vip-plans__grid">
        <article data-site-card="vip" className="vip-plans__card vip-plans__card--trial">
          <div className="vip-plans__card-top"><span className="vip-plans__tag">{t.trial}</span><span className="vip-plans__plan-mark">01</span></div>
          <h3>{t.trialName}</h3>
          <div className="vip-plans__price">{t.trialPrice}<small>{t.trialDuration}</small></div>
          <p className="vip-plans__description">{t.trialBody}</p>
          <ul className="vip-plans__features"><li><CheckIcon />{t.access}</li><li><CheckIcon />{t.channel}</li></ul>
          <button type="button" className="vip-plans__button vip-plans__button--outline" onClick={onStartTrial}>{t.startTrial}</button>
        </article>

        <article data-site-card="vip" className="vip-plans__card vip-plans__card--gold">
          <div className="vip-plans__card-top"><span className="vip-plans__tag">GOLD ACCESS</span><span className="vip-plans__plan-mark">02</span></div>
          <h3>{t.gold}</h3>
          <div className="vip-plans__price">$10<small>{t.month}</small></div>
          <p className="vip-plans__description">{t.goldBody}</p>
          <ul className="vip-plans__features"><li><CheckIcon />{t.access}</li><li><CheckIcon />{t.channel}</li><li><CheckIcon />{t.validation}</li></ul>
          <div className="vip-plans__payment"><strong>{t.paymentLabel}</strong><span>{t.assets}</span></div>
          <button type="button" className="vip-plans__button" onClick={() => onStartPaid('gold')}><span>{t.chooseGold}</span><CryptoPaymentMarks /></button>
        </article>

        <article data-site-card="vip" className="vip-plans__card vip-plans__card--diamond">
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

      <section data-site-card="true" className="vip-plans__how" aria-labelledby="vip-plans-how">
        <div className="vip-plans__how-heading"><span className="vipx-eyebrow"><i />{lang === 'fr' ? 'COMMENT ÇA MARCHE' : lang === 'ar' ? 'كيف يعمل' : 'HOW IT WORKS'}</span><h2 id="vip-plans-how">{t.howTitle}</h2></div>
        <div className="vip-plans__steps">
          {[{n:'01',title:t.how1Title,body:t.how1Body},{n:'02',title:t.how2Title,body:t.how2Body},{n:'03',title:t.how3Title,body:t.how3Body}].map(step => <article key={step.n}><span>{step.n}</span><div><strong>{step.title}</strong><p>{step.body}</p></div></article>)}
        </div>
      </section>

      <div data-site-card="sub" className="vip-plans__disclaimer"><span aria-hidden="true">ⓘ</span><p>{t.note}<br /><strong>{t.risk}</strong></p></div>

      <style jsx>{`
        .vip-plans{padding-top:30px;padding-bottom:34px;color:var(--at-text-1)}
        .vip-plans__hero{position:relative;display:flex;align-items:center;justify-content:space-between;gap:28px;min-height:230px;padding:34px 38px;border:1px solid var(--at-lav-line);border-radius:var(--at-r-lg);overflow:hidden;background:linear-gradient(90deg,rgba(7,12,19,.97) 0%,rgba(7,12,19,.86) 48%,rgba(7,12,19,.48) 100%),url('/images/vip-stadium-hero.jpg') center right/cover no-repeat,var(--site-card-surface);box-shadow:0 22px 60px rgba(0,0,0,.26)}
        .vip-plans__hero:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.025) 50%,transparent 65%)}
        .vip-plans__hero-copy{position:relative;z-index:1;max-width:670px}
        .vip-plans__hero h1{margin:16px 0 10px;font-size:clamp(2rem,5vw,3.6rem);font-weight:850;line-height:1.04;letter-spacing:-.055em;background:linear-gradient(110deg,var(--at-text-1) 20%,var(--at-lav-bright) 82%);background-clip:text;-webkit-background-clip:text;color:transparent}
        .vip-plans__subtitle{margin:0;color:var(--at-text-2);font-size:clamp(.9rem,1.6vw,1.05rem);line-height:1.6}
        .vip-plans__trust{display:flex;flex-wrap:wrap;gap:9px 18px;margin-top:22px}
        .vip-plans__trust span{display:inline-flex;align-items:center;gap:7px;color:var(--at-text-2);font-size:.76rem;font-weight:650}
        .vip-plans__trust :global(svg){width:16px;height:16px;color:var(--at-lav-bright)}
        .vip-plans__emblem{position:relative;z-index:1;flex:0 0 190px;display:grid;justify-items:center;gap:10px;color:var(--at-lav-bright)}
        .vip-plans__emblem-ring{width:142px;height:142px;border-radius:50%;display:grid;place-items:center;position:relative;border:1px solid var(--at-lav-line);box-shadow:0 0 0 8px var(--at-lav-soft),inset 0 1px 0 rgba(255,255,255,.05);background:radial-gradient(circle,var(--at-surface-2),var(--at-bg) 68%)}
        .vip-plans__emblem-ring:before,.vip-plans__emblem-ring:after{content:'';position:absolute;inset:9px;border:1px solid var(--at-lav-line);border-radius:50%}
        .vip-plans__emblem-ring:after{inset:18px;border-style:dashed;opacity:.55}
        .vip-plans__emblem small{font-size:.62rem;font-weight:800;letter-spacing:.24em}
        .vip-plans__section-head{display:flex;align-items:end;justify-content:space-between;gap:18px;margin:38px 0 18px}
        .vip-plans__section-head h2,.vip-plans__how h2{margin:9px 0 0;font-size:clamp(1.4rem,3vw,2rem);font-weight:800;letter-spacing:-.04em}
        .vip-plans__billing{color:var(--at-text-3);font-size:.76rem}
        .vip-plans__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;align-items:stretch}
        .vip-plans__card{position:relative;min-width:0;display:flex;flex-direction:column;padding:23px;border-radius:var(--site-card-radius);border:1px solid var(--at-line);background:var(--site-card-surface);box-shadow:var(--site-card-shadow);overflow:hidden}
        .vip-plans__card--trial{border-color:color-mix(in srgb,var(--at-lav) 24%,transparent)}
        .vip-plans__card--gold{border-color:var(--at-lav-line);background:radial-gradient(ellipse at 90% 0%,color-mix(in srgb,var(--at-lav) 14%,transparent),transparent 42%),linear-gradient(160deg,var(--at-surface-2),var(--at-surface-1) 78%)}
        .vip-plans__card--diamond{border-color:var(--at-lav-line);background:radial-gradient(ellipse at 90% 0%,rgba(151,126,215,.16),transparent 42%),linear-gradient(160deg,var(--at-surface-2),var(--at-surface-1) 78%)}
        .vip-plans__card{background:var(--site-card-surface)!important;border-radius:var(--site-card-radius)!important;box-shadow:var(--site-card-shadow)!important}
        .vip-plans__card--trial{border-color:var(--at-line)!important}
        .vip-plans__card--gold,.vip-plans__card--diamond{border-color:var(--at-lav-line)!important}
        .vip-plans__how,.vip-plans__disclaimer{background:var(--site-card-surface)!important;border:1px solid var(--at-line)!important;border-radius:var(--site-card-radius)!important;box-shadow:var(--site-card-shadow)!important}
        .vip-plans__popular{position:absolute;top:0;inset-inline-end:0;padding:7px 13px;border-radius:0 0 0 12px;background:linear-gradient(110deg,var(--at-lav-bright),var(--at-lav));color:var(--at-bg);font-size:.58rem;font-weight:900;letter-spacing:.1em}
        .vip-plans__card-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .vip-plans__tag{font-size:.62rem;font-weight:850;letter-spacing:.16em;color:var(--at-lav-bright)}
        .vip-plans__plan-mark{font-size:.72rem;font-weight:800;color:var(--at-text-3)}
        .vip-plans__card h3{margin:21px 0 8px;font-size:1.15rem;font-weight:800;letter-spacing:-.02em}
        .vip-plans__price{display:flex;align-items:baseline;gap:7px;font-size:2.65rem;font-weight:900;letter-spacing:-.07em;color:var(--at-text-1)}
        .vip-plans__price small{font-size:.72rem;font-weight:550;letter-spacing:0;color:var(--at-text-2)}
        .vip-plans__description{min-height:44px;margin:8px 0 15px;color:var(--at-text-2);font-size:.81rem;line-height:1.55}
        .vip-plans__features{list-style:none;display:grid;gap:10px;margin:0;padding:15px 0;border-top:1px solid rgba(255,255,255,.07)}
        .vip-plans__features li{display:flex;align-items:flex-start;gap:8px;color:var(--at-text-2);font-size:.75rem;line-height:1.45}
        .vip-plans__features :global(svg){width:15px;height:15px;flex:0 0 15px;color:var(--at-lav-bright)}
        .vip-plans__payment{display:grid;gap:6px;margin-top:auto;padding:13px 0 12px;border-top:1px solid rgba(255,255,255,.07)}
        .vip-plans__payment strong{font-size:.7rem;color:var(--at-lav-bright)}
        .vip-plans__payment span{font-size:.67rem;line-height:1.5;color:var(--at-text-3);overflow-wrap:anywhere}
        .vip-plans__button{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;width:100%;margin-top:12px;padding:13px 15px;border:1px solid var(--at-lav-line);border-radius:11px;background:linear-gradient(115deg,var(--at-lav-bright),var(--at-lav));color:var(--at-bg);font-size:.78rem;font-weight:850;cursor:pointer;transition:transform .18s,filter .18s}
        .vip-plans__button:hover{transform:none;filter:brightness(1.06)}
        .vip-plans__button--outline{border:1px solid var(--at-lav-line);background:var(--at-lav-soft);color:var(--at-lav-bright)}
        .vip-plans__how{display:grid;grid-template-columns:.7fr 1.3fr;gap:28px;align-items:center;margin-top:42px;padding:24px;border:1px solid rgba(255,255,255,.08);border-radius:20px;background:rgba(255,255,255,.025)}
        .vip-plans__steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
        .vip-plans__steps article{display:flex;gap:10px;align-items:flex-start}
        .vip-plans__steps article>span{display:grid;place-items:center;flex:0 0 31px;height:31px;border:1px solid var(--at-lav-line);border-radius:9px;color:var(--at-lav-bright);font-size:.65rem;font-weight:850}
        .vip-plans__steps strong{display:block;font-size:.75rem;color:var(--at-text-1)}
        .vip-plans__steps p{margin:5px 0 0;color:var(--at-text-3);font-size:.68rem;line-height:1.5}
        .vip-plans__disclaimer{display:flex;gap:11px;align-items:flex-start;margin-top:18px;padding:14px 16px;border:1px solid rgba(255,255,255,.07);border-radius:13px;background:rgba(255,255,255,.02);color:var(--at-text-3)}
        .vip-plans__disclaimer>span{color:var(--at-pending);font-size:1rem}
        .vip-plans__disclaimer p{margin:0;font-size:.69rem;line-height:1.6}
        .vip-plans__disclaimer strong{color:var(--at-text-2);font-weight:650}
        @media(max-width:850px){.vip-plans__hero{padding:28px}.vip-plans__emblem{flex-basis:145px}.vip-plans__emblem-ring{width:120px;height:120px}.vip-plans__grid{gap:9px}.vip-plans__card{padding:16px}.vip-plans__price{font-size:2.15rem}.vip-plans__how{grid-template-columns:1fr;gap:18px}}
        @media(max-width:620px){.vip-plans{padding-top:15px;padding-bottom:24px}.vip-plans__hero{min-height:0;padding:23px 18px;border-radius:var(--at-r-lg)}.vip-plans__hero h1{font-size:2rem;margin:13px 0 8px}.vip-plans__subtitle{font-size:.82rem}.vip-plans__emblem{flex-basis:86px}.vip-plans__emblem-ring{width:78px;height:78px;box-shadow:0 0 0 5px var(--at-lav-soft),inset 0 1px 0 rgba(255,255,255,.05)}.vip-plans__emblem-ring:before{inset:5px}.vip-plans__emblem-ring:after{inset:10px}.vip-plans__emblem small{font-size:.42rem;letter-spacing:.12em}.vip-plans__trust{gap:7px 10px;margin-top:15px}.vip-plans__trust span{font-size:.62rem}.vip-plans__trust :global(svg){width:13px;height:13px}.vip-plans__section-head{margin:25px 0 13px;align-items:flex-end}.vip-plans__section-head h2{font-size:1.35rem}.vip-plans__billing{font-size:.58rem;text-align:end}.vip-plans__grid{grid-template-columns:1fr;gap:11px}.vip-plans__card{padding:17px;border-radius:var(--site-card-radius)}.vip-plans__card h3{margin:14px 0 6px;font-size:1.05rem}.vip-plans__price{font-size:2.3rem}.vip-plans__description{min-height:0;margin:6px 0 12px;font-size:.76rem}.vip-plans__features{gap:8px;padding:12px 0}.vip-plans__features li{font-size:.72rem}.vip-plans__payment{padding:10px 0}.vip-plans__button{padding:12px 14px}.vip-plans__how{margin-top:24px;padding:17px;border-radius:var(--site-card-radius)}.vip-plans__how h2{font-size:1.35rem}.vip-plans__steps{grid-template-columns:1fr;gap:14px}.vip-plans__steps strong{font-size:.76rem}.vip-plans__steps p{font-size:.7rem}.vip-plans__disclaimer{padding:12px;margin-top:12px}.vip-plans__disclaimer p{font-size:.65rem}}
        /* Mobile hero: the former emblem selector no longer matches the trophy artwork. */
        @media(max-width:620px){
          .vip-plans__hero{display:grid;grid-template-columns:minmax(0,1fr) 96px;align-items:center;gap:5px;padding:19px 14px}
          .vip-plans__hero-copy{min-width:0}
          .vip-plans__hero h1{font-size:clamp(1.45rem,7vw,2rem);line-height:1.08;overflow-wrap:anywhere;letter-spacing:-.04em}
          .vip-plans__subtitle{font-size:.78rem;line-height:1.45}
          
          .vip-plans__trust{gap:7px 9px;margin-top:14px}
          .vip-plans__trust span{font-size:.62rem}
        }
        @media(max-width:360px){
          .vip-plans__hero{grid-template-columns:minmax(0,1fr) 78px;padding:17px 12px;gap:3px}
          
          .vip-plans__hero h1{font-size:1.42rem}
        }
        @media(prefers-reduced-motion:reduce){.vip-plans__button{transition:none}.vip-plans__button:hover{transform:none}}
      

        /* VIP storefront refresh: product-first hierarchy, graphite + sapphire, no editorial/blog layout. */
        .vip-plans{padding-top:24px;padding-bottom:26px}
        /* VIP Hero sans Motion : priorité au texte et aux accès aux formules. */
        .vip-plans__hero{position:relative;display:block;min-height:0;padding:clamp(30px,4.5vw,52px);border:1px solid rgba(111,163,230,.24);border-radius:22px;overflow:hidden;background:linear-gradient(90deg,rgba(5,11,19,.97) 0%,rgba(7,15,25,.91) 58%,rgba(8,19,32,.72) 100%),url('/images/vip-stadium-hero.jpg') center right/cover no-repeat,#080D15;box-shadow:0 18px 48px rgba(0,0,0,.34)}
        .vip-plans__hero:after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 88% 20%,rgba(67,143,234,.14),transparent 42%)}
        .vip-plans__hero-copy{position:relative;z-index:1;width:100%;max-width:780px}
        .vip-plans__hero h1{background:none;color:#F5F8FC;-webkit-text-fill-color:#F5F8FC;letter-spacing:-.045em;font-size:clamp(2.1rem,5vw,3.65rem);line-height:1.04;margin:14px 0 12px}
        .vip-plans__subtitle{color:#C0CCDA;max-width:650px;font-size:clamp(.92rem,1.5vw,1.08rem);line-height:1.6}
        .vip-plans__hero-actions{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
        .vip-plans__hero-action{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 19px;border-radius:11px;font-size:.82rem;font-weight:800;letter-spacing:.01em;text-decoration:none;transition:background .18s ease,border-color .18s ease,transform .18s ease}
        .vip-plans__hero-action--primary{background:linear-gradient(135deg,#438FEA,#2563C9);border:1px solid #75B3F5;color:#fff;box-shadow:0 8px 22px rgba(37,99,201,.22)}
        .vip-plans__hero-action--primary:hover{background:linear-gradient(135deg,#5AA4FA,#3478D8);transform:translateY(-1px)}
        .vip-plans__hero-action--secondary{background:rgba(255,255,255,.045);border:1px solid #53657A;color:#DCE6F2}
        .vip-plans__hero-action--secondary:hover{background:rgba(255,255,255,.09);transform:translateY(-1px)}
        @media(prefers-reduced-motion:reduce){.vip-plans__hero-action{transition:none}.vip-plans__hero-action:hover{transform:none}}
        .vip-plans .vipx-eyebrow{color:#8BBDF5;letter-spacing:.16em}
        .vip-plans .vipx-eyebrow i{background:linear-gradient(90deg,#69A9F2,transparent)}
        .vip-plans__trust{gap:9px 16px;margin-top:18px}
        .vip-plans__trust span{color:#C2CDDA}
        .vip-plans__trust :global(svg){color:#78B4F4}
        .vip-plans__section-head{margin:30px 0 15px;align-items:end}
        .vip-plans__section-head h2{color:#F4F7FB;font-size:clamp(1.45rem,2.5vw,2rem)}
        .vip-plans__billing{color:#9BAABD}
        .vip-plans__grid{grid-template-columns:minmax(0,.82fr) minmax(0,1fr) minmax(0,1.12fr);gap:14px;align-items:stretch}
        .vip-plans__card{padding:22px;background:linear-gradient(155deg,#151E2A 0%,#0D141E 100%)!important;border:1px solid #2A394B!important;border-radius:17px!important;box-shadow:0 14px 34px rgba(0,0,0,.28)!important}
        .vip-plans__card--trial{background:linear-gradient(155deg,#121923 0%,#0B1119 100%)!important;border-color:#273342!important}
        .vip-plans__card--gold{background:linear-gradient(155deg,#172536 0%,#0C1521 100%)!important;border-color:#426184!important}
        .vip-plans__card--diamond{transform:translateY(-7px);background:radial-gradient(ellipse at 50% 0%,rgba(47,125,255,.2),transparent 54%),linear-gradient(155deg,#172B43 0%,#0A1421 72%)!important;border:1px solid #6EA8EC!important;box-shadow:0 18px 42px rgba(0,0,0,.4),0 0 0 1px rgba(93,158,235,.12)!important}
        .vip-plans__tag{color:#91BFF2;letter-spacing:.13em}
        .vip-plans__plan-mark{color:#74869B}
        .vip-plans__card h3{color:#F4F7FB;font-size:1.2rem}
        .vip-plans__price{color:#FFFFFF;font-size:2.8rem}
        .vip-plans__price small{color:#AAB8C9}
        .vip-plans__description{color:#B4C0CE}
        .vip-plans__features{border-top-color:rgba(183,204,229,.12)}
        .vip-plans__features li{color:#C1CCD9}
        .vip-plans__features :global(svg){color:#80B8F3}
        .vip-plans__payment{border-top-color:rgba(183,204,229,.12)}
        .vip-plans__payment strong{color:#9CC7F5}
        .vip-plans__payment span{color:#A6B5C7}
        .vip-plans__popular{background:linear-gradient(110deg,#8EC4FF,#4B91E2);color:#071321;border-radius:0 0 0 12px;font-size:.62rem;letter-spacing:.12em}
        .vip-plans__button{justify-content:center;min-height:48px;background:linear-gradient(135deg,#438FEA,#2563C9);border:1px solid #75B3F5;color:#FFFFFF;border-radius:11px;font-size:.8rem;box-shadow:0 7px 20px rgba(37,99,201,.2)}
        .vip-plans__button:hover{background:linear-gradient(135deg,#5AA4FA,#3478D8);filter:none}
        .vip-plans__button--outline{background:rgba(255,255,255,.035);border:1px solid #52647A;color:#D8E2EF;box-shadow:none}
        .vip-plans__button--outline:hover{background:rgba(255,255,255,.08)}
        .vip-plans__crypto-marks{filter:saturate(.92)}
        .vip-plans__how{grid-template-columns:.62fr 1.38fr;gap:22px;margin-top:24px;padding:18px 20px;background:#0D141E!important;border:1px solid #273648!important;border-radius:15px!important;box-shadow:none!important}
        .vip-plans__how h2{font-size:1.25rem;color:#EAF1F8}
        .vip-plans__steps{gap:14px}
        .vip-plans__steps article>span{border-color:#426184;color:#8DBDF1;background:rgba(64,132,207,.1)}
        .vip-plans__steps strong{color:#DDE6F0}
        .vip-plans__steps p{color:#A5B3C3}
        .vip-plans__disclaimer{margin-top:12px;padding:11px 14px;background:#0B111A!important;border:1px solid #273442!important;box-shadow:none!important}
        .vip-plans__disclaimer>span{color:#8DBDF1}
        .vip-plans__disclaimer p{color:#A9B6C5;font-size:.68rem}
        .vip-plans__disclaimer strong{color:#D8E1EC}
        @media(max-width:980px){.vip-plans__grid{grid-template-columns:repeat(2,minmax(0,1fr))}.vip-plans__card--trial{order:3}.vip-plans__card--gold{order:1}.vip-plans__card--diamond{order:2;transform:none}.vip-plans__how{grid-template-columns:1fr}}
        @media(max-width:620px){
          .vip-plans{padding-top:14px;padding-bottom:20px}
          .vip-plans__hero{padding:23px 18px;min-height:0;border-radius:15px}
          .vip-plans__hero h1{font-size:clamp(1.65rem,7vw,2.25rem);line-height:1.08}
          .vip-plans__section-head{margin:23px 0 12px;gap:8px}
          .vip-plans__grid{grid-template-columns:minmax(0,1fr);gap:10px}
          .vip-plans__card--diamond{order:1;transform:none}
          .vip-plans__card--gold{order:2}
          .vip-plans__card--trial{order:3}
          .vip-plans__card{padding:18px;border-radius:15px!important}
          .vip-plans__card h3{margin:13px 0 5px}
          .vip-plans__price{font-size:2.35rem}
          .vip-plans__description{min-height:0}
          .vip-plans__button{min-height:46px}
          .vip-plans__hero-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:19px}
          .vip-plans__hero-action{min-height:44px;padding:0 10px;font-size:.72rem}
          .vip-plans__how{margin-top:17px;padding:16px}
          .vip-plans__steps{grid-template-columns:1fr;gap:11px}
        }
        @media(prefers-reduced-motion:reduce){.vip-plans__card--diamond{transform:none}}
        .vip-plans[dir="rtl"] .vip-plans__popular{right:auto;left:0;border-radius:0 0 12px 0}
`}</style>
    </section>
  )
}
