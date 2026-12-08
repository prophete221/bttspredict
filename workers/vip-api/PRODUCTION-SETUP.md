# API VIP de production

Le Worker `bttspredict-vip-production-api` utilise une D1 dédiée : `bttspredict-vip-production-db` (`2401349b-8c84-42c8-b6b2-9bc7d024f505`). Il ne réutilise ni la base ni les sessions de staging.

## Configuration

- Origine autorisée : `https://bttspredict.com`, plus l’alias `https://www.bttspredict.com` (variable `UI_ORIGIN_WWW`) pour les entrées non canoniques avant leur 301.
- API prévue par la page VIP et l’administration : `https://bttspredict-vip-production-api.luxxdii.workers.dev`.
- `workers.dev` activé pour ce seul Worker; URLs de prévisualisation désactivées. Aucune modification DNS du domaine `.com` n’est nécessaire.
- Secrets runtime Cloudflare : `ADMIN_PASSWORD` (au moins 16 caractères), `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHANNEL_ID` et `TELEGRAM_OWNER_CHAT_ID`. Ne jamais les placer dans GitHub Actions, le frontend ou les fichiers du dépôt. Variables runtime Worker (adresses publiques, jamais de clés privées) : `VIP_WALLET_USDT_TRC20`, `VIP_WALLET_TRX`, `VIP_WALLET_BTC`, `VIP_WALLET_SOL`, `VIP_WALLET_DOGE` et `WHATSAPP_CHANNEL_URL` (format `https://whatsapp.com/channel/...`).
- `TELEGRAM_CHANNEL_ID` est nécessaire pour créer les invitations du canal VIP Telegram. `WHATSAPP_CHANNEL_URL` contient le lien d'invitation du canal WhatsApp à afficher après activation. `TELEGRAM_OWNER_CHAT_ID` est facultatif pour les alertes privées de nouvelles demandes et de paiements. Ces identifiants ne sont pas inclus dans le dépôt.

## Paiements VIP par crypto

- Gold : 10 USD / 30 jours. Diamond+ : 30 USD / 30 jours. Actifs acceptés : USDT TRC20 (TRON), TRX (TRON), BTC sur Bitcoin mainnet, SOL sur Solana mainnet et DOGE sur Dogecoin mainnet.
- Le Worker crée une facture de 30 minutes et calcule le montant crypto à partir du cours USD public au moment de la création. Les montants sont arrondis vers le haut à la précision de l'actif.
- Le client copie l'adresse, envoie le montant affiché puis clique simplement sur « J'ai effectué le paiement ». Le Worker enregistre automatiquement l'heure de déclaration et notifie le propriétaire sur Telegram avec l'offre, le réseau, le montant attendu, l'adresse de réception et le canal/coordonnée du client. Aucun TXID n'est demandé.
- La demande passe à `submitted`. L'administrateur retrouve les transferts sur l'explorateur à partir de l'adresse, du montant et de l'heure déclarée. Ne jamais approuver sur la seule déclaration du client.
- Après activation, les abonnés Telegram reçoivent un lien individuel. Les abonnés WhatsApp voient le lien du canal WhatsApp configuré dans `WHATSAPP_CHANNEL_URL`.

## Canal Telegram non configuré

Sans `TELEGRAM_CHANNEL_ID`, la connexion admin, la consultation des demandes, leur refus et la revue des candidats restent disponibles. Une tentative d’approbation échoue avant tout appel Telegram et avant tout changement de statut : la demande reste `pending_review`, sans lien ni accès accordé. L’interface explique l’échec et permet de réessayer après configuration. Aucun message, post ou invitation n’est envoyé par la mise en service.

## Stockage et traitement privé

Appliquer les migrations `0001` à `0012` dans l’ordre et conserver le journal `d1_migrations` (`0009` tables commandes crypto + rate limit, `0010` SOL/DOGE, `0011` canal de contact Telegram/WhatsApp, `0012` e-mail). Si le schéma D1 n’est pas aligné sur le Worker déployé (par ex. colonnes `contact_channel`, `whatsapp_phone`, `email_address` manquantes), **toute** création de commande échoue avec `order_storage_unavailable` — c’est la première chose à vérifier si les achats VIP échouent pour tous les canaux. Les preuves restent dans D1, inaccessibles sans session admin. Le cron horaire `0 * * * *` exécute uniquement la purge des données expirées.

L’analyse VIP est séparée de l’enrichisseur public : `enrich_vip_candidates.py` lit le flux gratuit existant et écrit seulement dans `.private/`. Le générateur et le Worker exigent une probabilité estimée de 70–78 %, des taux empiriques d’au moins 70 % au global et pour chaque équipe, les échantillons minimaux, une source fraîche et une confiance élevée. Aucun candidat n’est fabriqué si ces critères ne sont pas remplis.

La synchronisation CI vers D1 utilise l’identité OIDC du workflow de production, uniquement pour ses exécutions planifiées ou manuelles autorisées. La variable GitHub Actions `VIP_CANDIDATE_API_URL` désigne l’API ci-dessus. Une décision sur un candidat ne publie rien et n’envoie rien sur Telegram.

## Contrôles de mise en service

1. Exécuter les tests JavaScript/Python, le lint, le contrôle TypeScript et le build local; limiter le diff aux composants VIP et à leur backend privé.
2. Publier le Worker avec sa liaison D1, puis configurer ses secrets runtime et son sous-domaine existant.
3. Vérifier uniquement en lecture : `/health`, CORS et protection des routes admin. Ne pas créer de demande, de candidat, de post ou d’invitation pour tester la production.
4. Publier le site seulement après ces contrôles. Pour une livraison de code sans rafraîchissement des pronostics publics, conserver le marqueur `[code-only]` dans le commit intégré à `main`.
