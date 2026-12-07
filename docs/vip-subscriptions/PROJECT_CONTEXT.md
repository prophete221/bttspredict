# BTTSPredict — Project notes

This file is stored in a public GitHub repository. It contains public-safe project context only.

## Public product scope

- BTTSPredict publishes football selections, with BTTS and Over 2.5 as the two markets included in the public results archive and its statistics.
- The separate correct-score page currently has no validated public selection and is not included in the BTTS / Over 2.5 archive totals.
- The public archive separates verified wins/losses from pending and unverifiable records. Historical rates do not guarantee future results.
- The site is informational and affiliate-based. It does not accept bets or bookmaker deposits.

## VIP public offer

- The existing bookmaker registration, $3 minimum bookmaker deposit, proof upload and manual review remain exclusively for the free 72-hour trial; preserve this route unchanged.
- Gold is $10 / 30 days and Diamond+ is $30 / 30 days. Their separate checkout implementation is under review in PR #156 and is not live in production yet. Checkout offers five network-specific choices with copyable receiving addresses, a simple payment confirmation and a choice between Telegram and WhatsApp delivery.
- Accepted paid assets/networks are USDT TRC20 (TRON), TRX (TRON), BTC mainnet, SOL mainnet and DOGE mainnet. Exact wallet addresses belong only in private Worker runtime configuration, never in this public repository.
- Paid-order flow records the customer's payment declaration time and sends the owner a private Telegram alert. No TXID is requested. The owner checks the receiving wallet on the relevant blockchain explorer before activating access. Telegram subscribers receive a private invite link; WhatsApp subscribers receive the configured WhatsApp channel link after activation.
- Telegram invitation links expire after 30 days, but do not remove members who have already joined. Removal after trial or subscription expiry is a manual owner operation.

## Public content rules

- Preserve the brand phrases “Plateforme N°1 Mondiale” and “BTTS & Over 2.5 Master”.
- Keep public claims factual and consistent with visible pages, the published archive and the actual application flow.
- Do not publish unsupported audience figures, unverified contact details, unsupported technical claims or outdated VIP offers.
- Keep internal payment implementation and security procedures outside this public repository.

## Change control

- Make changes through a reviewable pull request.
- Run tests, lint, type checks and static build before requesting approval.
- Do not merge, deploy, apply production D1 migrations, change Worker secrets or activate paid checkout without explicit owner approval.
- Legal publisher identity and the effective public contact channel must be confirmed by the owner before production legal copy is considered final.
