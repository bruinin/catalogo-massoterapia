import { site, formatarPreco } from "../config/site.config.js";
import { escapeHtml } from "./security.js";
import { PAGINA } from "./fotos.js";

// Composições gráficas próprias em preto e branco (SVG), nos espaços onde
// depois entram fotos reais. Para trocar: substitua o bloco .arte por
// <img src="/fotos/arquivo.jpg" alt="descrição da foto"> e coloque o
// arquivo em public/fotos/ (veja o README).
const arteHero = `
<svg viewBox="0 0 400 520" role="img" aria-label="Composição gráfica em preto e branco com arcos e uma flor de lótus" class="arte-svg">
  <rect width="400" height="520" fill="#f4f4f4"/>
  <path d="M60 520 V240 A140 140 0 0 1 340 240 V520 Z" fill="#111"/>
  <path d="M95 520 V255 A105 105 0 0 1 305 255 V520 Z" fill="#fff"/>
  <g fill="none" stroke="#111" stroke-width="3" stroke-linecap="round">
    <path d="M200 180 C175 225 175 265 200 300 C225 265 225 225 200 180Z"/>
    <path d="M200 300 C160 290 135 260 132 220 C168 228 192 258 200 300Z"/>
    <path d="M200 300 C240 290 265 260 268 220 C232 228 208 258 200 300Z"/>
    <path d="M130 330 Q200 365 270 330"/>
    <path d="M145 355 Q200 385 255 355"/>
  </g>
</svg>`;

function arteGaleria(i) {
  const tons = ["#111", "#333", "#555", "#222", "#444"];
  const fundo = i % 2 ? "#111" : "#f4f4f4";
  const traco = i % 2 ? "#fff" : "#111";
  return `
<svg viewBox="0 0 300 380" role="img" aria-label="Composição gráfica em preto e branco do espaço de atendimento" class="arte-svg">
  <rect width="300" height="380" fill="${fundo}"/>
  <circle cx="${70 + i * 40}" cy="110" r="55" fill="none" stroke="${traco}" stroke-width="3"/>
  <path d="M30 380 V230 A120 120 0 0 1 270 230 V380" fill="none" stroke="${tons[i]}" stroke-width="26"/>
  <path d="M60 330 Q150 ${290 - i * 8} 240 330" fill="none" stroke="${traco}" stroke-width="3" stroke-linecap="round"/>
</svg>`;
}

export function renderHome() {
  const alts = [
    "Resiay — Redefine Relaxation",
    "Relinespás",
    "Packages",
    "The Agks To Linehans To",
  ];
  const partes = PAGINA.map((src, i) => `<img src="${src}" alt="${alts[i]}">`).join("");
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Resiay — Redefine Relaxation</title>
<meta name="description" content="Resiay — Redefine Relaxation">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
*{box-sizing:border-box}html,body{margin:0;padding:0}
body{background:radial-gradient(ellipse at 50% -10%,#6b5a48 0,#241d17 34%,#100d0b 75%);min-height:100vh}
.pagina{width:min(100%,920px);margin:0 auto;box-shadow:0 30px 90px rgba(0,0,0,.65)}
.pagina img{display:block;width:100%;height:auto;margin:0;padding:0;border:0}
@media(max-width:640px){body{background:#100d0b}.pagina{width:100%;box-shadow:none}}
</style>
</head>
<body><main class="pagina">${partes}</main></body>
</html>`;
}

export function renderAdminLogin(mensagem = "") {
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Área restrita — ${escapeHtml(site.marca)}</title>
<link rel="stylesheet" href="/styles.css"></head>
<body><main class="admin">
<h1>Área restrita</h1>
${mensagem ? `<p class="form-msg erro" role="alert">${escapeHtml(mensagem)}</p>` : ""}
<form method="post" action="/admin/login" class="form-assinatura">
<label>Senha de administração
<input name="password" type="password" autocomplete="current-password" required>
</label>
<button class="botao botao-escuro botao-grande" type="submit">Entrar</button>
</form>
<p><a href="/">← Voltar ao site</a></p>
</main></body></html>`;
}

export function renderAdmin(rows) {
  const linhas = rows
    .map(
      (r) => `<tr>
<td>${escapeHtml(r.created_at)}</td>
<td>${escapeHtml(r.name)}</td>
<td>${escapeHtml(r.email)}</td>
<td>${escapeHtml(r.phone)}</td>
<td>${escapeHtml(r.plan_name)}</td>
<td>${formatarPreco(r.price_cents)}</td>
<td>${escapeHtml(r.status)}</td>
</tr>`
    )
    .join("");
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Assinaturas — ${escapeHtml(site.marca)}</title>
<link rel="stylesheet" href="/styles.css"></head>
<body><main class="admin admin-larga">
<h1>Assinaturas cadastradas (${rows.length})</h1>
<form method="post" action="/admin/logout"><button class="botao botao-escuro" type="submit">Sair</button></form>
<div class="tabela-rolagem"><table>
<thead><tr><th>Data</th><th>Nome</th><th>E-mail</th><th>WhatsApp</th><th>Plano</th><th>Valor/mês</th><th>Status</th></tr></thead>
<tbody>${linhas || '<tr><td colspan="7">Nenhuma assinatura cadastrada ainda.</td></tr>'}</tbody>
</table></div>
<p><a href="/">← Voltar ao site</a></p>
</main></body></html>`;
}
