# Plano Completo — KB-MCP Grupo TESS (Contextos Dinâmicos Opcionais) & Taxonomia Unificada de Skills

> [!IMPORTANT]
> **Alinhamento SSOT:** Este plano respeita integralmente a governança de [`~/Projects/adapta_plataforma/AGENTS.md`](file:///Users/luiz.sena88/Projects/adapta_plataforma/AGENTS.md), o backend canônico **Supabase self-hosted** (`https://supabase.senamfo.com.br`, schema segregado `tess_kb`), as **14 áreas oficiais** em [`AREAS.yaml`](file:///Users/luiz.sena88/Projects/adapta_plataforma/glob_00_tess/manifests/AREAS.yaml), a presença pública em [`presenca_publica.yaml`](file:///Users/luiz.sena88/Projects/adapta_plataforma/glob_00_tess/manifests/presenca_publica.yaml) e a separação rígida dos **4 Espaços** (`clientes`, `sistemas_tess`, `dev`, `equipe`).

---

## 1. Arquitetura Geral do KB-MCP com Contexto Dinâmico Opcional

Princípio central: **Zero bloat no prompt base**. Nenhum agente carrega a KB inteira por padrão. O MCP `tess-kb` expõe primeiro um catálogo ultraleve (`< 1 KB`) de contextos disponíveis; cada skill ou usuário ativa sob demanda (`opt-in`) apenas o contexto necessário para a tarefa atual, respeitando isolamento de espaço e escopo de cliente.

```mermaid
flowchart LR
  subgraph Fontes["1. Fontes & Canais"]
    F1["Web & Canais Públicos<br/>tessdigital.com.br + Redes"]
    F2["Sistemas TESS (Leitura)<br/>Nibo · Gestta · ONVIO"]
    F3["Workspace DEV<br/>~/Projects/adapta_plataforma"]
    F4["Infra & Operação<br/>Coolify · n8n · Supabase"]
  end

  subgraph Ingestao["2. Orquestração & Sync (n8n)"]
    N1["n8n Workflows<br/>https://n8n.senamfo.com.br"]
    N2["Normalizer + Chunking<br/>+ Classificador 4 Espaços"]
  end

  subgraph Persistencia["3. Persistência Canônica (Supabase)"]
    S1["Schema tess_kb<br/>pgvector + tsvector PT-BR"]
    S2["Registry de Contextos Dinâmicos<br/>TTL · Escopo · Proveniência"]
  end

  subgraph MCP["4. Camada MCP (Coolify + DEV stdio)"]
    M1["tess-kb-mcp (Streamable HTTP)<br/>Coolify + SSO tess-sso-auth"]
    M2["tess-kb-mcp (stdio local)<br/>Agentes DEV no macOS"]
  end

  subgraph Consumo["5. Consumidores (Uso Opcional Sob Demanda)"]
    C1["Portal https://tess.senamfo.com.br"]
    C2["34 Skills Grupo TESS<br/>(Claude · Codex · Cursor · Antigravity)"]
  end

  F1 --> N1
  F2 --> N1
  F3 --> N1
  F4 --> N1
  N1 --> N2 --> S1
  N2 --> S2
  S1 --> M1
  S2 --> M1
  S1 --> M2
  S2 --> M2
  M1 --> C1
  M1 --> C2
  M2 --> C2
```

---

## 2. Mapa de Conectores, Fontes e Isolamento por Espaço

| Contexto Dinâmico (`context_id`) | Espaço (`ESPACOS.yaml`) | Fontes / Endpoints Exatos | Modo de Sync | Regra de Acesso / Segurança |
|---|---|---|---|---|
| `ctx:institucional_publico` | `equipe` | `https://tessdigital.com.br/` (`/solucoes/`, `/bpo-financeiro/`, `/tess-news/`, `/tess-class/`, `/tess-cursos-online/`, `/simulador-holding-patrimonial/`, `/simulador-tributacao-medica/`, `/sobre-nos/`, `/contato/`, `/blog-page-2/`, artigos `/2026/12/07/`, `/sua-estrutura-ainda-faz-sentido/`, `/2026/11/30/`, `/e-se-o-governo-souber-quanto-voce-deve-antes-de-voce/`, `/2026/11/23/`, `/a-reforma-tributaria-nao-para-na-porteira/`, `/1934-2/`, `/saiba-como-utilizar-o-aplicativo-tess-digital/`, `/aprenda-a-recuperar-sua-senha-do-aplicativo-gov-br/`, `/accessibility-statement/`) | n8n semanal (crawl + diff SHA-256) | Público; registrar sempre `url` + `lido_em` (`presenca_publica.yaml`). |
| `ctx:canais_sociais` | `equipe` | Instagram (`https://www.instagram.com/tesscontabilidade`), LinkedIn (`https://br.linkedin.com/company/tess-contabilidade-financas`), YouTube (`http://www.youtube.com/@tessdigital752`), Maps (`https://maps.app.goo.gl/JDmRJqwHeSRvVB5v7`), WhatsApp (`https://wa.me/5527988970986`) | n8n semanal (metadados públicos / manual snapshot) | Somente leitura; nunca publicar sem pedido explícito. |
| `ctx:central_portal` | `equipe` | `https://tess.senamfo.com.br/` + `glob_00_tess/manifests/PORTFOLIO.yaml` + `AREAS.yaml` | Event-driven (push Git / webhook n8n) | Autenticado via `tess-sso-auth`. |
| `ctx:sistemas_nibo` | `sistemas_tess` / `clientes` | **Nibo** (extrações auditadas em `~/Projects/adapta_plataforma/skydive/TESS_Nibo_*` + API Nibo via n8n webhook autenticado) | n8n diário / sob demanda por `client_id` | **Isolamento estrito por `client_id` (RLS)**. Nunca misturar dados de cliente com `ctx:institucional_publico` nem commitar em Git. |
| `ctx:sistemas_erp_contabil` | `sistemas_tess` | **Gestta** (`https://app.gestta.com.br/#/login/auth?isInitialPage=true`) e **ONVIO** (`https://onvio.com.br/`) | Leitura por padrão (export/API n8n ou conector aprovado) | Credenciais apenas em `~/.env.global` / n8n vault; proibido gravar sem aprovação explícita. |
| `ctx:dev_adapta` | `desenvolvimento` | `/Users/luiz.sena88/Projects/adapta_plataforma` (`glob_00_tess/manifests/*`, `glob_00_adapta_plataforma/manifests/*`, `glob_00_sistema_ia_tess/`, `tess_contexto`) | Indexação incremental local + push Git | Zero segredos, zero twins `*__local/` de clientes no índice compartilhado. |
| `ctx:ops_infra` | `desenvolvimento` | **Coolify** (`https://coolify.senamfo.com.br`), **n8n** (`https://n8n.senamfo.com.br`), **Supabase** (`https://supabase.senamfo.com.br`) | Consulta live (read-only) com cache curto (TTL 5 min) | Reutiliza MCPs já governados (`coolify-prod`, `n8n`, `supabase-selfhosted-ro`). |

---

## 3. Modelo de Dados Canônico no Supabase (`https://supabase.senamfo.com.br`)

Schema segregado: **`tess_kb`** (seguindo `SYSTEM.md §12` e nomenclatura `tess_<dominio>`):

```sql
create schema if not exists tess_kb;

-- 1. Catálogo de contextos dinâmicos (o único dado lido no handshake leve)
create table tess_kb.contexts (
  context_id     text primary key,          -- ex.: 'ctx:institucional_publico', 'ctx:sistemas_nibo'
  espaco         text not null check (espaco in ('clientes','sistemas_tess','desenvolvimento','equipe')),
  area_id        text,                      -- FK lógica para AREAS.yaml (ex.: 'bpo_financeiro', 'fiscal_tributario')
  title          text not null,
  description    text not null,
  source_system  text not null,             -- 'web', 'nibo', 'gestta', 'onvio', 'dev_fs', 'coolify', 'n8n', 'supabase'
  opt_in_default boolean not null default false,
  ttl_seconds    integer not null default 3600,
  updated_at     timestamptz not null default now()
);

-- 2. Documentos fonte com hash de deduplicação e proveniência obrigatória
create table tess_kb.documents (
  id             uuid primary key default gen_random_uuid(),
  context_id     text not null references tess_kb.contexts(context_id) on delete cascade,
  client_id      text,                      -- obrigatório se espaco = 'clientes'; NULL caso contrário
  source_uri     text not null,             -- URL completa ou path absoluto
  content_sha256 text not null,
  title          text not null,
  metadata       jsonb not null default '{}'::jsonb,
  observed_at    timestamptz not null default now(),
  unique (context_id, source_uri, client_id)
);

-- 3. Chunks híbridos (busca vetorial + full-text em português)
create table tess_kb.chunks (
  id             uuid primary key default gen_random_uuid(),
  document_id    uuid not null references tess_kb.documents(id) on delete cascade,
  chunk_index    integer not null,
  content        text not null,
  fts            tsvector generated always as (to_tsvector('portuguese', content)) stored,
  embedding      vector(1536),
  tokens         integer,
  created_at     timestamptz not null default now()
);

create index idx_tess_kb_chunks_fts on tess_kb.chunks using gin (fts);
create index idx_tess_kb_docs_scope on tess_kb.documents (context_id, client_id);
```

---

## 4. Contrato MCP `tess-kb` (Uso Opcional & Carregamento Dinâmico)

O servidor `tess-kb-mcp` roda em dois modos usando o mesmo código:
1. **Remoto (Coolify):** `https://tess-kb-mcp.senamfo.com.br/mcp` (Streamable HTTP, protegido por `tess-sso-auth` / Bearer token em `~/.env.global`).
2. **Local DEV (stdio):** para Claude Code, Codex, Cursor, OpenCode e Antigravity no macOS, lendo Supabase + índice local de `~/Projects/adapta_plataforma`.

| Tool MCP | Papel | Carga de Contexto |
|---|---|---|
| `kb_list_contexts()` | Lista os `context_id` disponíveis, espaço, área e data da última atualização | **Mínima (~600 tokens)** — única chamada automática permitida |
| `kb_load_context(context_id, query?, client_id?, max_tokens=2500)` | Carrega dinamicamente somente os trechos relevantes de um contexto opt-in | **Sob demanda** — retorna texto + `source_uri` + `observed_at` |
| `kb_search(query, contexts[], espaco?, client_id?, top_k=6)` | Busca híbrida (`pgvector` + `tsvector` PT-BR) filtrada por espaço/cliente | **Sob demanda** |
| `kb_nibo_snapshot(client_id, competencia, visao)` | Consulta estruturada (read-only) de dados Nibo já ingeridos em `tess_kb` ou via n8n webhook | **Sob demanda + isolamento `client_id`** |
| `kb_dev_resolve(manifest_or_path)` | Lê manifestos oficiais de `~/Projects/adapta_plataforma` (`AREAS.yaml`, `PORTFOLIO.yaml`, `INTEGRACOES.yaml`) | **Sob demanda (espaço `desenvolvimento`)** |
| `kb_ops_health(targets[])` | Consulta status resumido de Coolify, n8n e Supabase (somente leitura) | **Sob demanda (TTL 5 min)** |
| `kb_sync_trigger(context_id)` | Dispara webhook de reindexação no n8n (`https://n8n.senamfo.com.br/webhook/tess-kb-sync`) | **Ação explícita do operador** |

---

## 5. Remapeamento Taxonômico Coerente das 34 Skills (`sistema-de-donos` → Grupo TESS)

**Regra taxonômica adotada:**
- **Plugin / Marketplace:** `sistema-de-donos` → **`grupo-tess`** (`plugins/grupo-tess/skills/`).
- **Referência compartilhada:** `compartilhado/guia-de-voz-manual-de-donos.md` → **`compartilhado/guia-de-voz-grupo-tess.md`**.
- **Padrão de ID das skills:** `tess-<prefixo_area_minusculo>-<slug_funcao>` alinhado 1:1 às áreas reais de [`AREAS.yaml`](file:///Users/luiz.sena88/Projects/adapta_plataforma/glob_00_tess/manifests/AREAS.yaml) (`com`, `cs`, `ctb`, `fis`, `dp`, `bpo`, `soc`, `edu`, `qld`, `tec`, `ges`, `mkt`, `fin`).
- **Contextos dinâmicos opcionais:** cada skill declara no frontmatter `optional_contexts: [...]` — só carrega via `tess-kb` quando o usuário ou o caso exigir.

| # | ID Atual (`sistema-de-donos/skills/`) | Novo ID Canônico (Grupo TESS) | Área Oficial (`AREAS.yaml`) | Contextos Dinâmicos Opcionais (`tess-kb`) |
|---|---|---|---|---|
| 1 | `boas-vindas` | `tess-ges-boas-vindas` | `gestao_indicadores` (`GES`) | `ctx:central_portal` |
| 2 | `head-de-ia-de-donos` | `tess-tec-estrategia-ia` | `tecnologia_dados` (`TEC`) | `ctx:dev_adapta`, `ctx:ops_infra` |
| 3 | `expert-servicos-ia-manualdedonos` | `tess-tec-servicos-ia` | `tecnologia_dados` (`TEC`) | `ctx:institucional_publico`, `ctx:dev_adapta` |
| 4 | `engenheiro-prompt-manualdedonos` | `tess-tec-engenheiro-prompt` | `tecnologia_dados` (`TEC`) | `ctx:dev_adapta` |
| 5 | `negocio-eficiente-ia-manual` | `tess-tec-eficiencia-ia` | `tecnologia_dados` (`TEC`) | `ctx:dev_adapta`, `ctx:ops_infra` |
| 6 | `construtor-ia-manual` | `tess-tec-construtor-ia` | `tecnologia_dados` (`TEC`) | `ctx:dev_adapta`, `ctx:ops_infra` |
| 7 | `expert-modelo-negocio-manual-de-donos` | `tess-ges-modelo-negocio` | `gestao_indicadores` (`GES`) | `ctx:institucional_publico`, `ctx:central_portal` |
| 8 | `consultor-assinatura-manualdedonos` | `tess-ges-modelo-assinatura` | `gestao_indicadores` (`GES`) | `ctx:institucional_publico` |
| 9 | `radar-de-concorrentes-donos` | `tess-com-radar-concorrentes` | `comercial` (`COM`) | `ctx:institucional_publico`, `ctx:canais_sociais` |
| 10 | `raio-x-do-site-donos` | `tess-mkt-raio-x-site` | `marketing` (`MKT`) | `ctx:institucional_publico` |
| 11 | `gerador-plano-receita` | `tess-com-plano-receita` | `comercial` (`COM`) | `ctx:sistemas_nibo`, `ctx:central_portal` |
| 12 | `consultor-calendario-comercial` | `tess-com-calendario-comercial` | `comercial` (`COM`) | `ctx:institucional_publico`, `ctx:canais_sociais` |
| 13 | `mecanismos-de-aquisicao-donos` | `tess-com-mecanismos-aquisicao` | `comercial` (`COM`) | `ctx:institucional_publico`, `ctx:canais_sociais` |
| 14 | `criador-agente-vendas-manualdedonos` | `tess-com-agente-vendas-whatsapp` | `comercial` (`COM`) | `ctx:institucional_publico`, `ctx:canais_sociais` |
| 15 | `diretor-comercial-manualdedonos` | `tess-com-diretor-comercial` | `comercial` (`COM`) | `ctx:institucional_publico`, `ctx:central_portal` |
| 16 | `consultora-engenharia-marketing` | `tess-mkt-engenharia-marketing` | `marketing` (`MKT`) | `ctx:institucional_publico` *(ex.: simuladores Holding/Médica)* |
| 17 | `construtora-ferramenta-marketing` | `tess-mkt-construtora-ferramentas` | `marketing` (`MKT`) | `ctx:institucional_publico`, `ctx:dev_adapta` |
| 18 | `ia-education-marketing-manual` | `tess-edu-education-marketing` | `educacao_pessoas` (`EDU`) | `ctx:institucional_publico` *(TESS Class / Cursos Online)* |
| 19 | `videos-virais-manualdedonos` | `tess-mkt-videos-curtos` | `marketing` (`MKT`) | `ctx:canais_sociais` *(Instagram/YouTube)* |
| 20 | `motion-video` | `tess-mkt-motion-video` | `marketing` (`MKT`) | `ctx:canais_sociais`, `ctx:dev_adapta` |
| 21 | `maquina-de-carrosseis` | `tess-mkt-carrosseis` | `marketing` (`MKT`) | `ctx:institucional_publico`, `ctx:canais_sociais` |
| 22 | `configurar-maquina` | `tess-mkt-carrosseis-config` | `marketing` (`MKT`) | `ctx:canais_sociais` |
| 23 | `buscar-temas` | `tess-mkt-carrosseis-temas` | `marketing` (`MKT`) | `ctx:institucional_publico` *(TESS News)* |
| 24 | `criar-hooks` | `tess-mkt-carrosseis-ganchos` | `marketing` (`MKT`) | `ctx:canais_sociais` |
| 25 | `storyteller-carrossel` | `tess-mkt-carrosseis-roteiro` | `marketing` (`MKT`) | `ctx:institucional_publico`, `ctx:canais_sociais` |
| 26 | `consultora-experiencia-manualdedonos` | `tess-cs-experiencia-cliente` | `relacionamento_cs` (`CS`) | `ctx:sistemas_erp_contabil`, `ctx:central_portal` |
| 27 | `consultor-processos-chave` | `tess-qld-processos-chave` | `qualidade_compliance` (`QLD`) | `ctx:dev_adapta` (`PROCESSOS.yaml`), `ctx:sistemas_erp_contabil` |
| 28 | `agente-qualidade-manualdedonos` | `tess-qld-agente-qualidade` | `qualidade_compliance` (`QLD`) | `ctx:dev_adapta`, `ctx:central_portal` |
| 29 | `consultor-reforma-tributaria-manual` | `tess-fis-reforma-tributaria` | `fiscal_tributario` (`FIS`) | `ctx:institucional_publico`, `ctx:sistemas_erp_contabil` |
| 30 | `diretor-financeiro-manualdedonos` | `tess-bpo-diretor-financeiro` | `bpo_financeiro` (`BPO`) | `ctx:sistemas_nibo`, `ctx:central_portal` |
| 31 | `dre-de-donos` | `tess-bpo-dre-gerencial` | `bpo_financeiro` (`BPO`) | `ctx:sistemas_nibo` |
| 32 | `diretora-de-gente-manualdedonos` | `tess-dp-gestao-pessoas` | `departamento_pessoal` (`DP`) | `ctx:sistemas_erp_contabil`, `ctx:central_portal` |
| 33 | `consultora-fim-escala-6x1` | `tess-dp-transicao-escala-6x1` | `departamento_pessoal` (`DP`) | `ctx:sistemas_erp_contabil` |
| 34 | `consultor-modelo-de-gestao-manualdedonos` | `tess-ges-modelo-gestao` | `gestao_indicadores` (`GES`) | `ctx:central_portal`, `ctx:dev_adapta` |

> [!NOTE]
> **Reaproveitamento sem duplicação:** `glob_00_sistema_ia_tess` já é o marketplace privado oficial em `~/Projects/adapta_plataforma`. Após a sanitização taxonômica em `kb_features`, as skills promovidas devem ser sincronizadas para `glob_00_sistema_ia_tess` (e publicadas em `senal88/grupo-tess` conforme o escopo escolhido), evitando dois catálogos divergentes.

---

## 6. Plano de Execução por Ondas e Critérios de Aceite

### Onda 1 — Taxonomia & Sanitização das 34 Skills (`kb_features`)
1. Renomear `plugins/sistema-de-donos/` → `plugins/grupo-tess/`, atualizar `.claude-plugin/marketplace.json` e `plugin.json`.
2. Criar `compartilhado/guia-de-voz-grupo-tess.md` (sanitizado para tom institucional/consultivo Grupo TESS).
3. Renomear as 34 pastas de skills, atualizar `name`/`description` + campo `optional_contexts` em cada `SKILL.md` e regenerar `catalogo.json` + `site/catalogo.js` + `README.md`.
4. **Aceite Onda 1:** `grep` com 0 ocorrências de `manualdedonos` / `sistema-de-donos` em todo `kb_features/` + `site/` carregando as 34 skills agrupadas pelas áreas oficiais de `AREAS.yaml`.

### Onda 2 — Schema `tess_kb` no Supabase + Ingestão Inicial via n8n
1. Aplicar DDL do schema `tess_kb` em `https://supabase.senamfo.com.br` (com RLS por `espaco`/`client_id`).
2. Criar 3 workflows n8n em `https://n8n.senamfo.com.br`:
   - `wf_kb_sync_tess_web`: indexa todas as URLs de `tessdigital.com.br` + `presenca_publica.yaml`.
   - `wf_kb_sync_nibo`: ingere extrações Nibo (`skydive/TESS_Nibo_*` e/ou API Nibo) segregadas por `client_id`.
   - `wf_kb_sync_dev_manifests`: sincroniza `AREAS.yaml`, `PORTFOLIO.yaml`, `INTEGRACOES.yaml`, `PROCESSOS.yaml`.
3. **Aceite Onda 2:** `select context_id, count(*) from tess_kb.documents group by 1` retornando os contextos populados com hashes SHA-256 e `observed_at`.

### Onda 3 — Servidor `tess-kb-mcp` (Local stdio + Remoto Coolify)
1. Implementar servidor MCP enxuto (Node/TypeScript ou Python FastMCP) expondo as 7 tools da Seção 4.
2. Publicar container no Coolify (`https://coolify.senamfo.com.br`) com rota `https://tess-kb-mcp.senamfo.com.br/mcp` + auth via `~/.env.global`.
3. Registrar o MCP em modo opt-in nos clientes DEV (`glob_00_adapta_plataforma`, `glob_00_rea`) e no portal `https://tess.senamfo.com.br`.
4. **Aceite Onda 3:** `kb_list_contexts()` retorna `< 1 KB`; `kb_load_context("ctx:institucional_publico", "holding patrimonial")` devolve trecho exato com URL `https://tessdigital.com.br/simulador-holding-patrimonial/`; `kb_nibo_snapshot` bloqueia consulta sem `client_id`.

### Onda 4 — Integração Gestta / ONVIO (Leitura) & Governança Contínua
1. Conectar leitura governada de Gestta e ONVIO via n8n (sempre `read-only`, credenciais fora do Git).
2. Integrar verificação de saúde no `make -C glob_00_tess validate` e atualizar `PORTFOLIO.yaml` + `INTEGRACOES.yaml`.

---

## 7. Revisão V01 (2026-12-23) — Correções e Regras Inegociáveis Incorporadas

Incorporado a partir da Revisão Integrada V01 (Codex) e do parecer técnico da auditoria do sistema vivo (Claude Code):

1. **Skills (`plugins/grupo-tess/skills/`) — Integridade e Contagens 34 / 33 / 29:**
   - Corrigir referências de path quebradas (`references/artefato.md` via `compartilhado/artefato.md` nas 4 sub-skills de `tess-mkt-carrosseis-*`; `assets/web/` em `tess-mkt-motion-video`) e atualizar referências cruzadas de IDs legados citados no corpo dos `SKILL.md` para os novos IDs `tess-*` (preservando prosa comum).
   - Explicitar em `README.md` e `catalogo.json`: `34` pastas = `33` skills no catálogo + `1` skill gerada `tess-ges-boas-vindas`; `29` na vitrine = `33` − `4` sub-skills internas (`vitrine: false`).
   - Adicionar **T8 (`zero_broken_skill_refs`)** em `scripts/validar_tudo.py`.
2. **MCP `tess-kb-mcp` (`mcp_kb/server.mjs`) — `kb_search` e Auth Fail-Closed:**
   - Implementar a tool **`kb_search(query, contexts[], espaco?, area_id?, client_id?, top_k=6, max_chars=4000)`** com busca FTS PT-BR + filtros e limites rígidos.
   - Modo `--http` **fail-closed**: recusar subir (`exit 1`) sem `TESS_KB_MCP_TOKEN` definido; exigir Bearer token + escopo de identidade (`area_id` / `papel`).
3. **Supabase `tess_kb` — Dois Ajustes Obrigatórios de Governança:**
   - **Proibido maquiar datas:** nunca atualizar `observed_at` apenas para remover status "vencido"; a data só muda como consequência de revisão ou re-sincronização real do conteúdo.
   - **Migration oficial + Vetores:** aplicar RLS diferenciada por `area_id` e `papel` (mantendo isolamento `client_id is null` para leitura não-cliente) exclusivamente pela ferramenta oficial **`supabase_self_hosted_agent_ops.py migrate`** (nunca SQL ad-hoc), aproveitando a mesma trilha para gerar e persistir os **vetores `vector(1536)` dos 24 chunks** existentes (`text-embedding-3-small`, readback `count(embedding) = 24`).
4. **Produtos — SSOT Único em `tess_fabrica.produto`:**
   - Preservar e popular a tabela já existente **`tess_fabrica.produto`** (com documento, evidência, portões e oportunidade — atualmente 0 linhas). **Descartada** qualquer proposta de criar schema paralelo `tess_produtos`.
5. **Governança da Marca (`brand/tess.json`):**
   - O dono único (SSOT) da marca é `~/Projects/templates/glob_00_templates/_core/tokens/tess.json`. A pasta `brand/` em `senal88/grupo-tess` é cópia derivada somente-leitura, auditada contra drift por SHA-256 em `validar_tudo.py` (T1).
6. **Regra de Commit em `senal88/grupo-tess`:**
   - Novo commit limpo por cima de `a8c9c00` em `main`, sem reescrever histórico e **sem assinatura de IA**.
