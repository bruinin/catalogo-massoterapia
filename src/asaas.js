// Integração com a API do Asaas (cartão, Pix e boleto na página do Asaas).
// A chave fica só no servidor (.env), nunca no navegador. Os dados do
// cartão são digitados na página segura do Asaas (invoiceUrl), não aqui.
export function asaasBase(env) {
  return env.ASAAS_ENV === "production"
    ? "https://api.asaas.com/v3"
    : "https://api-sandbox.asaas.com/v3";
}

export async function asaasRequest(env, fetchImpl, method, path, body) {
  const resp = await fetchImpl(`${asaasBase(env)}${path}`, {
    method,
    headers: {
      access_token: env.ASAAS_API_KEY,
      "Content-Type": "application/json",
      "User-Agent": "catalogo-massoterapia",
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(60000),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const erro = new Error(data?.errors?.[0]?.description || `Asaas respondeu ${resp.status}`);
    erro.status = resp.status;
    throw erro;
  }
  return data;
}

// Cria cliente + assinatura mensal no Asaas e devolve a página de
// pagamento da primeira cobrança, onde a pessoa escolhe cartão, Pix
// ou boleto (billingType UNDEFINED).
export async function criarAssinaturaAsaas(env, fetchImpl, sub, cpf) {
  const cliente = await asaasRequest(env, fetchImpl, "POST", "/customers", {
    name: sub.name,
    email: sub.email,
    mobilePhone: sub.phone,
    cpfCnpj: cpf,
    externalReference: sub.id,
    notificationDisabled: false,
  });
  const hoje = new Date().toISOString().slice(0, 10);
  const assinatura = await asaasRequest(env, fetchImpl, "POST", "/subscriptions", {
    customer: cliente.id,
    billingType: "UNDEFINED",
    value: sub.price_cents / 100,
    nextDueDate: hoje,
    cycle: "MONTHLY",
    description: `Plano ${sub.plan_name} — assinatura mensal`,
    externalReference: sub.id,
  });
  const cobrancas = await asaasRequest(
    env, fetchImpl, "GET", `/subscriptions/${assinatura.id}/payments?limit=1`
  );
  const primeira = cobrancas?.data?.[0] || {};
  return {
    customerId: cliente.id,
    subscriptionId: assinatura.id,
    paymentId: primeira.id || null,
    invoiceUrl: primeira.invoiceUrl || null,
  };
}

export function cpfValido(cpf) {
  const d = String(cpf || "").replace(/\D/g, "");
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  for (const pos of [9, 10]) {
    let soma = 0;
    for (let i = 0; i < pos; i++) soma += Number(d[i]) * (pos + 1 - i);
    const digito = ((soma * 10) % 11) % 10;
    if (digito !== Number(d[pos])) return false;
  }
  return true;
}
