'use client'

export default function VipCardWidget() {
  return (
    <section id="vip-card-widget" className="py-6 px-4" style={{ backgroundColor: '#0B0F14' }}>
      <div className="max-w-2xl mx-auto">
        <div data-site-card="vip" className="rounded-xl p-5" style={{ background: 'linear-gradient(135deg, #141C25, #101923)', border: '1px solid rgba(127,162,198,.3)' }}>
          <span className="text-[10px] font-bold px-2 py-1 rounded-full" style={{ backgroundColor: '#D7B75A', color: '#151515' }}>BTTSPredict VIP</span>
          <h3 className="text-lg font-bold mt-3 mb-2" style={{ color: '#F2F6FA' }}>Accès VIP — découverte 72 heures</h3>
          <p className="text-sm leading-relaxed mb-3" style={{ color: '#9DABBB' }}>
            Accès découverte soumis à validation manuelle. Le parcours bookmaker nécessite un dépôt de 3 $ auprès du bookmaker, pas auprès de BTTSPredict. VIP Gold : 10 $ pour 30 jours. VIP Diamond+ : 30 $ pour 30 jours. Paiement en crypto ; l’accès payant est activé après vérification du paiement.
          </p>
          <a href="/vip" className="inline-flex items-center justify-center w-full py-3 rounded-lg text-sm font-bold" style={{ backgroundColor: '#D7B75A', color: '#151515' }}>
            Voir les formules VIP
          </a>
          <p className="text-[11px] text-center mt-3" style={{ color: '#9DABBB' }}>L’essai de 72 heures reste soumis à validation manuelle ; l’accès payant n’est activé qu’après vérification du paiement</p>
        </div>
      </div>
    </section>
  )
}
