ALTER TABLE vip_crypto_orders ADD COLUMN contact_channel TEXT NOT NULL DEFAULT 'telegram' CHECK (contact_channel IN ('telegram', 'whatsapp'));
ALTER TABLE vip_crypto_orders ADD COLUMN whatsapp_phone TEXT NOT NULL DEFAULT '';
