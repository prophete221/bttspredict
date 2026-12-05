'use client'

import { useState } from 'react'

/**
 * Widget « Le code a-t-il fonctionné ? » inspiré des pages promo qui rankent #1.
 * Aucune donnée n'est envoyée : retour local affiché à l'utilisateur.
 */
export default function PromoCodeFeedback({ lang, bookmaker }: { lang: 'fr' | 'en' | 'ar'; bookmaker: string }) {
  const [voted, setVoted] = useState<'yes' | 'no' | null>(null)

  const L = {
    fr: { q: 'Le code a-t-il fonctionné ?', yes: 'Oui', no: 'Non', thanks: 'Merci pour votre retour !' },
    en: { q: 'Did the code work?', yes: 'Yes', no: 'No', thanks: 'Thanks for your feedback!' },
    ar: { q: 'هل عمل الرمز؟', yes: 'نعم', no: 'لا', thanks: 'شكرًا على رأيك!' },
  }[lang]

  return (
    <div className="mt-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2" data-promo-feedback={`${bookmaker}-${lang}`}>
      <p className="text-xs font-semibold text-white">{L.q}</p>
      {voted === null ? (
        <div className="mt-2 flex gap-2">
          <button type="button" onClick={() => setVoted('yes')} data-cta={`promo-feedback-yes-${bookmaker}`}
            className="rounded-md border border-white/15 px-3 py-1 text-xs font-semibold text-white hover:bg-white/10">
            {L.yes}
          </button>
          <button type="button" onClick={() => setVoted('no')} data-cta={`promo-feedback-no-${bookmaker}`}
            className="rounded-md border border-white/15 px-3 py-1 text-xs font-semibold text-white hover:bg-white/10">
            {L.no}
          </button>
        </div>
      ) : (
        <p className="mt-2 text-xs text-[#63D471]">{L.thanks}</p>
      )}
    </div>
  )
}
