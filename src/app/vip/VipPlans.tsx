'use client'

// REFONTE VIP 2026-12-15 — « Glacier Premium »
//
// Problème corrigé (défaut U1, confirmé par mesures DOM) : l'ancien hero
// embarquait un trophée 3D animé (librairie motion) avec ballon, rubans dorés et
// ellipses orbitales positionnés en absolu PLUS GRANDS que leur conteneur, avec
// perspective/preserve-3d (l'overflow:hidden du hero ne les clippait pas
// fiablement) et des marges négatives : sur mobile ils recouvraient le titre,
// le sous-titre, « Les formules » et tronquaient « 30 jours par abonnement ».
//
// Nouveau contrat visuel :
// 1. ZÉRO élément décoratif hors du flux normal — aucun position:absolute
//    décoratif, aucun scale(), aucune marge négative, aucune animation :
//    le chevauchement est structurellement impossible.
// 2. Palette identité BTTSPredict : fond noir/graphite, accents bleu glacier
//    (--at-accent), WhatsApp vert sémantique conservé, avertissements ambre.
// 3. Hiérarchie claire : formule → prix → avantages → paiement → CTA.
// 4. Contrats fonctionnels inchangés : COPY identique (prix 0 $/10 $/30 $,
//    dépôt bookmaker 3 $, USDT TRC20 · TRX · BTC · SOL · DOGE), mêmes CTA
//    (onStartTrial / onStartPaid), logos crypto officiels, ordre des sections
//    (formules d'abord, historique VIP en bas via #historique-vip).

import { useRef } from 'react'
import type { Locale } from '@/lib/i18n'
import { CryptoLogo } from './CryptoLogos'
import VisionaLive from './VisionaLive'
import SuperAgentLogo from '@/components/bttsbet/SuperAgentLogo'
import { AgentIcon, CalendarIcon, CompassEmblem, CompassIcon, CrownIcon, MedalEmblem, MedalIcon, MessageIcon, ShieldIcon } from './VipPremiumIcons'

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
    diamond: 'VISIONA · Super Agent IA',
    month: '/ 30 jours',
    goldBody: 'Accès VIP de 30 jours, payé en crypto.',
    diamondBody: 'Super Agent IA d’analyse football + accès VIP de 30 jours, payé en crypto.',
    popular: 'FORFAIT VEDETTE',
    startTrial: 'Activer l’accès découverte',
    chooseGold: 'Payer en crypto · Gold',
    chooseDiamond: 'Payer en crypto · VISIONA',
    paymentLabel: 'Paiement crypto',
    paymentDescription: 'Choisis ta monnaie au moment du paiement.',
    assets: 'USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.',
    included: 'Inclus dans ton accès',
    access: 'Accès pendant la durée choisie',
    channel: 'Réception sur Telegram ou WhatsApp',
    validation: 'Activation après vérification du paiement crypto',
    howTitle: 'Un parcours simple',
    how1Title: 'Choisis ton offre',
    how1Body: 'Accès découverte de 72 h avec dépôt bookmaker de 3 $, ou abonnement de 30 jours.',
    how2Title: 'Choisis ton canal',
    how2Body: 'Indique ton compte Telegram ou ton numéro WhatsApp.',
    how3Title: 'Finalise le paiement',
    how3Body: 'Pour Gold et VISIONA, sélectionne une cryptomonnaie et suis les instructions.',
    note: 'L’accès découverte de 72 heures suit le parcours bookmaker et nécessite un dépôt de 3 $ auprès du bookmaker, pas auprès de BTTSPredict. Gold et VISIONA se règlent séparément en crypto. L’accès payant est activé uniquement après vérification du paiement.',
    risk: '18+ · Les paris comportent des risques. Aucun gain n’est garanti.',
    trialPitch: 'Teste le VIP pendant 72 heures, sans abonnement.',
    goldPitch: 'Les pronostics VIP pendant 30 jours, en toute simplicité.',
    diamondPitch: 'Analyse fiable, surebet et meilleur pronostic : VISIONA recherche les informations football et prépare tes combinés à ta place.',
    agentFeature: 'Recherche les informations football sur le web', agentSkill2: 'Analyse fiable des matchs et des probabilités', agentSkill3: 'Repère les opportunités surebet à vérifier', agentSkill4: 'Sélectionne les meilleurs pronostics', agentSkill5: 'Prépare tes combinés à ta place',
    depositChip: 'Dépôt bookmaker 3 $',
    trialNote: 'Dépôt chez le bookmaker, pas auprès de BTTSPredict.',
    paidNote: 'Paiement vérifié avant l’activation de ton accès.',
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
    diamond: 'VISIONA · Super Agent IA',
    month: '/ 30 days',
    goldBody: '30-day VIP access, paid in crypto.',
    diamondBody: 'Football-analysis AI Super Agent + 30-day VIP access, paid in crypto.',
    popular: 'FEATURED PLAN',
    startTrial: 'Activate discovery access',
    chooseGold: 'Pay with crypto · Gold',
    chooseDiamond: 'Pay with crypto · VISIONA',
    paymentLabel: 'Crypto payment',
    paymentDescription: 'Choose your currency at checkout.',
    assets: 'USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.',
    included: 'Included with your access',
    access: 'Access for the selected period',
    channel: 'Delivery through Telegram or WhatsApp',
    validation: 'Activation after crypto payment verification',
    howTitle: 'Three simple steps',
    how1Title: 'Choose your plan',
    how1Body: '72-hour discovery access with a $3 bookmaker deposit, or a 30-day subscription.',
    how2Title: 'Choose your channel',
    how2Body: 'Enter your Telegram username or WhatsApp number.',
    how3Title: 'Complete payment',
    how3Body: 'For Gold and VISIONA, select a cryptocurrency and follow the instructions.',
    note: 'The 72-hour discovery access follows the bookmaker route and requires a $3 deposit with the bookmaker, not BTTSPredict. Gold and VISIONA are paid separately in crypto and activated only after payment verification.',
    risk: '18+ · Betting involves risk. No winnings are guaranteed.',
    trialPitch: 'Try VIP for 72 hours, with no subscription.',
    goldPitch: 'VIP predictions for 30 days, kept simple.',
    diamondPitch: 'Reliable analysis, surebet spotting and the best prediction: VISIONA researches football information and builds your accumulators for you.',
    agentFeature: 'Researches football information across the web', agentSkill2: 'Reliable match and probability analysis', agentSkill3: 'Spots surebet opportunities to verify', agentSkill4: 'Selects the best predictions', agentSkill5: 'Builds your accumulators for you',
    depositChip: '$3 bookmaker deposit',
    trialNote: 'Deposit with the bookmaker, not with BTTSPredict.',
    paidNote: 'Payment verified before your access is activated.',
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
    diamond: 'VISIONA · Super Agent IA',
    month: '/ 30 يومًا',
    goldBody: 'وصول VIP لمدة 30 يومًا، والدفع بالعملات الرقمية.',
    diamondBody: 'الوكيل الفائق بالذكاء الاصطناعي لتحليل كرة القدم + وصول VIP لمدة 30 يومًا.',
    popular: 'الباقة المميزة',
    startTrial: 'تفعيل الوصول التجريبي',
    chooseGold: 'ادفع بالعملات الرقمية · Gold',
    chooseDiamond: 'ادفع بالعملات الرقمية · VISIONA',
    paymentLabel: 'الدفع الرقمي',
    paymentDescription: 'اختر العملة عند الدفع.',
    assets: 'USDT TRC20 · TRX · BTC · SOL · DOGE',
    included: 'ما يتضمنه الوصول',
    access: 'الوصول طوال المدة المختارة',
    channel: 'الاستلام عبر تيليجرام أو واتساب',
    validation: 'التفعيل بعد التحقق من الدفع الرقمي',
    howTitle: 'ثلاث خطوات بسيطة',
    how1Title: 'اختر الباقة',
    how1Body: 'وصول تجريبي لمدة 72 ساعة مع إيداع 3 دولارات لدى شركة المراهنات، أو اشتراك لمدة 30 يومًا.',
    how2Title: 'اختر وسيلة الاستلام',
    how2Body: 'أدخل اسم المستخدم في تيليجرام أو رقم واتساب.',
    how3Title: 'أكمل الدفع',
    how3Body: 'في Gold وVISIONA اختر العملة الرقمية واتبع التعليمات.',
    note: 'يتم الوصول التجريبي لمدة 72 ساعة عبر مسار شركة المراهنات، ويتطلب إيداع 3 دولارات لديها وليس لدى BTTSPredict. يتم دفع Gold وVISIONA بشكل منفصل ولا يتم التفعيل إلا بعد التحقق من الدفع.',
    risk: '18+ · المراهنات تنطوي على مخاطر. لا توجد أرباح مضمونة.',
    trialPitch: 'جرّب VIP لمدة 72 ساعة، بدون اشتراك.',
    goldPitch: 'توقعات VIP لمدة 30 يومًا، بكل بساطة.',
    diamondPitch: 'تحليل موثوق ورصد surebet وأفضل توقع: VISIONA يبحث عن معلومات كرة القدم ويجهّز لك الرهانات المركبة.',
    agentFeature: 'يبحث عن معلومات كرة القدم على الويب', agentSkill2: 'تحليل موثوق للمباريات والاحتمالات', agentSkill3: 'يرصد فرص surebet للتحقق منها', agentSkill4: 'يختار أفضل التوقعات', agentSkill5: 'يجهّز لك الرهانات المركبة',
    depositChip: 'إيداع 3 دولارات لدى شركة المراهنات',
    trialNote: 'الإيداع لدى شركة المراهنات، وليس لدى BTTSPredict.',
    paidNote: 'يتم التحقق من الدفع قبل تفعيل وصولك.',
  },
} satisfies Record<Locale, Record<string, string>>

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


/* Thème Noël temporaire (2026-12-21) : guirlande dorée discrète, aucun emoji.
   Actif uniquement du 21 au 25 décembre 2026 inclus (heure locale du
   visiteur) ; il disparaît seul dès le 26 décembre, sans intervention. */
function NoelGarland() {
  const bulbs = ['#f5d98c', '#d9e9f7', '#f5d98c', '#b7d9c2', '#f5d98c', '#d9e9f7', '#f5d98c', '#b7d9c2', '#f5d98c', '#d9e9f7', '#f5d98c']
  return (
    <svg className="vip-plans__noel-garland" viewBox="0 0 320 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 2 Q 80 24 160 8 T 320 2" fill="none" stroke="rgba(183,217,194,.55)" strokeWidth="1.6" />
      {bulbs.map((c, i) => {
        const x = 14 + i * 29.2
        const y = 6 + Math.sin(i * 1.15) * 4.5 + (i % 2) * 3
        return (
          <g key={i}>
            <line x1={x} y1={y - 3} x2={x} y2={y + 1} stroke="rgba(183,217,194,.7)" strokeWidth="1.2" />
            <circle cx={x} cy={y + 4.5} r="3.4" fill={c} opacity=".92" />
            <circle cx={x} cy={y + 4.5} r="6.4" fill={c} opacity=".16" />
            <circle cx={x - 1.1} cy={y + 3.2} r="1.1" fill="#fff" opacity=".85" />
          </g>
        )
      })}
    </svg>
  )
}

export default function VipPlans({ lang, onStartTrial, onStartPaid }: Props) {
  const t = COPY[lang]
  const diamondCtaRef = useRef<HTMLButtonElement>(null)
  // VISIONA vivant montre le bouton déblocage : défilement doux + lumière.
  const pointToDiamondCta = () => {
    const btn = diamondCtaRef.current
    if (!btn) return
    btn.scrollIntoView({ behavior: 'smooth', block: 'center' })
    btn.classList.add('vip-plans__button--shown')
    window.setTimeout(() => btn.classList.remove('vip-plans__button--shown'), 2600)
  }
  return (
    <section className="vip-plans vipx-shell vip-plans--noel-gated" aria-labelledby="vip-plans-title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Hero 100 % en flux : copie + emblème statique côté inline-end.
          Aucune couche décorative absolue, aucune animation — lisibilité garantie
          sur mobile, tablette et desktop, LTR comme RTL. */}
      <header className="vip-plans__hero"><NoelGarland />
        <div className="vip-plans__hero-copy">
          <span className="vipx-eyebrow"><i />{t.eyebrow}</span>
          <h1 id="vip-plans-title">{t.title}</h1>
          <p className="vip-plans__subtitle">{t.subtitle}</p>
          <div className="vip-plans__trust">
            <span><ShieldIcon size={13} />{t.trust1}</span>
            <span><ShieldIcon size={13} />{t.trust2}</span>
            <span><MessageIcon size={13} />{t.trust3}</span>
          </div>
        </div>
        <div className="vip-plans__hero-mark" aria-hidden="true">
          <span className="vip-plans__hero-mark-ring"><CrownIcon size={38} /></span>
          <small>VIP</small>
        </div>
      </header>

      <div className="vip-plans__section-head">
        <div><span className="vipx-eyebrow"><i />{lang === 'fr' ? 'LES FORMULES' : lang === 'ar' ? 'الباقات' : 'MEMBERSHIP PLANS'}</span>
          <h2>{lang === 'fr' ? 'Choisis ton accès.' : lang === 'ar' ? 'اختر وصولك.' : 'Choose your access.'}</h2></div>
      </div>

      <div className="vip-plans__grid">
        <article data-site-card="vip" className="vip-plans__card vip-plans__card--trial">
          <div className="vip-plans__card-top"><span className="vip-plans__tag"><CompassIcon size={15} />{t.trial}</span><span className="vip-plans__plan-mark">01</span></div>
          <div className="vip-plans__identity">
            <span className="vip-plans__emblem"><span className="vip-plans__noel-star" aria-hidden="true" /><CompassEmblem size={48} /></span>
            <div className="vip-plans__identity-copy"><h3>{t.trialName}</h3><p className="vip-plans__pitch">{t.trialPitch}</p></div>
          </div>
          <div className="vip-plans__price-row"><div className="vip-plans__price">{t.trialPrice}<small>{t.trialDuration}</small></div><span className="vip-plans__chip">{t.depositChip}</span></div>
          <p className="vip-plans__description">{t.trialBody}</p>
          <p className="vip-plans__included"><ShieldIcon size={14} />{t.included}</p>
          <ul className="vip-plans__features"><li><CalendarIcon size={16} /><span>{t.access}</span></li><li><MessageIcon size={16} /><span>{t.channel}</span></li></ul>
          <button type="button" className="vip-plans__button vip-plans__button--outline" onClick={onStartTrial}><CompassIcon size={16} /><span>{t.startTrial}</span></button>
          <p className="vip-plans__cta-note"><ShieldIcon size={13} />{t.trialNote}</p>
        </article>

        <article data-site-card="vip" className="vip-plans__card vip-plans__card--gold">
          <div className="vip-plans__card-top"><span className="vip-plans__tag"><MedalIcon size={15} />GOLD ACCESS</span><span className="vip-plans__plan-mark">02</span></div>
          <div className="vip-plans__identity">
            <span className="vip-plans__emblem"><span className="vip-plans__noel-star" aria-hidden="true" /><MedalEmblem size={48} /></span>
            <div className="vip-plans__identity-copy"><h3>{t.gold}</h3><p className="vip-plans__pitch">{t.goldPitch}</p></div>
          </div>
          <div className="vip-plans__price-row"><div className="vip-plans__price">$10<small>{t.month}</small></div></div>
          <p className="vip-plans__included"><ShieldIcon size={14} />{t.included}</p>
          <ul className="vip-plans__features"><li><CalendarIcon size={16} /><span>{t.access}</span></li><li><MessageIcon size={16} /><span>{t.channel}</span></li><li><ShieldIcon size={16} /><span>{t.validation}</span></li></ul>
          <div className="vip-plans__payment"><div className="vip-plans__payment-head"><strong>{t.paymentLabel}</strong></div><span>{t.assets}</span><span className="vip-plans__payment-hint">{t.paymentDescription}</span></div>
          <button type="button" className="vip-plans__button" onClick={() => onStartPaid('gold')}><span>{t.chooseGold}</span><CryptoPaymentMarks /></button>
          <p className="vip-plans__cta-note"><ShieldIcon size={13} />{t.paidNote}</p>
        </article>

        <article data-site-card="vip" className="vip-plans__card vip-plans__card--diamond">
          <div className="vip-plans__card-top"><span className="vip-plans__tag"><SuperAgentLogo size={18} />VISIONA · SUPER AGENT</span><span className="vip-plans__popular"><CrownIcon size={13} />{t.popular}</span></div>
          <VisionaLive lang={lang} onPointToCta={pointToDiamondCta} />
          <div className="vip-plans__identity">
            <span className="vip-plans__emblem"><span className="vip-plans__noel-star" aria-hidden="true" /><SuperAgentLogo size={54} /></span>
            <div className="vip-plans__identity-copy"><h3>{t.diamond}</h3><p className="vip-plans__pitch">{t.diamondPitch}</p></div>
          </div>
          <div className="vip-plans__price-row"><div className="vip-plans__price">$30<small>{t.month}</small></div></div>
          <p className="vip-plans__included"><ShieldIcon size={14} />{t.included}</p>
          <ul className="vip-plans__features"><li><CalendarIcon size={16} /><span>{t.access}</span></li><li><MessageIcon size={16} /><span>{t.channel}</span></li><li><AgentIcon size={16} /><span>{t.agentFeature}</span></li><li><ShieldIcon size={16} /><span>{t.agentSkill2}</span></li><li><ShieldIcon size={16} /><span>{t.agentSkill3}</span></li><li><ShieldIcon size={16} /><span>{t.agentSkill4}</span></li><li><AgentIcon size={16} /><span>{t.agentSkill5}</span></li><li><ShieldIcon size={16} /><span>{t.validation}</span></li></ul>
          <div className="vip-plans__payment"><div className="vip-plans__payment-head"><strong>{t.paymentLabel}</strong></div><span>{t.assets}</span><span className="vip-plans__payment-hint">{t.paymentDescription}</span></div>
          <button ref={diamondCtaRef} type="button" className="vip-plans__button" onClick={() => onStartPaid('diamond')}><span>{t.chooseDiamond}</span><CryptoPaymentMarks /></button>
          <p className="vip-plans__cta-note"><ShieldIcon size={13} />{t.paidNote}</p>
        </article>
      </div>

      <div data-site-card="sub" className="vip-plans__disclaimer"><span aria-hidden="true">ⓘ</span><p>{t.note}<br /><strong>{t.risk}</strong></p></div>

      <style jsx>{`
        /* ─── REFONTE VIP « Glacier Premium » (2026-12-15) ───
           Règles anti-chevauchement (nouveau contrat) :
           - aucun élément décoratif positionné en absolu hors du :after de
             reflet du hero (2D, inset:0, pointer-events:none, clippé) ;
           - l'emblème VIP est DANS le flux (flex) et masqué ≤ 620 px ;
           - aucune marge négative, aucun transform:scale sur un décor. */

        .vip-plans{padding-top:24px;padding-bottom:28px;color:var(--at-text-1)}

        /* Hero compact : copie + emblème en flux, halo glacier statique. */
        .vip-plans__hero{position:relative;display:flex;align-items:center;gap:28px;padding:30px 34px;border:1px solid rgba(101,185,232,.26);border-radius:18px;overflow:hidden;background:radial-gradient(620px 260px at 84% 12%,rgba(77,168,218,.16),transparent 62%),linear-gradient(120deg,#0B1119 0%,#0D1622 52%,#12233B 100%);box-shadow:0 18px 44px rgba(0,0,0,.32)}
        .vip-plans__hero:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 40%,rgba(101,185,232,.06) 54%,transparent 68%)}
        .vip-plans__hero-copy{position:relative;z-index:1;min-width:0;max-width:660px}
        .vip-plans__hero h1{margin:14px 0 10px;font-size:clamp(1.9rem,4.6vw,3.2rem);font-weight:850;line-height:1.06;letter-spacing:-.045em;color:#F5F9FD}
        .vip-plans__subtitle{margin:0;color:var(--at-text-2);font-size:clamp(.9rem,1.6vw,1.02rem);line-height:1.6}
        .vip-plans__trust{display:flex;flex-wrap:wrap;gap:9px 18px;margin-top:20px}
        .vip-plans__trust span{display:inline-flex;align-items:center;gap:7px;color:var(--at-text-2);font-size:.76rem;font-weight:650}
        .vip-plans__trust :global(svg){width:15px;height:15px;flex:0 0 15px;color:var(--at-accent)}

        /* Emblème premium statique — en flux, jamais au-dessus du texte. */
        .vip-plans__hero-mark{position:relative;z-index:1;flex:0 0 auto;display:grid;justify-items:center;gap:10px;margin-inline-start:auto;padding-inline-end:6px}
        .vip-plans__hero-mark-ring{display:grid;place-items:center;width:116px;height:116px;border-radius:50%;border:1px solid rgba(101,185,232,.32);box-shadow:0 0 0 7px rgba(101,185,232,.06),inset 0 0 26px rgba(77,168,218,.14);background:radial-gradient(circle at 32% 24%,rgba(101,185,232,.18),rgba(11,16,23,.45) 72%);color:var(--at-accent)}
        .vip-plans__hero-mark small{font-size:.56rem;font-weight:800;letter-spacing:.26em;color:#9FC7EA;text-align:center}

        /* Tête de section formules. */
        .vip-plans__section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:30px 0 16px}
        .vip-plans__section-head h2{margin:8px 0 0;font-size:clamp(1.4rem,2.6vw,1.9rem);font-weight:800;letter-spacing:-.04em;color:#F4F8FC}
        .vip-plans__billing{color:var(--at-text-3);font-size:.74rem;text-align:end}

        /* Grille des formules : Découverte < Gold < Diamond+ (largeurs croissantes). */
        .vip-plans__grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1fr) minmax(0,1.1fr);gap:14px;align-items:stretch}

        /* Carte commune : surface système, filet glacier, accent supérieur. */
        .vip-plans__card{position:relative;display:flex;flex-direction:column;min-width:0;padding:22px;border-radius:16px!important;border:1px solid var(--at-line);background:var(--site-card-surface)!important;box-shadow:var(--site-card-shadow)!important;overflow:hidden}
        .vip-plans__card:before{content:'';position:absolute;top:0;inset-inline:0;height:2px;background:linear-gradient(90deg,transparent,var(--at-accent),transparent);opacity:.5;pointer-events:none}
        .vip-plans__card--gold{border-color:rgba(101,185,232,.34)!important}
        .vip-plans__card--gold:before{opacity:.85}
        .vip-plans__card--diamond{border-color:rgba(101,185,232,.62)!important;background:radial-gradient(360px 150px at 50% 0%,rgba(77,168,218,.17),transparent 62%),var(--site-card-surface)!important;box-shadow:0 16px 40px rgba(0,0,0,.36),0 0 0 1px rgba(101,185,232,.16)!important}
        .vip-plans__card--diamond:before{opacity:1;height:3px}

        .vip-plans__popular{position:absolute;top:0;inset-inline-end:0;padding:7px 13px;border-radius:0 0 0 12px;background:linear-gradient(110deg,#79C3F2,#3E86D4);color:#07131F;font-size:.6rem;font-weight:900;letter-spacing:.12em}
        /* Le badge « choix premium » occupe le coin inline-end : le numéro de
           formule se décale sous lui pour ne jamais affleurer (FR/EN/AR). */
        .vip-plans__card--diamond .vip-plans__card-top{padding-inline-end:112px}
        .vip-plans__button--shown{animation:vip-cta-shown 1.3s ease-in-out 2}
        @keyframes vip-cta-shown{0%,100%{box-shadow:0 6px 18px rgba(62,134,212,.22)}50%{box-shadow:0 0 0 3px rgba(255,209,102,.9),0 0 34px rgba(255,190,70,.65)}}
        .vip-plans__card-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .vip-plans__tag{display:inline-flex;align-items:center;gap:6px;font-size:.62rem;font-weight:850;letter-spacing:.15em;color:#9FC7EA;text-transform:uppercase}
        .vip-plans__plan-mark{font-size:.72rem;font-weight:800;color:var(--at-text-3);font-variant-numeric:tabular-nums}
        .vip-plans__card h3{margin:20px 0 8px;font-size:1.18rem;font-weight:800;letter-spacing:-.02em;color:#F4F8FC}
        .vip-plans__price{display:flex;align-items:baseline;gap:8px;font-size:2.7rem;font-weight:900;letter-spacing:-.06em;color:#FFFFFF;font-variant-numeric:tabular-nums}
        .vip-plans__price small{font-size:.72rem;font-weight:550;letter-spacing:0;color:var(--at-text-2)}
        .vip-plans__description{min-height:44px;margin:8px 0 14px;color:var(--at-text-2);font-size:.81rem;line-height:1.55}
        .vip-plans__features{list-style:none;display:grid;gap:10px;margin:0;padding:14px 0;border-top:1px solid rgba(151,180,210,.13)}
        .vip-plans__features li{display:flex;align-items:flex-start;gap:8px;color:var(--at-text-2);font-size:.75rem;line-height:1.45}
        .vip-plans__features :global(svg){width:15px;height:15px;flex:0 0 15px;color:var(--at-accent)}
        .vip-plans__payment{display:grid;gap:6px;margin-top:auto;padding:12px 12px 11px;margin-inline:0;border:1px solid rgba(151,180,210,.1);border-radius:11px;background:rgba(11,17,26,.55)}
        .vip-plans__payment strong{font-size:.7rem;color:#9FC7EA}
        .vip-plans__payment span{font-size:.67rem;line-height:1.5;color:var(--at-text-3);overflow-wrap:anywhere}

        /* CTA : glacier plein (primaire) / contour (découverte). */
        .vip-plans__button{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;width:100%;margin-top:12px;padding:13px 15px;border:1px solid rgba(151,200,240,.75);border-radius:11px;background:linear-gradient(135deg,#65B9E8,#3E86D4);color:#07131F;font-size:.78rem;font-weight:850;cursor:pointer;transition:filter .18s,box-shadow .18s;box-shadow:0 6px 18px rgba(62,134,212,.22)}
        .vip-plans__button:hover{filter:brightness(1.07)}
        .vip-plans__button--outline{background:rgba(101,185,232,.08);border:1px solid rgba(101,185,232,.4);color:#CDE4F7;box-shadow:none}
        .vip-plans__button--outline:hover{background:rgba(101,185,232,.14);filter:none}

        /* Parcours 3 étapes. */
        .vip-plans__how{display:grid;grid-template-columns:.62fr 1.38fr;gap:24px;align-items:center;margin-top:26px;padding:20px 22px;border:1px solid var(--at-line)!important;border-radius:16px!important;background:var(--site-card-inset)!important;box-shadow:none!important}
        .vip-plans__how h2{margin:8px 0 0;font-size:1.28rem;font-weight:800;letter-spacing:-.03em;color:#EAF1F8}
        .vip-plans__steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
        .vip-plans__steps article{display:flex;gap:10px;align-items:flex-start}
        .vip-plans__steps article>span{display:grid;place-items:center;flex:0 0 32px;height:32px;border:1px solid rgba(101,185,232,.4);border-radius:9px;color:var(--at-accent);font-size:.65rem;font-weight:850;background:rgba(101,185,232,.08);font-variant-numeric:tabular-nums}
        .vip-plans__steps strong{display:block;font-size:.76rem;color:var(--at-text-1)}
        .vip-plans__steps p{margin:5px 0 0;color:var(--at-text-3);font-size:.69rem;line-height:1.5}

        /* Mention légale : sémantique ambre conservée. */
        .vip-plans__disclaimer{display:flex;gap:11px;align-items:flex-start;margin-top:16px;padding:13px 16px;border:1px solid rgba(151,180,210,.12)!important;border-radius:13px!important;background:rgba(11,17,26,.6)!important;box-shadow:none!important;color:var(--at-text-3)}
        .vip-plans__disclaimer>span{color:var(--at-pending);font-size:1rem}
        .vip-plans__disclaimer p{margin:0;font-size:.69rem;line-height:1.6;color:var(--rf-text-2,#A7B1BD)}
        .vip-plans__disclaimer strong{color:var(--at-text-2);font-weight:650}

        /* ── Responsive : la copie toujours pleine largeur, jamais recouverte. ── */
        @media(max-width:980px){
          .vip-plans__grid{grid-template-columns:repeat(2,minmax(0,1fr))}
          .vip-plans__card--trial{order:3}
          .vip-plans__card--diamond{order:1}
          .vip-plans__card--gold{order:2}
          .vip-plans__how{grid-template-columns:1fr;gap:18px}
          .vip-plans__hero-mark{display:none}
        }
        @media(max-width:620px){
          .vip-plans{padding-top:14px;padding-bottom:22px}
          .vip-plans__hero{display:block;padding:22px 18px;border-radius:15px}
          .vip-plans__hero-copy{max-width:none}
          .vip-plans__hero h1{font-size:clamp(1.5rem,7vw,2rem);line-height:1.08}
          .vip-plans__subtitle{font-size:.82rem}
          .vip-plans__trust{gap:7px 12px;margin-top:15px}
          .vip-plans__trust span{font-size:.64rem}
          .vip-plans__section-head{margin:23px 0 12px;align-items:flex-end;gap:8px}
          .vip-plans__section-head h2{font-size:1.32rem}
          .vip-plans__billing{font-size:.6rem}
          .vip-plans__grid{grid-template-columns:minmax(0,1fr);gap:10px}
          .vip-plans__card--diamond{order:1}
          .vip-plans__card--gold{order:2}
          .vip-plans__card--trial{order:3}
          .vip-plans__card{padding:18px}
          .vip-plans__card h3{margin:14px 0 6px;font-size:1.06rem}
          .vip-plans__price{font-size:2.35rem}
          .vip-plans__description{min-height:0}
          .vip-plans__button{min-height:46px}
          .vip-plans__payment{padding:10px 11px}
          .vip-plans__how{margin-top:18px;padding:17px}
          .vip-plans__how h2{font-size:1.3rem}
          .vip-plans__steps{grid-template-columns:1fr;gap:12px}
          .vip-plans__disclaimer{padding:12px;margin-top:12px}
        }
        @media(max-width:360px){
          .vip-plans__hero{padding:19px 14px}
          .vip-plans__hero h1{font-size:1.42rem}
          .vip-plans__card{padding:16px}
        }
        @media(prefers-reduced-motion:reduce){
          .vip-plans__button{transition:none}
          .vip-plans__button:hover{filter:none}
        }
        .vip-plans[dir="rtl"] .vip-plans__popular{right:auto;left:0;border-radius:0 0 12px 0}
      `}</style>
    </section>
  )
}
