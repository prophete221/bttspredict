// ═══════════════════════════════════════════════════════════════
// BTTSPredict – Centralized Data & Constants
// ═══════════════════════════════════════════════════════════════

export const SITE = {
  name: 'BTTSPredict',
  url: 'https://bttspredict.com',
  tagline: 'Sélections football BTTS & Over 2,5 vérifiées, avec historique public consultable',
  promoCode: 'VISION221',
  accuracy: 'Voir /historique',
  vipAccuracy: 'Voir /historique',
  historyRate: 'Voir /historique',
  last30Rate: 'Voir /historique',
}

// RÈGLE PERMANENTE PARTENARIATS : les quatre relations BTTSPredict sont des partenariats internationaux.
 // Ne jamais les présenter comme des affiliations réservées au Sénégal ou à une région.
 // Partenariat international ne signifie pas disponibilité légale dans chaque pays :
 // l'accès, les devises, les offres et les conditions doivent être vérifiés pour le marché et le compte.
 export const PARTNER_SCOPE_POLICY = {
   scope: 'international',
   partners: ['1xbet', 'linebet', 'melbet', '888starz'],
   neverInferWorldwideAvailability: true,
   verifyMarketTermsPerAccount: true,
 } as const

export const AFFILIATE = {
  // 1xBet Global — programme partenaire international (affilié 2026-11). Ne pas remplacer par 1xbet.sn ou un programme national. Code promo : vipbtts
  // (casse EXACTE fournie par l'affiliateur — ne pas modifier la casse).
  oneXbet: 'https://reffpa.com/L?tag=d_6292935m_1599c_&site=6292935&ad=1599',
  oneXbetDownload: 'https://reffpa.com/L?tag=d_6292935m_45361c_&site=6292935&ad=45361',
  // MelBet — partenariat international affilié (2026-11). Ne pas transposer automatiquement les règles d'un site national. Code : Bttswin.
  melbet: 'https://refpa3665.com/L?tag=d_6293054m_2170c_&site=6293054&ad=2170',
  melbetDownload: 'https://refpa3665.com/L?tag=d_6293054m_70867c_&site=6293054&ad=70867',
  linebet: 'https://lb-aff.com/L?tag=d_5589568m_22611c_&site=5589568&ad=22611',
  linebetDownload: 'https://lb-aff.com/L?tag=d_5589568m_66803c_apk1&site=5589568&ad=66803',
  linebetSocial: [
    'https://vision221.lineorgs.com/',
    'https://linebet.press/vision221',
    'https://linebetop.com/en?promocode=VISION221',
  ],
  // 888Starz — partenariat international, code btts221 — vipbtts est réservé à 1xBet Global, VISION221 à LineBet,
  // Bttswin à Melbet — ne jamais permuter les codes.
  star888: 'https://888ghta.com/8hwF6V',
  star888Download: 'https://888ghta.com/5o6glw',
  rel: 'sponsored nofollow',
}

// Offre publique : essai soumis à validation manuelle et abonnements payants via checkout crypto officiel.
export const VIP_POLICY = {
  partners: ['1xbet', 'linebet', 'melbet', '888starz'],
  access: '72-hour-trial-request',
  approval: 'manual-review',
  trialDurationHours: 72,
  paidCheckout: 'crypto-checkout',
  publicData: 'request-status-only',
} as const

// Ordre de priorité des partenaires : 1xbet et Linebet d'abord (affiliation
// prioritaire 2026-11), Melbet ensuite, 888starz en dernier.
// Ne pas réordonner sans validation. Codes = casse exacte de l'affiliateur.
export const BOOKMAKERS = [
  {
    id: '1xbet', name: '1xBet Global', signupLink: AFFILIATE.oneXbet, downloadLink: AFFILIATE.oneXbetDownload,
    promoCode: 'vipbtts', color: 'blue',
    logoFull: '/logos/1xbet-logo.png', logoIcon: '/logos/1xbet-logo.png',
  },
  {
    id: 'linebet', name: 'Linebet', signupLink: AFFILIATE.linebet, downloadLink: AFFILIATE.linebetDownload,
    promoCode: 'VISION221', color: 'emerald',
    logoFull: '/logos/linebet-logo.jpg', logoIcon: '/logos/linebet-logo.jpg',
  },
  {
    id: 'melbet', name: 'Melbet', signupLink: AFFILIATE.melbet, downloadLink: AFFILIATE.melbetDownload,
    promoCode: 'Bttswin', color: 'amber',
    logoFull: '/logos/melbet-logo.jpg', logoIcon: '/logos/melbet-logo.jpg',
  },
  {
    id: '888starz', name: '888starz', signupLink: AFFILIATE.star888, downloadLink: AFFILIATE.star888Download,
    promoCode: 'btts221', color: 'gold',
    logoFull: '/logos/888starz-logo.jpg', logoIcon: '/logos/888starz-logo.jpg',
  },
] as const

export const ANDROID_LOGO = '/logos/android.svg'

export const NAV_LINKS = [
  { label: 'Accueil', href: '/' }, { label: 'Pronos', scrollTarget: 'free-predictions' },
  { label: 'Historique', href: '/historique' }, { label: 'Méthodologie', href: '/methodologie' },
  { label: 'VIP', scrollTarget: 'vip', highlight: true },
]

export const HOW_IT_WORKS = [
  { step: '01', title: 'Les sélections sont contrôlées', desc: 'Les picks publics passent des contrôles de validation; le site ne les recalcule pas localement.' },
  { step: '02', title: 'Les sélections validées sont publiées', desc: 'Les picks BTTS et Over 2,5 sont affichés uniquement après validation; la disponibilité varie selon les données publiées.' },
  { step: '03', title: 'Consulte les informations partenaires', desc: 'Les codes et offres confirmées figurent dans les guides dédiés; vérifie directement auprès de chaque opérateur les autres modalités et l’applicabilité.' },
]

export const HERO_STATS = [
  { value: 'Voir /historique', label: 'Taux de réussite réel', icon: 'target' },
  { value: '—', label: 'Pronostics archivés (voir /historique)', icon: 'chart' },
  { value: 'Voir la liste', label: 'Compétitions configurées', icon: 'globe' },
]

export const FAQ_ITEMS = [
  { q: "Qu'est-ce que le BTTS ?", a: 'BTTS signifie "Both Teams To Score" : chaque équipe doit marquer au moins un but. Le marché Over 2.5 correspond à au moins trois buts dans le match.' },
  { q: "Comment fonctionne l'analyse de BTTSPredict ?", a: 'Les sélections publiques BTTS et Over 2.5 proviennent du flux de publication validé. Les données de forme, de calendrier et de statistiques servent de contexte ; elles ne créent pas un pronostic lorsqu’aucun pick valide n’est disponible. La méthode complète et ses limites sont publiées sur la page Méthodologie.' },
  { q: 'Où consulter les informations promotionnelles des partenaires ?', a: 'Les informations et éventuelles conditions promotionnelles figurent sur les guides dédiés à chaque partenaire. Vérifiez toujours les conditions affichées par l’opérateur avant toute inscription ou dépôt.' },
  { q: 'Les pronostics gratuits garantissent-ils un résultat ?', a: 'Non. Les sélections et les taux historiques sont informatifs. Les résultats vérifiés sont consultables dans l’archive publique ; aucune sélection ne garantit un résultat futur.' },
  { q: 'Quels marchés sont suivis dans les statistiques publiques ?', a: 'L’archive publique et ses statistiques suivent les marchés BTTS et Over 2.5. La page dédiée au score exact indique actuellement qu’aucune sélection de score exact n’est validée dans le flux public ; ce marché n’entre pas dans les totaux de l’archive.' },
  { q: 'Quelles compétitions sont couvertes ?', a: 'Onze compétitions sont configurées avec des pages dédiées. Les calendriers publiés ne sont pas exhaustifs et les sélections ne sont affichées que lorsqu’un pick valide existe dans le flux public.' },
  { q: 'BTTSPredict prend-il des paris ou des dépôts bookmaker ?', a: 'Non. BTTSPredict ne prend pas de paris sportifs et ne reçoit pas de dépôts destinés aux bookmakers. Les abonnements VIP se paient en crypto ; l’accès payant est activé uniquement après vérification réelle du paiement.' },
  { q: 'Comment demander l’accès VIP ?', a: 'La page VIP présente un accès découverte de 72 heures soumis à validation manuelle. Le parcours bookmaker nécessite un dépôt de 3 $ auprès du bookmaker. Les formules Gold et Diamond+ sont payables en crypto (USDT TRC20, TRX, Bitcoin, Solana ou Dogecoin) et activées après vérification du paiement.' },
]

export const HOME_FAQ_ITEMS = [FAQ_ITEMS[0], FAQ_ITEMS[1], FAQ_ITEMS[3], FAQ_ITEMS[2]]

export const VIP_DESCRIPTION = 'Accès découverte de 72 heures sur demande, soumis à validation manuelle et à un dépôt de 3 $ auprès du bookmaker. Abonnements payants réglés en crypto, activés après vérification du paiement.'
export const LONASE = { name: 'LONASE', description: 'Loterie Nationale du Sénégal' }

export const LEGAL = {
  disclaimer: "Les paris sportifs comportent des risques financiers. Ne misez jamais plus que ce que vous pouvez vous permettre de perdre. Les picks publics passent des contrôles de validation avant publication. Les données historiques affichées distinguent les picks enregistrés des résultats source sans sélection; les performances passées ne garantissent aucun résultat futur. BTTSPredict fournit des informations et des liens d’affiliation; ce site ne permet pas de placer un pari et ne reçoit pas de dépôts destinés aux bookmakers. Les abonnements VIP se paient en crypto ; l’accès est activé après vérification du paiement. Jouez de manière responsable (18+).",
  responsible: "Si vous ou un proche êtes affecté par les jeux d’argent, contactez un service d’aide qualifié disponible dans votre région. Les ressources et numéros d’assistance varient selon le pays.",
  copyright: `© ${new Date().getFullYear()} BTTSPredict. Tous droits réservés.`,
  links: [
    { label: 'Mentions Légales', href: '/mentions-legales' }, { label: 'Politique de Confidentialité', href: '/politique-confidentialite' },
    { label: 'Jouer Responsable', href: 'https://www.begambleaware.org/' }, { label: 'CGU', href: '/cgu' },
  ],
}
