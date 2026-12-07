CREATE TABLE IF NOT EXISTS vip_crypto_orders (
  id TEXT PRIMARY KEY,
  receipt_hash TEXT NOT NULL UNIQUE,
  plan TEXT NOT NULL CHECK (plan IN ('gold', 'diamond')),
  price_usd INTEGER NOT NULL CHECK (price_usd IN (10, 30)),
  asset TEXT NOT NULL CHECK (asset IN ('USDT_TRC20', 'TRX', 'BTC')),
  network TEXT NOT NULL CHECK (network IN ('TRON', 'BITCOIN')),
  expected_amount TEXT NOT NULL,
  wallet_address TEXT NOT NULL,
  telegram_username TEXT NOT NULL CHECK (length(telegram_username) BETWEEN 5 AND 32),
  txid TEXT UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('awaiting_payment', 'submitted', 'active', 'rejected', 'expired')),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  submitted_at INTEGER,
  reviewed_at INTEGER,
  paid_until INTEGER,
  telegram_invite_link TEXT,
  telegram_invite_expires_at INTEGER
);
CREATE INDEX IF NOT EXISTS vip_crypto_orders_status_created
  ON vip_crypto_orders (status, created_at DESC);
CREATE INDEX IF NOT EXISTS vip_crypto_orders_expires
  ON vip_crypto_orders (expires_at);
CREATE TABLE IF NOT EXISTS vip_crypto_rate_limits (
  ip_hash TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  hits INTEGER NOT NULL CHECK (hits >= 0)
);
