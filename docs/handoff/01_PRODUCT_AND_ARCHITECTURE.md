# BTTSPredict — Produit, périmètre et architecture

## Identité et objectif
- Nom de la plateforme : **BTTSPredict**.
- Produit : plateforme éditoriale et analytique de football centrée sur BTTS (Both Teams To Score) et Over 2.5 goals.
- Positionnement existant : « Plateforme N°1 Mondiale » et « BTTS & Over 2.5 Master » sont des formulations de marque, pas des classements indépendamment prouvés ni des promesses de gains.
- Objectif commercial : croissance internationale, lecture des pronostics gratuits, conversions VIP et inscriptions partenaires mesurables.
- Le site est informatif et affilié : il ne prend pas les paris et ne collecte pas les dépôts bookmaker.
- Public adulte uniquement (18+), risques et absence de garantie doivent rester visibles.

## Marchés et contenu
- BTTS : les deux équipes marquent au moins un but.
- Over 2.5 : au moins trois buts dans le match.
- Les sélections publiques sont publiées uniquement si elles passent les contrôles du flux de publication.
- Ne pas transformer les données de contexte en pronostic lorsqu'aucune sélection validée n'existe.
- Les marchés sont distincts. Ne pas déduire un marché à partir de l'autre.
- Le résultat final est séparé du pronostic pré-match; l'historique est publiquement consultable et doit rester vérifiable.
- Les offres VIP peuvent présenter des marchés ou analyses supplémentaires, mais ne jamais inventer leur disponibilité ou leurs fonctionnalités.

## Langues, UX
- Localisations prévues : français, anglais, arabe.
- L'arabe doit fonctionner en RTL réel (direction, alignement, espacements logiques, navigation et chiffres).
- Mobile-first; la navigation mobile demandée est ACCUEIL / PRONOSTICS / VIP (équivalents localisés).
- Expérience premium, rapide, claire, utile et crédible; pas un blog générique de paris.

## Architecture technique vérifiée dans le dépôt
- Next.js 16.1.3, React 19.2.7, TypeScript, Tailwind CSS 4.
- `next.config.ts` configure `output: "export"` : export statique, pas de rendu serveur Next.js dynamique en production.
- Déploiement : GitHub Actions et transfert FTP vers l'hébergement LWS.
- Scripts principaux : `scripts/quick-update-predictions.mjs`, `scripts/public-predictions.mjs`, `scripts/finalize-predictions.mjs`, `scripts/validate-predictions.mjs`, `scripts/ftp-diff.mjs`, `scripts/prepare-ftp-upload-allowlist.mjs`, `scripts/verify-seo.mjs`, `scripts/verify-jsonld.mjs`, `scripts/verify-image-alt.mjs`.
- Workflow principal : `.github/workflows/deploy.yml`.
- Routes App Router : `src/app/[locale]/...` et certaines routes historiques à la racine `src/app/...`.
- Composants partagés : `src/components/bttsbet/...`.
- Données publiques : `public/predictions.json`, `public/win-history.json`, `public/predictions-archive/*.json`, `public/team-context.json`.
- SEO / IA : `public/robots.txt`, `public/llms.txt`, `public/ai.txt`, sitemap généré, métadonnées dans les pages/layouts.
- Design CSS existant : `src/app/bttspredict-design-system.css`, `src/app/bttspredict-rebuild.css`, composants et modules CSS dans `src/components/bttsbet/`.
- Tests : Vitest sous `tests/`; scripts de validation dans `scripts/`.

## Carte de routes utile (échantillon)
- Accueil : `src/app/[locale]/page.tsx`
- BTTS aujourd'hui : `src/app/[locale]/btts/predictions/today/page.tsx`
- Over 2.5 aujourd'hui : `src/app/[locale]/over-2-5/predictions/today/page.tsx`
- BTTS + Over 2.5 : `src/app/[locale]/btts-and-over-2-5-predictions-today/page.tsx`
- Fiches match : `src/app/[locale]/match/[slug]/page.tsx`
- Compétitions : `src/app/[locale]/competitions/...`
- Historique : `src/app/[locale]/historique/page.tsx`
- Résultats vérifiés : `src/app/[locale]/resultats-verifies/page.tsx`
- Méthodologie : `src/app/[locale]/methodologie/page.tsx`
- Statistiques : `src/app/[locale]/statistiques/page.tsx`
- VIP : `src/app/[locale]/vip/page.tsx`
- Pages partenaires : `src/app/[locale]/code-promo-1xbet/page.tsx`, `code-promo-linebet`, `code-promo-melbet`, `bonus-888starz`.

## Partenaires et codes (préserver exactement)
| Partenaire | Code | Priorité |
|---|---|---|
| Linebet | VISION221 | Primaire |
| 1xBet | vipbtts | Primaire |
| Melbet | Bttswin | Secondaire |
| 888Starz | btts221 | Secondaire |

VISION221 est exclusivement un code promo Linebet, jamais un nom de marque BTTSPredict. Ne pas modifier les URL affiliées, paramètres de tracking, logos contractuels ou parcours existants sans validation.

## VIP (repères produit à revalider sur la page live avant toute proposition)
- Essai 72 h soumis au parcours de demande et examen existants.
- Gold : 10 USD / 30 jours.
- Diamond+ : 30 USD / 30 jours.
- Checkout crypto annoncé : USDT TRC20, TRX, BTC, SOL, DOGE.
- Les wallets, secrets, endpoints et logique de paiement ne doivent pas figurer dans une maquette ni être copiés dans des documents publics.
- N'inventer aucun paiement, statut ou automatisation.

## Contraintes non négociables
- Préserver SEO, URLs, canonical, hreflang, contenus protégés, schémas de données, données historiques et logique de validation.
- Ne pas modifier les règles de calcul/pronostic ni les données de production dans une proposition artistique.
- Aucune promesse de gains, de taux de réussite, de « sure bet », ni faux témoignage.
- Pas de compte à rebours artificiel, fausse rareté ou faux badges de confiance.
