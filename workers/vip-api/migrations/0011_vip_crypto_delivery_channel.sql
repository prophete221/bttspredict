DROP INDEX IF EXISTS vip_crypto_orders_status_created;
DROP INDEX IF EXISTS vip_crypto_orders_expires;

ALTER TABLE vip_crypto_orders RENAME TO vip_crypto_orders_before_delivery;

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
  contact_channel TEXT NOT NULL DEFAULT 'telegram' CHECK (contact_channel IN ('telegram', 'whatsapp')),
  whatsapp_phone TEXT NOT NULL DEFAULT '',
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
    (contact_channel = 'telegram' AND length(telegram_username) BETWEEN 5 AND 32 AND whatsapp_phone = '')
    OR
    (contact_channel = 'whatsapp' AND telegram_username = '' AND length(whatsapp_phone) BETWEEN 8 AND 16)
  )
);

INSERT INTO vip_crypto_orders (
  id, receipt_hash, plan, price_usd, asset, network, expected_amount, wallet_address,
  telegram_username, contact_channel, whatsapp_phone, txid, status, created_at, expires_at,
  submitted_at, reviewed_at, paid_until, telegram_invite_link, telegram_invite_expires_at
)
SELECT id, receipt_hash, plan, price_usd, asset, network, expected_amount, wallet_address,
       telegram_username, 'telegram', '', txid, status, created_at, expires_at,
       submitted_at, reviewed_at, paid_until, telegram_invite_link, telegram_invite_expires_at
FROM vip_crypto_orders_before_delivery;

DROP TABLE vip_crypto_orders_before_delivery;

CREATE INDEX IF NOT EXISTS vip_crypto_orders_status_created
  ON vip_crypto_orders (status, created_at DESC);
CREATE INDEX IF NOT EXISTS vip_crypto_orders_expires
  ON vip_crypto_orders (expires_at);
