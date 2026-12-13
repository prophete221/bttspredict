import Link from 'next/link'

/**
 * Section de maillage interne « codes promo » pour les pages de pronostics.
 *
 * Objectif (audit GSC 2026-12) : les pages promotionnelles recevaient ~3 700
 * impressions sur 3 mois pour 2 clics, faute d'autorité interne (les seuls
 * liens entrants étaient des bandeaux/footer). Cette section insère des liens
 * contextuels, au fil du contenu, depuis les pages qui classent le mieux
 * (BTTS/Over 2.5 du jour) vers les quatre guides codes promo FR/EN/AR.
 *
 * Rédaction honnête : aucune promesse de gain, aucun montant garanti ; le
 * code exact est affiché et le lecteur est renvoyé vers la vérification
 * auprès de l'opérateur. Conforme aux règles du projet (pas de keyword
 * stuffing, pas de fausse promesse).
 */

type Lang = 'fr' | 'en' | 'ar'

const LINKS: { href: string; label: Record<Lang, string>; sub: Record<Lang, string> }[] = [
  {
    href: '/code-promo-linebet',
    label: { fr: 'Code promo Linebet VISION221', en: 'Linebet promo code VISION221', ar: 'برومو كود Linebet VISION221' },
    sub: { fr: 'Guide d’activation et vérifications avant dépôt', en: 'Activation guide and checks before deposit', ar: 'دليل التفعيل والتحقق قبل الإيداع' },
  },
  {
    href: '/code-promo-1xbet',
    label: { fr: 'Code promo 1xBet vipbtts', en: '1xBet promo code vipbtts', ar: 'برومو كود 1xBet vipbtts' },
    sub: { fr: 'Où saisir le code et quoi contrôler', en: 'Where to enter the code and what to check', ar: 'أين تُدخل الرمز وما يجب التحقق منه' },
  },
  {
    href: '/code-promo-melbet',
    label: { fr: 'Code promo Melbet Bttswin', en: 'Melbet promo code Bttswin', ar: 'برومو كود Melbet Bttswin' },
    sub: { fr: 'Code exact et conditions à lire chez Melbet', en: 'Exact code and terms to read with Melbet', ar: 'الرمز الدقيق والشروط لدى Melbet' },
  },
  {
    href: '/bonus-888starz',
    label: { fr: 'Code promo 888Starz btts221', en: '888Starz promo code btts221', ar: 'برومو كود 888Starz btts221' },
    sub: { fr: 'Avantages confirmés : bonus de 300 %, cashback et free spins', en: 'Confirmed benefits: 300% bonus, cashback and free spins', ar: 'المزايا المؤكدة: مكافأة 300% واسترداد نقدي ولفات مجانية' },
  },
]

const COPY: Record<Lang, {
  heading: string
  intro: string
  note: string
  aria: string
}> = {
  fr: {
    heading: 'Vous ouvrez un compte chez un opérateur partenaire ?',
    intro: 'Les pronostics BTTSPredict restent gratuits et sans inscription. Si vous vous inscrivez chez l’un de nos opérateurs partenaires, copiez d’abord le code promo correspondant, puis vérifiez les conditions de l’offre directement chez l’opérateur.',
    note: '18+ · Les paris comportent un risque de perte · Aucun gain n’est garanti · Liens d’affiliation rémunérés',
    aria: 'Codes promo des bookmakers partenaires',
  },
  en: {
    heading: 'Opening an account with a partner operator?',
    intro: 'BTTSPredict picks stay free to read, with no sign-up. If you register with one of our partner operators, copy the matching promo code first, then review the offer terms directly with the operator.',
    note: '18+ · Betting carries a risk of loss · No winnings are guaranteed · Paid affiliate links',
    aria: 'Partner bookmaker promo codes',
  },
  ar: {
    heading: 'هل تفتح حساباً لدى أحد المشغّلين الشركاء؟',
    intro: 'تبقى اختيارات BTTSPredict مجانية للتصفح وبدون تسجيل. إذا سجّلت لدى أحد المشغّلين الشركاء، انسخ الرمز الترويجي المناسب أولاً، ثم راجع شروط العرض لدى المشغّل مباشرة.',
    note: '+18 · المراهنات تنطوي على خطر الخسارة · لا توجد أرباح مضمونة · روابط تسويق بالعمولة',
    aria: 'رموز المشغّلين الشركاء الترويجية',
  },
}

export default function PromoCodeSection({ lang }: { lang: Lang }) {
  const copy = COPY[lang]
  const prefix = lang === 'fr' ? '' : `/${lang}`
  return (
    <section
      lang={lang}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      aria-label={copy.aria}
      data-promo-section={lang}
      className="max-w-5xl mx-auto px-4 pb-10"
    >
      <div data-site-card="true" className="rounded-xl p-5" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
        <h2 className="text-lg font-bold text-[#F2F6FA]" style={{ fontFamily: 'Poppins, sans-serif' }}>{copy.heading}</h2>
        <p className="mt-2 text-sm text-[#9DABBB] leading-relaxed max-w-3xl">{copy.intro}</p>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={`${prefix}${link.href}`}
                data-site-card="sub" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]"
                style={{ backgroundColor: '#0B0F14', border: '1px solid #6B7A8C' }}
              >
                <div className="text-sm font-bold text-[#F2F6FA]">{link.label[lang]} →</div>
                <div className="text-xs text-[#9DABBB] mt-1">{link.sub[lang]}</div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-[#9DABBB]">{copy.note}</p>
      </div>
    </section>
  )
}
