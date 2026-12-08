'use client'

/**
 * Logos de canaux de contact — SVG inline auto-hébergés (aucun CDN externe).
 *
 * Le parcours VIP (essai + achat crypto) affiche ces logos officiels
 * reconnaissables à côté des options WhatsApp / Telegram / E-mail.
 * Ils remplacent les images cdn.simpleicons.org précédentes, indisponibles
 * si le CDN est bloqué (ad-blockers, réseaux restreints).
 *
 * Les glyphes reprennent les silhouettes officielles des marques
 * (ballon de discussion WhatsApp, avion Telegram) aux couleurs officielles.
 */

type LogoSize = { size?: number; className?: string }

export function TelegramLogo({ size = 24, className }: LogoSize) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label="Telegram"
      className={className}
    >
      <circle cx="12" cy="12" r="12" fill="#26A5E4" />
      <path
        fill="#FFFFFF"
        transform="translate(2.6 2.6) scale(0.784)"
        d="M21.7 3.3 18.4 20c-.25 1.18-.9 1.47-1.82.92l-5.03-3.7-2.43 2.34c-.27.27-.5.5-1.02.5l.36-5.12 9.32-8.42c.4-.36-.09-.56-.62-.2L5.64 13.6.68 12.05c-1.08-.34-1.1-1.08.23-1.6L20.3 2.9c.9-.33 1.68.22 1.4.4Z"
      />
    </svg>
  )
}

export function WhatsAppLogo({ size = 24, className }: LogoSize) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label="WhatsApp"
      className={className}
    >
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path
        fill="#FFFFFF"
        transform="translate(1.9 1.9) scale(0.842)"
        d="M12.04 2a9.8 9.8 0 0 0-8.42 14.82L2.2 22l5.32-1.39A9.9 9.9 0 1 0 12.04 2Zm0 17.9a8.1 8.1 0 0 1-4.12-1.12l-.3-.18-3.16.83.84-3.08-.2-.32A8.1 8.1 0 1 1 12.04 19.9Zm4.45-6.07c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.3.98 2.46c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"
      />
    </svg>
  )
}

export function EmailLogo({ size = 24, className }: LogoSize) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label="Email"
      className={className}
    >
      <circle cx="12" cy="12" r="12" fill="#31465E" />
      <path
        fill="#E8C97A"
        d="M3.6 7.5h16.8c.9 0 1.6.7 1.6 1.6v6.3c0 .9-.7 1.6-1.6 1.6H3.6c-.9 0-1.6-.7-1.6-1.6V9.1c0-.9.7-1.6 1.6-1.6Z"
      />
      <path
        fill="#31465E"
        d="M3.4 8.6 12 13.4l8.6-4.8v1.7L12 15.2 3.4 10.3Z"
      />
    </svg>
  )
}
