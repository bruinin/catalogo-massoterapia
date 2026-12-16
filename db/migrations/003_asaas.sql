-- Pagamento pelo Asaas: IDs da integração (o CPF não fica guardado aqui).
ALTER TABLE subscriptions ADD COLUMN asaas_customer_id TEXT;
ALTER TABLE subscriptions ADD COLUMN asaas_subscription_id TEXT;
ALTER TABLE subscriptions ADD COLUMN asaas_payment_id TEXT;
ALTER TABLE subscriptions ADD COLUMN invoice_url TEXT;
CREATE INDEX IF NOT EXISTS idx_subscriptions_asaas ON subscriptions (asaas_subscription_id);
