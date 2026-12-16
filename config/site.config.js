// ============================================================
// CONFIGURAÇÃO DO SITE — edite TUDO aqui, num lugar só.
// ⚠️ TROCAR ANTES DE PUBLICAR: marca, WhatsApp, endereço,
//    planos e preços abaixo são EXEMPLOS para a primeira versão.
//    Na tela eles aparecem como conteúdo normal do site; antes
//    de divulgar, substitua pelos dados reais do negócio.
// ============================================================

export const site = {
  // ⚠️ TROCAR: nome da marca / profissional
  marca: "Ciene Massoterapeuta",
  profissional: "Massoterapia & Bem-Estar",
  slogan: "Redefine Relaxation",
  descricaoSeo:
    "Massoterapia para relaxar, aliviar dores e cuidar do corpo e da mente. Conheça os serviços, assine um plano mensal e agende pelo WhatsApp.",
  urlPublica: "https://www.exemplo.com.br", // ⚠️ TROCAR pelo domínio real

  // ⚠️ TROCAR: WhatsApp real, só dígitos com DDI+DDD (ex.: 5511987654321)
  whatsapp: "5511999999999",
  whatsappMensagem: "Olá! Vim pelo site e quero saber mais sobre as massagens e os planos.",
  email: "contato@exemplo.com.br", // ⚠️ TROCAR
  endereco: "Itaquaquecetuba/SP — endereço completo a confirmar", // ⚠️ CONFIRMAR com a Ciene
  horario: "Segunda a sábado, das 9h às 19h", // ⚠️ TROCAR
  instagram: "https://www.instagram.com/ciene.massoterapeuta/",

  hero: {
    titulo: "Redefine Relaxation",
    texto:
      "Massagens terapêuticas e relaxantes para aliviar tensões, reduzir o estresse e devolver o equilíbrio ao seu dia a dia.",
    botaoPrincipal: "Ver planos de assinatura",
    botaoSecundario: "Conhecer os serviços",
  },

  sobre: {
    titulo: "Quem sou eu",
    // ⚠️ TROCAR pelos textos reais da profissional
    paragrafos: [
      "Sou massoterapeuta e acredito que o cuidado com o corpo é também cuidado com a mente. Meu trabalho une técnica, acolhimento e atenção a cada pessoa que chega até aqui.",
      "Atendo com protocolos personalizados: antes de cada sessão, conversamos sobre suas dores, sua rotina e o que você espera do tratamento, para escolher a técnica ideal para o seu momento.",
      "Seja para relaxar, tratar uma dor que insiste em voltar ou manter uma rotina de autocuidado com os planos mensais, você encontra aqui um espaço de pausa e recuperação.",
    ],
  },

  // Grade de serviços: nome + benefício curto (edite à vontade)
  servicos: [
    { nome: "Massagem Relaxante", beneficio: "Alivia o estresse e a tensão do dia a dia, promovendo relaxamento profundo do corpo e da mente." },
    { nome: "Drenagem Linfática", beneficio: "Estimula a circulação, reduz inchaço e retenção de líquidos e ajuda na recuperação do corpo." },
    { nome: "Liberação Miofascial", beneficio: "Libera tensões profundas da fáscia, melhora a mobilidade e alivia dores persistentes." },
    { nome: "Ventosaterapia", beneficio: "Ativa a circulação local, auxilia no alívio de dores musculares e na recuperação de tecidos." },
    { nome: "Reflexologia", beneficio: "Estimula pontos reflexos dos pés para equilibrar o corpo e promover bem-estar geral." },
    { nome: "Shiatsu", beneficio: "Pressões com os dedos nos meridianos para reequilibrar energia, corpo e mente." },
    { nome: "Massagem Desportiva", beneficio: "Prepara e recupera a musculatura de quem treina, ajudando na performance e na prevenção de lesões." },
    { nome: "Taping", beneficio: "Bandagem elástica que dá suporte muscular e articular sem limitar os movimentos." },
    { nome: "Massagem Terapêutica", beneficio: "Foco em dores específicas: costas, pescoço, ombros e lombar, com técnica direcionada." },
    { nome: "Drenagem Pós-Operatório", beneficio: "Cuidado especializado para reduzir edema e acelerar a recuperação após cirurgias." },
    { nome: "Quick Massage", beneficio: "Massagem rápida em cadeira ergonômica, ideal para empresas, eventos e pausas no trabalho." },
    { nome: "Massagem Modeladora", beneficio: "Manobras firmes que estimulam a circulação e auxiliam na firmeza e no contorno corporal." },
  ],

  // Faixa de números (⚠️ TROCAR pelos números reais)
  numeros: [
    { valor: "+500", rotulo: "clientes atendidas" },
    { valor: "15+", rotulo: "técnicas oferecidas" },
    { valor: "2+", rotulo: "anos de experiência" },
    { valor: "20+", rotulo: "eventos atendidos" },
  ],

  evento: {
    titulo: "Transforme seu evento com Quick Massagem",
    texto:
      "Leve bem-estar para a sua empresa ou evento: sessões rápidas em cadeira ergonômica que reduzem o estresse da equipe, melhoram o clima e mostram cuidado com as pessoas. Atendemos empresas, feiras, congressos e comemorações.",
    botao: "Pedir orçamento pelo WhatsApp",
  },

  // ⚠️ TROCAR pelos depoimentos reais (com autorização das clientes)
  depoimentos: [
    { nome: "Cliente do plano mensal", texto: "Assinei o plano e virou meu compromisso comigo mesma. As dores nas costas diminuíram muito e saio de cada sessão renovada.", estrelas: 5 },
    { nome: "Cliente de drenagem", texto: "Atendimento cuidadoso do início ao fim. O inchaço reduziu já nas primeiras sessões e o ambiente é muito acolhedor.", estrelas: 5 },
    { nome: "Empresa parceira", texto: "Contratamos a Quick Massagem para a semana de bem-estar e a equipe adorou. Organização impecável.", estrelas: 5 },
  ],

  // ==========================================================
  // PLANOS DE ASSINATURA
  // ⚠️ TROCAR ANTES DE PUBLICAR: nomes, sessões e preços são
  //    EXEMPLOS. precoCentavos é o valor mensal em centavos
  //    (ex.: 17900 = R$ 179,00/mês).
  // ==========================================================
  planos: [
    {
      id: "essencial",
      nome: "Essencial",
      sessoesPorMes: 2,
      precoCentavos: 17900,
      destaque: false,
      descricao: "Para manter uma rotina leve de autocuidado.",
      beneficios: ["2 sessões por mês", "Escolha entre as técnicas do catálogo", "Agendamento prioritário pelo WhatsApp", "Sem fidelidade: cancele quando quiser"],
    },
    {
      id: "equilibrio",
      nome: "Equilíbrio",
      sessoesPorMes: 4,
      precoCentavos: 31900,
      destaque: true,
      descricao: "O mais escolhido: uma sessão por semana para cuidar de verdade.",
      beneficios: ["4 sessões por mês (1 por semana)", "Escolha entre as técnicas do catálogo", "Agendamento prioritário pelo WhatsApp", "Avaliação inicial personalizada", "Sem fidelidade: cancele quando quiser"],
    },
    {
      id: "intensivo",
      nome: "Intensivo",
      sessoesPorMes: 8,
      precoCentavos: 55900,
      destaque: false,
      descricao: "Para tratamento contínuo ou rotina intensa de treinos e trabalho.",
      beneficios: ["8 sessões por mês (2 por semana)", "Escolha entre as técnicas do catálogo", "Horários preferenciais", "Avaliação e acompanhamento do progresso", "Sem fidelidade: cancele quando quiser"],
    },
  ],
};

export function formatarPreco(centavos) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
