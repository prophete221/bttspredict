-- Fixed, server-controlled expiry for the complimentary VIP trial.
-- Existing approved requests receive an expiry relative to their recorded review time.
ALTER TABLE vip_requests ADD COLUMN trial_expires_at INTEGER;

UPDATE vip_requests
SET trial_expires_at = unixepoch(reviewed_at) + 259200
WHERE status = 'approved_pending_telegram'
  AND reviewed_at IS NOT NULL
  AND trial_expires_at IS NULL;

CREATE INDEX IF NOT EXISTS vip_requests_trial_expires_at
  ON vip_requests (trial_expires_at)
  WHERE trial_expires_at IS NOT NULL;
