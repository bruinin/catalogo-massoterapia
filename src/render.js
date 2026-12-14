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
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#f3e7d3;color:#211711;font-size:1.05rem;line-height:1.6}
.pagina{width:100%;margin:0;background:#ead9c2}
h1,h2,h3{font-family:Georgia,"Times New Roman",serif;font-weight:500;margin:0;line-height:1.08}
a{text-decoration:none}
.topo{position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:1.5rem;padding:1rem 5vw;background:#14100d;color:#fff}
.marca{color:#fff;font-size:1.6rem;letter-spacing:.02em;font-family:Georgia,serif}
.topo nav{margin:0 auto;display:flex;gap:1.4rem}
.topo nav a{color:#e8dcc8;font-size:1rem;font-weight:600}
.topo .direita{display:flex;align-items:center;gap:1.2rem;color:#e8dcc8;font-size:1rem;font-weight:600}
.busca{background:none;border:0;color:#fff;font-size:1rem;cursor:pointer;padding:0}
.hero{position:relative;display:grid;grid-template-columns:1.05fr .95fr;background:#14100d;color:#fff;overflow:hidden}
.hero-texto{padding:7rem 5vw 7rem 7vw;align-self:center;position:relative;z-index:1}
.hero h1{font-size:clamp(3.2rem,7vw,6rem)}
.hero p{color:#d9c9ae;font-size:1.15rem;line-height:1.75;max-width:34rem;margin:1.6rem 0 2.2rem}
.botao{display:inline-block;border-radius:999px;padding:1rem 2.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;border:2px solid #ead9c2}
.botao-claro{background:#ead9c2;color:#211711}
.botao-escuro{background:#17110d;color:#fff;border-color:#17110d}
.botao-contorno{background:transparent;color:#fff}
.hero img{width:100%;height:100%;min-height:38rem;object-fit:cover;object-position:center;display:block}
.relax{display:grid;grid-template-columns:1.05fr .95fr;gap:4rem;align-items:center;background:#ead9c2;padding:6rem 7vw;max-width:90rem;margin:0 auto}
.cartoes{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.cartao{background:#f7ecd9;border-radius:.9rem;overflow:hidden;color:#211711;display:block}
.cartao img{width:100%;height:13rem;object-fit:cover;display:block}
.cartao div{padding:1.4rem 1.2rem 1.6rem;text-align:center}
.cartao h3{font-size:1.4rem}
.cartao p{font-size:1rem;line-height:1.65;color:#6b5540;margin:.7rem 0 0}
.relax h2{font-size:clamp(2.6rem,5.5vw,4.5rem);letter-spacing:.03em}
.relax .texto p{font-size:1.12rem;line-height:1.8;color:#5b4636;margin:1.5rem 0 2rem;max-width:36rem}
.pacotes{background:#f3e7d3;padding:6rem 7vw}
.pacotes h2{text-align:center;font-size:clamp(2.2rem,4.5vw,3.4rem);letter-spacing:.14em;text-transform:uppercase;margin-bottom:3rem}
.grade{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;max-width:80rem;margin:0 auto}
.pacote{color:#211711;display:block}
.pacote img{width:100%;height:13rem;object-fit:cover;border-radius:1rem;display:block}
.pacote h3{text-align:center;font-size:1.6rem;margin:1.2rem 0 .5rem}
.pacote p{font-size:1.02rem;line-height:1.65;color:#6b5540;text-align:center;margin:0}
.final{position:relative;background:#17110d;color:#fff;overflow:hidden}
.final img{width:100%;height:32rem;object-fit:cover;object-position:center;display:block}
.final .texto{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:5rem 7vw;background:linear-gradient(90deg,rgba(10,7,5,.9) 0%,rgba(10,7,5,.55) 50%,transparent 80%)}
.final h2{font-size:clamp(2.4rem,5vw,4.2rem);text-transform:uppercase;max-width:38rem}
.final p{color:#d9c9ae;font-size:1.12rem;line-height:1.75;max-width:34rem;margin:1.4rem 0 2rem}

.planos{background:#ead9c2;padding:6rem 7vw}
.planos h2{text-align:center;font-size:clamp(2.2rem,4.5vw,3.4rem);letter-spacing:.08em;text-transform:uppercase}
.planos .intro{text-align:center;max-width:44rem;margin:1.2rem auto 3rem;font-size:1.12rem;color:#5b4636}
.grade-planos{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;max-width:80rem;margin:0 auto 3.5rem;align-items:stretch}
.plano{background:#fffaf2;border-radius:1.2rem;padding:2.4rem 2rem;display:flex;flex-direction:column;box-shadow:0 16px 45px rgba(60,35,15,.14);position:relative}
.plano.destaque{background:#17110d;color:#fff;transform:scale(1.04)}
.plano .selo{position:absolute;top:-1rem;left:50%;transform:translateX(-50%);background:#ead9c2;color:#211711;border-radius:999px;padding:.35rem 1.2rem;font-weight:800;font-size:.85rem;text-transform:uppercase;white-space:nowrap}
.plano h3{font-size:1.8rem;text-align:center}
.plano .preco{text-align:center;font-family:Georgia,serif;font-size:2.8rem;margin:1rem 0 0}
.plano .sessoes{text-align:center;font-weight:750;text-transform:uppercase;letter-spacing:.06em;font-size:.9rem}
.plano ul{flex:1;line-height:1.9;padding-left:1.3rem}
.plano .botao{text-align:center;width:100%}
.form{max-width:42rem;margin:0 auto;background:#fffaf2;border-radius:1.2rem;padding:2.6rem 2.2rem;display:grid;gap:1.1rem;box-shadow:0 16px 45px rgba(60,35,15,.14)}
.form h3{font-size:2rem;text-align:center;text-transform:uppercase}
.form p{text-align:center;color:#5b4636;margin:0}
.form label{display:grid;gap:.4rem;font-weight:700}
.form input,.form select{padding:1rem;border:2px solid #c9ae87;border-radius:.6rem;font-size:1.05rem;background:#fff;color:#211711;width:100%}
.form .consent{grid-template-columns:auto 1fr;align-items:start;font-weight:500}
.form .consent input{width:1.4rem;height:1.4rem}
.form-msg{min-height:1.6rem;font-weight:700;text-align:center;margin:0}
.rodape{background:#14100d;color:#d9c9ae;text-align:center;padding:2.4rem 7vw}
@media(max-width:900px){.grade-planos{grid-template-columns:1fr}.plano.destaque{transform:none}}
@media(max-width:640px){
 .topo{flex-wrap:wrap;gap:.4rem 1rem;padding:.9rem 5vw}.marca{font-size:1.35rem}.topo nav{order:3;flex:1 1 100%;margin:0;gap:1.2rem}.topo nav a{font-size:.95rem}.topo .direita{margin-left:auto;font-size:.95rem}
 .hero{grid-template-columns:1fr}.hero-texto{padding:3.5rem 6vw 2.5rem}.hero h1{font-size:2.9rem}.hero p{font-size:1.05rem}.hero img{min-height:22rem}
 .relax{grid-template-columns:1fr;gap:2.5rem;padding:4rem 6vw}.cartoes{gap:1rem}.cartao img{height:9rem}.cartao h3{font-size:1.15rem}.cartao p{font-size:.92rem}
 .relax h2{font-size:2.4rem}.relax .texto p{font-size:1.05rem}
 .pacotes,.planos{padding:4rem 6vw}.grade{grid-template-columns:1fr;gap:2.2rem}.pacote img{height:12rem}
 .final img{height:26rem}.final .texto{padding:3rem 6vw}.final h2{font-size:2.2rem}.final p{font-size:1.02rem}
 .form{padding:2rem 1.4rem}
}

/* Animações suaves: entrada, rolagem, passar o mouse e toque */
@keyframes subir{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
@keyframes aparecer{from{opacity:0}to{opacity:1}}
@keyframes zoomLento{from{transform:scale(1.12)}to{transform:scale(1)}}
@keyframes flutuar{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes brilho{from{transform:translateX(-130%) skewX(-18deg)}to{transform:translateX(230%) skewX(-18deg)}}
.hero-texto h1{animation:subir 1s cubic-bezier(.22,.8,.3,1) both}
.hero-texto p{animation:subir 1s .18s cubic-bezier(.22,.8,.3,1) both}
.hero-texto .botao{animation:subir 1s .36s cubic-bezier(.22,.8,.3,1) both}
.hero img{animation:zoomLento 2.4s cubic-bezier(.22,.8,.3,1) both}
.topo{animation:aparecer .8s ease both;transition:box-shadow .35s ease}
.topo nav a{position:relative;transition:color .25s ease}
.topo nav a::after{content:"";position:absolute;left:0;bottom:-.35rem;width:100%;height:2px;background:#ead9c2;transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.22,.8,.3,1)}
.topo nav a:hover{color:#fff}
.topo nav a:hover::after{transform:scaleX(1)}
.botao{position:relative;overflow:hidden;transition:transform .3s cubic-bezier(.22,.8,.3,1),box-shadow .3s ease,background .3s ease,color .3s ease}
.botao::after{content:"";position:absolute;top:0;bottom:0;width:45%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:translateX(-130%) skewX(-18deg);pointer-events:none}
.botao:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(30,18,8,.28)}
.botao:hover::after{animation:brilho .8s ease}
.botao:active{transform:translateY(0) scale(.98)}
.cartao,.pacote,.plano{transition:transform .45s cubic-bezier(.22,.8,.3,1),box-shadow .45s ease}
.cartao:hover,.pacote:hover{transform:translateY(-10px)}
.cartao:hover{box-shadow:0 26px 55px rgba(60,35,15,.24)}
.plano:hover{transform:translateY(-10px);box-shadow:0 28px 60px rgba(60,35,15,.26)}
.plano.destaque:hover{transform:scale(1.04) translateY(-10px)}
.cartao img,.pacote img{transition:transform .8s cubic-bezier(.22,.8,.3,1)}
.cartao:hover img,.pacote:hover img{transform:scale(1.07)}
.plano .selo{animation:flutuar 3.2s ease-in-out infinite}
.revelar{opacity:0;transform:translateY(42px);transition:opacity .9s cubic-bezier(.22,.8,.3,1),transform .9s cubic-bezier(.22,.8,.3,1)}
.revelar.visivel{opacity:1;transform:none}
.revelar.atraso1{transition-delay:.12s}.revelar.atraso2{transition-delay:.24s}.revelar.atraso3{transition-delay:.36s}
.form input,.form select{transition:border-color .25s ease,box-shadow .25s ease,transform .25s ease}
.form input:focus,.form select:focus{outline:none;border-color:#8a5a35;box-shadow:0 0 0 4px rgba(138,90,53,.18);transform:translateY(-1px)}
.final img{transition:transform 1.2s cubic-bezier(.22,.8,.3,1)}
.final:hover img{transform:scale(1.04)}
@media(max-width:900px){.plano.destaque:hover{transform:translateY(-10px)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}.revelar{opacity:1;transform:none}}

/* Organização e encaixe dos botões */
section[id]{scroll-margin-top:5.5rem}
.topo nav,.topo .direita{align-items:center}
.busca{display:inline-grid;place-items:center;width:2.4rem;height:2.4rem;border-radius:50%;transition:background .25s ease,transform .25s ease}
.busca:hover{background:rgba(234,217,194,.18);transform:scale(1.08)}
.botao{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:3.5rem;line-height:1;text-align:center;vertical-align:middle;white-space:nowrap}
.hero-texto .botao,.relax .texto .botao{align-self:flex-start}
.relax .texto{display:flex;flex-direction:column;align-items:flex-start}
.cartao{display:flex;flex-direction:column;height:100%}
.cartao div{flex:1;display:flex;flex-direction:column;justify-content:center}
.pacote{display:flex;flex-direction:column;height:100%}
.pacote p{flex:1}
.plano .botao{margin-top:auto;align-self:stretch}
.form .botao{align-self:stretch}
.final .texto .botao{align-self:flex-start}
img{max-width:100%}
@media(max-width:640px){.botao{min-height:3.4rem;padding:.95rem 1.8rem}.hero-texto .botao{align-self:flex-start}section[id]{scroll-margin-top:7rem}}

/* Navegação redondinha, planos flutuando e rodapé completo */
.topo{margin:.8rem 1rem 0;padding:.75rem 1.6rem;border-radius:999px;background:rgba(20,16,13,.94);border:1px solid rgba(234,217,194,.35);box-shadow:0 16px 40px rgba(20,12,5,.28);backdrop-filter:blur(10px)}
.topo nav{background:rgba(234,217,194,.12);border:1px solid rgba(234,217,194,.22);border-radius:999px;padding:.35rem;gap:.25rem}
.topo nav a{padding:.55rem 1.05rem;border-radius:999px}
.topo nav a::after{display:none}
.topo nav a:hover{background:#ead9c2;color:#211711;transform:translateY(-1px)}
.topo .direita a:first-child{background:#ead9c2;color:#211711!important;padding:.65rem 1.25rem;border-radius:999px;font-weight:800;transition:transform .3s ease,box-shadow .3s ease}
.topo .direita a:first-child:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.3)}
.plano{animation:flutuar 4.6s ease-in-out infinite}
.grade-planos .plano:nth-child(2){animation-delay:.7s}
.grade-planos .plano:nth-child(3){animation-delay:1.4s}
.plano.destaque{transform:none;border:2px solid #ead9c2}
.plano:hover{animation-play-state:paused;transform:translateY(-14px) scale(1.02)}
.plano.destaque:hover{transform:translateY(-14px) scale(1.02)}
.plano .botao{animation:flutuar 3.4s ease-in-out infinite}
.grade-planos .plano:nth-child(2) .botao{animation-delay:.5s}
.grade-planos .plano:nth-child(3) .botao{animation-delay:1s}
.cartao:hover,.pacote:hover{animation:flutuar 2.8s ease-in-out infinite}
.whats-flutuante{position:fixed;right:1.2rem;bottom:1.2rem;z-index:30;display:inline-flex;align-items:center;gap:.55rem;background:#25d366;color:#fff;font-weight:850;padding:.95rem 1.35rem;border-radius:999px;box-shadow:0 18px 42px rgba(0,0,0,.32);animation:flutuar 3.2s ease-in-out infinite;transition:transform .3s ease}
.whats-flutuante::before{content:"";position:absolute;inset:-6px;border-radius:999px;border:2px solid rgba(37,211,102,.55);animation:pulsar 2s ease-out infinite}
@keyframes pulsar{from{opacity:.8;transform:scale(.96)}to{opacity:0;transform:scale(1.14)}}
.whats-flutuante:hover{transform:translateY(-4px) scale(1.04)}
.rodape{text-align:left;padding:4.5rem 7vw 2rem}
.rodape-grade{display:grid;grid-template-columns:1.4fr .8fr 1fr 1.2fr;gap:2.5rem;max-width:80rem;margin:0 auto}
.rodape h3{color:#fff;font-size:1.35rem;margin-bottom:1rem}
.rodape h4{color:#ead9c2;font-size:1rem;text-transform:uppercase;letter-spacing:.08em;margin-bottom:1rem}
.rodape p,.rodape li{line-height:1.75}
.rodape ul{list-style:none;padding:0;margin:0;display:grid;gap:.55rem}
.rodape a{color:#d9c9ae;transition:color .25s ease,transform .25s ease;display:inline-block}
.rodape a:hover{color:#fff;transform:translateX(3px)}
.rodape .whats-link{background:#25d366;color:#fff;font-weight:850;padding:.7rem 1.2rem;border-radius:999px}
.rodape .whats-link:hover{color:#fff;transform:translateY(-2px)}
.rodape-base{max-width:80rem;margin:3rem auto 0;padding-top:1.5rem;border-top:1px solid rgba(234,217,194,.25);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-size:.92rem}
@media(max-width:900px){.rodape-grade{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.topo{margin:.6rem .6rem 0;border-radius:1.6rem;padding:.9rem 1rem}.topo nav{flex-wrap:wrap;border-radius:1.2rem}.topo nav a{padding:.45rem .8rem}.rodape{padding:3.5rem 6vw 6.5rem}.rodape-grade{grid-template-columns:1fr}.whats-flutuante{right:.9rem;bottom:.9rem;padding:.85rem 1.15rem}}

/* Barra de navegação nas cores do site: marrom escuro da abertura + bege das seções */
body{background:#17110d}.pagina{background:#17110d}
.topo{background:#241a12;border:1px solid rgba(234,217,194,.45);box-shadow:0 16px 40px rgba(0,0,0,.35)}
.topo nav{background:#ead9c2;border:1px solid #ead9c2}
.topo nav a{color:#3a2a1c}
.topo nav a:hover{background:#3a2a1c;color:#f3e7d3}
.marca{color:#f3e7d3}
.topo .direita a:first-child{background:#f3e7d3;color:#241a12!important;border:1px solid #f3e7d3}
.busca{color:#ead9c2}
.busca:hover{background:rgba(234,217,194,.2)}

/* Botão flutuante só com o desenho do WhatsApp */
.whats-flutuante{width:4.1rem;height:4.1rem;padding:0;justify-content:center;border-radius:50%}
.whats-flutuante svg{width:2.15rem;height:2.15rem;fill:#fff;display:block}
@media(max-width:640px){.whats-flutuante{width:3.8rem;height:3.8rem;padding:0}}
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
    <a href="#planos">Planos</a>
  </nav>
  <div class="direita"><a href="#planos" style="color:#e8dcc8">Agendar agora</a>
  <button class="busca" type="button" aria-label="Buscar pacotes" onclick="document.getElementById('packages').scrollIntoView({behavior:'smooth'})">⌕</button></div>
</header>
<main>
<section class="hero">
  <div class="hero-texto">
    <h1>Redefina o<br>Relaxamento</h1>
    <p>Massagens terapêuticas e relaxantes para aliviar tensões, reduzir o estresse e devolver o equilíbrio ao seu dia a dia.</p>
    <a class="botao botao-claro" href="#planos">Agendar agora</a>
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
    <a class="botao botao-escuro" href="#planos">Agendar agora</a>
  </div>
</section>
<section class="pacotes" id="packages">
  <h2>Pacotes</h2>
  <div class="grade">
    <a class="pacote" href="#planos"><img src="${FOTOS.pacote1}" alt="Pacote Essencial"><h3>Essencial</h3><p>Sessões para relaxar, aliviar tensões e cuidar do corpo e da mente.</p></a>
    <a class="pacote" href="#planos"><img src="${FOTOS.pacote2}" alt="Pacote Equilíbrio"><h3>Equilíbrio</h3><p>Cuidado contínuo, uma sessão por semana, sem fidelidade.</p></a>
    <a class="pacote" href="#planos"><img src="${FOTOS.pacote3}" alt="Pacote Intensivo"><h3>Intensivo</h3><p>Tratamento contínuo para rotina intensa de treinos e trabalho.</p></a>
  </div>
</section>

<section class="planos" id="planos">
  <h2>Planos de assinatura</h2>
  <p class="intro">Cuidado contínuo custa menos que sessões avulsas — e você não precisa lembrar de agendar do zero todo mês. Assine pelo próprio site, sem fidelidade.</p>
  <div class="grade-planos">
    <article class="plano"><h3>Plano Essencial</h3><p class="preco">R$ 179<span style="font-size:1.1rem">/mês</span></p><p class="sessoes">2 sessões por mês</p><ul><li>Escolha entre as técnicas do catálogo</li><li>Agendamento prioritário pelo WhatsApp</li><li>Sem fidelidade: cancele quando quiser</li></ul><button type="button" class="botao botao-escuro" data-assinar="essencial">Assinar o Essencial</button></article>
    <article class="plano destaque"><span class="selo">Mais escolhido</span><h3>Plano Equilíbrio</h3><p class="preco">R$ 319<span style="font-size:1.1rem">/mês</span></p><p class="sessoes">4 sessões por mês</p><ul><li>Uma sessão por semana</li><li>Avaliação inicial personalizada</li><li>Agendamento prioritário pelo WhatsApp</li><li>Sem fidelidade: cancele quando quiser</li></ul><button type="button" class="botao botao-claro" data-assinar="equilibrio">Assinar o Equilíbrio</button></article>
    <article class="plano"><h3>Plano Intensivo</h3><p class="preco">R$ 559<span style="font-size:1.1rem">/mês</span></p><p class="sessoes">8 sessões por mês</p><ul><li>Duas sessões por semana</li><li>Horários preferenciais</li><li>Acompanhamento do progresso</li><li>Sem fidelidade: cancele quando quiser</li></ul><button type="button" class="botao botao-escuro" data-assinar="intensivo">Assinar o Intensivo</button></article>
  </div>
  <form id="assinar" class="form" novalidate>
    <h3>Assinar agora</h3>
    <p>Preencha seus dados e escolha o plano. Você será direcionada ao pagamento seguro para concluir a assinatura.</p>
    <label>Nome completo<input name="name" type="text" autocomplete="name" required minlength="3" maxlength="80" placeholder="Seu nome"></label>
    <label>E-mail<input name="email" type="email" autocomplete="email" required maxlength="120" placeholder="voce@email.com"></label>
    <label>WhatsApp (com DDD)<input name="phone" type="tel" autocomplete="tel" required maxlength="20" placeholder="(11) 98765-4321"></label>
    <label>Plano<select name="planId" required>
      <option value="essencial">Plano Essencial — 2 sessões/mês — R$ 179/mês</option>
      <option value="equilibrio">Plano Equilíbrio — 4 sessões/mês — R$ 319/mês</option>
      <option value="intensivo">Plano Intensivo — 8 sessões/mês — R$ 559/mês</option>
    </select></label>
    <label class="consent"><input name="consent" type="checkbox" required><span>Autorizo o contato pelo WhatsApp e e-mail sobre minha assinatura e agendamentos.</span></label>
    <label style="position:absolute;left:-9999px" aria-hidden="true">Não preencha<input name="website" type="text" tabindex="-1" autocomplete="off"></label>
    <button type="submit" class="botao botao-escuro" style="width:100%">Confirmar assinatura</button>
    <p id="form-msg" class="form-msg" role="status" aria-live="polite"></p>
    <p>Seus dados ficam guardados com segurança e são usados só para a sua assinatura e agendamentos.</p>
  </form>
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
<footer class="rodape">
  <div class="rodape-grade">
    <div><h3>Resiay</h3><p>Massoterapia &amp; Bem-Estar. Redefina o Relaxamento com massagens terapêuticas e relaxantes, atendimento personalizado e planos mensais sem fidelidade.</p></div>
    <div><h4>Navegação</h4><ul><li><a href="#inicio">Início</a></li><li><a href="#relinespas">Serviços</a></li><li><a href="#packages">Pacotes</a></li><li><a href="#planos">Planos de assinatura</a></li><li><a href="#assinar">Assinar agora</a></li></ul></div>
    <div><h4>Atendimento</h4><ul><li><a class="whats-link" href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20saber%20mais%20sobre%20as%20massagens%20e%20os%20planos." target="_blank" rel="noopener">Chamar no WhatsApp</a></li><li>Segunda a sábado, das 9h às 19h</li><li>contato@exemplo.com.br</li><li>Rua Exemplo, 123 — Centro, São Paulo/SP</li></ul></div>
    <div><h4>Privacidade e segurança</h4><p>Seus dados são usados somente para a sua assinatura, agendamentos e contato pelo WhatsApp e e-mail. Não vendemos nem compartilhamos seus dados com terceiros para publicidade. O pagamento é feito em ambiente seguro do provedor de pagamento, sem guardar os dados do seu cartão neste site. Você pode pedir a correção ou a exclusão dos seus dados a qualquer momento pelo WhatsApp ou e-mail.</p></div>
  </div>
  <div class="rodape-base"><span>© 2026 Resiay — Massoterapia &amp; Bem-Estar. Todos os direitos reservados.</span><span>Planos sem fidelidade · Cancele quando quiser</span></div>
</footer>
<a class="whats-flutuante" href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20saber%20mais%20sobre%20as%20massagens%20e%20os%20planos." target="_blank" rel="noopener" aria-label="Chamar no WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.3.7 4.6 1.9 6.6L4 29l7.7-2c1.3.7 2.8 1 4.3 1 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3c-.8-1.3-1.2-2.8-1.2-4.3 0-4.7 3.8-8.5 8.5-8.5s8.5 3.8 8.5 8.5-3.8 8.6-8.8 8.6zm4.7-6.4c-.3-.1-1.5-.8-1.8-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.2.2-.3.2-.6.1-2.6-1.3-4.3-2.3-6-5.2-.5-.8.5-.7 1.2-2.4.1-.2 0-.4 0-.6l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9 1.1 2.1 2.5 3.9 4.3 5.3 2.2 1.7 3.6 2 4.7 2.2.7.1 1.4-.1 1.9-.5.5-.4.8-1 .7-1.4-.1-.2-.3-.3-.6-.4z"/></svg></a>
</div>

<script>
(function(){
 var form=document.getElementById('assinar'); if(!form) return;
 var msg=document.getElementById('form-msg'); var select=form.querySelector('select[name="planId"]');
 document.querySelectorAll('[data-assinar]').forEach(function(b){b.addEventListener('click',function(){select.value=b.getAttribute('data-assinar');form.scrollIntoView({behavior:'smooth'});form.querySelector('input[name="name"]').focus({preventScroll:true});});});
 form.addEventListener('submit',function(ev){ev.preventDefault();msg.textContent='Enviando seu cadastro…';
  fetch('/api/assinaturas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.name.value,email:form.email.value,phone:form.phone.value,planId:select.value,consent:form.consent.checked,website:form.website.value})})
  .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});})
  .then(function(res){if(!res.ok)throw new Error(res.j.erro||'Confira os dados e tente de novo.');msg.textContent=res.j.mensagem+' Abrindo o pagamento seguro…';
   return fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subscriptionId:res.j.id})}).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});});})
  .then(function(res){if(res.ok&&res.j.url){window.location.href=res.j.url;}else{msg.textContent=res.j.erro||'Cadastro guardado. Entraremos em contato pelo WhatsApp.';}})
  .catch(function(e){msg.textContent=e.message||'Não foi possível enviar agora. Tente de novo.';});
 });
})();
</script>

<script>
(function(){
 var alvos=document.querySelectorAll('.relax .cartao,.relax .texto,.pacotes h2,.pacote,.planos h2,.planos .intro,.plano,.form');
 alvos.forEach(function(el,i){el.classList.add('revelar');if(i%3===1)el.classList.add('atraso1');if(i%3===2)el.classList.add('atraso2');});
 if(!('IntersectionObserver' in window)){alvos.forEach(function(el){el.classList.add('visivel');});return;}
 var obs=new IntersectionObserver(function(entradas){entradas.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visivel');obs.unobserve(e.target);}});},{threshold:.14,rootMargin:'0px 0px -6% 0px'});
 alvos.forEach(function(el){obs.observe(el);});
 var topo=document.querySelector('.topo');
 window.addEventListener('scroll',function(){topo.style.boxShadow=window.scrollY>24?'0 14px 34px rgba(0,0,0,.32)':'none';},{passive:true});
})();
</script>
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
