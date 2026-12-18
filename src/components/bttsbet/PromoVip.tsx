'use client'

export default function PromoVip() {
  return (
    <section id="coupon-vip" className="py-8 px-4">
      <div data-site-card="vip" className="max-w-md mx-auto rounded-2xl border border-white/10 bg-[#171410] p-6 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-[#e6bc5a]">Accès VIP</span>
        <h2 className="text-xl font-black mt-3 mb-2">Accès découverte de 72 heures</h2>
        <p className="text-sm text-cendre leading-relaxed">Demande soumise à validation manuelle. Le parcours bookmaker nécessite un dépôt de 3 $ auprès du bookmaker, et non auprès de BTTSPredict. Les abonnements payants se règlent en crypto après vérification du paiement.</p>
        <a href="/vip" className="inline-flex w-full justify-center mt-5 rounded-xl py-3 font-bold bg-[#e6bc5a] text-[#151515]">Voir les formules VIP</a>
      </div>
    </section>
  )
}
