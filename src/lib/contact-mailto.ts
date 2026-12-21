import type { Locale } from '@/lib/i18n'

export const CONTACT_EMAIL = 'contact@bttspredict.com'

const COPY: Record<Locale, { subject: string; body: string; contact: string; assistance: string; assistanceText: string }> = {
  fr: {
    subject: 'Assistance BTTSPredict',
    body: 'Bonjour BTTSPredict,\n\nJe vous écris au sujet de :\n\nMerci.',
    contact: 'Contact',
    assistance: 'Assistance',
    assistanceText: 'Une question sur ton accès VIP ? Écris-nous, on te répond par e-mail.',
  },
  en: {
    subject: 'BTTSPredict support',
    body: 'Hello BTTSPredict,\n\nI am writing about:\n\nThank you.',
    contact: 'Contact',
    assistance: 'Support',
    assistanceText: 'A question about your VIP access? Email us and we will reply by email.',
  },
  ar: {
    subject: 'مساعدة BTTSPredict',
    body: 'مرحباً BTTSPredict،\n\nأكتب إليكم بخصوص:\n\nشكراً لكم.',
    contact: 'اتصل بنا',
    assistance: 'المساعدة',
    assistanceText: 'سؤال حول وصولك إلى VIP؟ راسلنا وسنرد عليك بالبريد الإلكتروني.',
  },
}

export function contactCopy(lang: Locale) {
  return COPY[lang] ?? COPY.fr
}

/** Lien mailto : destinataire, objet et corps préremplis dans la langue de la page. */
export function buildContactMailto(lang: Locale): string {
  const { subject, body } = contactCopy(lang)
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
