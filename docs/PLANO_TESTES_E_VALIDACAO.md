# Plano de Testes e Comprovação de Validade — Grupo TESS

Documento executável de validação do repositório `https://github.com/senal88/grupo-tess.git`, cobrindo **Design System**, **34 Skills Taxonômicas**, **Site Vitrine**, **Servidor MCP `tess-kb-mcp`** e **Gates de Produção (Supabase, n8n, Coolify)**.

- **Planejamento arquitetural completo:** [`PLANO_KB_MCP_E_TAXONOMIA.md`](PLANO_KB_MCP_E_TAXONOMIA.md)
- **Executor automatizado local:** `python3 scripts/validar_tudo.py`
- **Recibo da última execução:** [`VALIDACAO_RESULTADO.json`](VALIDACAO_RESULTADO.json)

---

## 1. Matriz de Testes Automatizados (Camada Local — `scripts/validar_tudo.py`)

| ID | Camada | O que comprova | Critério de Aceite (PASS) |
|---|---|---|---|
| **T1** | **Integridade do Brand Kit** | Todos os arquivos de `brand/` conferem 100% com os hashes SHA-256 de `brand/PROVENANCE.json` | `55/55` hashes idênticos, `0` ausentes, `0` adulterados |
| **T2** | **Integridade de Manifestos JSON** | Parse estrito de `catalogo.json`, `.claude-plugin/marketplace.json`, `plugins/grupo-tess/.claude-plugin/plugin.json`, `mcp_kb/sources_manifest.json`, `brand/tess.json` e `brand/PROVENANCE.json` | Todos os JSONs válidos e sem campos obrigatórios vazios |
| **T3** | **Catálogo & 34 Skills (`gerar.py`)** | Consistência 1:1 entre `catalogo.json` (33 skills) + `tess-ges-boas-vindas` e `plugins/grupo-tess/skills/`; todas as áreas pertencem a `AREAS.yaml`; todas as skills possuem `name`, `area_id` e `optional_contexts` | `34/34` skills válidas e `scripts/gerar.py` exit `0` |
| **T4** | **Paridade de Qualidade (Original vs. Migrado)** | Comparação contra a cópia intacta `/Users/luiz.sena88/Projects/rea/2026-12-23_rea_design_tess/kb_features__backup_original` garantindo que nenhuma das 34 skills perdeu instruções/seções (proporção de tamanho `>= 90%` em cada `SKILL.md`) | `34/34` skills com paridade estrutural preservada |
| **T5** | **Auditoria Zero-Resíduo (Clean-Room)** | Varredura regex em `plugins/grupo-tess/`, `site/`, `catalogo.json`, `compartilhado/`, `.claude-plugin/`, `README.md` | `0` ocorrências de marca, URL, paleta (`#fe4435`, `#350d0e`) ou fontes legadas (`Oswald`, `Instrument Serif`, `Bricolage`) |
| **T6** | **Assets & Referências do Site** | Existência física de `./estilo.css`, `./app.js`, `./efeitos.js`, `./catalogo.js`, `./brand/*` (9 PNGs + `folha.png`), `./fonts/*` e `./img/{chip-tess.webp,menu-personalizacao.png,janela-marketplace.png}` + sintaxe JS (`node --check`) | `100%` dos assets existentes e `0` erros de sintaxe JS/MJS |
| **T7** | **Smoke Tests MCP `tess-kb-mcp` (stdio + fail-closed HTTP)** | `initialize`, `tools/list`, `kb_list_contexts` (`< 2 KB`, 7 contextos), `kb_search`, bloqueio obrigatório de `kb_nibo_snapshot` sem `client_id`, `kb_ops_health` e recusa (`exit != 0`) ao iniciar `--http` sem `TESS_KB_MCP_TOKEN` | `100%` dos checks RPC e fail-closed HTTP aprovados |
| **T8** | **Zero Links/IDs Quebrados nas 34 Skills** | Varredura de paths `references/`/`assets/`/`scripts/` e referências cruzadas de IDs legados nos `SKILL.md` + conferência da conta `34 pastas = 33 catálogo + 1 boas-vindas; 29 vitrine` | `0` referências quebradas e `0` IDs legados pendentes |

---

## 2. Matriz de Gates de Produção (Ondas 2, 3 e 4 — Pós-Aprovação de Deploy)

Estes testes comprovam `DEPLOYED` e `LIVE_VALIDATED` quando as Ondas 2–4 forem promovidas para produção:

| Gate | Alvo | Status | Comando / Evidência de Aceite |
|---|---|---|---|
| **G1 — Supabase `tess_kb`** | `https://supabase.senamfo.com.br` | **LIVE_VALIDATED (2026-12-23)** | `schema_tess_kb.sql` aplicado via `supabase_self_hosted_agent_ops.py`: `7` contextos em `tess_kb.contexts`, RLS `t` em `contexts`/`documents`/`chunks`, policies de isolamento de cliente criadas. |
| **G2 — Ingestão Inicial & FTS PT-BR** | `tess_kb.documents` + `tess_kb.chunks` | **PARCIAL LIVE_VALIDATED (2026-12-23)** | `sync_initial_kb.py` ingeriu `7` documentos / `24` chunks (`ctx:central_portal`, `ctx:dev_adapta`, `ctx:institucional_publico`, `ctx:canais_sociais`); busca `tsvector` PT-BR validada ao vivo (`holding patrimonial` / `openbot` = 5 hits). Pendente: workflows n8n para crawl completo web + Nibo por `client_id`. |
| **G3 — Coolify `tess-kb-mcp`** | `https://tess-kb-mcp.senamfo.com.br` | **IMPLEMENTED_LOCAL** | `mcp_kb/Dockerfile` + `server.mjs` prontos e validados em stdio (`T7 PASS`). Pendente: criar serviço no Coolify, expor schema `tess_kb` no PostgREST e validar `GET /health` + `POST /mcp` com Bearer token. |
| **G4 — Isolamento de Cliente (Nibo)** | `tess-kb-mcp` + Supabase RLS | **VALIDATED_LOCAL + RLS LIVE** | `kb_nibo_snapshot` sem `client_id` bloqueado em `T7`; policy `tess_kb_docs_auth_non_client_read` (`client_id is null`) aplicada ao vivo no Postgres. |
| **G5 — Qualidade Conversacional das Skills** | Claude / Codex / Cursor | **PARIDADE ESTRUTURAL PASS (`T4`)** | `33/33` skills com `min_size_ratio = 1.0` vs. backup original; revisão conversacional por área pronta para execução. |

---

## 3. Como Executar a Revisão Local Agora

```bash
cd /Users/luiz.sena88/Projects/rea/grupo-tess
python3 scripts/validar_tudo.py
```
