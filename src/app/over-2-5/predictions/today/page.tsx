import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { getDakarDateString } from '@/lib/dakar-date'
import AnimatedTitle from '@/components/bttsbet/HeroWordmark'
import VipButtons from '@/components/bttsbet/VipButtons'
import PromoCodeSection from '@/components/bttsbet/PromoCodeSection'
import { getInitialPredictionsSeed } from '@/lib/predictions-static-feed'


const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })
const MatchList = dynamic(() => import('@/components/bttsbet/MatchList'), { loading: () => null })

const TITLE = 'Pronostics Over 2,5 du jour'
const DESCRIPTION = 'Sélections Over 2,5 à venir affichées après validation. Aucun résultat futur n’est garanti. 18+.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://bttspredict.com/over-2-5/predictions/today',
    languages: {
      fr: 'https://bttspredict.com/over-2-5/predictions/today',
      en: 'https://bttspredict.com/en/over-2-5/predictions/today',
      'x-default': 'https://bttspredict.com/over-2-5/predictions/today',
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://bttspredict.com/over-2-5/predictions/today',
    siteName: 'BTTSPredict',
    type: 'website',
    locale: 'fr_FR',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict' }],
  },
}

export default function Over25PredictionsTodayPage() {
  const dakarDate = getDakarDateString()
  const dakarDateLabel = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Africa/Dakar',
    dateStyle: 'full',
  }).format(new Date(`${dakarDate}T12:00:00Z`))

  return (
    <div className="page-design page-design--over25 min-h-screen bg-[#0B0F14] flex flex-col text-[#F2F6FA]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <nav aria-label="Fil d'Ariane" className="text-xs text-[#9DABBB] mb-4 max-w-5xl mx-auto px-4 pt-6 sm:pt-8">
          <Link href="/" className="hover:text-[#2F7DFF]">Accueil</Link>
          <span className="mx-1">/</span>
          <span className="text-[#9DABBB]">Over 2.5 Today</span>
        </nav>

        <section className="over25-intro-section max-w-5xl mx-auto px-4 pt-2 pb-6 sm:pt-4">
          <div className="page-design__hero over25-intro-panel rounded-2xl p-5 sm:p-7">
            <div className="over25-meta-row flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                style={{ backgroundColor: 'rgba(47, 125, 255, 0.12)', color: '#2F7DFF', border: '1px solid rgba(47, 125, 255, 0.25)' }}>
                Over 2.5 · 3 buts ou plus
              </span>
              <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold" style={{ backgroundColor: 'rgba(52, 211, 153, 0.12)', color: '#4CC38A', border: '1px solid rgba(52, 211, 153, 0.28)' }}>
                Aujourd&apos;hui · {dakarDateLabel}
              </span>
            </div>
            <AnimatedTitle
              as="h1"
              text="Pronostics Over 2.5 du jour"
              className="over25-title text-3xl sm:text-4xl md:text-5xl font-bold mb-3"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            />
            <p className="over25-intro text-base sm:text-lg text-[#9DABBB] leading-relaxed max-w-3xl">
              Les matchs à venir pour lesquels un pick Over 2,5 validé est disponible : au moins trois buts au total. Les matchs sans pick Over sont exclus.
            </p>
            <div className="over25-actions mt-5 flex flex-wrap items-center gap-3">
              <a href="#over25-dashboard" className="inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]" style={{ backgroundColor: '#2F7DFF', color: '#FFFFFF' }}>
                Voir les matchs du jour
              </a>
              <Link href="/methodologie" className="inline-flex min-h-11 items-center justify-center rounded-xl border px-5 py-3 text-sm font-semibold transition hover:border-[#2F7DFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]" style={{ borderColor: '#6B7A8C', color: '#F2F6FA' }}>
                Comprendre la méthode
              </Link>
            </div>
            <div className="over25-vip-actions mt-3">
              <VipButtons locale="fr" />
            </div>
            <p className="over25-note mt-4 text-xs text-[#7F98A4]">Mise à jour 4 fois par jour · Aucun gain garanti · 18+</p>
          </div>
        </section>

        <section id="over25-dashboard" aria-label="Pronostics Over 2.5 du jour" className="over25-results-section max-w-5xl mx-auto px-4 pb-10 scroll-mt-6">
          <MatchList variant="free" marketFilter="over25" initialSeedFeed={getInitialPredictionsSeed()} />
        </section>

        <section className="over25-info-section max-w-3xl mx-auto px-4 pb-10">
          <div className="over25-info-card rounded-xl p-5" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
            <h2 className="text-lg font-bold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Comprendre Over 2.5 en 30 secondes
            </h2>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
              <strong>Over 2.5</strong> est validé si le match produit au moins 3 buts, quel que soit le vainqueur : 2-1, 3-0, 1-2 et 4-1 sont gagnants ; 0-0, 1-0, 1-1 et 2-0 ne le sont pas.
            </p>
            <p className="text-sm text-[#9DABBB] leading-relaxed">
              À la différence du BTTS, Over 2.5 mesure le total de buts et non le fait que les deux équipes marquent. Consultez notre <Link href="/methodologie" className="text-[#2F7DFF] underline">méthodologie documentée</Link> pour le détail.
            </p>
          </div>
        </section>

        <section className="over25-related-section max-w-3xl mx-auto px-4 pb-12">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Accès rapides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/btts/predictions/today" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
              <div className="text-sm font-bold text-[#F2F6FA]">Prédictions BTTS du jour →</div>
              <div className="text-xs text-[#9DABBB] mt-1">Les deux équipes marquent</div>
            </Link>
            <Link href="/btts-and-over-2-5-predictions-today" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
              <div className="text-sm font-bold text-[#F2F6FA]">BTTS + Over 2,5 combiné →</div>
              <div className="text-xs text-[#9DABBB] mt-1">Les deux critères réunis</div>
            </Link>
            <Link href="/ai-correct-score-predictions" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
              <div className="text-sm font-bold text-[#F2F6FA]">Score exact IA →</div>
              <div className="text-xs text-[#9DABBB] mt-1">Probabilités des scores exacts</div>
            </Link>
            <Link href="/over-2-5/statistics" className="block p-4 rounded-xl transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7DFF]" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
              <div className="text-sm font-bold text-[#F2F6FA]">Statistiques Over 2,5 →</div>
              <div className="text-xs text-[#9DABBB] mt-1">Statistiques par ligue</div>
            </Link>
          </div>
        </section>

        <PromoCodeSection lang="fr" />
      </main>
      <Footer />
    </div>
  )
}
