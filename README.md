# Site-catálogo de Massoterapia

Site completo em **preto e branco** (alto contraste, celular primeiro), com a
estrutura: abertura "Cuide do seu corpo e mente" → Quem sou eu → Serviços
oferecidos → números → **planos de assinatura pelo próprio site** → Quick
Massagem para eventos → Feedback dos clientes → galeria → rodapé. Inclui botão
de WhatsApp, SEO (title, description, Open Graph, dados estruturados de negócio
local), acessibilidade (contraste AA, foco visível, navegação por teclado,
textos alternativos) e carregamento rápido (sem imagens externas pesadas).

> ⚠️ **Antes de publicar, troque os dados de exemplo** (marca, WhatsApp,
> endereço, depoimentos, planos e preços) pelos reais. Tudo fica num arquivo
> só: [`config/site.config.js`](config/site.config.js), comentado em pt-BR.

## Como rodar localmente

Requer Node.js 22.5 ou mais novo. Não há dependências para instalar.

```bash
cp .env.example .env   # ajuste o que precisar (pode rodar sem preencher nada)
npm start              # abre em http://localhost:3000
npm test               # roda a bateria de testes
```

## Como funciona a assinatura

1. A cliente escolhe o plano e preenche nome, e-mail, CPF e WhatsApp no site.
2. O cadastro é validado no servidor e gravado no banco
   (tabela `subscriptions`, status `aguardando_pagamento`).
3. O site abre o pagamento no Asaas (API gratuita, sem mensalidade; o
   Asaas cobra taxa por cobrança recebida — cartão, Pix ou boleto):
   - **Sem `ASAAS_API_KEY` no `.env`**, responde com honestidade que o
     pagamento online ainda não foi ativado — o cadastro fica guardado e o
     contato é feito pelo WhatsApp. Nada de pagamento simulado.
   - **Com a chave**, cria a cliente e a assinatura mensal no Asaas
     (`billingType: UNDEFINED`, a pessoa escolhe cartão, Pix ou boleto) e
     redireciona para a página segura do Asaas (`invoiceUrl`). Os dados do
     cartão nunca passam por este site, e o CPF não fica guardado no banco.
4. O webhook `POST /api/webhooks/asaas` (token `ASAAS_WEBHOOK_TOKEN` no
   cabeçalho `asaas-access-token`) atualiza o status: `ativa` em
   `PAYMENT_CONFIRMED`/`PAYMENT_RECEIVED`, `pagamento_falhou` em vencimento
   ou recusa, `cancelada` em `SUBSCRIPTION_DELETED`.

Para ativar o pagamento de verdade: crie a conta gratuita no Asaas em nome
da dona do site, gere a chave de API, coloque `ASAAS_API_KEY`,
`ASAAS_ENV=production` e `ASAAS_WEBHOOK_TOKEN` no `.env` do servidor
(nunca no código, no chat nem no GitHub) e cadastre o webhook no painel do
Asaas. Antes, teste com `ASAAS_ENV=sandbox` e a chave do ambiente de testes.

## Banco de dados

- SQLite em arquivo, com schema versionado em `db/migrations/*.sql`
  (aplicado automaticamente na subida do servidor).
- Local: `data/catalogo.db` (fora do Git). Em produção, aponte
  `DATABASE_PATH` para um volume persistente da hospedagem.
- Para crescer além de um servidor, migre o mesmo schema para PostgreSQL —
  as consultas são SQL padrão.

## Segurança

- Headers de segurança em todas as respostas: CSP, `X-Content-Type-Options`,
  `Referrer-Policy`, proteção contra iframe (`X-Frame-Options`/frame-ancestors),
  `Permissions-Policy`.
- Validação e sanitização de toda entrada no servidor; limite de tamanho do
  pedido; campo-armadilha anti-robô; limite de taxa no formulário de
  assinatura (5 a cada 10 min por IP) e no login do admin.
- Nenhuma chave no código: tudo por variáveis de ambiente (`.env`, fora do Git).
- Área restrita em `/admin` para ver as assinaturas cadastradas: senha só com
  hash forte (scrypt), sessão em cookie assinado `HttpOnly` + `SameSite=Strict`
  (e `Secure` em produção). Para ativar:
  ```bash
  npm run hash-senha -- "uma-senha-forte"
  # cole ADMIN_PASSWORD_HASH e um SESSION_SECRET longo e aleatório no .env
  ```
- Em produção, sirva sempre por **HTTPS** (a hospedagem/domínio cuida do
  certificado) e defina `NODE_ENV=production`.

## Fotos reais

Os espaços de foto usam composição gráfica própria em preto e branco (SVG),
para o site nascer leve e sem usar imagem de terceiros. Para trocar por fotos
reais: coloque os arquivos em `public/fotos/` e substitua os blocos `.arte`
em `src/render.js` por `<img src="/fotos/arquivo.jpg" alt="descrição">`
(otimize as fotos antes: largura máxima ~1200px, formato JPG/WebP).

## Estrutura do projeto

```
config/site.config.js   ← TODO o conteúdo editável (marca, serviços, planos…)
src/server.js           ← servidor, rotas da API, checkout e webhook
src/render.js           ← páginas (inicial e área restrita)
src/db.js               ← banco SQLite + migrations
src/security.js         ← headers, validação, hash de senha, sessão, webhook
db/migrations/          ← schema versionado do banco
public/                 ← CSS, JS do formulário e favicon
test/                   ← testes automatizados (node:test)
scripts/hash-senha.js   ← gera o hash da senha do admin
```

## Subir para o GitHub

O projeto já está pronto para virar repositório (`.gitignore` cobre `.env`,
banco e `node_modules`). Depois de conectar a conta pelo fluxo seguro:

```bash
git init
git add .
git commit -m "Site-catálogo de massoterapia com planos de assinatura"
git branch -M main
git remote add origin <url-do-repositorio>
git push -u origin main
```

## O que falta para publicar de verdade

1. Marca, textos, WhatsApp, endereço e depoimentos reais (em `config/site.config.js`).
2. Planos e preços reais.
3. Conta gratuita no Asaas + chave no `.env` do servidor + webhook cadastrado.
4. Hospedagem com HTTPS e volume persistente para o banco (ou PostgreSQL).
5. Fotos reais otimizadas no lugar das composições gráficas.
6. Domínio próprio apontado e `APP_URL`/`urlPublica` atualizados.
