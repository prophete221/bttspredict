'use client'

import { motion } from 'framer-motion'

const CARDS = [
  {
    step: '01',
    title: 'Données de contexte',
    subtitle: 'MATCH CONTEXT',
    description: 'Le calendrier, la forme récente, les statistiques d’équipe et les cotes peuvent aider à lire une rencontre lorsqu’ils sont disponibles. Ces informations ne constituent pas, à elles seules, un pronostic.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 4 5-5" />
      </svg>
    ),
    stats: [
      { label: 'Rôle', value: 'Contexte' },
      { label: 'Disponibilité', value: 'Selon les données' },
    ],
  },
  {
    step: '02',
    title: 'Sélections validées',
    subtitle: 'PUBLIC SELECTIONS',
    description: 'Les marchés BTTS et Over 2.5 sont affichés lorsqu’une sélection valide est présente dans le flux public. En l’absence de sélection valide, aucun pronostic n’est fabriqué localement.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    stats: [
      { label: 'Marchés', value: 'BTTS · Over 2.5' },
      { label: 'Publication', value: 'Flux validé' },
    ],
  },
  {
    step: '03',
    title: 'Résultats vérifiés',
    subtitle: 'PUBLIC TRACK RECORD',
    description: 'Après les rencontres, les scores finaux sont contrôlés et les sélections terminées sont classées comme gagnées ou perdues. Les éléments en attente et non vérifiables restent distincts.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16" />
        <path d="M12 4v16" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
    stats: [
      { label: 'Historique', value: 'Gagnés & perdus' },
      { label: 'Garantie', value: 'Aucune' },
    ],
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad overflow-x-hidden">
      <div className="max-w-[440px] sm:max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="eyebrow">Méthode publique</span>
          <h2 className="section-title mt-3 mb-4">
            Comment fonctionne <span className="text-success">BTTSPredict</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Des données de contexte aux sélections publiées, puis à la vérification des résultats. Aucun résultat futur n’est garanti.
          </p>
        </div>
        <motion.div initial="hidden" className="grid md:grid-cols-3 gap-5">
          {CARDS.map((card) => (
            <div key={card.step} data-site-card="true" className="squircle-lg p-6 relative group hover:border-success/30 transition-all">
              <div className="absolute top-4 right-4 text-[10px] font-mono text-cendre tabular-nums">{card.step}</div>
              <div className="w-12 h-12 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center text-success mb-4 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-success/70 font-bold">{card.subtitle}</span>
              <h3 className="text-lg font-bold text-papier mt-1 mb-3">{card.title}</h3>
              <p className="text-sm text-cendre leading-relaxed mb-4">{card.description}</p>
              <div className="grid grid-cols-2 gap-2 pt-4 border-t border-edge">
                {card.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-sm font-bold text-papier">{stat.value}</div>
                    <div className="text-[10px] text-cendre uppercase tracking-wider font-medium mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
