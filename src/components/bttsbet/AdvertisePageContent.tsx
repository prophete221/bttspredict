import type { Locale } from '@/lib/i18n'

type Copy = {
  eyebrow: string
  title: string
  lead: string
  cta: string
  ctaNote: string
  slotLabel: string
  slotTitle: string
  slotText: string
  statsTitle: string
  stats: Array<{ value: string; label: string }>
  statsNote: string
  pricesTitle: string
  pricesLead: string
  prices: Array<{ name: string; detail: string; price: string; tag?: string }>
  stepsTitle: string
  steps: Array<{ title: string; text: string }>
  rulesTitle: string
  rules: string[]
  finalTitle: string
  finalText: string
}

const COPY: Record<Locale, Copy> = {
  fr: {
    eyebrow: 'Publicité · BTTSPredict',
    title: 'Votre marque devant les fans de foot qui reviennent chaque jour.',
    lead: 'Audience internationale en français, anglais et arabe. Testez un emplacement dès 35 USD, avec un lien suivi et un rapport de clics mesurés.',
    cta: 'Demander un emplacement',
    ctaNote: 'Réponse écrite uniquement · contact@bttspredict.com',
    slotLabel: 'Publicité · 18+',
    slotTitle: 'Votre emplacement ici',
    slotText: 'Bannière, vidéo ou page spéciale, identifiée comme publicité.',
    statsTitle: 'L’audience, chiffres datés',
    stats: [
      { value: '+1 000', label: 'visites / jour hors clics Google (déclaré par le propriétaire)' },
      { value: '3 486', label: 'clics Google sur 28 jours' },
      { value: '25 996', label: 'impressions Google sur 28 jours' },
      { value: '12,9', label: 'position moyenne Google sur 28 jours' },
    ],
    statsNote: 'Search Console, contrôle du 24 décembre 2026. FR · EN · AR, audience internationale.',
    pricesTitle: 'Tarifs simples, payés avant publication',
    pricesLead: 'Paiement USDT ou PayPal avant mise en ligne. Coordonnées envoyées en privé après accord écrit sur le prix, la durée et le contenu.',
    prices: [
      { name: 'Test sponsor', detail: '7 jours · emplacement découverte', price: '35 USD', tag: 'Pour commencer' },
      { name: 'Bannière', detail: 'Image + lien suivi', price: '49 USD / 7 j · 149 USD / 30 j' },
      { name: 'Vidéo', detail: 'Emplacement vidéo identifié', price: '79 USD / 7 j · 199 USD / 30 j' },
      { name: 'Page spéciale', detail: 'Article sponsorisé identifié', price: '99 USD' },
      { name: 'Pack 30 jours', detail: 'Bannière + page spéciale', price: '199 USD', tag: 'Meilleure valeur' },
      { name: 'Exclusivité catégorie', detail: '30 jours · une seule marque par catégorie', price: '299 USD' },
    ],
    stepsTitle: 'Comment ça marche',
    steps: [
      { title: '1. Vous écrivez', text: 'Marque, lien, pays visés et durée souhaitée par email.' },
      { title: '2. On valide', text: 'Le contenu, le prix et la durée sont confirmés par écrit. Le propriétaire juge chaque publicité avant publication.' },
      { title: '3. Vous payez, on publie', text: 'Paiement reçu et vérifié, puis mise en ligne avec lien suivi et rapport de clics mesurés.' },
    ],
    rulesTitle: 'Conditions claires',
    rules: [
      'Publicité toujours identifiée, 18+ lorsque le contenu l’exige.',
      'Diffusion uniquement dans les pays acceptés pour votre offre.',
      'Aucun trafic, clic, inscription ou dépôt garanti.',
      'Rien n’est publié avant accord écrit et paiement vérifié.',
    ],
    finalTitle: 'Prêt à tester pour 35 USD ?',
    finalText: 'Envoyez votre marque, votre lien et la durée. Vous recevez une réponse écrite avec l’emplacement proposé.',
  },
  en: {
    eyebrow: 'Advertising · BTTSPredict',
    title: 'Your brand in front of football fans who come back every day.',
    lead: 'International audience in French, English and Arabic. Test a placement from 35 USD, with a tracked link and a measured click report.',
    cta: 'Request a placement',
    ctaNote: 'Written replies only · contact@bttspredict.com',
    slotLabel: 'Advertisement · 18+',
    slotTitle: 'Your placement here',
    slotText: 'Banner, video or special page, clearly labelled as advertising.',
    statsTitle: 'The audience, dated numbers',
    stats: [
      { value: '1,000+', label: 'visits / day outside Google clicks (owner-reported)' },
      { value: '3,486', label: 'Google clicks over 28 days' },
      { value: '25,996', label: 'Google impressions over 28 days' },
      { value: '12.9', label: 'average Google position over 28 days' },
    ],
    statsNote: 'Search Console, checked 24 December 2026. FR · EN · AR, international audience.',
    pricesTitle: 'Simple pricing, paid before publication',
    pricesLead: 'USDT or PayPal payment before going live. Payment details are sent privately after written agreement on price, duration and content.',
    prices: [
      { name: 'Sponsor test', detail: '7 days · discovery placement', price: '35 USD', tag: 'Start here' },
      { name: 'Banner', detail: 'Image + tracked link', price: '49 USD / 7 d · 149 USD / 30 d' },
      { name: 'Video', detail: 'Labelled video placement', price: '79 USD / 7 d · 199 USD / 30 d' },
      { name: 'Special page', detail: 'Labelled sponsored article', price: '99 USD' },
      { name: '30-day pack', detail: 'Banner + special page', price: '199 USD', tag: 'Best value' },
      { name: 'Category exclusivity', detail: '30 days · one brand per category', price: '299 USD' },
    ],
    stepsTitle: 'How it works',
    steps: [
      { title: '1. You write', text: 'Brand, link, target countries and preferred duration by email.' },
      { title: '2. We approve', text: 'Content, price and duration are confirmed in writing. The owner reviews every ad before publication.' },
      { title: '3. You pay, we publish', text: 'Payment received and verified, then your placement goes live with a tracked link and measured click report.' },
    ],
    rulesTitle: 'Clear conditions',
    rules: [
      'Advertising is always labelled, 18+ where the content requires it.',
      'Shown only in countries accepted for your offer.',
      'No traffic, clicks, sign-ups or deposits guaranteed.',
      'Nothing is published before written agreement and verified payment.',
    ],
    finalTitle: 'Ready to test for 35 USD?',
    finalText: 'Send your brand, your link and the duration. You get a written reply with the proposed placement.',
  },
  ar: {
    eyebrow: 'الإعلانات · BTTSPredict',
    title: 'علامتك أمام جماهير كرة القدم التي تعود كل يوم.',
    lead: 'جمهور دولي بالفرنسية والإنجليزية والعربية. جرّب موضعًا إعلانيًا ابتداءً من 35 دولارًا، مع رابط متتبَّع وتقرير نقرات مقاسة.',
    cta: 'اطلب موضعًا إعلانيًا',
    ctaNote: 'الرد كتابةً فقط · contact@bttspredict.com',
    slotLabel: 'إعلان · +18',
    slotTitle: 'موضعك الإعلاني هنا',
    slotText: 'بانر أو فيديو أو صفحة خاصة، موضّح دائمًا أنه إعلان.',
    statsTitle: 'الجمهور، أرقام مؤرخة',
    stats: [
      { value: '+1,000', label: 'زيارة / يوم خارج نقرات Google (حسب تصريح المالك)' },
      { value: '3,486', label: 'نقرة Google خلال 28 يومًا' },
      { value: '25,996', label: 'ظهور Google خلال 28 يومًا' },
      { value: '12.9', label: 'متوسط موضع Google خلال 28 يومًا' },
    ],
    statsNote: 'Search Console، فحص 24 ديسمبر 2026. فرنسي · إنجليزي · عربي، جمهور دولي.',
    pricesTitle: 'أسعار بسيطة، تُدفع قبل النشر',
    pricesLead: 'الدفع بـ USDT أو PayPal قبل الإطلاق. تُرسل بيانات الدفع سرًا بعد اتفاق مكتوب على السعر والمدة والمحتوى.',
    prices: [
      { name: 'اختبار راعٍ', detail: '7 أيام · موضع للتجربة', price: '35 USD', tag: 'ابدأ هنا' },
      { name: 'بانر', detail: 'صورة + رابط متتبَّع', price: '49 USD / 7 أيام · 149 USD / 30 يومًا' },
      { name: 'فيديو', detail: 'موضع فيديو موضّح كإعلان', price: '79 USD / 7 أيام · 199 USD / 30 يومًا' },
      { name: 'صفحة خاصة', detail: 'مقال مدعوم موضّح كإعلان', price: '99 USD' },
      { name: 'باقة 30 يومًا', detail: 'بانر + صفحة خاصة', price: '199 USD', tag: 'أفضل قيمة' },
      { name: 'حصرية الفئة', detail: '30 يومًا · علامة واحدة لكل فئة', price: '299 USD' },
    ],
    stepsTitle: 'كيف يعمل الأمر',
    steps: [
      { title: '1. تكتب لنا', text: 'العلامة والرابط والدول المستهدفة والمدة المطلوبة عبر البريد.' },
      { title: '2. نوافق', text: 'يُؤكَّد المحتوى والسعر والمدة كتابةً. المالك يراجع كل إعلان قبل النشر.' },
      { title: '3. تدفع، ننشر', text: 'بعد استلام الدفع والتحقق منه، يُنشر موضعك مع رابط متتبَّع وتقرير نقرات مقاسة.' },
    ],
    rulesTitle: 'شروط واضحة',
    rules: [
      'الإعلان موضّح دائمًا، +18 عندما يتطلب المحتوى ذلك.',
      'العرض فقط في الدول المقبولة لعرضك.',
      'لا ضمان لحركة مرور أو نقرات أو تسجيلات أو إيداعات.',
      'لا يُنشر شيء قبل اتفاق مكتوب ودفع متحقق منه.',
    ],
    finalTitle: 'جاهز للتجربة بـ 35 دولارًا؟',
    finalText: 'أرسل علامتك ورابطك والمدة. تصلك إجابة مكتوبة بالموضع المقترح.',
  },
}

export const advertiseMeta: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: 'Publicité sur BTTSPredict — emplacements dès 35 USD',
    description: 'Bannière, vidéo et page spéciale devant une audience football internationale FR/EN/AR. Test sponsor 35 USD/7 jours, paiement avant publication, publicité identifiée 18+.',
  },
  en: {
    title: 'Advertise on BTTSPredict — placements from 35 USD',
    description: 'Banner, video and special page in front of an international FR/EN/AR football audience. Sponsor test 35 USD/7 days, paid before publication, labelled advertising 18+.',
  },
  ar: {
    title: 'أعلن على BTTSPredict — مواضع ابتداءً من 35 دولارًا',
    description: 'بانر وفيديو وصفحة خاصة أمام جمهور كرة قدم دولي بالفرنسية والإنجليزية والعربية. اختبار راعٍ 35 دولارًا/7 أيام، الدفع قبل النشر، إعلان موضّح +18.',
  },
}

const MAILTO = 'mailto:contact@bttspredict.com?subject=pub'

export default function AdvertisePageContent({ locale }: { locale: Locale }) {
  const t = COPY[locale]
  return (
    <main className="adv" dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale}>
      <style>{`
        .adv{background:#060b12;color:#f2f6fa;padding:28px 16px 132px}
        .adv-wrap{max-width:1080px;margin:0 auto}
        .adv-eyebrow{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#7dd3fc}
        .adv h1{font-size:clamp(30px,7.4vw,54px);line-height:1.04;font-weight:800;letter-spacing:-.02em;margin:12px 0 14px;max-width:15ch}
        .adv-lead{font-size:16px;line-height:1.55;color:#b8c6d6;max-width:52ch;margin:0 0 20px}
        .adv-cta{display:inline-flex;align-items:center;min-height:52px;padding:0 24px;border-radius:12px;background:#f5c542;color:#141414;font-weight:800;font-size:16px;text-decoration:none}
        .adv-cta:active{transform:translateY(1px)}
        .adv-note{font-size:12.5px;color:#8fa3b8;margin-top:10px}
        .adv-hero{display:grid;gap:26px}
        .adv-slot{border:1px solid #223041;border-radius:16px;background:#0b1420;padding:18px}
        .adv-slot__label{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#0b1420;background:#7dd3fc;border-radius:999px;padding:4px 10px}
        .adv-slot__title{font-size:24px;font-weight:800;margin:16px 0 6px}
        .adv-slot__text{color:#b8c6d6;font-size:14px;line-height:1.5;margin:0}
        .adv-slot__bar{height:8px;border-radius:99px;background:#16263a;margin-top:18px;overflow:hidden}
        .adv-slot__bar i{display:block;height:100%;width:38%;background:#f5c542;border-radius:99px}
        .adv h2{font-size:clamp(22px,5.4vw,32px);font-weight:800;letter-spacing:-.01em;margin:44px 0 8px}
        .adv-sub{color:#b8c6d6;font-size:14.5px;line-height:1.55;margin:0 0 16px;max-width:62ch}
        .adv-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
        .adv-stat{border:1px solid #223041;border-radius:14px;background:#0b1420;padding:16px}
        .adv-stat b{display:block;font-size:30px;font-weight:800;color:#fff;font-variant-numeric:tabular-nums}
        .adv-stat span{display:block;font-size:12.5px;line-height:1.45;color:#9db2c7;margin-top:6px}
        .adv-prices{border:1px solid #223041;border-radius:16px;overflow:hidden;background:#0b1420}
        .adv-price{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:16px;border-top:1px solid #1a2839}
        .adv-price:first-child{border-top:0}
        .adv-price__name{font-weight:800;font-size:16px}
        .adv-price__detail{font-size:13px;color:#9db2c7;margin-top:3px;line-height:1.4}
        .adv-price__tag{display:inline-block;font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#141414;background:#f5c542;border-radius:999px;padding:3px 8px;margin-inline-start:8px;vertical-align:2px}
        .adv-price__value{font-weight:800;font-size:15px;text-align:end;white-space:nowrap;font-variant-numeric:tabular-nums}
        .adv-steps{display:grid;gap:10px;margin-top:16px}
        .adv-step{border:1px solid #223041;border-radius:14px;background:#0b1420;padding:16px}
        .adv-step b{font-size:15.5px}
        .adv-step p{margin:6px 0 0;color:#b8c6d6;font-size:14px;line-height:1.55}
        .adv-rules{border:1px solid #223041;border-radius:14px;background:#0b1420;padding:18px;margin-top:16px}
        .adv-rules ul{margin:0;padding-inline-start:20px;color:#c9d7e6;font-size:14.5px;line-height:1.65}
        .adv-final{margin-top:44px;border:1px solid #2b3f57;border-radius:16px;background:#0d1828;padding:24px 18px;text-align:center}
        .adv-final h2{margin-top:0}
        .adv-final p{color:#b8c6d6;font-size:15px;line-height:1.55;margin:0 auto 18px;max-width:46ch}
        @media(min-width:820px){
          .adv{padding:48px 24px 140px}
          .adv-hero{grid-template-columns:1.25fr .75fr;align-items:center}
          .adv-stats{grid-template-columns:repeat(4,1fr)}
          .adv-steps{grid-template-columns:repeat(3,1fr)}
        }
        @media(max-width:560px){
          .adv-price{flex-direction:column;align-items:flex-start;gap:6px}
          .adv-price__value{text-align:start;color:#f5c542}
          .adv-stat b{font-size:25px}
        }
      `}</style>
      <div className="adv-wrap">
        <section className="adv-hero">
          <div>
            <p className="adv-eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="adv-lead">{t.lead}</p>
            <a className="adv-cta" href={MAILTO}>{t.cta}</a>
            <p className="adv-note">{t.ctaNote}</p>
          </div>
          <aside className="adv-slot" aria-label={t.slotTitle}>
            <span className="adv-slot__label">{t.slotLabel}</span>
            <p className="adv-slot__title">{t.slotTitle}</p>
            <p className="adv-slot__text">{t.slotText}</p>
            <div className="adv-slot__bar" aria-hidden="true"><i /></div>
          </aside>
        </section>

        <section>
          <h2>{t.statsTitle}</h2>
          <div className="adv-stats">
            {t.stats.map((stat) => (
              <div className="adv-stat" key={stat.label}>
                <b dir="ltr">{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <p className="adv-note">{t.statsNote}</p>
        </section>

        <section>
          <h2>{t.pricesTitle}</h2>
          <p className="adv-sub">{t.pricesLead}</p>
          <div className="adv-prices">
            {t.prices.map((price) => (
              <div className="adv-price" key={price.name}>
                <div>
                  <div className="adv-price__name">
                    {price.name}
                    {price.tag ? <span className="adv-price__tag">{price.tag}</span> : null}
                  </div>
                  <div className="adv-price__detail">{price.detail}</div>
                </div>
                <div className="adv-price__value" dir="ltr">{price.price}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>{t.stepsTitle}</h2>
          <div className="adv-steps">
            {t.steps.map((step) => (
              <div className="adv-step" key={step.title}>
                <b>{step.title}</b>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>{t.rulesTitle}</h2>
          <div className="adv-rules">
            <ul>
              {t.rules.map((rule) => <li key={rule}>{rule}</li>)}
            </ul>
          </div>
        </section>

        <section className="adv-final">
          <h2>{t.finalTitle}</h2>
          <p>{t.finalText}</p>
          <a className="adv-cta" href={MAILTO}>{t.cta}</a>
          <p className="adv-note">{t.ctaNote}</p>
        </section>
      </div>
    </main>
  )
}
