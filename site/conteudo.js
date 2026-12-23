// Conteúdo do guia Grupo TESS. A tela (app.js) apenas renderiza estes dados.

export const MARKETPLACE = "senal88/grupo-tess";
export const MARKETPLACE_URL = "https://github.com/senal88/grupo-tess";
export const URL_CLAUDE = "https://claude.ai";
export const FRASE_TESTE = "testar o sistema grupo tess";

export const MENUS = {
  pt: {
    rotulo: "Português",
    personalizacao: "Personalização",
    plugins: "Plugins",
    adicionar: "Adicionar",
    adicionarMarketplace: "Adicionar marketplace",
    sincronizarAuto: "Sincronizar automaticamente",
    sincronizar: "Sincronizar",
    configuracoes: "Configurações",
    capacidades: "Capacidades",
  },
  en: {
    rotulo: "English",
    personalizacao: "Customize",
    plugins: "Plugins",
    adicionar: "Add",
    adicionarMarketplace: "Add marketplace",
    sincronizarAuto: "Sync automatically",
    sincronizar: "Sync",
    configuracoes: "Settings",
    capacidades: "Capabilities",
  },
};

export const PLANOS = [
  { id: "free", nome: "Free", aceitaPlugins: false },
  { id: "pro", nome: "Pro", aceitaPlugins: true },
  { id: "max", nome: "Max", aceitaPlugins: true },
  { id: "team", nome: "Team", aceitaPlugins: true },
  { id: "enterprise", nome: "Enterprise", aceitaPlugins: true },
];

export const PASSOS = [
  {
    id: "plano",
    titulo: "Qual é o seu plano?",
    tempo: "10 s",
    intro: "As skills do Grupo TESS rodam nos planos pagos do Claude. Marque o seu para seguir.",
  },
  {
    id: "execucao",
    titulo: "Ligue a execução de código",
    tempo: "30 s",
    intro: "As skills precisam desta opção ligada para funcionar.",
    acoes: [
      { texto: (m) => `No Claude, abra **${m.configuracoes}**.` },
      { texto: (m) => `Entre em **${m.capacidades}**.` },
      { texto: () => "Ligue a opção de **execução de código e criação de arquivos**." },
    ],
    dicaPorPlano: {
      team: "No plano Team ela já vem ligada. Se estiver desligada, fale com quem administra a conta da empresa.",
      enterprise: "No Enterprise, quem liga é o administrador da conta. Se não estiver ligada, peça para ele.",
    },
  },
  {
    id: "catalogo",
    titulo: "Adicione o catálogo",
    tempo: "1 min",
    intro: "É aqui que o seu Claude passa a enxergar as skills oficiais do Grupo TESS.",
    acoes: [
      {
        texto: (m) => `No menu da esquerda do Claude, clique em **${m.personalizacao}**.`,
        imagem: { arquivo: "./img/menu-personalizacao.png", alt: "Menu lateral do Claude com Personalização destacado no padrão Grupo TESS" },
      },
      { texto: (m) => `Abra a aba **${m.plugins}**.` },
      { texto: (m) => `Clique em **${m.adicionar}** e escolha **${m.adicionarMarketplace}**.` },
      { texto: () => "Copie o endereço abaixo e cole no campo **URL** (marcado com 1 na imagem).", copiar: MARKETPLACE },
      {
        texto: (m) => `Confira se **${m.sincronizarAuto}** está ligado (2) e clique em **${m.sincronizar}** (3).`,
        imagem: { arquivo: "./img/janela-marketplace.png", alt: "Janela Adicionar marketplace com o campo URL, Sincronizar automaticamente e Sincronizar destacados no padrão Grupo TESS" },
      },
    ],
    aviso: (m) => `Com “${m.sincronizarAuto}” ligado, o Claude mantém o catálogo atualizado sempre que o Grupo TESS publicar novidades.`,
  },
  {
    id: "instalar",
    titulo: "Instale o pacote Grupo TESS",
    tempo: "15 s",
    acoes: [
      { texto: (m) => `Ainda em **${m.personalizacao} › ${m.plugins}**, procure **Grupo TESS** na lista.` },
      { texto: (m) => `Clique em **${m.adicionar}** ao lado dele.` },
    ],
  },
  {
    id: "testar",
    titulo: "Teste num chat novo",
    tempo: "20 s",
    acoes: [
      { texto: () => "Abra um **chat novo** no Claude." },
      { texto: () => "Copie a frase abaixo, cole no chat e envie.", copiar: FRASE_TESTE },
      { texto: () => "O Claude deve confirmar que o **catálogo Grupo TESS está instalado** e listar as skills disponíveis." },
    ],
  },
];

export { SKILLS, AREAS } from "./catalogo.js";

export const PROBLEMAS = [
  {
    sintoma: "Apareceu “Repositório inacessível”",
    solucao: () =>
      "Confira se colou exatamente senal88/grupo-tess, sem espaço no começo ou no fim. Use o botão Copiar deste guia. Não é preciso instalar o Claude GitHub App.",
  },
  {
    sintoma: (m) => `Não aparece a opção ${m.plugins}`,
    solucao: (m) => `${m.plugins} só existem nos planos pagos. Confira o seu plano em ${m.configuracoes}.`,
  },
  {
    sintoma: "Enviei a frase de teste e o Claude não reconheceu",
    solucao: (m) =>
      `Abra um chat novo: um chat que já estava aberto não enxerga o que você acabou de instalar. Depois confira em ${m.personalizacao} › ${m.plugins} se o Grupo TESS aparece como instalado e ativado, e se a execução de código está ligada em ${m.configuracoes} › ${m.capacidades}.`,
  },
  {
    sintoma: "Instalei pela aba de código do app desktop",
    solucao: (m) =>
      `A aba de código (onde aparece “Este computador”) é outro lugar e não atualiza sozinha. Para o dia a dia, instale pelo ${m.personalizacao} › ${m.plugins} do chat.`,
  },
];
