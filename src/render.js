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

function renderPaginaCompleta() {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ciene Massoterapeuta — Redefina o Relaxamento</title>
<meta name="description" content="Ciene Massoterapeuta — bem-estar, beleza e autocuidado em SP. Massagem humanizada para dores físicas e emocionais.">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#f3e7d3;color:#211711;font-size:1.05rem;line-height:1.6}
.pagina{width:100%;margin:0;background:#ead9c2}
h1,h2,h3{font-family:Georgia,"Times New Roman",serif;font-weight:500;margin:0;line-height:1.08}
a{text-decoration:none}
.topo{position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:1.5rem;padding:1rem 5vw;background:#14100d;color:#fff}
.marca{color:#fff;font-size:1.6rem;letter-spacing:.02em;font-family:Georgia,serif;display:flex;align-items:center;gap:.65rem}
.marca img{width:2.9rem;height:2.9rem;border-radius:50%;background:#fff;object-fit:cover;flex:none}
.logo-rodape{width:7.5rem;height:7.5rem;border-radius:50%;background:#fff;object-fit:cover;display:block;margin-bottom:1rem}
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
[hidden]{display:none!important}.voltar-planos{background:#241a12;color:#f3e7d3;border:2px solid #241a12;border-radius:999px;font:inherit;font-size:1.05rem;font-weight:800;cursor:pointer;padding:.85rem 1.6rem;margin-bottom:1.2rem;box-shadow:0 10px 24px rgba(36,26,18,.28);transition:transform .25s ease,box-shadow .25s ease,background .25s ease}.voltar-planos:hover,.voltar-planos:focus-visible{background:#3a2a1c;transform:translateY(-2px);box-shadow:0 14px 30px rgba(36,26,18,.34);outline:3px solid #c9a86a;outline-offset:3px}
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

/* Topo encaixado no preto da estrutura; só os itens de navegação redondinhos e em branco */
.topo{margin:0;border-radius:0;background:#17110d;border:none;box-shadow:none;padding:1rem 5vw;backdrop-filter:none}
.topo nav{background:transparent;border:none;padding:0;gap:.4rem}
.topo nav a{color:#fff;background:transparent;border-radius:999px;padding:.6rem 1.15rem}
.topo nav a:hover{background:#fff;color:#17110d}
.marca{color:#fff}
.topo .direita a:first-child{background:#fff;color:#17110d!important;border:1px solid #fff}
.busca{color:#fff}
.whats-flutuante{background:transparent;box-shadow:0 18px 42px rgba(0,0,0,.32)}
.whats-flutuante img{width:100%;height:100%;display:block;border-radius:50%}
@media(max-width:640px){.topo{margin:0;border-radius:0;padding:.9rem 5vw}.topo nav{border-radius:0}}

/* Navegação de cima fixa: continua aparecendo ao descer a página */
.topo{position:fixed;top:0;left:0;right:0;z-index:50}
.pagina{padding-top:5rem}
section[id]{scroll-margin-top:6rem}
@media(max-width:640px){.pagina{padding-top:8rem}section[id]{scroll-margin-top:9rem}}

/* Botão de cor no canto: só o desenho, metade branco e metade preto */
.botao-tema{flex:none;width:2.6rem;height:2.6rem;padding:0;border-radius:50%;border:2px solid #fff;background:linear-gradient(90deg,#fff 50%,#000 50%);cursor:pointer;transition:transform .3s ease,box-shadow .3s ease}
.botao-tema:hover{transform:translateY(-2px) scale(1.06);box-shadow:0 10px 24px rgba(0,0,0,.35)}

/* Só branco: muda só a estrutura (fundo, letras e botões); fotos ficam coloridas */
html[data-tema="branco"] :is(body,.pagina,.topo,.hero,.relax,.pacotes,.planos,.final,.rodape,.cartao,.plano,.plano.destaque,.form){background:#fff!important;color:#111!important}
html[data-tema="branco"] :is(h1,h2,h3,h4,p,li,label,span,.marca,.topo nav a,.rodape a,.cartao p,.pacote p,.relax .texto p,.planos .intro,.form p,.hero p,.final p){color:#111!important}
html[data-tema="branco"] .topo{border-bottom:2px solid #111}
html[data-tema="branco"] .topo nav a:hover{background:#111;color:#fff!important}
html[data-tema="branco"] :is(.cartao,.plano,.form){border:2px solid #111;box-shadow:none}
html[data-tema="branco"] :is(.botao,.topo .direita a:first-child,.rodape .whats-link){background:#111!important;color:#fff!important;border-color:#111!important}
html[data-tema="branco"] .botao:hover{background:#fff!important;color:#111!important}
html[data-tema="branco"] .plano .selo{background:#111;color:#fff;border:2px solid #111}
html[data-tema="branco"] .form :is(input,select){background:#fff;color:#111;border-color:#111}
html[data-tema="branco"] .final .texto{background:linear-gradient(90deg,rgba(255,255,255,.94) 0%,rgba(255,255,255,.72) 55%,transparent 85%)}
html[data-tema="branco"] .busca{color:#111}
html[data-tema="branco"] .botao-tema{border-color:#111}

/* Só preto: muda só a estrutura (fundo, letras e botões); fotos ficam coloridas */
html[data-tema="preto"] :is(body,.pagina,.topo,.hero,.relax,.pacotes,.planos,.final,.rodape,.cartao,.plano,.plano.destaque,.form){background:#000!important;color:#fff!important}
html[data-tema="preto"] :is(h1,h2,h3,h4,p,li,label,span,.marca,.topo nav a,.rodape a,.cartao p,.pacote p,.relax .texto p,.planos .intro,.form p,.hero p,.final p){color:#fff!important}
html[data-tema="preto"] .topo{border-bottom:2px solid #fff}
html[data-tema="preto"] .topo nav a:hover{background:#fff;color:#000!important}
html[data-tema="preto"] :is(.cartao,.plano,.form){border:2px solid #fff;box-shadow:none}
html[data-tema="preto"] :is(.botao,.topo .direita a:first-child,.rodape .whats-link){background:#fff!important;color:#000!important;border-color:#fff!important}
html[data-tema="preto"] .botao:hover{background:#000!important;color:#fff!important}
html[data-tema="preto"] .plano .selo{background:#fff;color:#000;border:2px solid #fff}
html[data-tema="preto"] .form :is(input,select){background:#000;color:#fff;border-color:#fff}
html[data-tema="preto"] .final .texto{background:linear-gradient(90deg,rgba(0,0,0,.94) 0%,rgba(0,0,0,.72) 55%,transparent 85%)}
html[data-tema="preto"] .busca{color:#fff}
html[data-tema="branco"] .voltar-planos{background:#000;color:#fff;border-color:#000}
html[data-tema="preto"] .voltar-planos{background:#fff;color:#000;border-color:#fff}
html[data-tema="preto"] .botao-tema{border-color:#fff}
/* Celular perfeitamente encaixado: maioria dos usuários */
@media(max-width:640px){
 html,body{overflow-x:hidden}
 .pagina{padding-top:6.9rem}
 section[id]{scroll-margin-top:7.4rem}
 .topo{margin:0;border-radius:0;padding:.55rem 4vw .5rem;gap:.35rem .6rem;flex-wrap:wrap}
 .marca{font-size:1.25rem;gap:.5rem}.marca img{width:2.35rem;height:2.35rem}
 .topo .direita{margin-left:auto;gap:.55rem;font-size:.92rem}
 .topo .direita a:first-child{padding:.55rem .95rem!important;min-height:2.75rem;display:inline-flex;align-items:center}
 .busca{display:none}
 .botao-tema{width:2.75rem;height:2.75rem;flex:none}
 .topo nav{order:3;flex:1 1 100%;margin:0;justify-content:space-between;gap:.4rem}
 .topo nav a{flex:1;text-align:center;padding:.55rem .4rem;min-height:2.75rem;display:inline-flex;align-items:center;justify-content:center}
 .hero-texto{padding:2.2rem 6vw 2rem}.hero h1{font-size:2.55rem;line-height:1.08}
 .hero img{height:19rem;min-height:0;width:100%;object-fit:cover;object-position:center 35%}
 .botao{width:100%;justify-content:center;text-align:center}
 .relax{padding:3rem 6vw;gap:2rem}
 .cartoes{grid-template-columns:1fr;gap:1.2rem}
 .cartao img{height:11.5rem;width:100%;object-fit:cover}
 .cartao h3{font-size:1.3rem}.cartao p{font-size:1rem;line-height:1.55}
 .pacotes,.planos{padding:3rem 6vw}
 .pacotes h2,.planos h2{font-size:2.1rem}
 .grade{gap:1.6rem}.pacote img{height:11rem;width:100%;object-fit:cover}
 .grade-planos{gap:1.4rem;margin-bottom:2rem}
 .plano{padding:1.8rem 1.4rem}
 .form{padding:1.8rem 1.2rem;border-radius:1.4rem}
 .form input,.form select{font-size:1rem;min-height:3.25rem;width:100%}
 .voltar-planos{width:100%;text-align:center}
 .final img{height:19rem;width:100%;object-fit:cover}
 .final .texto{padding:2.4rem 6vw 3rem}
 .rodape{padding:3rem 6vw 7rem;text-align:left}
 .rodape-grade{grid-template-columns:1fr;gap:2rem}
 .rodape-base{flex-direction:column;gap:.5rem}
 .logo-rodape{width:6rem;height:6rem}
 .whats-flutuante{right:1rem;bottom:calc(1rem + env(safe-area-inset-bottom));width:3.6rem;height:3.6rem}
}

/* Modos claro/escuro sem contornos duros: linhas finas e sombras suaves */
html[data-tema="branco"] .topo{border-bottom:1px solid #ececec;box-shadow:0 6px 24px rgba(0,0,0,.05)}
html[data-tema="preto"] .topo{border-bottom:1px solid #1f1f1f;box-shadow:0 6px 24px rgba(0,0,0,.45)}
html[data-tema="branco"] :is(.cartao,.plano,.form){border:1px solid #ececec;box-shadow:0 14px 38px rgba(0,0,0,.07)}
html[data-tema="preto"] :is(.cartao,.plano,.form){border:1px solid #232323;box-shadow:0 14px 38px rgba(0,0,0,.5)}
html[data-tema="branco"] .plano.destaque{border:1px solid #d9d9d9;box-shadow:0 20px 48px rgba(0,0,0,.12)}
html[data-tema="preto"] .plano.destaque{border:1px solid #3a3a3a;box-shadow:0 20px 48px rgba(0,0,0,.65)}
html[data-tema="branco"] :is(.botao,.topo .direita a:first-child,.rodape .whats-link,.voltar-planos){border:1px solid #111;background-image:none}
html[data-tema="preto"] :is(.botao,.topo .direita a:first-child,.rodape .whats-link,.voltar-planos){border:1px solid #fff;background-image:none}
html[data-tema="branco"] .botao:hover{background:#fff!important;color:#111!important;border-color:#d9d9d9}
html[data-tema="preto"] .botao:hover{background:#000!important;color:#fff!important;border-color:#3a3a3a}
html[data-tema="branco"] .plano .selo{border:none;box-shadow:0 8px 20px rgba(0,0,0,.16)}
html[data-tema="preto"] .plano .selo{border:none;box-shadow:0 8px 20px rgba(0,0,0,.5)}
html[data-tema="branco"] .form :is(input,select){border:1px solid #dcdcdc}
html[data-tema="preto"] .form :is(input,select){border:1px solid #333}
html[data-tema="branco"] .form :is(input,select):focus{border-color:#111;box-shadow:0 0 0 4px rgba(0,0,0,.08)}
html[data-tema="preto"] .form :is(input,select):focus{border-color:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.14)}
html[data-tema="branco"] .topo nav a:hover{background:#f2f2f2;color:#111!important}
html[data-tema="preto"] .topo nav a:hover{background:#1c1c1c;color:#fff!important}
html[data-tema="branco"] .botao-tema{border:1px solid #d9d9d9}
html[data-tema="preto"] .botao-tema{border:1px solid #3a3a3a}
html[data-tema="branco"] .rodape-base{border-top:1px solid #ececec}
html[data-tema="preto"] .rodape-base{border-top:1px solid #232323}
html[data-tema="branco"] :is(.cartao img,.pacote img,.hero img,.final img){border:none;outline:none}
html[data-tema="preto"] :is(.cartao img,.pacote img,.hero img,.final img){border:none;outline:none}
html[data-tema="branco"] .botao::after,html[data-tema="preto"] .botao::after{display:none}
html[data-tema="branco"] :is(.botao,.topo,.cartao,.plano,.form),html[data-tema="preto"] :is(.botao,.topo,.cartao,.plano,.form){transition:none}

</style>
</head>
<body>
<div class="pagina">
<header class="topo">
  <a class="marca" href="#inicio"><img src="${FOTOS.logo}" alt="Logo Espaço Lú Ramalho — Massoterapia, Saúde e Bem-estar">Ciene</a>
  <nav aria-label="Navegação principal">
    <a href="#inicio">Início</a>
    <a href="#relinespas">Serviços</a>
    <a href="#packages">Pacotes</a>
  </nav>
  <div class="direita"><a href="planos.html" target="_blank" rel="noopener" style="color:#e8dcc8">Agendar agora</a>
  <button class="busca" type="button" aria-label="Buscar pacotes" onclick="document.getElementById('packages').scrollIntoView({behavior:'smooth'})">⌕</button>
  <button class="botao-tema" id="botao-tema" type="button" aria-label="Mudar a cor do site para só branco" title="Branco e preto"></button></div>
</header>
<main>
<section class="hero" id="inicio">
  <div class="hero-texto">
    <h1>Redefina o<br>Relaxamento</h1>
    <p>Bem-estar, beleza e autocuidado. Massagem humanizada, pelo toque das mãos, para tratar dores físicas e emocionais e devolver o equilíbrio ao seu dia a dia.</p>
    <a class="botao botao-claro" href="planos.html" target="_blank" rel="noopener">Agendar agora</a>
  </div>
  <img src="${FOTOS.hero}" alt="Mulher relaxando durante sessão de massoterapia">
</section>
<section class="relax" id="relinespas">
  <div class="cartoes">
    <a class="cartao" href="#packages"><img src="${FOTOS.servico1}" alt="Massagem relaxante"><div><h3>Massagem Terapêutica</h3><p>Alívio das dores nas costas, lombar, cervical e ombros, com técnica direcionada para o seu caso.</p></div></a>
    <a class="cartao" href="#packages"><img src="${FOTOS.servico2}" alt="Drenagem linfática"><div><h3>Liberação Miofascial</h3><p>Libera tensões profundas das pernas e do corpo, ajudando também na dor lombar e na mobilidade.</p></div></a>
  </div>
  <div class="texto">
    <h2>RELAXE, RENOVE</h2>
    <p>Experiências de cuidado na vida real, com spa de pés, maca especial e o Protocolo 10: mais 10 minutos de sono e descanso depois da massagem, para o corpo absorver todo o cuidado.</p>
    <a class="botao botao-escuro" href="planos.html" target="_blank" rel="noopener">Agendar agora</a>
  </div>
</section>
<section class="pacotes" id="packages">
  <h2>Pacotes</h2>
  <div class="grade">
    <a class="pacote" href="planos.html" target="_blank" rel="noopener"><img src="${FOTOS.pacote1}" alt="Pacote Essencial"><h3>Essencial</h3><p>Sessões para relaxar, aliviar tensões e cuidar do corpo e da mente.</p></a>
    <a class="pacote" href="planos.html" target="_blank" rel="noopener"><img src="${FOTOS.pacote2}" alt="Pacote Equilíbrio"><h3>Equilíbrio</h3><p>Cuidado contínuo, uma sessão por semana, sem fidelidade.</p></a>
    <a class="pacote" href="planos.html" target="_blank" rel="noopener"><img src="${FOTOS.pacote3}" alt="Pacote Intensivo"><h3>Intensivo</h3><p>Tratamento contínuo para rotina intensa de treinos e trabalho.</p></a>
  </div>
</section>

<section class="planos" id="planos">
  <h2>Planos de assinatura</h2>
  <div id="lista-planos">
  <p class="intro">Cuidado contínuo custa menos que sessões avulsas — e você não precisa lembrar de agendar do zero todo mês. Assine pelo próprio site, sem fidelidade.</p>
  <div class="grade-planos">
    <article class="plano"><h3>Plano Essencial</h3><p class="preco">R$ 179<span style="font-size:1.1rem">/mês</span></p><p class="sessoes">2 sessões por mês</p><ul><li>Escolha entre as técnicas do catálogo</li><li>Agendamento prioritário pelo WhatsApp</li><li>Sem fidelidade: cancele quando quiser</li></ul><button type="button" class="botao botao-escuro" data-assinar="essencial">Assinar o Essencial</button></article>
    <article class="plano destaque"><span class="selo">Mais escolhido</span><h3>Plano Equilíbrio</h3><p class="preco">R$ 319<span style="font-size:1.1rem">/mês</span></p><p class="sessoes">4 sessões por mês</p><ul><li>Uma sessão por semana</li><li>Avaliação inicial personalizada</li><li>Agendamento prioritário pelo WhatsApp</li><li>Sem fidelidade: cancele quando quiser</li></ul><button type="button" class="botao botao-claro" data-assinar="equilibrio">Assinar o Equilíbrio</button></article>
    <article class="plano"><h3>Plano Intensivo</h3><p class="preco">R$ 559<span style="font-size:1.1rem">/mês</span></p><p class="sessoes">8 sessões por mês</p><ul><li>Duas sessões por semana</li><li>Horários preferenciais</li><li>Acompanhamento do progresso</li><li>Sem fidelidade: cancele quando quiser</li></ul><button type="button" class="botao botao-escuro" data-assinar="intensivo">Assinar o Intensivo</button></article>
  </div>
  </div>
  <div id="confirmar" hidden>
  <button type="button" class="voltar-planos" id="voltar-planos">← Voltar aos planos</button>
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
  </div>
</section>
<section class="final" id="final">
  <img src="${FOTOS.final}" alt="Sessão de massoterapia">
  <div class="texto">
    <h2>O Cuidado Que<br>Seu Corpo Merece</h2>
    <p>Seja para relaxar, tratar uma dor que insiste em voltar ou manter uma rotina de autocuidado, com a Ciene você encontra uma pausa de verdade. Siga @ciene.massoterapeuta e veja o cuidado acontecendo todos os dias.</p>
    <a class="botao botao-contorno" href="planos.html" target="_blank" rel="noopener">Agendar agora</a>
  </div>
</section>
</main>
<footer class="rodape">
  <div class="rodape-grade">
    <div><img class="logo-rodape" src="${FOTOS.logo}" alt="Logo Espaço Lú Ramalho — Massoterapia, Saúde e Bem-estar"><h3>Ciene Massoterapeuta</h3><p>Bem-estar, beleza e autocuidado em SP. Massagem humanizada para dores físicas e emocionais, spa de pés, maca especial e Protocolo 10, com planos mensais sem fidelidade.</p></div>
    <div><h4>Navegação</h4><ul><li><a href="#inicio">Início</a></li><li><a href="#relinespas">Serviços</a></li><li><a href="#packages">Pacotes</a></li><li><a href="planos.html" target="_blank" rel="noopener">Planos de assinatura</a></li><li><a href="planos.html#assinar" target="_blank" rel="noopener">Assinar agora</a></li></ul></div>
    <div><h4>Atendimento</h4><ul><li><a class="whats-link" href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20saber%20mais%20sobre%20as%20massagens%20e%20os%20planos." target="_blank" rel="noopener">Chamar no WhatsApp</a></li><li><a href="https://www.instagram.com/ciene.massoterapeuta/" target="_blank" rel="noopener">Instagram: @ciene.massoterapeuta</a></li><li>Itaquaquecetuba/SP — endereço e horário a confirmar</li><li>Parcerias, eventos e marcas pelo Instagram</li></ul></div>
    <div><h4>Privacidade e segurança</h4><p>Seus dados são usados somente para a sua assinatura, agendamentos e contato pelo WhatsApp e e-mail. Não vendemos nem compartilhamos seus dados com terceiros para publicidade. O pagamento é feito em ambiente seguro do provedor de pagamento, sem guardar os dados do seu cartão neste site. Você pode pedir a correção ou a exclusão dos seus dados a qualquer momento pelo WhatsApp ou e-mail.</p></div>
  </div>
  <div class="rodape-base"><span>© 2026 Ciene Massoterapeuta — Bem-estar, Beleza e Autocuidado. Todos os direitos reservados.</span><span>Planos sem fidelidade · Cancele quando quiser</span></div>
</footer>
<a class="whats-flutuante" href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20saber%20mais%20sobre%20as%20massagens%20e%20os%20planos." target="_blank" rel="noopener" aria-label="Chamar no WhatsApp"><img src="data:image/png;base64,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" alt=""></a>
</div>

<script>
(function(){
 var form=document.getElementById('assinar'); if(!form) return;
 var msg=document.getElementById('form-msg'); var select=form.querySelector('select[name="planId"]');
 var lista=document.getElementById('lista-planos'); var confirmar=document.getElementById('confirmar');
 function abrirConfirmar(plano){if(plano)select.value=plano;lista.hidden=true;confirmar.hidden=false;form.classList.add('visivel');window.scrollTo({top:0,behavior:'smooth'});form.querySelector('input[name="name"]').focus({preventScroll:true});}
 function fecharConfirmar(){confirmar.hidden=true;lista.hidden=false;window.scrollTo({top:0,behavior:'smooth'});}
 window.abrirConfirmarAssinatura=abrirConfirmar;
 document.querySelectorAll('[data-assinar]').forEach(function(b){b.addEventListener('click',function(){abrirConfirmar(b.getAttribute('data-assinar'));});});
 document.getElementById('voltar-planos').addEventListener('click',fecharConfirmar);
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

<script>
(function(){
 var ordem=['original','branco','preto'];
 var rotulos={original:'Mudar a cor do site para só branco',branco:'Mudar a cor do site para só preto',preto:'Voltar às cores originais do site'};
 var botao=document.getElementById('botao-tema'); if(!botao) return;
 var atual='original';
 try{var salvo=localStorage.getItem('resiay-tema'); if(ordem.includes(salvo)) atual=salvo;}catch(e){}
 function aplicar(){if(atual==='original'){document.documentElement.removeAttribute('data-tema');}else{document.documentElement.setAttribute('data-tema',atual);}botao.setAttribute('aria-label',rotulos[atual]);try{localStorage.setItem('resiay-tema',atual);}catch(e){}}
 botao.addEventListener('click',function(){atual=ordem[(ordem.indexOf(atual)+1)%ordem.length];aplicar();});
 aplicar();
})();
</script>
</body>
</html>`;
}

// Página inicial: sem a seção de planos (ela abre em nova aba)
export function renderHome() {
  // Um arquivo só, duas abas: a inicial e a de planos. Clicar em Planos
  // ou Agendar agora troca a aba aqui mesmo, sem abrir outro local.
  let html = renderPaginaCompleta();
  html = html.replace('<section class="planos" id="planos">', '<section class="planos oculto" id="planos">');
  html = html.replace('</style>', '.oculto{display:none!important}</style>');
  const script = `<script>
(function(){
 var planos=document.getElementById('planos');
 var inicio=document.querySelectorAll('.hero,.relax,.pacotes,.final');
 function mostrarPlanos(){inicio.forEach(function(el){el.classList.add('oculto');});planos.classList.remove('oculto');window.scrollTo({top:0,behavior:'smooth'});}
 function mostrarInicio(){planos.classList.add('oculto');inicio.forEach(function(el){el.classList.remove('oculto');});}
 document.querySelectorAll('a[href^="planos.html"]').forEach(function(a){a.addEventListener('click',function(ev){ev.preventDefault();mostrarPlanos();if(a.getAttribute('href').includes('#assinar')){setTimeout(function(){if(window.abrirConfirmarAssinatura)window.abrirConfirmarAssinatura();document.getElementById('assinar').scrollIntoView({behavior:'smooth'});},80);}});});
 document.querySelectorAll('a[href="#inicio"],a[href="#relinespas"],a[href="#packages"]').forEach(function(a){a.addEventListener('click',function(ev){ev.preventDefault();mostrarInicio();var alvo=a.getAttribute('href');if(alvo==='#inicio'){window.scrollTo({top:0,behavior:'smooth'});}else{var el=document.querySelector(alvo);if(el)el.scrollIntoView({behavior:'smooth'});}});});
 if(location.hash==='#planos'||location.hash==='#assinar') mostrarPlanos();
})();
</script>
</body>`;
  return html.replace('</body>', script);
}

// Nova aba de planos: mesmo visual, página própria só com planos e assinatura
export function renderPlanos() {
  let html = renderPaginaCompleta();
  html = html.replace('<title>Ciene Massoterapeuta — Redefina o Relaxamento</title>', '<title>Planos de assinatura — Ciene Massoterapeuta</title>');
  html = html.replace(/<section class="hero"[\s\S]*?<section class="planos"/, '<section class="planos"');
  html = html.replace(/<section class="final"[\s\S]*?<\/main>/, '</main>');
  html = html.replaceAll('href="#inicio"', 'href="/"')
             .replaceAll('href="#relinespas"', 'href="/#relinespas"')
             .replaceAll('href="#packages"', 'href="/#packages"')
             .replaceAll('href="planos.html" target="_blank" rel="noopener"', 'href="#planos"');
  return html;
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
