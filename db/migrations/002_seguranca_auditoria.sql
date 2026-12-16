-- Segurança e auditoria: consentimento registrado e trilha de eventos.
ALTER TABLE subscriptions ADD COLUMN consent_at TEXT;
ALTER TABLE subscriptions ADD COLUMN ip_hash TEXT;
CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event TEXT NOT NULL,
  subscription_id TEXT,
  ip_hash TEXT,
  detail TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_subscriptions_created ON subscriptions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_log (created_at DESC);
