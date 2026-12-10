import type { Metadata } from 'next'
import { Navbar, Footer } from '@/components/bttsbet'
import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'
import { AFFILIATE } from '@/lib/constants'
import { getDakarDateString } from '@/lib/dakar-date'

const SITE_URL = 'https://bttspredict.com'
const PAGE_URL = `${SITE_URL}/codes-promo`
const EN_URL = `${SITE_URL}/en/promo-codes`
const TITLE = 'Codes promo bookmakers 2026 : 1xBet, Linebet, Melbet, 888Starz'
const DESCRIPTION = 'Les quatre codes promo vérifiés de BTTSPredict : vipbtts (1xBet), VISION221 (Linebet), Bttswin (Melbet) et btts221 (888Starz). Où saisir chaque code, guides complets et vérifications avant dépôt. 18+.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      fr: PAGE_URL,
      en: EN_URL,
      'x-default': PAGE_URL,
    },
  },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: 'BTTSPredict', type: 'website', locale: 'fr_FR', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-image.png'] },
}

const BOOKMAKERS = [
  {
    id: '1xbet',
    name: '1xBet',
    code: 'vipbtts',
    offer: 'bonus de dépôt annoncé jusqu’à 300 %, cashback et bonus hebdomadaires (annonces à vérifier dans votre espace)',
    guideHref: '/code-promo-1xbet',
    enHref: '/en/code-promo-1xbet',
    signup: AFFILIATE.oneXbet,
  },
  {
    id: 'linebet',
    name: 'Linebet',
    code: 'VISION221',
    offer: 'bonus de dépôt annoncé jusqu’à 300 %, cashback hebdomadaire et bonus sur les pertes (annonces à vérifier)',
    guideHref: '/code-promo-linebet',
    enHref: '/en/code-promo-linebet',
    senegalHref: '/code-promo-linebet-senegal',
    signup: AFFILIATE.linebet,
  },
  {
    id: 'melbet',
    name: 'Melbet',
    code: 'Bttswin',
    offer: 'bonus de dépôt annoncé jusqu’à 300 %, cashback et bonus hebdomadaires (annonces à vérifier)',
    guideHref: '/code-promo-melbet',
    enHref: '/en/code-promo-melbet',
    signup: AFFILIATE.melbet,
  },
  {
    id: '888starz',
    name: '888Starz',
    code: 'btts221',
    offer: 'bonus de bienvenue annoncé jusqu’à 300 % selon la formule choisie (annonces à vérifier)',
    guideHref: '/bonus-888starz',
    enHref: '/en/bonus-888starz',
    tutorialHref: '/bonus-888starz-btts221',
    signup: AFFILIATE.star888,
  },
]

function collectionJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    isPartOf: { '@type': 'WebSite', name: 'BTTSPredict', url: SITE_URL },
    dateModified: getDakarDateString(),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: BOOKMAKERS.map((b, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `Code promo ${b.name} ${b.code}`,
        url: `${SITE_URL}${b.guideHref}`,
      })),
    },
  }
}

function breadcrumbJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Codes promo bookmakers', item: PAGE_URL },
    ],
  }
}

function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Quel est le code promo 1xBet en 2026 ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le code 1xBet fourni par BTTSPredict est vipbtts (tout en minuscules, casse exacte). Saisissez-le au moment de l’inscription ou dans le champ promo de votre compte, puis vérifiez que l’offre s’affiche avant tout dépôt.' },
      },
      {
        '@type': 'Question',
        name: 'Quel code promo Linebet pour le Sénégal ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le code Linebet est VISION221 (casse exacte). Il s’applique à l’inscription internationale comme à la version Sénégal : vérifiez dans votre espace que le bonus annoncé s’affiche pour votre pays.' },
      },
      {
        '@type': 'Question',
        name: 'Le code Melbet Bttswin fonctionne-t-il encore ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Bttswin (B majuscule) est le code Melbet actuel de BTTSPredict. Les offres changent chaque mois : vérifiez que le code est accepté et que les conditions s’affichent dans votre compte avant tout dépôt.' },
      },
      {
        '@type': 'Question',
        name: 'Où saisir le code 888Starz btts221 ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le champ promo 888Starz se trouve à l’inscription puis dans le profil ou la section bonus du compte. Le tutoriel d’application pas à pas est disponible sur la page dédiée au code btts221.' },
      },
    ],
  }
}

export default function CodesPromoHubPage() {
  const today = getDakarDateString()
  return (
    <div className="min-h-screen bg-dark-800 flex flex-col text-papier">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-emerald focus:text-dark-900 focus:font-bold focus:rounded-lg">Aller au contenu principal</a>
      <Navbar />
      <main id="main-content" className="flex-1 relative z-10 mx-auto w-full max-w-3xl px-4 py-10" style={{ paddingBottom: 'calc(80px + env(safe-area-inset-bottom, 0px))' }}>
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-300">Page générée le {today} — offres relues à cette date</p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">Codes promo bookmakers 2026 : les 4 codes vérifiés par BTTSPredict</h1>
        <p className="mt-4 text-white/70">
          BTTSPredict suit quatre partenaires bookmakers et publie pour chacun un code promo à casse exacte :
          <strong> vipbtts</strong> (1xBet), <strong>VISION221</strong> (Linebet), <strong>Bttswin</strong> (Melbet) et
          <strong> btts221</strong> (888Starz). Cette page récapitule les codes, les bonus annoncés par les opérateurs
          et le lien vers le guide détaillé de chaque marque. Aucun montant n’est acquis d’avance : les offres dépendent du pays,
          du compte et des conditions officielles affichées chez le bookmaker — vérifiez-les toujours avant tout dépôt. 18+.
        </p>

        <div className="mt-8 space-y-6">
          {BOOKMAKERS.map((b) => (
            <section key={b.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-xl font-bold text-white">
                Code promo {b.name} <span className="inline-block rounded-lg bg-emerald/15 px-3 py-1 font-mono text-lg text-emerald-300">{b.code}</span>
              </h2>
              <p className="mt-2 text-sm text-white/70">{b.offer}</p>
              <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-emerald-300">
                <li><a href={b.guideHref} className="underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200">Guide complet {b.name} {b.code} (FR)</a></li>
                <li><a href={b.enHref} className="underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200">{b.name} promo code {b.code} (English guide)</a></li>
                {b.id === 'linebet' ? (
                  <li><a href="/code-promo-linebet-senegal" className="underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200">Version Sénégal : VISION221 et bonus annoncé 300 % (décembre 2026)</a></li>
                ) : null}
                {b.id === '888starz' ? (
                  <li><a href="/bonus-888starz-btts221" className="underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200">Où saisir le code btts221 ? Tutoriel d’application</a></li>
                ) : null}
              </ul>
              <a
                href={b.signup}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-4 inline-flex items-center rounded-xl bg-emerald px-4 py-2 text-sm font-bold text-dark-900 hover:bg-emerald/90"
              >
                Ouvrir {b.name} avec le code {b.code}
              </a>
            </section>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">Comment utiliser un code promo : les 4 étapes</h2>
          <ol className="mt-4 space-y-3 text-white/75">
            <li><strong>01 — Copier le code exact</strong> : respectez la casse (vipbtts en minuscules ; VISION221, Bttswin, btts221 avec leurs majuscules).</li>
            <li><strong>02 — Créer le compte</strong> : renseignez le code dans le champ « code promo » du formulaire d’inscription, ou dans le profil si le compte existe déjà.</li>
            <li><strong>03 — Vérifier l’offre</strong> : le bonus doit s’afficher dans la section bonus/promotions de votre espace client ; s’il n’apparaît pas, contactez le support avant de déposer.</li>
            <li><strong>04 — Lire les conditions</strong> : mise minimum, délai de rotation, pays éligibles et méthode de paiement : tout est défini par le bookmaker, jamais par BTTSPredict.</li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">FAQ — codes promo bookmakers</h2>
          <div className="mt-4 space-y-4 text-white/75">
            <div>
              <h3 className="font-bold text-white/90">Quel est le code promo 1xBet en 2026 ?</h3>
              <p>Le code 1xBet fourni par BTTSPredict est <strong>vipbtts</strong> (tout en minuscules). Saisissez-le à l’inscription ou dans le champ promo de votre compte, puis vérifiez que l’offre s’affiche avant tout dépôt.</p>
            </div>
            <div>
              <h3 className="font-bold text-white/90">Quel code promo Linebet pour le Sénégal ?</h3>
              <p>Le code Linebet est <strong>VISION221</strong> (casse exacte). Il s’applique à l’inscription internationale comme à la version Sénégal : vérifiez dans votre espace que le bonus annoncé s’affiche pour votre pays.</p>
            </div>
            <div>
              <h3 className="font-bold text-white/90">Le code Melbet Bttswin fonctionne-t-il encore ?</h3>
              <p><strong>Bttswin</strong> (B majuscule) est le code Melbet actuel de BTTSPredict. Les offres changent chaque mois : vérifiez que le code est accepté et que les conditions s’affichent dans votre compte avant tout dépôt.</p>
            </div>
            <div>
              <h3 className="font-bold text-white/90">Où saisir le code 888Starz btts221 ?</h3>
              <p>Le champ promo se trouve à l’inscription puis dans la section bonus du compte. Le tutoriel pas à pas (application et site mobile) est disponible sur la page dédiée au code <strong>btts221</strong>.</p>
            </div>
          </div>
        </section>

        <p className="mt-10 text-xs text-white/45">
          Jeu interdit aux moins de 18 ans. Les paris sportifs comportent des risques : misez uniquement ce que vous pouvez vous permettre de perdre.
          BTTSPredict est un site d’information indépendant ; les bonus cités sont des annonces opérateurs susceptibles de changer sans préavis.
        </p>
      </main>
      <PromoRelatedLinks bookmaker="hub" lang="fr" />
      <Footer />
    </div>
  )
}
