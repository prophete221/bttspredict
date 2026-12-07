DROP INDEX IF EXISTS vip_crypto_orders_status_created;
DROP INDEX IF EXISTS vip_crypto_orders_expires;

ALTER TABLE vip_crypto_orders RENAME TO vip_crypto_orders_before_email;

CREATE TABLE vip_crypto_orders (
  id TEXT PRIMARY KEY,
  receipt_hash TEXT NOT NULL UNIQUE,
  plan TEXT NOT NULL CHECK (plan IN ('gold', 'diamond')),
  price_usd INTEGER NOT NULL CHECK (price_usd IN (10, 30)),
  asset TEXT NOT NULL CHECK (asset IN ('USDT_TRC20', 'TRX', 'BTC', 'SOL', 'DOGE')),
  network TEXT NOT NULL CHECK (network IN ('TRON', 'BITCOIN', 'SOLANA', 'DOGECOIN')),
  expected_amount TEXT NOT NULL,
  wallet_address TEXT NOT NULL,
  telegram_username TEXT NOT NULL DEFAULT '',
  contact_channel TEXT NOT NULL DEFAULT 'telegram' CHECK (contact_channel IN ('telegram', 'whatsapp', 'email')),
  whatsapp_phone TEXT NOT NULL DEFAULT '',
  email_address TEXT NOT NULL DEFAULT '',
  txid TEXT UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('awaiting_payment', 'submitted', 'active', 'rejected', 'expired')),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  submitted_at INTEGER,
  reviewed_at INTEGER,
  paid_until INTEGER,
  telegram_invite_link TEXT,
  telegram_invite_expires_at INTEGER,
  CHECK (
    (contact_channel = 'telegram' AND length(telegram_username) BETWEEN 5 AND 32 AND whatsapp_phone = '' AND email_address = '')
    OR
    (contact_channel = 'whatsapp' AND telegram_username = '' AND length(whatsapp_phone) BETWEEN 8 AND 16 AND email_address = '')
    OR
    (contact_channel = 'email' AND telegram_username = '' AND whatsapp_phone = '' AND length(email_address) BETWEEN 6 AND 254)
  )
);

INSERT INTO vip_crypto_orders (
  id, receipt_hash, plan, price_usd, asset, network, expected_amount, wallet_address,
  telegram_username, contact_channel, whatsapp_phone, email_address, txid, status, created_at, expires_at,
  submitted_at, reviewed_at, paid_until, telegram_invite_link, telegram_invite_expires_at
)
SELECT id, receipt_hash, plan, price_usd, asset, network, expected_amount, wallet_address,
       telegram_username, contact_channel, whatsapp_phone, '', txid, status, created_at, expires_at,
       submitted_at, reviewed_at, paid_until, telegram_invite_link, telegram_invite_expires_at
FROM vip_crypto_orders_before_email;

DROP TABLE vip_crypto_orders_before_email;

CREATE INDEX IF NOT EXISTS vip_crypto_orders_status_created
  ON vip_crypto_orders (status, created_at DESC);
CREATE INDEX IF NOT EXISTS vip_crypto_orders_expires
  ON vip_crypto_orders (expires_at);
