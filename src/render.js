import { site, formatarPreco } from "../config/site.config.js";
import { escapeHtml } from "./security.js";
import { FOTOS } from "./fotos.js";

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
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Resiay — Redefina o Relaxamento</title>
<meta name="description" content="Resiay — Redefina o Relaxamento">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(ellipse at 50% -10%,#6b5a48 0,#241d17 34%,#100d0b 75%);color:#211711}
.pagina{width:min(100%,920px);margin:0 auto;box-shadow:0 30px 90px rgba(0,0,0,.65);background:#ead9c2}
h1,h2,h3{font-family:Georgia,"Times New Roman",serif;font-weight:500;margin:0;line-height:1.08}
a{text-decoration:none}
.topo{position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:1rem;padding:.85rem 4%;background:#14100d;color:#fff}
.marca{color:#fff;font-size:1.35rem;letter-spacing:.02em}
.topo nav{margin:0 auto;display:flex;gap:1.4rem}
.topo nav a{color:#e8dcc8;font-size:.82rem}
.topo .direita{display:flex;align-items:center;gap:1rem;color:#e8dcc8;font-size:.82rem}
.busca{background:none;border:0;color:#fff;font-size:1rem;cursor:pointer;padding:0}
.hero{position:relative;display:grid;grid-template-columns:1.05fr .95fr;background:#14100d;color:#fff;overflow:hidden}
.hero-texto{padding:12% 8% 14% 9%;align-self:center;position:relative;z-index:1}
.hero h1{font-size:clamp(2.4rem,7.2vw,4.6rem)}
.hero p{color:#d9c9ae;font-size:.86rem;line-height:1.7;max-width:22rem;margin:1.2rem 0 1.6rem}
.botao{display:inline-block;border-radius:999px;padding:.65rem 1.5rem;font-size:.82rem;font-weight:650;cursor:pointer;border:1px solid #ead9c2}
.botao-claro{background:#ead9c2;color:#211711}
.botao-escuro{background:#17110d;color:#fff;border-color:#17110d}
.botao-contorno{background:transparent;color:#fff}
.hero img{width:100%;height:100%;min-height:24rem;object-fit:cover;object-position:center;display:block}
.relax{display:grid;grid-template-columns:1.05fr .95fr;gap:5%;align-items:center;background:#ead9c2;padding:5.5% 6%}
.cartoes{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.cartao{background:#f7ecd9;border-radius:.9rem;overflow:hidden;color:#211711;display:block}
.cartao img{width:100%;height:8.5rem;object-fit:cover;display:block}
.cartao div{padding:.9rem .8rem 1.1rem;text-align:center}
.cartao h3{font-size:1.05rem}
.cartao p{font-size:.72rem;line-height:1.6;color:#6b5540;margin:.5rem 0 0}
.relax h2{font-size:clamp(1.9rem,5.4vw,3.4rem);letter-spacing:.03em}
.relax .texto p{font-size:.82rem;line-height:1.75;color:#5b4636;margin:1.1rem 0 1.4rem}
.pacotes{background:#f3e7d3;padding:5.5% 6% 6%}
.pacotes h2{text-align:center;font-size:clamp(1.5rem,4vw,2.3rem);letter-spacing:.14em;text-transform:uppercase;margin-bottom:2rem}
.grade{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.pacote{color:#211711;display:block}
.pacote img{width:100%;height:8rem;object-fit:cover;border-radius:.9rem;display:block}
.pacote h3{text-align:center;font-size:1.15rem;margin:.9rem 0 .4rem}
.pacote p{font-size:.72rem;line-height:1.6;color:#6b5540;text-align:center;margin:0}
.final{position:relative;background:#17110d;color:#fff;overflow:hidden}
.final img{width:100%;height:19rem;object-fit:cover;object-position:center;display:block}
.final .texto{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:6% 7%;background:linear-gradient(90deg,rgba(10,7,5,.9) 0%,rgba(10,7,5,.55) 50%,transparent 80%)}
.final h2{font-size:clamp(1.7rem,4.8vw,3rem);text-transform:uppercase;max-width:24rem}
.final p{color:#d9c9ae;font-size:.8rem;line-height:1.7;max-width:22rem;margin:1rem 0 1.4rem}
@media(max-width:640px){
 body{background:#100d0b}.pagina{width:100%;box-shadow:none}
 .topo{padding:.7rem 4%}.marca{font-size:1.1rem}.topo nav{gap:.7rem}.topo nav a{font-size:.7rem}.topo .direita{display:none}
 .hero-texto{padding:14% 6% 16% 8%}.hero h1{font-size:2rem}.hero p{font-size:.72rem}.hero img{min-height:17rem}
 .relax{gap:4%;padding:7% 4%}.cartoes{gap:.6rem}.cartao img{height:5.5rem}.cartao h3{font-size:.82rem}.cartao p{display:none}
 .relax h2{font-size:1.45rem}.relax .texto p{font-size:.7rem}
 .pacotes{padding:8% 4%}.grade{gap:.7rem}.pacote img{height:5rem}.pacote h3{font-size:.85rem}.pacote p{font-size:.62rem}
 .final img{height:15rem}.final h2{font-size:1.5rem}.final p{font-size:.68rem;max-width:15rem}
}
</style>
</head>
<body>
<div class="pagina">
<header class="topo" id="inicio">
  <a class="marca" href="#inicio">Resiay</a>
  <nav aria-label="Navegação principal">
    <a href="#inicio">Início</a>
    <a href="#relinespas">Serviços</a>
    <a href="#packages">Pacotes</a>
  </nav>
  <div class="direita"><a href="#packages" style="color:#e8dcc8">Agendar agora</a>
  <button class="busca" type="button" aria-label="Buscar pacotes" onclick="document.getElementById('packages').scrollIntoView({behavior:'smooth'})">⌕</button></div>
</header>
<main>
<section class="hero">
  <div class="hero-texto">
    <h1>Redefina o<br>Relaxamento</h1>
    <p>Massagens terapêuticas e relaxantes para aliviar tensões, reduzir o estresse e devolver o equilíbrio ao seu dia a dia.</p>
    <a class="botao botao-claro" href="#packages">Agendar agora</a>
  </div>
  <img src="${FOTOS.hero}" alt="Mulher relaxando durante sessão de massoterapia">
</section>
<section class="relax" id="relinespas">
  <div class="cartoes">
    <a class="cartao" href="#packages"><img src="${FOTOS.servico1}" alt="Massagem relaxante"><div><h3>Massagem Relaxante</h3><p>Alivia o estresse e a tensão do dia a dia, promovendo relaxamento profundo.</p></div></a>
    <a class="cartao" href="#packages"><img src="${FOTOS.servico2}" alt="Drenagem linfática"><div><h3>Drenagem Linfática</h3><p>Estimula a circulação, reduz inchaço e ajuda na recuperação do corpo.</p></div></a>
  </div>
  <div class="texto">
    <h2>RELAXE, RENOVE</h2>
    <p>Atendimento personalizado: antes de cada sessão, conversamos sobre suas dores, sua rotina e o que você espera do tratamento, para escolher a técnica ideal para o seu momento.</p>
    <a class="botao botao-escuro" href="#packages">Agendar agora</a>
  </div>
</section>
<section class="pacotes" id="packages">
  <h2>Pacotes</h2>
  <div class="grade">
    <a class="pacote" href="#final"><img src="${FOTOS.pacote1}" alt="Pacote Essencial"><h3>Essencial</h3><p>Sessões para relaxar, aliviar tensões e cuidar do corpo e da mente.</p></a>
    <a class="pacote" href="#final"><img src="${FOTOS.pacote2}" alt="Pacote Equilíbrio"><h3>Equilíbrio</h3><p>Cuidado contínuo, uma sessão por semana, sem fidelidade.</p></a>
    <a class="pacote" href="#final"><img src="${FOTOS.pacote3}" alt="Pacote Intensivo"><h3>Intensivo</h3><p>Tratamento contínuo para rotina intensa de treinos e trabalho.</p></a>
  </div>
</section>
<section class="final" id="final">
  <img src="${FOTOS.final}" alt="Sessão de massoterapia">
  <div class="texto">
    <h2>O Cuidado Que<br>Seu Corpo Merece</h2>
    <p>Seja para relaxar, tratar uma dor que insiste em voltar ou manter uma rotina de autocuidado, aqui você encontra uma pausa de verdade.</p>
    <a class="botao botao-contorno" href="#inicio">Agendar agora</a>
  </div>
</section>
</main>
</div>
</body>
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
