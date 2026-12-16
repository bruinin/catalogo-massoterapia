import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { createServer } from "../src/server.js";
import { hashPassword } from "../src/security.js";

let server, base;

before(async () => {
  server = createServer({
    databasePath: ":memory:",
    env: {
      STRIPE_SECRET_KEY: "",
      STRIPE_WEBHOOK_SECRET: "whsec_teste",
      ADMIN_PASSWORD_HASH: hashPassword("senha-de-teste-forte"),
      SESSION_SECRET: "segredo-de-teste",
    },
  });
  await new Promise((r) => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const post = (path, body, headers = {}) =>
  fetch(base + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

test("página inicial responde com as seções e headers de segurança", async () => {
  const r = await fetch(base + "/");
  assert.equal(r.status, 200);
  const html = await r.text();
  for (const trecho of [
    "Ciene Massoterapeuta — Redefina o Relaxamento",
    "@ciene.massoterapeuta",
    "Protocolo 10",
    "Liberação Miofascial",
    "Logo Espaço Lú Ramalho",
    'id="confirmar" hidden',
    "Voltar aos planos",
    "RELAXE, RENOVE",
    "Pacotes",
    "Agendar agora",
    'href="planos.html" target="_blank"',
    "Privacidade e segurança",
    "Chamar no WhatsApp",
  ]) {
    assert.ok(html.includes(trecho), `faltou: ${trecho}`);
  }
  assert.ok(html.includes('<section class="hero" id="inicio">'), "Início aponta para a abertura, não para a barra fixa");
  assert.ok(!html.includes('>Pacotes</a>\n    <a href="planos.html"'), "sem item Planos duplicado na navegação");
  assert.ok(html.includes('style="color:#e8dcc8">Agendar agora</a>'), "botão de cima é Agendar agora, igual ao resto");
  assert.ok(html.includes('id="botao-tema"'), "botão de cor branco e preto no topo");
  assert.ok(html.includes('html[data-tema="branco"]') && html.includes('html[data-tema="preto"]'), "modos só branco e só preto");
  assert.ok(!html.includes("grayscale"), "fotos continuam coloridas nos modos branco e preto");
  assert.match(r.headers.get("content-security-policy"), /default-src 'self'/);
  assert.equal(r.headers.get("x-content-type-options"), "nosniff");
  assert.equal(r.headers.get("x-frame-options"), "DENY");
  assert.ok(r.headers.get("referrer-policy"));
});

test("planos abrem em página própria, fora da inicial", async () => {
  const home = await (await fetch(base + "/")).text();
  assert.ok(home.includes('<section class="planos oculto"'), "aba de planos escondida na inicial");
  assert.ok(home.includes("mostrarPlanos"), "clique em Planos troca a aba no mesmo arquivo");
  const r = await fetch(base + "/planos.html");
  assert.equal(r.status, 200);
  const html = await r.text();
  for (const trecho of ["Planos de assinatura", "Assinar agora", "Plano Intensivo", "Privacidade e segurança"]) {
    assert.ok(html.includes(trecho), `faltou nos planos: ${trecho}`);
  }
});

test("cadastro de assinatura válido grava no banco", async () => {
  const r = await post("/api/assinaturas", {
    name: "Maria Teste",
    email: "maria@exemplo.com",
    phone: "(11) 98765-4321",
    planId: "equilibrio",
    consent: true,
  });
  assert.equal(r.status, 201);
  const { id } = await r.json();
  const row = server.db.prepare("SELECT * FROM subscriptions WHERE id = ?").get(id);
  assert.equal(row.name, "Maria Teste");
  assert.equal(row.plan_id, "equilibrio");
  assert.equal(row.status, "aguardando_pagamento");
});

test("validação rejeita entrada inválida e robô (honeypot)", async () => {
  const invalido = await post("/api/assinaturas", {
    name: "M",
    email: "nao-e-email",
    phone: "123",
    planId: "inexistente",
    consent: false,
  });
  assert.equal(invalido.status, 400);

  const robo = await post("/api/assinaturas", {
    name: "Robo Teste",
    email: "robo@exemplo.com",
    phone: "11987654321",
    planId: "essencial",
    consent: true,
    website: "http://spam.example",
  });
  assert.equal(robo.status, 400);
});

test("checkout sem chaves responde honestamente, sem fingir pagamento", async () => {
  const cadastro = await post("/api/assinaturas", {
    name: "Ana Teste",
    email: "ana@exemplo.com",
    phone: "11912345678",
    planId: "essencial",
    consent: true,
  });
  const { id } = await cadastro.json();
  const r = await post("/api/checkout", { subscriptionId: id });
  assert.equal(r.status, 503);
  const body = await r.json();
  assert.match(body.erro, /ainda não foi ativado/);
  const row = server.db.prepare("SELECT status FROM subscriptions WHERE id = ?").get(id);
  assert.equal(row.status, "aguardando_pagamento");
});

test("webhook rejeita assinatura inválida e aceita a válida", async () => {
  const payload = JSON.stringify({ type: "checkout.session.completed", data: { object: { metadata: {} } } });
  const ruim = await post("/api/webhooks/stripe", payload, { "stripe-signature": "t=1,v1=abc" });
  assert.equal(ruim.status, 400);

  const t = Math.floor(Date.now() / 1000);
  const v1 = createHmac("sha256", "whsec_teste").update(`${t}.${payload}`).digest("hex");
  const bom = await post("/api/webhooks/stripe", payload, { "stripe-signature": `t=${t},v1=${v1}` });
  assert.equal(bom.status, 200);
});

test("admin exige senha e lista assinaturas após login", async () => {
  const semLogin = await (await fetch(base + "/admin")).text();
  assert.match(semLogin, /Área restrita/);
  assert.doesNotMatch(semLogin, /Maria Teste/);

  const login = await fetch(base + "/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ password: "senha-de-teste-forte" }),
    redirect: "manual",
  });
  assert.equal(login.status, 303);
  const cookie = login.headers.get("set-cookie");
  assert.match(cookie, /HttpOnly/);

  const painel = await (await fetch(base + "/admin", { headers: { Cookie: cookie.split(";")[0] } })).text();
  assert.match(painel, /Maria Teste/);
});

test("celular encaixado e segurança reforçada com auditoria no banco", async () => {
  const r = await fetch(base + "/");
  const html = await r.text();
  assert.ok(html.includes("Celular perfeitamente encaixado"), "reajuste de celular presente");
  assert.match(r.headers.get("content-security-policy"), /script-src 'self' 'nonce-/);
  assert.ok(html.includes('<script nonce="'), "scripts inline com nonce da CSP");
  const cross = await post("/api/assinaturas",
    { name: "Maria Teste", email: "maria@exemplo.com", phone: "11987654321", planId: "essencial", consent: true },
    { Origin: "https://site-malicioso.example" });
  assert.equal(cross.status, 403, "origem de outro site é recusada");
  const row = server.db.prepare("SELECT consent_at, ip_hash FROM subscriptions ORDER BY created_at DESC LIMIT 1").get();
  assert.ok(row.consent_at, "consentimento registrado no banco");
  assert.ok(row.ip_hash && row.ip_hash.length === 32, "IP guardado só como hash");
  const audit = server.db.prepare("SELECT COUNT(*) AS n FROM audit_log WHERE event = 'assinatura_criada'").get();
  assert.ok(audit.n >= 1, "auditoria gravada no banco");
});
