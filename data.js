/*
 * 011 Barbearia Studio — dados da prévia
 * ------------------------------------------------------------------
 * TUDO AQUI É EXEMPLO. Quando o Gui passar os valores reais, troque
 * só este arquivo: serviços, preços, durações, horários e planos.
 *
 * - preco: número em reais (sem "R$").
 * - aPartirDe: true mostra "a partir de" antes do preço.
 * - duracao: minutos que o serviço ocupa na agenda.
 * - horarios: [abre, fecha] por dia da semana (0 = domingo). null = fechado.
 */
window.DATA_011 = {
  negocio: {
    nome: "011 Barbearia Studio",
    barbeiro: "Gui",
    bairro: "Nova Petrópolis – SBC",
    referencia: "perto do Parque Chácara Silvestre",
    instagram: "https://www.instagram.com/011barbearia_studio/",
    instagramUser: "@011barbearia_studio",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Nova%20Petr%C3%B3polis%2C%20S%C3%A3o%20Bernardo%20do%20Campo%20-%20SP",
  },

  agenda: {
    abertura: "2027-01-05", // data de abertura de exemplo (terça)
    diasMostrados: 21, // quantos dias corridos aparecem no seletor
    intervalo: 30, // minutos entre um horário e outro
    horarios: {
      0: null, // domingo
      1: null, // segunda
      2: ["09:00", "20:00"],
      3: ["09:00", "20:00"],
      4: ["09:00", "20:00"],
      5: ["09:00", "20:00"],
      6: ["08:00", "18:00"], // sábado
    },
    textoHorarios: [
      ["Ter a sex", "9h–20h"],
      ["Sáb", "8h–18h"],
      ["Dom e seg", "fechado"],
    ],
    // Ocupações de exemplo (só pra agenda parecer real). 0 = agenda vazia.
    ocupacaoExemplo: 0.2,
  },

  pagamento: {
    sinal: 20, // valor do sinal via Pix
    parcelasCartao: 2, // até 2x sem juros
  },

  categorias: [
    { id: "cabelo", nome: "Cabelo", descricao: "Corte na tesoura e máquina, sempre com lavagem e finalização." },
    { id: "barba", nome: "Barba", descricao: "Toalha quente, navalha e produtos próprios para barba." },
    { id: "combos", nome: "Combos", descricao: "Os mais pedidos, com valor especial." },
    { id: "quimica", nome: "Química e camuflagem", descricao: "Cor, luzes e disfarce de grisalhos com acabamento natural." },
    { id: "tratamentos", nome: "Tratamentos", descricao: "Cuidado para cabelo e couro cabeludo." },
  ],

  servicos: [
    { id: "corte", categoria: "cabelo", nome: "Corte", descricao: "Degradê, social ou na tesoura. Lavagem e finalização inclusas.", duracao: 45, preco: 55, maisPedido: true, icone: "tesoura" },
    { id: "corte-infantil", categoria: "cabelo", nome: "Corte infantil", descricao: "Até 12 anos, com paciência e capricho.", duracao: 40, preco: 45, icone: "tesoura" },
    { id: "pezinho", categoria: "cabelo", nome: "Pezinho", descricao: "Acabamento entre um corte e outro.", duracao: 15, preco: 25, icone: "tesoura" },
    { id: "sobrancelha", categoria: "cabelo", nome: "Sobrancelha", descricao: "Design limpo na navalha.", duracao: 10, preco: 20, icone: "navalha" },
    { id: "barba", categoria: "barba", nome: "Barba", descricao: "Modelagem completa com toalha quente e hidratação.", duracao: 30, preco: 45, icone: "navalha" },
    { id: "barba-express", categoria: "barba", nome: "Barba express", descricao: "Alinhamento rápido do contorno.", duracao: 20, preco: 35, icone: "navalha" },
    { id: "corte-barba", categoria: "combos", nome: "Corte + barba", descricao: "O combo completo — R$ 10 mais barato que separado.", duracao: 75, preco: 90, maisPedido: true, icone: "coroa" },
    { id: "corte-barba-sobrancelha", categoria: "combos", nome: "Corte + barba + sobrancelha", descricao: "Saída completa, da cabeça à barba.", duracao: 85, preco: 105, icone: "coroa" },
    { id: "camuflagem", categoria: "quimica", nome: "Camuflagem", descricao: "Disfarce natural dos fios brancos, no cabelo ou na barba.", duracao: 30, preco: 50, icone: "frasco" },
    { id: "luzes", categoria: "quimica", nome: "Luzes", descricao: "Mechas e reflexos sob medida.", duracao: 120, preco: 150, aPartirDe: true, icone: "frasco" },
    { id: "platinado", categoria: "quimica", nome: "Platinado", descricao: "Descoloração global com matização.", duracao: 180, preco: 220, aPartirDe: true, icone: "frasco" },
    { id: "alisamento", categoria: "quimica", nome: "Alisamento / selagem", descricao: "Fios alinhados e sem frizz.", duracao: 60, preco: 100, aPartirDe: true, icone: "frasco" },
    { id: "hidratacao-capilar", categoria: "tratamentos", nome: "Hidratação capilar", descricao: "Reposição de massa e brilho.", duracao: 20, preco: 40, icone: "gota" },
    { id: "hidratacao-barba", categoria: "tratamentos", nome: "Hidratação de barba", descricao: "Barba macia, sem coceira.", duracao: 15, preco: 30, icone: "gota" },
  ],

  // Quando a pessoa escolhe os serviços separados, sugerimos o combo.
  combos: [
    { id: "corte-barba-sobrancelha", inclui: ["corte", "barba", "sobrancelha"] },
    { id: "corte-barba", inclui: ["corte", "barba"] },
  ],

  // Os 8 cards do resumo na home. "servico" aponta para um serviço;
  // "grupo" junta vários e mostra o menor preço e a menor duração.
  home: [
    { servico: "corte" },
    { servico: "barba" },
    { servico: "corte-barba", destaque: true },
    { servico: "camuflagem" },
    { grupo: ["luzes", "platinado", "alisamento"], nome: "Química", descricao: "Luzes, platinado, alisamento e selagem.", categoria: "quimica" },
    { grupo: ["hidratacao-capilar", "hidratacao-barba"], nome: "Hidratação", descricao: "Tratamento para cabelo, couro cabeludo e barba.", categoria: "tratamentos" },
    { servico: "sobrancelha" },
    { servico: "pezinho" },
  ],

  // Clube 011 — sugestão de planos da Ribeiro & Bernardini.
  planos: [
    { nome: "Corte ilimitado", preco: 149, selo: "Mais escolhido", itens: ["Cortes ilimitados no mês", "Agendamento prioritário", "10% off nos demais serviços"] },
    { nome: "Corte + barba ilimitados", preco: 229, selo: "Completo", destaque: true, itens: ["Corte e barba ilimitados", "Agendamento prioritário", "15% off em química e hidratação"] },
  ],
};
