import type { Metadata } from 'next'
import Navbar from '@/components/bttsbet/Navbar'
import Footer from '@/components/bttsbet/Footer'
import { frEnArAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Jouer de manière responsable',
  description: 'Repères de prévention, signes d’alerte et ressources d’aide pour garder le contrôle de sa pratique des jeux d’argent.',
  // LOT 4 (M4.2) : jumelle /en/jouer-responsable publiée (M4.0) → paire fr/en, canonical FR inchangé.
  alternates: { ...frEnArAlternates('/jouer-responsable', 'fr'), languages: { ...frEnArAlternates('/jouer-responsable', 'fr').languages, 'x-default': 'https://bttspredict.com/jouer-responsable' } },
}

export default function JouerResponsablePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#080D12] text-[#F2F6FA]">
        <header className="px-4 pt-16 pb-10 text-center">
          <span className="eyebrow">18+ · Prévention</span>
          <h1 className="text-4xl sm:text-5xl font-black mt-4 mb-4">Jouer de manière responsable</h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-cendre leading-relaxed">
            Les paris sportifs comportent un risque de perte. Ils ne constituent pas un revenu et aucun pronostic ne garantit un résultat.
          </p>
        </header>

        <div className="max-w-4xl mx-auto px-4 pb-16 space-y-8">
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-bold mb-4">Quelques règles de protection</h2>
            <ul className="list-disc pl-5 space-y-3 text-sm text-cendre leading-relaxed">
              <li>Fixez une limite de temps et un budget que vous pouvez perdre sans mettre en danger vos dépenses essentielles.</li>
              <li>Ne jouez jamais avec de l’argent emprunté et ne cherchez pas à récupérer vos pertes en augmentant vos mises.</li>
              <li>Ne considérez pas les paris comme un salaire, une solution financière ou un moyen de rembourser une dette.</li>
              <li>Faites une pause si le jeu provoque du stress, des conflits, des dettes ou perturbe votre sommeil et vos activités.</li>
              <li>Utilisez les limites de dépôt, les pauses et les outils d’auto-exclusion proposés par votre opérateur.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-bold mb-4">Signes qui doivent alerter</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-cendre leading-relaxed">
              <li>Vous jouez plus longtemps ou dépensez davantage que prévu.</li>
              <li>Vous tentez régulièrement de récupérer l’argent perdu.</li>
              <li>Vous cachez vos habitudes de jeu ou empruntez pour continuer.</li>
              <li>Vous ressentez de l’irritabilité ou de l’anxiété lorsque vous ne jouez pas.</li>
              <li>Le jeu affecte vos relations, votre travail, vos études ou vos dépenses essentielles.</li>
            </ul>
            <p className="text-sm text-cendre leading-relaxed mt-4">
              Si vous vous reconnaissez dans plusieurs de ces situations, interrompez les mises et demandez de l’aide à une personne de confiance ou à un professionnel de santé.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-bold mb-3">Ressource d’aide — France</h2>
            <p className="text-sm text-cendre leading-relaxed mb-4">
              Joueurs Info Service propose des informations, un espace d’échange et des moyens de contacter des professionnels. Consultez son site officiel pour les horaires et coordonnées à jour.
            </p>
            <a href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg px-4 py-3 text-sm font-bold bg-[#D7B75A] text-[#151515]">
              Joueurs Info Service — site officiel
            </a>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-bold mb-3">Sénégal et autres pays</h2>
            <p className="text-sm text-cendre leading-relaxed">
              Nous ne publions pas de numéro local sans source officielle à jour. Pour obtenir de l’aide, adressez-vous à un service de santé ou à une structure d’accompagnement reconnue dans votre pays. En cas de danger immédiat, contactez les services d’urgence locaux.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-xl font-bold mb-3">À propos de BTTSPredict</h2>
            <p className="text-sm text-cendre leading-relaxed">
              BTTSPredict est un site d’information et d’affiliation. Il ne prend pas de paris et ne reçoit pas de dépôts destinés aux bookmakers. Les statistiques de l’historique public décrivent des résultats passés et ne prédisent pas les résultats futurs.
            </p>
            <a href="/historique" className="inline-flex mt-4 text-sm font-semibold underline underline-offset-4">Consulter l’historique public</a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
