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
  const whats = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMensagem)}`;
  const whatsEvento = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá! Quero um orçamento de Quick Massagem para meu evento/empresa.")}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: site.marca,
    description: site.descricaoSeo,
    url: site.urlPublica,
    email: site.email,
    address: { "@type": "PostalAddress", streetAddress: site.endereco },
    openingHours: site.horario,
    sameAs: [site.instagram],
    makesOffer: site.planos.map((p) => ({
      "@type": "Offer",
      name: `Plano ${p.nome} — ${p.sessoesPorMes} sessões por mês`,
      price: (p.precoCentavos / 100).toFixed(2),
      priceCurrency: "BRL",
    })),
  };

  const servicos = site.servicos
    .map(
      (s) => `
      <article class="cartao">
        <h3>${escapeHtml(s.nome)}</h3>
        <p>${escapeHtml(s.beneficio)}</p>
        <a href="#planos">Incluir no meu plano →</a>
      </article>`
    )
    .join("");

  const numeros = site.numeros
    .map((n) => `<div class="numero"><strong>${escapeHtml(n.valor)}</strong><span>${escapeHtml(n.rotulo)}</span></div>`)
    .join("");

  const depoimentos = site.depoimentos
    .map(
      (d) => `
      <figure class="depoimento">
        <div class="estrelas" aria-label="${d.estrelas} de 5 estrelas">${"★".repeat(d.estrelas)}</div>
        <blockquote>${escapeHtml(d.texto)}</blockquote>
        <figcaption>${escapeHtml(d.nome)}</figcaption>
      </figure>`
    )
    .join("");

  const planos = site.planos
    .map(
      (p) => `
      <article class="plano${p.destaque ? " destaque" : ""}">
        <img class="plano-foto" src="${FOTOS["pacote_" + p.id]}" alt="Sessão de massagem do plano ${escapeHtml(p.nome)}">
        ${p.destaque ? '<span class="selo">Mais escolhido</span>' : ""}
        <h3>Plano ${escapeHtml(p.nome)}</h3>
        <p class="plano-desc">${escapeHtml(p.descricao)}</p>
        <p class="preco"><strong>${formatarPreco(p.precoCentavos)}</strong><span>/mês</span></p>
        <p class="sessoes">${p.sessoesPorMes} sessões por mês</p>
        <ul>${p.beneficios.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
        <button type="button" class="botao ${p.destaque ? "botao-claro" : "botao-escuro"}" data-assinar="${escapeHtml(p.id)}">Assinar o ${escapeHtml(p.nome)}</button>
      </article>`
    )
    .join("");

  const opcoesPlano = site.planos
    .map((p) => `<option value="${escapeHtml(p.id)}">Plano ${escapeHtml(p.nome)} — ${p.sessoesPorMes} sessões/mês — ${formatarPreco(p.precoCentavos)}/mês</option>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(site.marca)} — Massoterapia | ${escapeHtml(site.slogan)}</title>
<meta name="description" content="${escapeHtml(site.descricaoSeo)}">
<link rel="canonical" href="${escapeHtml(site.urlPublica)}/">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${escapeHtml(site.marca)}">
<meta property="og:title" content="${escapeHtml(site.marca)} — ${escapeHtml(site.slogan)}">
<meta property="og:description" content="${escapeHtml(site.descricaoSeo)}">
<meta property="og:url" content="${escapeHtml(site.urlPublica)}/">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
  <a class="marca" href="#inicio" aria-label="${escapeHtml(site.marca)} — voltar ao início">
    <span class="marca-nome">${escapeHtml(site.marca)}</span>
    <span class="marca-sub">${escapeHtml(site.profissional)}</span>
  </a>
  <nav aria-label="Navegação principal">
    <a href="#sobre">Quem sou eu</a>
    <a href="#servicos">Serviços</a>
    <a href="#planos">Planos</a>
    <a href="#feedback">Feedback</a>
    <a class="botao botao-escuro botao-nav" href="#assinar">Assinar</a>
    <button type="button" class="botao-tema" id="botao-tema" aria-label="Mudar a cor do site para só branco"><span class="tema-icone" aria-hidden="true"></span></button>
  </nav>
</header>

<main id="conteudo">
  <section class="hero" id="inicio">
    <div class="hero-texto">
      <h1>${escapeHtml(site.hero.titulo)}</h1>
      <p>${escapeHtml(site.hero.texto)}</p>
      <div class="hero-botoes">
        <a class="botao botao-claro" href="#planos">${escapeHtml(site.hero.botaoPrincipal)}</a>
        <a class="botao botao-contorno-claro" href="#servicos">${escapeHtml(site.hero.botaoSecundario)}</a>
      </div>
      <p class="hero-nota">Planos mensais sem fidelidade · Agendamento pelo WhatsApp</p>
    </div>
    <div class="hero-arte"><img src="${FOTOS.hero}" alt="Mulher relaxando durante sessão de massoterapia"></div>
  </section>

  <section class="secao intro-spa">
    <div class="intro-cartoes">
      <article class="intro-cartao"><img src="${FOTOS.servico_relaxante}" alt="Massagem relaxante"><div><h3>Massagem Relaxante</h3><p>Alivia o estresse e a tensão do dia a dia, promovendo relaxamento profundo.</p></div></article>
      <article class="intro-cartao"><img src="${FOTOS.servico_drenagem}" alt="Drenagem linfática"><div><h3>Drenagem Linfática</h3><p>Estimula a circulação, reduz inchaço e ajuda na recuperação do corpo.</p></div></article>
    </div>
    <div class="intro-texto">
      <h2>Relinespás</h2>
      <p>Cuide do seu corpo e mente com atendimento personalizado: antes de cada sessão, conversamos sobre suas dores, sua rotina e o que você espera do tratamento, para escolher a técnica ideal para o seu momento.</p>
      <a class="botao botao-escuro" href="#planos">Book Now</a>
    </div>
  </section>

  <section class="secao pacotes" id="pacotes">
    <h2>Packages</h2>
    <div class="grade-planos">${planos}</div>
  </section>

  <section class="secao sobre" id="sobre">
    <div class="sobre-arte"><img src="${FOTOS.servico_relaxante}" alt="Atendimento de massoterapia"></div>
    <div>
      <h2>${escapeHtml(site.sobre.titulo)}</h2>
      ${site.sobre.paragrafos.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
      <a class="botao botao-escuro" href="${whats}" target="_blank" rel="noopener">Conversar no WhatsApp</a>
    </div>
  </section>

  <section class="secao" id="servicos">
    <h2>Serviços oferecidos</h2>
    <p class="secao-intro">Técnicas para relaxar, tratar dores e cuidar do corpo — todas podem fazer parte do seu plano mensal.</p>
    <div class="grade-servicos">${servicos}</div>
  </section>

  <section class="numeros" aria-label="Números do atendimento">${numeros}</section>

  <section class="secao planos-secao" id="planos">
    <h2>Planos de assinatura</h2>
    <p class="secao-intro">Cuidado contínuo custa menos que sessões avulsas — e você não precisa lembrar de agendar do zero todo mês. Assine pelo próprio site, sem fidelidade.</p>

    <form id="assinar" class="form-assinatura" novalidate>
      <h3>Assinar agora</h3>
      <p>Preencha seus dados e escolha o plano. Você será direcionada ao pagamento seguro para concluir a assinatura.</p>
      <label>Nome completo
        <input name="name" type="text" autocomplete="name" required minlength="3" maxlength="80" placeholder="Seu nome">
      </label>
      <label>E-mail
        <input name="email" type="email" autocomplete="email" required maxlength="120" placeholder="voce@email.com">
      </label>
      <label>WhatsApp (com DDD)
        <input name="phone" type="tel" autocomplete="tel" required maxlength="20" placeholder="(11) 98765-4321">
      </label>
      <label>Plano
        <select name="planId" required>${opcoesPlano}</select>
      </label>
      <label class="consentimento">
        <input name="consent" type="checkbox" required>
        <span>Autorizo o contato pelo WhatsApp e e-mail sobre minha assinatura e agendamentos.</span>
      </label>
      <!-- campo armadilha anti-robô: pessoas não veem nem preenchem -->
      <label class="oculto" aria-hidden="true">Não preencha
        <input name="website" type="text" tabindex="-1" autocomplete="off">
      </label>
      <button type="submit" class="botao botao-escuro botao-grande">Confirmar assinatura</button>
      <p id="form-msg" class="form-msg" role="status" aria-live="polite"></p>
      <p class="form-nota">Seus dados ficam guardados com segurança e são usados só para a sua assinatura e agendamentos.</p>
    </form>
  </section>

  <section class="evento">
    <div class="evento-caixa">
      <h2>${escapeHtml(site.evento.titulo)}</h2>
      <p>${escapeHtml(site.evento.texto)}</p>
      <a class="botao botao-escuro" href="${whatsEvento}" target="_blank" rel="noopener">${escapeHtml(site.evento.botao)}</a>
    </div>
  </section>

  <section class="secao" id="feedback">
    <h2>Feedback dos clientes</h2>
    <div class="grade-depoimentos">${depoimentos}</div>
  </section>

  <section class="final-spa">
    <img src="${FOTOS.final}" alt="Sessão de massoterapia">
    <div><h2>O cuidado que o seu corpo merece</h2><p>Seja para relaxar, tratar uma dor que insiste em voltar ou manter uma rotina de autocuidado, aqui você encontra uma pausa de verdade.</p><a class="botao botao-contorno-claro" href="#planos">Book Now</a></div>
  </section>

  <section class="galeria" aria-label="Galeria do espaço">
    ${["servico_relaxante", "servico_drenagem", "pacote_essencial", "pacote_equilibrio", "pacote_intensivo"].map((f) => `<div class="galeria-item"><img src="${FOTOS[f]}" alt="Sessão de massoterapia"></div>`).join("")}
  </section>
</main>

<footer class="rodape">
  <div class="rodape-grade">
    <div>
      <p class="marca-nome">${escapeHtml(site.marca)}</p>
      <p>${escapeHtml(site.profissional)}. Cuidado com o corpo e a mente, com técnica e acolhimento.</p>
    </div>
    <nav aria-label="Serviços no rodapé">
      <h3>Serviços</h3>
      ${site.servicos.slice(0, 5).map((s) => `<a href="#servicos">${escapeHtml(s.nome)}</a>`).join("")}
    </nav>
    <nav aria-label="Planos no rodapé">
      <h3>Planos</h3>
      ${site.planos.map((p) => `<a href="#planos">Plano ${escapeHtml(p.nome)}</a>`).join("")}
      <a href="#assinar">Assinar agora</a>
    </nav>
    <div>
      <h3>Contato</h3>
      <p>${escapeHtml(site.endereco)}</p>
      <p>${escapeHtml(site.horario)}</p>
      <p><a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p>
      <p><a href="${escapeHtml(site.instagram)}" target="_blank" rel="noopener">Instagram</a></p>
    </div>
  </div>
  <p class="rodape-fim">© ${new Date().getFullYear()} ${escapeHtml(site.marca)}. Todos os direitos reservados.</p>
</footer>

<a class="whats-flutuante" href="${whats}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg>
</a>
<script src="/app.js" defer></script>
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
