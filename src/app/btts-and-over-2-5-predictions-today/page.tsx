import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import AnimatedTitle from '@/components/bttsbet/HeroWordmark'
import { frEnArAlternates } from '@/lib/seo'
import PromoCodeSection from '@/components/bttsbet/PromoCodeSection'
import { getInitialPredictionsSeed } from '@/lib/predictions-static-feed'


const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })
const MatchList = dynamic(() => import('@/components/bttsbet/MatchList'), { loading: () => null })

/**
 * Page française « Pronostics BTTS + Over 2,5 du jour ».
 *
 * Historique SEO (audit GSC 2026-12) : cette route servait un contenu anglais
 * avec canonical vers /en/… — Google la traitait comme duplicata de la page
 * EN (position ~50, ~1 200 impressions perdues). Elle est désormais une vraie
 * page FR autonome : contenu français, canonical propre, hreflang fr↔en,
 * et elle porte la section codes promo en français (audience Sénégal, Côte
 * d'Ivoire, Cameroun — requêtes « btts pronostic », « btts aujourd'hui »).
 * La page EN reste inchangée et protégée par les tests SEO.
 */

export const metadata: Metadata = {
  title: 'Pronostics BTTS + Over 2,5 du jour',
  description: 'Pronostics BTTS et Over 2,5 du jour : un match n’est listé que si les deux sélections validées sont publiées. Consultation gratuite, historique public vérifié. Aucun résultat futur n’est garanti. 18+.',
  alternates: frEnArAlternates('/btts-and-over-2-5-predictions-today', 'fr'),
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Pronostics BTTS + Over 2,5 du jour | BTTSPredict',
    description: 'Les matchs du jour avec des sélections validées pour les deux marchés : BTTS et Over 2,5. Aucun résultat futur n’est garanti. 18+.',
    url: 'https://bttspredict.com/btts-and-over-2-5-predictions-today',
    type: 'website',
    locale: 'fr_FR',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }],
  },
}

export default function BttsAndOver25Page() {
  // LOT 3 : graine projetée en props (SSR) — contenu statique inchangé, JSON hors bundle.
  const predictionsSeed = getInitialPredictionsSeed()
  return (
    <div className="page-design page-design--combo min-h-screen bg-[#0B0F14] flex flex-col text-[#F2F6FA]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <nav aria-label="Fil d'Ariane" className="text-xs text-[#9DABBB] mb-4 max-w-5xl mx-auto px-4 pt-8">
          <Link href="/" className="hover:text-[#2F7DFF]">Accueil</Link>
          <span className="mx-1">/</span>
          <span className="text-[#9DABBB]">BTTS + Over 2,5 du jour</span>
        </nav>

        <section className="max-w-5xl mx-auto px-4 pt-4 pb-6">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-4"
            style={{ backgroundColor: 'rgba(127, 162, 198, 0.16)', color: '#2F7DFF', border: '1px solid rgba(127, 162, 198, 0.30)' }}>
            BTTS + Over 2,5 · Combiné
          </span>
          <AnimatedTitle
            as="h1"
            text="Pronostics BTTS et Over 2,5 du jour"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          />
          <p className="text-base sm:text-lg text-[#9DABBB] leading-relaxed mb-3 max-w-3xl mx-auto">
            Retrouvez les matchs à venir uniquement lorsqu’une sélection publique validée existe pour <strong>les deux équipes marquent</strong> (BTTS) <strong>et</strong> pour <strong>Over 2,5 buts</strong>. Un match qui n’a que l’un des deux pronostics n’apparaît pas ici.
          </p>
          <p className="text-sm text-[#9DABBB] leading-relaxed max-w-3xl mx-auto">
            Une sélection n’est affichée que si les deux marchés passent la validation. Aucun résultat futur n’est garanti. 18+.
          </p>
          <p className="text-xs text-[#9DABBB] leading-relaxed max-w-3xl mx-auto mt-1" lang="en">
            A pick is shown only when both market selections pass validation. No future result is guaranteed. 18+.
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-4 pb-8">
          <MatchList variant="free" marketFilter="combined" initialSeedFeed={predictionsSeed} />
        </section>

        <section className="max-w-5xl mx-auto px-4 pb-8">
          <div className="rounded-xl p-5" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
            <h2 className="text-lg font-bold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
              BTTS + Over 2,5 : que signifie ce marché combiné ?
            </h2>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
              <strong>BTTS (les deux équipes marquent)</strong> signifie que chaque équipe inscrit au moins un but. <strong>Over 2,5</strong> signifie que le match compte au moins 3 buts en tout. Quand <strong>les deux conditions sont réunies</strong>, le score final ressemble à 2-1, 1-2, 2-2, 3-1, 1-3, etc.
            </p>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
              <strong>Pourquoi combiner les deux marchés ?</strong> Cette page exige une sélection validée séparément pour chaque marché. Elle ne calcule ni ne déduit localement un marché manquant.
            </p>
            <p className="text-sm text-[#9DABBB] leading-relaxed">
              Pour les détails de publication et de vérification, consultez notre <Link href="/methodologie" className="text-[#2F7DFF] underline">page méthodologie</Link>.
            </p>
          </div>
        </section>

        <PromoCodeSection lang="fr" />

        {/* Quick Links — internal linking */}
        <section className="max-w-3xl mx-auto px-4 pb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Autres marchés du jour
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/btts/predictions/today" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]"
              style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
              <div className="text-sm font-bold text-[#F2F6FA]">Pronostics BTTS du jour</div>
              <div className="text-xs text-[#9DABBB] mt-1">Les deux équipes marquent</div>
            </Link>
            <Link href="/over-2-5/predictions/today" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]"
              style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
              <div className="text-sm font-bold text-[#F2F6FA]">Pronostics Over 2,5 du jour</div>
              <div className="text-xs text-[#9DABBB] mt-1">Total de buts ≥ 3</div>
            </Link>
            <Link href="/ai-correct-score-predictions" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]"
              style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
              <div className="text-sm font-bold text-[#F2F6FA]">Score exact IA</div>
              <div className="text-xs text-[#9DABBB] mt-1">Affiché après validation</div>
            </Link>
            <Link href="/resultats-verifies" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]"
              style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
              <div className="text-sm font-bold text-[#F2F6FA]">Résultats vérifiés</div>
              <div className="text-xs text-[#9DABBB] mt-1">Historique gagnés et perdus</div>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
