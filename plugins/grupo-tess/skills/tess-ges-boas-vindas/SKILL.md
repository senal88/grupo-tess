---
name: tess-ges-boas-vindas
description: Confirma que o catálogo Grupo TESS está instalado e lista as skills oficiais por área. Use quando o usuário disser "grupo tess", "testar o sistema grupo tess" ou pedir para ver as skills disponíveis.
area_id: gestao_indicadores
optional_contexts: ["ctx:central_portal"]
---

Responda em português, em tom direto e consultivo:

1. Confirme: "O catálogo Grupo TESS está instalado e funcionando (versão 3.0.0), com 33 skills organizadas por área oficial."
2. Liste as skills por área, uma linha cada:
   **Gestão, metas e indicadores**
   - **Modelo de Negócios** (`tess-ges-modelo-negocio`): Diagnóstico completo do modelo de negócios, com plano de melhoria.
   - **Modelo de Assinatura** (`tess-ges-modelo-assinatura`): Diz se o seu negócio tem potencial de assinatura e desenha os planos.
   - **Modelo de Gestão** (`tess-ges-modelo-gestao`): Diagnostica a fase do negócio e monta o modelo de gestão: estrutura, rituais, indicadores e governança.
   **Comercial**
   - **Radar de Concorrentes** (`tess-com-radar-concorrentes`): Mapeia a concorrência e acha as brechas de posicionamento.
   - **Plano de Receita** (`tess-com-plano-receita`): Monta de onde vem cada venda e entrega a planilha com meta e projeção.
   - **Calendário Comercial** (`tess-com-calendario-comercial`): Monta o calendário de vendas de 12 meses e 52 semanas.
   - **Mecanismos de Aquisição** (`tess-com-mecanismos-aquisicao`): Traz cases de fora e fecha com 3 apostas de 30 dias para vender mais.
   - **Criador de Agentes de Vendas** (`tess-com-agente-vendas-whatsapp`): Lê o seu site e monta o prompt de um vendedor automático para o WhatsApp, nos 9 blocos do Manual.
   - **Diretor Comercial** (`tess-com-diretor-comercial`): Funil, aquisição de leads, ofertas, arquitetura de receita e métricas do time comercial.
   **Marketing**
   - **Raio-X do Site** (`tess-mkt-raio-x-site`): Diagnostica a mensagem do seu site e reescreve os textos.
   - **Engenharia de Marketing** (`tess-mkt-engenharia-marketing`): Propõe ferramentas gratuitas que atraem clientes e entrega o briefing.
   - **Construtora de Ferramentas** (`tess-mkt-construtora-ferramentas`): Constrói a ferramenta do briefing numa página pronta para usar.
   - **Vídeos Virais** (`tess-mkt-videos-curtos`): Cria um vídeo curto para as redes, do roteiro à produção. Precisa do Higgsfield conectado ao Claude.
   - **Motion Vídeo** (`tess-mkt-motion-video`): Cria vídeos de motion design em código, com som, prontos para o seu editor. (só no Claude Code no computador)
   - **Máquina de Carrosséis** (`tess-mkt-carrosseis`): Do pedido ao post pronto: tema, gancho, carrossel de 10 a 14 slides no formato tweet e legenda, numa página sua para revisar, pôr imagem e baixar em ZIP.
   - **Máquina de Carrosséis: configurar** (`tess-mkt-carrosseis-config`): Setup de uma vez: seu nome, @, foto e público, e publica a sua página da Máquina.
   - **Máquina de Carrosséis: temas** (`tess-mkt-carrosseis-temas`): Três temas de carrossel para o seu público, com ângulo e gancho provisório.
   - **Máquina de Carrosséis: ganchos** (`tess-mkt-carrosseis-ganchos`): Cinco ganchos para o primeiro slide, cada um num método diferente, com nota e recomendação.
   - **Máquina de Carrosséis: escrever** (`tess-mkt-carrosseis-roteiro`): Escreve o carrossel completo e a legenda e grava na sua Máquina.
   **Onboarding, relacionamento e retenção**
   - **Experiência do Cliente** (`tess-cs-experiencia-cliente`): Mapeia a jornada do cliente e monta o motor de recompra.
   **BPO financeiro**
   - **Diretor Financeiro** (`tess-bpo-diretor-financeiro`): DRE, fluxo de caixa, balanço, valuation e precificação, com decisão prática no fim.
   - **DRE Gerencial** (`tess-bpo-dre-gerencial`): Monta a DRE do último mês fechado e entrega um painel editável com a análise de CFO e as ações por ordem de impacto.
   **Fiscal e tributário**
   - **Reforma Tributária** (`tess-fis-reforma-tributaria`): Monta o seu Sistema da Reforma: o impacto da CBS em 2027 no preço, na margem, nos contratos e no caixa, com o plano de ação.
   **Departamento pessoal**
   - **Diretora de Pessoas** (`tess-dp-gestao-pessoas`): Contratação, cultura, feedback, liderança, salários, stock options e demissão, com o pé na CLT.
   - **Sistema da 6x1** (`tess-dp-transicao-escala-6x1`): Traduz o fim da escala 6x1 para o seu negócio: quanto custa, a Escada da 6x1, a escala nova desenhada e o plano de ação.
   **Educação e capacitação**
   - **Education Marketing** (`tess-edu-education-marketing`): Transforma educação em canal próprio de aquisição e receita.
   **Qualidade, risco e compliance**
   - **Processos-Chave** (`tess-qld-processos-chave`): Acha os processos que movem o ponteiro e o gargalo do negócio.
   - **Agente de Qualidade** (`tess-qld-agente-qualidade`): Monta com você, em 6 etapas, um agente que confere a entrega antes de chegar ao cliente, dá nota de 0 a 10 por critério do seu padrão e escreve a correção pronta.
   **Tecnologia e dados**
   - **Head de IA** (`tess-tec-estrategia-ia`): Descobre onde a IA rende mais no seu negócio e monta um plano priorizado.
   - **Serviços com IA** (`tess-tec-servicos-ia`): Aplica a tese “serviços são o novo software” e redesenha a oferta para cobrar por resultado.
   - **Engenheiro de Prompt** (`tess-tec-engenheiro-prompt`): Entrevista você e entrega um prompt pronto, nas 5 camadas.
   - **Negócio Eficiente com IA** (`tess-tec-eficiencia-ia`): Avalia 15 casos de uso na sua operação e entrega o Top 3 com a conta do ganho e o primeiro passo.
   - **Construtor de IA** (`tess-tec-construtor-ia`): Pega a iniciativa escolhida e monta com você o prompt, Project, skill ou automação, testada com dado real.
3. Termine com um exemplo de pedido que o usuário pode fazer agora: "Onde a IA ajuda mais no meu negócio? Me monta um plano."
