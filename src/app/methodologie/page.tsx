import type { Metadata } from 'next'
import { Navbar, Footer, FreePredictions } from '@/components/bttsbet'
import AnimatedTitle from '@/components/bttsbet/HeroWordmark'
import { getInitialPredictionsSeed } from '@/lib/predictions-static-feed'
import { frEnAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Méthodologie',
  description: "Découvrez les données, filtres et limites utilisés pour analyser BTTS et Over 2,5. Méthode transparente, résultats vérifiables et aucune garantie.",
  alternates: frEnAlternates('/methodologie', 'fr'),
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Méthodologie | BTTSPredict',
    description: "Découvrez les données, filtres et limites utilisés pour analyser BTTS et Over 2,5. Méthode transparente, résultats vérifiables et aucune garantie.",
    url: 'https://bttspredict.com/methodologie',
    type: 'article',
  },
}

export default function MethodologiePage() {
  // LOT 3 : graine projetée transmise en props (SSR) — contenu statique inchangé, JSON hors bundle.
  const predictionsSeed = getInitialPredictionsSeed()
  return (
    <div className="content-page method-page min-h-screen flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        <article className="legal-page__main max-w-3xl mx-auto px-4 py-12 sm:py-16">
          <header className="mb-10">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-4"
              style={{ backgroundColor: 'rgba(127, 162, 198, 0.16)', color: '#2F7DFF', border: '1px solid rgba(127, 162, 198, 0.30)' }}>
              Méthodologie
            </span>
            <AnimatedTitle
              as="h1"
              text="Notre méthodologie d’analyse"
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            />
            <p className="text-base text-[#9DABBB] leading-relaxed">
              Sur BTTSPredict, chaque pronostic porte sur l'un de deux marchés : BTTS, les deux équipes marquent, ou Over 2.5, au moins trois buts dans le match. Cette page explique comment lire ces pronostics, d'où viennent les informations affichées et ce qu'elles ne permettent pas de conclure.
            </p>
          </header>

          {/* Section 1 — Approche générale */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              1. Ce que vous voyez sur le site
            </h2>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
              Chaque carte de pronostic présente le match, le marché choisi, la sélection retenue et la probabilité qui lui est associée. Cette probabilité est une estimation : elle aide à comparer les matchs entre eux, elle ne dit pas ce qui va se passer sur le terrain.
            </p>
            <p className="text-sm text-[#9DABBB] leading-relaxed">
              Tous les matchs du calendrier ne donnent pas lieu à un pronostic. Seules les rencontres pour lesquelles une sélection a été retenue apparaissent dans les listes, ce qui explique qu'un match connu puisse ne pas y figurer.
            </p>
          </section>

          {/* Section 2 — Sources de données */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              2. Sources de données
            </h2>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-4">
              Les calendriers, scores et logos d'équipes proviennent de sources sportives publiques :
            </p>
            <div className="space-y-3">
              <div className="p-4 rounded-xl" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
                <h3 className="text-base font-bold mb-2 text-[#F2F6FA]">ESPN</h3>
                <p className="text-xs text-[#9DABBB] leading-relaxed">
                  Calendrier des matchs, scores et logos d'équipes, pour les principales ligues européennes et nord-américaines.
                </p>
              </div>
              <div className="p-4 rounded-xl" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
                <h3 className="text-base font-bold mb-2 text-[#F2F6FA]">TheSportsDB</h3>
                <p className="text-xs text-[#9DABBB] leading-relaxed">
                  Source complémentaire, utilisée pour confirmer certains scores finaux.
                </p>
              </div>
            </div>
            <p className="text-xs text-[#9DABBB] mt-4 leading-relaxed">
              Ces informations servent de contexte : identifier le match, suivre son score, vérifier son résultat. Elles ne constituent pas, à elles seules, un pronostic.
            </p>
          </section>

          {/* Section 3 — Marchés couverts */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              3. Marchés couverts
            </h2>
            <div className="space-y-3">
              <div className="p-4 rounded-xl flex items-start gap-3" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(169, 196, 223, 0.15)' }}>
                  <span className="text-xs font-bold text-[#2F7DFF]">BT</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#F2F6FA] mb-1">BTTS (Both Teams To Score)</h3>
                  <p className="text-xs text-[#9DABBB] leading-relaxed">
                    Les deux équipes marquent au moins un but chacune. Un score de 1-1, 2-1 ou 3-2 valide ce marché ; un 1-0 ou un 0-0 le fait échouer.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-xl flex items-start gap-3" style={{ backgroundColor: '#141C25', border: '1px solid #6B7A8C' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(169, 196, 223, 0.15)' }}>
                  <span className="text-xs font-bold text-[#2F7DFF]">O2</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#F2F6FA] mb-1">Over 2.5 goals</h3>
                  <p className="text-xs text-[#9DABBB] leading-relaxed">
                    Le match compte au moins trois buts au total, peu importe qui les marque. Un 2-1 valide ce marché, un 1-1 non.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-xs text-[#9DABBB] mt-3 leading-relaxed">
              Les pronostics gratuits du site portent sur ces deux marchés. Lorsqu'un score exact ou un marché complémentaire est affiché, il est présenté séparément, avec sa propre estimation.
            </p>
          </section>

          {/* Section 4 — Ligues couvertes */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              4. Ligues couvertes
            </h2>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
              Autour de chaque pronostic, vous pouvez trouver des éléments de contexte lorsqu'ils sont disponibles : forme récente des équipes, cotes, compétition. Ils aident à lire la rencontre, sans remplacer la sélection affichée.
            </p>
            <p className="text-sm text-[#9DABBB] leading-relaxed">
              Onze compétitions disposent de pages dédiées sur le site. La liste des pronostics ne reprend pas le calendrier complet des championnats : elle ne contient que les rencontres pour lesquelles une sélection est publiée.
            </p>
          </section>

          {/* Section 5 — Contrôles avant publication */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              5. Avant la publication d'un pronostic
            </h2>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
              Avant d'apparaître sur le site, chaque pronostic est vérifié sur des points simples :
            </p>
            <ul className="space-y-2 text-sm text-[#9DABBB]">
              <li className="flex items-start gap-2"><span className="text-[#2F7DFF]">✓</span> <span>Le marché est bien BTTS ou Over 2.5, avec une sélection claire.</span></li>
              <li className="flex items-start gap-2"><span className="text-[#2F7DFF]">✓</span> <span>Le match, sa date et son heure de coup d&apos;envoi sont identifiés sans ambiguïté.</span></li>
              <li className="flex items-start gap-2"><span className="text-[#2F7DFF]">✓</span> <span>Aucun doublon, et aucune sélection contradictoire pour le même match.</span></li>
              <li className="flex items-start gap-2"><span className="text-[#2F7DFF]">✓</span> <span>Les matchs déjà commencés ne figurent plus parmi les pronostics à venir.</span></li>
              <li className="flex items-start gap-2"><span className="text-[#2F7DFF]">✓</span> <span>Les pronostics à venir restent visibles jusqu'au coup d&apos;envoi.</span></li>
            </ul>
          </section>

          {/* Section 6 — Couverture et robustesse */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              6. Ce que les chiffres ne disent pas
            </h2>
            <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(47, 125, 255, 0.06)', border: '1px solid rgba(47, 125, 255, 0.2)' }}>
              <ul className="space-y-2 text-sm text-[#9DABBB]">
                <li>• La liste des pronostics n'est pas le calendrier complet des championnats.</li>
                <li>• Forme récente, cotes et statistiques d&apos;équipe sont des éléments de contexte, pas des certitudes.</li>
                <li>• Une probabilité élevée ne transforme jamais un match en résultat acquis.</li>
                <li>• Quand aucune sélection n'est retenue pour un match, le site n'invente pas de pronostic pour remplir la page.</li>
              </ul>
            </div>
          </section>

          {/* Section 7 - Sélections publiques */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              7. Lire les listes de pronostics
            </h2>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
              Les listes présentent les pronostics marché par marché, sans classement artificiel. Les filtres proposés servent uniquement à réduire l'affichage, par exemple pour ne voir que le BTTS ou qu'une compétition.
            </p>
            <ul className="space-y-2 text-sm text-[#9DABBB]">
              <li>• BTTS et Over 2.5 sont affichés séparément, chacun avec sa probabilité.</li>
              <li>• Comparez les probabilités entre matchs du même marché plutôt qu'entre marchés différents.</li>
              <li>• Un pronostic dont le match a commencé bascule dans le suivi des résultats.</li>
            </ul>
          </section>

          {/* Section 8 — Historique */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              8. L'historique des résultats
            </h2>
            <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
              Depuis le <strong className="text-[#F2F6FA]">8 août 2026</strong>, chaque pronostic publié est conservé tel quel et son résultat est ajouté après le match :
            </p>
            <ul className="space-y-2 text-sm text-[#9DABBB]">
              <li>• Le pronostic publié ne change jamais après coup.</li>
              <li>• Le résultat est établi à partir du score final du match.</li>
              <li>• Gagnés, perdus et en attente sont comptés séparément dans l'historique.</li>
              <li>• Vous pouvez consulter cet historique à tout moment pour juger sur pièces.</li>
            </ul>
          </section>

          {/* Section 9 — Probabilité et transparence */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              9. Probabilité, pas certitude
            </h2>
            <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(47, 125, 255, 0.06)', border: '1px solid rgba(47, 125, 255, 0.2)' }}>
              <p className="text-sm text-[#9DABBB] leading-relaxed mb-3">
                La probabilité affichée est l'estimation associée à la sélection. Ce n'est ni un taux de réussite passé, ni une promesse : un pronostic estimé à 70 % échoue, en moyenne, environ trois fois sur dix.
              </p>
              <p className="text-sm text-[#9DABBB] leading-relaxed">
                <strong className="text-[#2F7DFF]">Aucun résultat futur n'est garanti.</strong> Les paris sportifs comportent un risque de perte. Ne pariez jamais plus que ce que vous pouvez vous permettre de perdre. 18+.
              </p>
            </div>
          </section>

          {/* Liens utiles */}
          <section className="pt-8 border-t border-[#6B7A8C]">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href="/btts/predictions/today" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-sm font-bold transition-all"
                style={{ backgroundColor: '#2F7DFF', color: '#FFFFFF' }}>
                Voir les pronostics du jour →
              </a>
              <a href="/jouer-responsable" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-sm font-bold transition-all"
                style={{ backgroundColor: 'transparent', color: '#F87171', border: '1px solid rgba(255, 122, 122, 0.3)' }}>
                Jouer responsable →
              </a>
            </div>
          </section>
        </article>
              <section className="max-w-5xl mx-auto px-4 py-8">
          <FreePredictions initialSeedFeed={predictionsSeed} />
        </section>
      </main>

      <Footer />
    </div>
  )
}
