'use client'

export default function VipSports() {
  return (
    <section id="vip-sports" className="py-10 px-4">
      <div data-site-card="vip" className="max-w-2xl mx-auto rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
        <span className="eyebrow">BTTSPredict VIP</span>
        <h2 className="text-xl font-bold mt-3 mb-2">Accès VIP — football</h2>
        <p className="text-sm text-cendre leading-relaxed">
          L’offre publique BTTSPredict porte sur les marchés football BTTS et Over 2.5. Les autres sports et marchés ne sont pas annoncés comme disponibles.
        </p>
        <a href="/vip" className="inline-flex mt-5 rounded-lg px-5 py-3 text-sm font-bold bg-[#D7B75A] text-[#151515]">Voir les offres VIP</a>
      </div>
    </section>
  )
}
