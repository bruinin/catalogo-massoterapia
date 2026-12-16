import { createServer as createHttpServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { randomUUID, randomBytes } from "node:crypto";
import { site } from "../config/site.config.js";
import { openDb } from "./db.js";
import { renderHome, renderPlanos, renderAdmin, renderAdminLogin } from "./render.js";
import {
  securityHeaders,
  sanitizeText,
  createRateLimiter,
  verifyPassword,
  createSessionToken,
  verifySessionToken,
  verifyStripeSignature,
  hashIp,
} from "./security.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const MAX_BODY = 32 * 1024;

function send(res, status, body, type = "text/html; charset=utf-8", extra = {}) {
  let nonce = "";
  if (type.startsWith("text/html") && typeof body === "string") {
    nonce = randomBytes(16).toString("base64");
    body = body.replaceAll("<script>", `<script nonce="${nonce}">`).replaceAll("<style>", `<style nonce="${nonce}">`);
  }
  const hsts = process.env.NODE_ENV === "production"
    ? { "Strict-Transport-Security": "max-age=31536000; includeSubDomains" } : {};
  res.writeHead(status, { "Content-Type": type, ...securityHeaders(nonce), ...hsts, ...extra });
  res.end(body);
}
const sendJson = (res, status, obj, extra) =>
  send(res, status, JSON.stringify(obj), "application/json; charset=utf-8", extra);

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new Error("body_too_large");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function parseCookies(req) {
  return Object.fromEntries(
    String(req.headers.cookie || "")
      .split(";")
      .map((p) => p.trim().split("=").map(decodeURIComponent))
      .filter((p) => p.length === 2)
  );
}

export function validateSubscription(input) {
  const errors = [];
  const name = sanitizeText(input?.name, 80);
  const email = sanitizeText(input?.email, 120).toLowerCase();
  const phoneDigits = String(input?.phone ?? "").replace(/\D/g, "");
  const plan = site.planos.find((p) => p.id === input?.planId);

  if (name.length < 3) errors.push("Informe seu nome completo.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("Informe um e-mail válido.");
  if (phoneDigits.length < 10 || phoneDigits.length > 13)
    errors.push("Informe um WhatsApp válido com DDD.");
  if (!plan) errors.push("Escolha um plano válido.");
  if (input?.consent !== true && input?.consent !== "on")
    errors.push("É preciso autorizar o contato para concluir a assinatura.");

  return { errors, value: { name, email, phone: phoneDigits, plan } };
}

export function createServer(options = {}) {
  const db = options.db || openDb(options.databasePath);
  const env = { ...process.env, ...options.env };
  const limiteAssinatura = createRateLimiter({ max: 5, windowMs: 10 * 60 * 1000 });
  const limiteLogin = createRateLimiter({ max: 5, windowMs: 15 * 60 * 1000 });
  const homeHtml = renderHome();
  const planosHtml = renderPlanos();

  const adminAtivo = Boolean(env.ADMIN_PASSWORD_HASH && env.SESSION_SECRET);
  const auditar = (event, subscriptionId, ip, detail = "") => {
    try {
      db.prepare("INSERT INTO audit_log (event, subscription_id, ip_hash, detail) VALUES (?, ?, ?, ?)")
        .run(event, subscriptionId || null, hashIp(ip, env.SESSION_SECRET || "catalogo"), detail);
    } catch {}
  };
  const origemValida = (req) => {
    const origin = req.headers.origin;
    if (!origin) return true;
    try { return new URL(origin).host === req.headers.host; } catch { return false; }
  };
  const sessaoValida = (req) =>
    adminAtivo && verifySessionToken(parseCookies(req).admin_session, env.SESSION_SECRET);

  async function handleCheckout(req, res) {
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch {
      return sendJson(res, 400, { erro: "Pedido inválido." });
    }
    const sub = db.prepare("SELECT * FROM subscriptions WHERE id = ?").get(String(body?.subscriptionId || ""));
    if (!sub) return sendJson(res, 404, { erro: "Assinatura não encontrada." });

    // Sem chave do provedor, respondemos com honestidade: nada de fingir
    // pagamento. O cadastro já está guardado no banco.
    if (!env.STRIPE_SECRET_KEY) {
      return sendJson(res, 503, {
        erro: "O pagamento online ainda não foi ativado neste site. Seu cadastro já ficou guardado — entraremos em contato pelo WhatsApp para concluir sua assinatura.",
        pagamentoAtivo: false,
      });
    }

    const appUrl = (env.APP_URL || site.urlPublica).replace(/\/$/, "");
    const params = new URLSearchParams({
      mode: "subscription",
      customer_email: sub.email,
      success_url: `${appUrl}/?assinatura=sucesso#planos`,
      cancel_url: `${appUrl}/?assinatura=cancelada#planos`,
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "brl",
      "line_items[0][price_data][unit_amount]": String(sub.price_cents),
      "line_items[0][price_data][recurring][interval]": "month",
      "line_items[0][price_data][product_data][name]": `Plano ${sub.plan_name} — ${site.marca}`,
      "metadata[subscription_id]": sub.id,
      "subscription_data[metadata][subscription_id]": sub.id,
    });
    try {
      const resp = await fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params,
      });
      const data = await resp.json();
      if (!resp.ok || !data.url) {
        return sendJson(res, 502, { erro: "Não foi possível iniciar o pagamento agora. Tente de novo em instantes ou fale pelo WhatsApp." });
      }
      db.prepare(
        "UPDATE subscriptions SET status = 'checkout_criado', stripe_session_id = ?, updated_at = datetime('now') WHERE id = ?"
      ).run(data.id, sub.id);
      return sendJson(res, 200, { url: data.url });
    } catch {
      return sendJson(res, 502, { erro: "Não foi possível iniciar o pagamento agora. Tente de novo em instantes ou fale pelo WhatsApp." });
    }
  }

  async function handleWebhook(req, res) {
    const raw = await readBody(req);
    if (!env.STRIPE_WEBHOOK_SECRET) {
      return sendJson(res, 503, { erro: "Webhook de pagamento ainda não configurado." });
    }
    if (!verifyStripeSignature(raw, req.headers["stripe-signature"], env.STRIPE_WEBHOOK_SECRET)) {
      return sendJson(res, 400, { erro: "Assinatura do webhook inválida." });
    }
    let event;
    try {
      event = JSON.parse(raw);
    } catch {
      return sendJson(res, 400, { erro: "Evento inválido." });
    }
    const obj = event?.data?.object || {};
    const subId = obj?.metadata?.subscription_id;
    if (event.type === "checkout.session.completed" && subId) {
      db.prepare(
        "UPDATE subscriptions SET status = 'ativa', stripe_subscription_id = ?, updated_at = datetime('now') WHERE id = ?"
      ).run(obj.subscription || null, subId);
    } else if (event.type === "customer.subscription.deleted" && obj.id) {
      db.prepare(
        "UPDATE subscriptions SET status = 'cancelada', updated_at = datetime('now') WHERE stripe_subscription_id = ?"
      ).run(obj.id);
    } else if (event.type === "invoice.payment_failed" && obj.subscription) {
      db.prepare(
        "UPDATE subscriptions SET status = 'pagamento_falhou', updated_at = datetime('now') WHERE stripe_subscription_id = ?"
      ).run(obj.subscription);
    }
    return sendJson(res, 200, { recebido: true });
  }

  const server = createHttpServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    const ip = req.socket.remoteAddress || "desconhecido";
    try {
      if (req.method === "GET" && url.pathname === "/") {
        return send(res, 200, homeHtml, "text/html; charset=utf-8", {
          "Cache-Control": "public, max-age=300",
        });
      }
      if (req.method === "GET" && (url.pathname === "/planos" || url.pathname === "/planos.html")) {
        return send(res, 200, planosHtml, "text/html; charset=utf-8", {
          "Cache-Control": "public, max-age=300",
        });
      }
      const fotos = ["/fotos/hero.jpg", "/fotos/servico-relaxante.jpg", "/fotos/servico-drenagem.jpg", "/fotos/pacote-essencial.jpg", "/fotos/pacote-equilibrio.jpg", "/fotos/pacote-intensivo.jpg", "/fotos/final.jpg"];
      if (req.method === "GET" && ["/styles.css", "/app.js", "/favicon.svg", ...fotos].includes(url.pathname)) {
        const types = { "/styles.css": "text/css; charset=utf-8", "/app.js": "text/javascript; charset=utf-8", "/favicon.svg": "image/svg+xml" };
        for (const foto of fotos) types[foto] = "image/jpeg";
        return send(res, 200, readFileSync(join(root, "public", url.pathname)), types[url.pathname], {
          "Cache-Control": "public, max-age=86400",
        });
      }
      if (req.method === "GET" && url.pathname === "/saude") {
        return sendJson(res, 200, { ok: true });
      }

      if (req.method === "POST" && url.pathname.startsWith("/api/") && url.pathname !== "/api/webhooks/stripe") {
        if (!origemValida(req)) return sendJson(res, 403, { erro: "Origem não autorizada." }, { "Cache-Control": "no-store" });
        if (!String(req.headers["content-type"] || "").includes("application/json"))
          return sendJson(res, 415, { erro: "Envie os dados em JSON." }, { "Cache-Control": "no-store" });
      }
      if (req.method === "POST" && url.pathname === "/api/assinaturas") {
        if (!limiteAssinatura(ip)) {
          return sendJson(res, 429, { erro: "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo." });
        }
        let body;
        try {
          body = JSON.parse(await readBody(req));
        } catch {
          return sendJson(res, 400, { erro: "Dados inválidos." });
        }
        if (body?.website) return sendJson(res, 400, { erro: "Dados inválidos." }); // armadilha anti-robô
        const { errors, value } = validateSubscription(body);
        if (errors.length) return sendJson(res, 400, { erro: errors[0], erros: errors });

        const id = randomUUID();
        db.prepare(
          `INSERT INTO subscriptions (id, name, email, phone, plan_id, plan_name, price_cents, consent_at, ip_hash)
           VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'), ?)`
        ).run(id, value.name, value.email, value.phone, value.plan.id, value.plan.nome, value.plan.precoCentavos,
          hashIp(ip, env.SESSION_SECRET || "catalogo"));
        auditar("assinatura_criada", id, ip, value.plan.id);
        return sendJson(res, 201, {
          id,
          mensagem: `Cadastro recebido, ${value.name.split(" ")[0]}! Plano ${value.plan.nome} reservado.`,
        }, { "Cache-Control": "no-store" });
      }

      if (req.method === "POST" && url.pathname === "/api/checkout") return handleCheckout(req, res);
      if (req.method === "POST" && url.pathname === "/api/webhooks/stripe") return handleWebhook(req, res);

      if (url.pathname === "/admin" && req.method === "GET") {
        if (!adminAtivo) {
          return send(res, 503, renderAdminLogin("Área restrita ainda não configurada (defina ADMIN_PASSWORD_HASH e SESSION_SECRET no .env)."));
        }
        if (!sessaoValida(req)) return send(res, 200, renderAdminLogin());
        const rows = db.prepare("SELECT * FROM subscriptions ORDER BY created_at DESC LIMIT 500").all();
        return send(res, 200, renderAdmin(rows), "text/html; charset=utf-8", { "Cache-Control": "no-store" });
      }
      if (url.pathname === "/admin/login" && req.method === "POST") {
        if (!adminAtivo) return send(res, 503, renderAdminLogin("Área restrita ainda não configurada."));
        if (!limiteLogin(ip)) return send(res, 429, renderAdminLogin("Muitas tentativas. Aguarde 15 minutos."));
        const form = new URLSearchParams(await readBody(req));
        if (!verifyPassword(form.get("password") || "", env.ADMIN_PASSWORD_HASH)) {
          return send(res, 401, renderAdminLogin("Senha incorreta."));
        }
        const token = createSessionToken(env.SESSION_SECRET);
        const seguro = env.NODE_ENV === "production" ? "; Secure" : "";
        res.writeHead(303, {
          ...securityHeaders(),
          Location: "/admin",
          "Set-Cookie": `admin_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/admin; Max-Age=28800${seguro}`,
        });
        return res.end();
      }
      if (url.pathname === "/admin/logout" && req.method === "POST") {
        res.writeHead(303, {
          ...securityHeaders(),
          Location: "/admin",
          "Set-Cookie": "admin_session=; HttpOnly; SameSite=Strict; Path=/admin; Max-Age=0",
        });
        return res.end();
      }

      return send(res, 404, "<!DOCTYPE html><html lang=\"pt-BR\"><meta charset=\"utf-8\"><title>Página não encontrada</title><p>Página não encontrada. <a href=\"/\">Voltar ao início</a></p>");
    } catch (err) {
      if (err?.message === "body_too_large") return sendJson(res, 413, { erro: "Pedido muito grande." });
      console.error(err);
      return sendJson(res, 500, { erro: "Erro interno. Tente de novo em instantes." });
    }
  });

  server.db = db;
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, () => {
    console.log(`Site no ar em http://localhost:${port}`);
  });
}
