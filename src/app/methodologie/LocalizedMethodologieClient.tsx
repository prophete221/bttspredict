'use client'

import type { ReactNode } from 'react'
import { Navbar, Footer, FreePredictions } from '@/components/bttsbet'
import { useLanguage } from '@/components/bttsbet/LanguageSwitcher'
import AnimatedTitle from '@/components/bttsbet/HeroWordmark'
import { localizedPath } from '@/lib/i18n'

const COPY = {
  fr: {
    badge: 'Méthodologie', title: 'Comment fonctionnent nos pronostics',
    intro: 'Chaque pronostic BTTSPredict porte sur BTTS, les deux équipes marquent, ou Over 2.5, au moins trois buts dans le match. Voici comment lire ces pronostics et ce que leurs probabilités signifient vraiment.',
    source: 'Ce que vous voyez sur le site', sourceBody: 'Chaque carte présente le match, le marché, la sélection retenue et sa probabilité estimée. Tous les matchs du calendrier ne donnent pas lieu à un pronostic : seules les rencontres avec une sélection retenue apparaissent dans les listes.',
    sources: 'D’où viennent les informations', espn: 'Calendriers, scores et logos d’équipes.', sportsdb: 'Source complémentaire pour confirmer certains scores finaux.',
    markets: 'Comment lire les chiffres', btts: 'Probabilité BTTS associée à la sélection : les deux équipes marquent au moins un but.', over: 'Probabilité Over 2.5 associée à la sélection : le match compte au moins trois buts.',
    limits: 'Les pronostics gratuits portent sur BTTS et Over 2.5. Un score exact ou un marché complémentaire, lorsqu’il est affiché, est présenté séparément avec sa propre estimation.',
    coverage: 'La liste des pronostics ne reprend pas le calendrier complet des championnats : elle ne contient que les rencontres pour lesquelles une sélection est publiée.',
    quality: 'Après le match', qualityBody: 'Une fois la rencontre terminée, le pronostic est classé gagné ou perdu à partir du score final, et il rejoint l’historique sans être modifié. Une probabilité élevée ne transforme jamais un match en résultat acquis.',
    risk: 'Une estimation n’est pas une garantie. Les paris sportifs comportent un risque de perte. 18+.', cta: 'Voir les picks disponibles', responsible: 'Jouer de manière responsable',
  },
  en: {
    badge: 'Methodology', title: 'How our predictions work',
    intro: 'Every BTTSPredict prediction is about one of two markets: BTTS, both teams score, or Over 2.5, at least three goals in the match. Here is how to read these predictions and what their probabilities really mean.',
    source: 'What you see on the site', sourceBody: 'Each card shows the match, the market, the selected outcome and its estimated probability. Not every fixture becomes a prediction: only matches with a selected outcome appear in the lists.',
    sources: 'Where the information comes from', espn: 'Fixtures, scores and team logos.', sportsdb: 'An additional source used to confirm some final scores.',
    markets: 'How to read the figures', btts: 'BTTS probability associated with the pick: both teams score at least once.', over: 'Over 2.5 probability associated with the pick: the match has at least three goals.',
    limits: 'Free predictions cover BTTS and Over 2.5. An exact score or extra market, when shown, appears separately with its own estimate.',
    coverage: 'The prediction list is not the full fixture calendar: it only contains matches for which a selection is published.',
    quality: 'After the match', qualityBody: 'Once the match is over, the prediction is marked won or lost from the final score and joins the history unchanged. A high probability never turns a match into a certainty.',
    risk: 'An estimate is not a guarantee. Sports betting carries a risk of loss. 18+.', cta: 'See available picks', responsible: 'Play responsibly',
  },
  ar: {
    badge: 'المنهجية', title: 'كيف تعمل توقعاتنا',
    intro: 'كل توقع في BTTSPredict يخص سوقاً من اثنين: BTTS، أن يسجل الفريقان، أو Over 2.5، ثلاثة أهداف أو أكثر في المباراة. إليك كيفية قراءة هذه التوقعات وما تعنيه احتمالاتها فعلاً.',
    source: 'ما تراه على الموقع', sourceBody: 'تعرض كل بطاقة المباراة والسوق والاختيار واحتماله التقديري. لا تتحول كل مباراة في الجدول إلى توقع: تظهر في القوائم فقط اللقاءات التي لها اختيار منشور.',
    sources: 'من أين تأتي المعلومات', espn: 'جداول المباريات والنتائج وشعارات الفرق.', sportsdb: 'مصدر إضافي لتأكيد بعض النتائج النهائية.',
    markets: 'كيفية قراءة الأرقام', btts: 'احتمال BTTS المرتبط بالاختيار: أن يسجل كل فريق هدفاً واحداً على الأقل.', over: 'احتمال Over 2.5 المرتبط بالاختيار: أن تسجل المباراة ثلاثة أهداف أو أكثر.',
    limits: 'التوقعات المجانية تخص BTTS وOver 2.5. النتيجة الدقيقة أو السوق الإضافي، عند عرضه، يظهر منفصلاً مع تقديره الخاص.',
    coverage: 'قائمة التوقعات ليست جدول المباريات الكامل: تحتوي فقط على اللقاءات التي نُشر لها اختيار.',
    quality: 'بعد المباراة', qualityBody: 'بعد انتهاء اللقاء، يُصنَّف التوقع فائزاً أو خاسراً بناءً على النتيجة النهائية وينضم إلى السجل دون تغيير. الاحتمال المرتفع لا يجعل أي مباراة نتيجة مضمونة.',
    risk: 'التقدير ليس ضماناً. تنطوي المراهنات على خطر الخسارة. +18.', cta: 'عرض الاختيارات المتاحة', responsible: 'العب بمسؤولية',
  },
} as const

export default function LocalizedMethodologieClient({ initialSeedFeed }: { initialSeedFeed?: import('@/lib/predictions-static-feed').CompactPublicSeed }) {
  const { lang } = useLanguage()
  const copy = COPY[lang]
  const sourceLabel = lang === 'ar' ? 'المصادر' : lang === 'en' ? 'Sources' : 'Sources'

  return (
    <div className="min-h-screen bg-[#0B0F14] flex flex-col text-[#F2F6FA]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar />
      <main id="main-content" className="flex-1">
        <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
          <header className="mb-10">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-4" style={{ backgroundColor: 'rgba(127, 162, 198, 0.16)', color: '#2F7DFF', border: '1px solid rgba(127, 162, 198, 0.30)' }}>{copy.badge}</span>
            <AnimatedTitle as="h1" text={copy.title} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }} />
            <p className="text-base text-[#9DABBB] leading-relaxed">{copy.intro}</p>
          </header>
          <Section title={copy.source}><p>{copy.sourceBody}</p></Section>
          <Section title={copy.sources}>
            <Card title="ESPN">{copy.espn}</Card>
            <Card title="TheSportsDB">{copy.sportsdb}</Card>
            <p className="mt-4 text-xs">{sourceLabel}: ESPN, TheSportsDB. {copy.risk}</p>
          </Section>
          <Section title={copy.markets}>
            <Card title="BTTS">{copy.btts}</Card>
            <Card title="Over 2.5">{copy.over}</Card>
            <p className="mt-3 text-xs">{copy.limits}</p>
            <p className="mt-3 text-xs">{copy.coverage}</p>
          </Section>
          <Section title={copy.quality}><p>{copy.qualityBody}</p></Section>
          <div className="pt-8 border-t border-[#6B7A8C] flex flex-wrap justify-center gap-3">
            <a href={localizedPath('/btts/predictions/today', lang)} className="px-5 py-2.5 rounded-[10px] text-sm font-bold" style={{ backgroundColor: '#2F7DFF', color: '#FFFFFF' }}>{copy.cta}</a>
            <a href={localizedPath('/jouer-responsable', lang)} className="px-5 py-2.5 rounded-[10px] text-sm font-bold" style={{ border: '1px solid #F87171', color: '#F87171' }}>{copy.responsible}</a>
          </div>
        </article>
        <section className="max-w-5xl mx-auto px-4 py-8"><FreePredictions initialSeedFeed={initialSeedFeed} /></section>
      </main>
      <Footer />
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mb-10"><h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>{title}</h2><div className="text-sm text-[#9DABBB] leading-relaxed space-y-3">{children}</div></section>
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return <div data-site-card="true" className="p-4 rounded-xl mb-3" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}><h3 className="text-base font-bold mb-2 text-[#F2F6FA]">{title}</h3><p className="text-xs text-[#9DABBB] leading-relaxed">{children}</p></div>
}
