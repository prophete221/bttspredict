/**
 * Stable site identity graph shared by every statically exported route.
 * Keep this factual and free of unverifiable ranking, performance or social claims.
 */
const SITE_ENTITY_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://bttspredict.com/#organization',
      name: 'BTTSPredict',
      url: 'https://bttspredict.com/',
      description: 'An informational football analysis and affiliate website focused on BTTS and Over 2.5 goals.',
      logo: 'https://bttspredict.com/favicon.svg',
      email: 'contact@bttspredict.com',
      contactPoint: [{ '@type': 'ContactPoint', email: 'contact@bttspredict.com', contactType: 'customer support', availableLanguage: ['fr', 'en', 'ar'] }],
      sameAs: ['https://www.facebook.com/bttspredict', 'https://www.instagram.com/bttspredict'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://bttspredict.com/#website',
      name: 'BTTSPredict',
      url: 'https://bttspredict.com/',
      publisher: { '@id': 'https://bttspredict.com/#organization' },
      inLanguage: ['fr-SN', 'en', 'ar'],
    },
  ],
} as const

export default SITE_ENTITY_JSON_LD
