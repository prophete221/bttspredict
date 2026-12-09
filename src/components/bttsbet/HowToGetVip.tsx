'use client'

export default function HowToGetVip() {
  return (
    <section id="how-to-get-vip" className="py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <span className="eyebrow">Accès VIP</span>
        <h2 className="text-2xl font-bold mt-3 mb-4">Comment demander l’accès</h2>
        <ol className="space-y-3 text-sm text-cendre leading-relaxed list-decimal pl-5">
          <li>Consulte les formules et les conditions actuellement affichées sur la page VIP.</li>
          <li>Pour l’accès découverte de 72 heures, complète le parcours de demande et les informations demandées. Le dépôt de 3 $ s’effectue auprès du bookmaker.</li>
          <li>Attends la validation manuelle avant de rejoindre l’espace privé.</li>
        </ol>
        <a href="/vip" className="inline-flex mt-5 rounded-lg px-5 py-3 text-sm font-bold bg-[#D7B75A] text-[#151515]">Accéder à la page VIP</a>
      </div>
    </section>
  )
}
