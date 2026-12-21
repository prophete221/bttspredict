'use client'

import { Navbar, Footer, MatchList } from '@/components/bttsbet'
import ResultatsClient from './ResultatsClient'
import { useLanguage } from '@/components/bttsbet/LanguageSwitcher'
import AnimatedTitle from '@/components/bttsbet/HeroWordmark'
import type { ArchiveSummary } from '@/lib/archive-summary'

export default function ResultatsLocalizedShell({ initialData, archiveSummary, initialSeedFeed }: { initialData: unknown; archiveSummary: ArchiveSummary | null; initialSeedFeed?: import('@/lib/predictions-static-feed').CompactPublicSeed }) {
  const { lang } = useLanguage()
  const copy = lang === 'fr' ? {
    title: 'Résultats vérifiés des pronostics', intro: 'Bilan des résultats archivés et détail des pronostics vérifiés après les matchs.', rule: 'Règle d’intégrité :', body: 'Aucun pronostic n’est modifié ou supprimé après publication. Chaque entrée contient la date, le match, le marché, la probabilité, le score final, le résultat et la source ESPN. Les performances historiques ne garantissent pas les résultats futurs. 18+ — Jeu responsable.'
  } : lang === 'en' ? {
    title: 'Verified prediction results', intro: 'A summary of archived results and details of predictions verified after the matches.', rule: 'Integrity rule:', body: 'No prediction is modified or deleted after publication. Each entry contains the date, match, market, probability, final score, result and ESPN verification source. Historical performance does not guarantee future results. 18+ — Play responsibly.'
  } : {
    title: 'نتائج التوقعات الموثقة', intro: 'جميع التوقعات موثقة مقابل نتائج حقيقية من ESPN. لا يتم تعديل أو حذف أي توقع بعد نشره.', rule: 'قاعدة النزاهة:', body: 'لا يتم تعديل أو حذف أي توقع بعد نشره. يتضمن كل سجل التاريخ والمباراة والسوق والاحتمال والنتيجة النهائية ومصدر التحقق من ESPN. الأداء السابق لا يضمن النتائج المستقبلية. 18+ — العب بمسؤولية.'
  }

  return (
    <div className="min-h-screen bg-[#0B0F14] flex flex-col text-[#F2F6FA]">
      <Navbar />
      <main id="main-content" className="flex-1 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8"><AnimatedTitle as="h1" text={copy.title} className="text-3xl font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }} /><p className="text-sm text-[#9DABBB]">{copy.intro}</p></div>
          <ResultatsClient initialData={initialData} archiveSummary={archiveSummary} />
          <div className="mt-8 p-4 rounded-xl bg-[#141C25] border border-[#6B7A8C]"><p className="text-[11px] text-[#9DABBB] leading-relaxed"><strong className="text-[#9DABBB]">{copy.rule}</strong> {copy.body}</p></div>
        </div>
        <section className="max-w-5xl mx-auto px-4 py-8"><MatchList variant="free" initialSeedFeed={initialSeedFeed} /></section>
      </main>
      <Footer />
    </div>
  )
}
