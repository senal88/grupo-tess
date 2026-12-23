// Gerado por scripts/gerar.py a partir de catalogo.json. Não edite à mão.
export const AREAS = ["Gestão, metas e indicadores", "Comercial", "Marketing", "Onboarding, relacionamento e retenção", "BPO financeiro", "Fiscal e tributário", "Departamento pessoal", "Educação e capacitação", "Qualidade, risco e compliance", "Tecnologia e dados"];
export const SKILLS = [
  {
    "id": "tess-tec-estrategia-ia",
    "nome": "Head de IA",
    "area": "Tecnologia e dados",
    "area_id": "tecnologia_dados",
    "paraQue": "Descobre onde a IA rende mais no seu negócio e monta um plano priorizado.",
    "exemplo": "Onde a IA ajuda mais no meu negócio? Me monta um plano.",
    "optional_contexts": [
      "ctx:dev_adapta",
      "ctx:ops_infra"
    ]
  },
  {
    "id": "tess-tec-servicos-ia",
    "nome": "Serviços com IA",
    "area": "Tecnologia e dados",
    "area_id": "tecnologia_dados",
    "paraQue": "Aplica a tese “serviços são o novo software” e redesenha a oferta para cobrar por resultado.",
    "exemplo": "Quero aplicar a tese “serviços são o novo software” no meu negócio.",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:dev_adapta"
    ]
  },
  {
    "id": "tess-tec-engenheiro-prompt",
    "nome": "Engenheiro de Prompt",
    "area": "Tecnologia e dados",
    "area_id": "tecnologia_dados",
    "paraQue": "Entrevista você e entrega um prompt pronto, nas 5 camadas.",
    "exemplo": "Me ajuda a fazer um prompt para resumir minhas reuniões.",
    "optional_contexts": [
      "ctx:dev_adapta"
    ]
  },
  {
    "id": "tess-tec-eficiencia-ia",
    "nome": "Negócio Eficiente com IA",
    "area": "Tecnologia e dados",
    "area_id": "tecnologia_dados",
    "paraQue": "Avalia 15 casos de uso na sua operação e entrega o Top 3 com a conta do ganho e o primeiro passo.",
    "exemplo": "Onde implementar IA para deixar minha operação mais eficiente sem contratar?",
    "optional_contexts": [
      "ctx:dev_adapta",
      "ctx:ops_infra"
    ]
  },
  {
    "id": "tess-tec-construtor-ia",
    "nome": "Construtor de IA",
    "area": "Tecnologia e dados",
    "area_id": "tecnologia_dados",
    "paraQue": "Pega a iniciativa escolhida e monta com você o prompt, Project, skill ou automação, testada com dado real.",
    "exemplo": "Constrói a iniciativa #1 do meu mapa de eficiência.",
    "optional_contexts": [
      "ctx:dev_adapta",
      "ctx:ops_infra"
    ]
  },
  {
    "id": "tess-ges-modelo-negocio",
    "nome": "Modelo de Negócios",
    "area": "Gestão, metas e indicadores",
    "area_id": "gestao_indicadores",
    "paraQue": "Diagnóstico completo do modelo de negócios, com plano de melhoria.",
    "exemplo": "Analisa o modelo de negócios da minha empresa.",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:central_portal"
    ]
  },
  {
    "id": "tess-ges-modelo-assinatura",
    "nome": "Modelo de Assinatura",
    "area": "Gestão, metas e indicadores",
    "area_id": "gestao_indicadores",
    "paraQue": "Diz se o seu negócio tem potencial de assinatura e desenha os planos.",
    "exemplo": "Meu negócio pode virar assinatura?",
    "optional_contexts": [
      "ctx:institucional_publico"
    ]
  },
  {
    "id": "tess-com-radar-concorrentes",
    "nome": "Radar de Concorrentes",
    "area": "Comercial",
    "area_id": "comercial",
    "paraQue": "Mapeia a concorrência e acha as brechas de posicionamento.",
    "exemplo": "Quem são meus concorrentes e como eu me diferencio?",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:canais_sociais"
    ]
  },
  {
    "id": "tess-mkt-raio-x-site",
    "nome": "Raio-X do Site",
    "area": "Marketing",
    "area_id": "marketing",
    "paraQue": "Diagnostica a mensagem do seu site e reescreve os textos.",
    "exemplo": "Analisa meu site, ele não converte.",
    "optional_contexts": [
      "ctx:institucional_publico"
    ]
  },
  {
    "id": "tess-com-plano-receita",
    "nome": "Plano de Receita",
    "area": "Comercial",
    "area_id": "comercial",
    "paraQue": "Monta de onde vem cada venda e entrega a planilha com meta e projeção.",
    "exemplo": "Monta o plano de receita do meu negócio.",
    "optional_contexts": [
      "ctx:sistemas_nibo",
      "ctx:central_portal"
    ]
  },
  {
    "id": "tess-com-calendario-comercial",
    "nome": "Calendário Comercial",
    "area": "Comercial",
    "area_id": "comercial",
    "paraQue": "Monta o calendário de vendas de 12 meses e 52 semanas.",
    "exemplo": "Monta o calendário comercial do meu negócio para o ano.",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:canais_sociais"
    ]
  },
  {
    "id": "tess-com-mecanismos-aquisicao",
    "nome": "Mecanismos de Aquisição",
    "area": "Comercial",
    "area_id": "comercial",
    "paraQue": "Traz cases de fora e fecha com 3 apostas de 30 dias para vender mais.",
    "exemplo": "Estou sem ideia de como vender mais. Que canais novos posso testar?",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:canais_sociais"
    ]
  },
  {
    "id": "tess-mkt-engenharia-marketing",
    "nome": "Engenharia de Marketing",
    "area": "Marketing",
    "area_id": "marketing",
    "paraQue": "Propõe ferramentas gratuitas que atraem clientes e entrega o briefing.",
    "exemplo": "Quero uma ferramenta gratuita para atrair clientes.",
    "optional_contexts": [
      "ctx:institucional_publico"
    ]
  },
  {
    "id": "tess-mkt-construtora-ferramentas",
    "nome": "Construtora de Ferramentas",
    "area": "Marketing",
    "area_id": "marketing",
    "paraQue": "Constrói a ferramenta do briefing numa página pronta para usar.",
    "exemplo": "Constrói a calculadora do meu briefing de ferramenta.",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:dev_adapta"
    ]
  },
  {
    "id": "tess-edu-education-marketing",
    "nome": "Education Marketing",
    "area": "Educação e capacitação",
    "area_id": "educacao_pessoas",
    "paraQue": "Transforma educação em canal próprio de aquisição e receita.",
    "exemplo": "Como eu uso educação para atrair clientes?",
    "optional_contexts": [
      "ctx:institucional_publico"
    ]
  },
  {
    "id": "tess-mkt-videos-curtos",
    "nome": "Vídeos Virais",
    "area": "Marketing",
    "area_id": "marketing",
    "paraQue": "Cria um vídeo curto para as redes, do roteiro à produção. Precisa do Higgsfield conectado ao Claude.",
    "exemplo": "Cria um vídeo curto para o Instagram do meu negócio.",
    "optional_contexts": [
      "ctx:canais_sociais"
    ]
  },
  {
    "id": "tess-mkt-motion-video",
    "nome": "Motion Vídeo",
    "area": "Marketing",
    "area_id": "marketing",
    "paraQue": "Cria vídeos de motion design em código, com som, prontos para o seu editor.",
    "exemplo": "Cria um vídeo em motion para anunciar o meu produto.",
    "onde": "Claude Code",
    "optional_contexts": [
      "ctx:canais_sociais",
      "ctx:dev_adapta"
    ]
  },
  {
    "id": "tess-cs-experiencia-cliente",
    "nome": "Experiência do Cliente",
    "area": "Onboarding, relacionamento e retenção",
    "area_id": "relacionamento_cs",
    "paraQue": "Mapeia a jornada do cliente e monta o motor de recompra.",
    "exemplo": "Analisa a experiência do cliente no meu negócio e me ajuda a vender de novo para quem já comprou.",
    "optional_contexts": [
      "ctx:sistemas_erp_contabil",
      "ctx:central_portal"
    ]
  },
  {
    "id": "tess-qld-processos-chave",
    "nome": "Processos-Chave",
    "area": "Qualidade, risco e compliance",
    "area_id": "qualidade_compliance",
    "paraQue": "Acha os processos que movem o ponteiro e o gargalo do negócio.",
    "exemplo": "Mapeia os processos-chave do meu negócio.",
    "optional_contexts": [
      "ctx:dev_adapta",
      "ctx:sistemas_erp_contabil"
    ]
  },
  {
    "id": "tess-qld-agente-qualidade",
    "nome": "Agente de Qualidade",
    "area": "Qualidade, risco e compliance",
    "area_id": "qualidade_compliance",
    "paraQue": "Monta com você, em 6 etapas, um agente que confere a entrega antes de chegar ao cliente, dá nota de 0 a 10 por critério do seu padrão e escreve a correção pronta.",
    "exemplo": "Quero criar um agente que revise minhas propostas comerciais antes de mandar pro cliente.",
    "optional_contexts": [
      "ctx:dev_adapta",
      "ctx:central_portal"
    ]
  },
  {
    "id": "tess-fis-reforma-tributaria",
    "nome": "Reforma Tributária",
    "area": "Fiscal e tributário",
    "area_id": "fiscal_tributario",
    "paraQue": "Monta o seu Sistema da Reforma: o impacto da CBS em 2027 no preço, na margem, nos contratos e no caixa, com o plano de ação.",
    "exemplo": "Monta o meu sistema da reforma tributária com o consultor da reforma.",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:sistemas_erp_contabil"
    ]
  },
  {
    "id": "tess-bpo-diretor-financeiro",
    "nome": "Diretor Financeiro",
    "area": "BPO financeiro",
    "area_id": "bpo_financeiro",
    "paraQue": "DRE, fluxo de caixa, balanço, valuation e precificação, com decisão prática no fim.",
    "exemplo": "Me ajuda a montar a DRE do meu negócio.",
    "optional_contexts": [
      "ctx:sistemas_nibo",
      "ctx:central_portal"
    ]
  },
  {
    "id": "tess-bpo-dre-gerencial",
    "nome": "DRE Gerencial",
    "area": "BPO financeiro",
    "area_id": "bpo_financeiro",
    "paraQue": "Monta a DRE do último mês fechado e entrega um painel editável com a análise de CFO e as ações por ordem de impacto.",
    "exemplo": "Monta a DRE do meu negócio do mês passado.",
    "optional_contexts": [
      "ctx:sistemas_nibo"
    ]
  },
  {
    "id": "tess-com-agente-vendas-whatsapp",
    "nome": "Criador de Agentes de Vendas",
    "area": "Comercial",
    "area_id": "comercial",
    "paraQue": "Lê o seu site e monta o prompt de um vendedor automático para o WhatsApp, nos 9 blocos do Manual.",
    "exemplo": "Cria um agente de vendas para o WhatsApp da minha clínica: www.minhaclinica.com.br",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:canais_sociais"
    ]
  },
  {
    "id": "tess-com-diretor-comercial",
    "nome": "Diretor Comercial",
    "area": "Comercial",
    "area_id": "comercial",
    "paraQue": "Funil, aquisição de leads, ofertas, arquitetura de receita e métricas do time comercial.",
    "exemplo": "Meu funil de vendas está travado. Por onde eu começo?",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:central_portal"
    ]
  },
  {
    "id": "tess-dp-gestao-pessoas",
    "nome": "Diretora de Pessoas",
    "area": "Departamento pessoal",
    "area_id": "departamento_pessoal",
    "paraQue": "Contratação, cultura, feedback, liderança, salários, stock options e demissão, com o pé na CLT.",
    "exemplo": "Preciso contratar meu primeiro gerente. Como eu faço?",
    "optional_contexts": [
      "ctx:sistemas_erp_contabil",
      "ctx:central_portal"
    ]
  },
  {
    "id": "tess-dp-transicao-escala-6x1",
    "nome": "Sistema da 6x1",
    "area": "Departamento pessoal",
    "area_id": "departamento_pessoal",
    "paraQue": "Traduz o fim da escala 6x1 para o seu negócio: quanto custa, a Escada da 6x1, a escala nova desenhada e o plano de ação.",
    "exemplo": "Como fica a escala da minha equipe com o fim da 6x1?",
    "optional_contexts": [
      "ctx:sistemas_erp_contabil"
    ]
  },
  {
    "id": "tess-ges-modelo-gestao",
    "nome": "Modelo de Gestão",
    "area": "Gestão, metas e indicadores",
    "area_id": "gestao_indicadores",
    "paraQue": "Diagnostica a fase do negócio e monta o modelo de gestão: estrutura, rituais, indicadores e governança.",
    "exemplo": "Como eu monto o modelo de gestão da minha empresa?",
    "optional_contexts": [
      "ctx:central_portal",
      "ctx:dev_adapta"
    ]
  },
  {
    "id": "tess-mkt-carrosseis",
    "nome": "Máquina de Carrosséis",
    "area": "Marketing",
    "area_id": "marketing",
    "paraQue": "Do pedido ao post pronto: tema, gancho, carrossel de 10 a 14 slides no formato tweet e legenda, numa página sua para revisar, pôr imagem e baixar em ZIP.",
    "exemplo": "Quero fazer um carrossel sobre o erro de preço que mais vejo no meu setor.",
    "optional_contexts": [
      "ctx:institucional_publico",
      "ctx:canais_sociais"
    ]
  }
];
