'use client'

type VipCardGlassProps = { level?: string; username?: string; levelId?: string; variant?: 'silver' | 'gold' | 'elite'; index?: number }

export default function VipCardGlass({ level = 'VIP', username }: VipCardGlassProps) {
  return (
    <article data-site-card="vip" className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <span className="text-xs uppercase tracking-widest text-[#e6bc5a]">BTTSPredict VIP</span>
      <h3 className="text-lg font-bold mt-2">{level}</h3>
      {username && <p className="text-xs text-cendre mt-1">{username}</p>}
      <p className="text-sm text-cendre mt-3">Consulte les formules, la durée d’accès et les conditions actuellement disponibles sur la page VIP.</p>
      <a href="/vip" className="inline-flex mt-4 rounded-lg px-4 py-2 text-sm font-bold bg-[#e6bc5a] text-[#151515]">Voir les offres</a>
    </article>
  )
}

export function VipCardGrid({ levels = ['VIP Gold', 'VIP Diamond+'] }: { levels?: string[] }) {
  return <div className="grid gap-4 sm:grid-cols-2">{levels.map((level) => <VipCardGlass key={level} level={level} />)}</div>
}
