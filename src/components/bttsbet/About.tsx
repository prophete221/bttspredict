'use client'

export default function About() {
  return (
    <section id="about-bttspredict" className="section-pad">
      <div className="max-w-3xl mx-auto text-center">
        <span className="eyebrow">À propos</span>
        <h2 className="section-title mt-3 mb-4">BTTSPredict</h2>
        <p className="section-subtitle">
          BTTSPredict publie des sélections de football sur les marchés BTTS et Over 2.5. Les sélections publiques, leur méthodologie et les résultats vérifiés sont consultables sur le site. Les statistiques historiques ne garantissent aucun résultat futur.
        </p>
        <a href="/methodologie" className="inline-flex mt-6 text-sm font-semibold underline underline-offset-4">Consulter la méthodologie</a>
      </div>
    </section>
  )
}
