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
| **T7** | **Smoke Tests MCP `tess-kb-mcp` (stdio)** | `initialize`, `tools/list`, `kb_list_contexts` (`< 2 KB`, 7 contextos), bloqueio obrigatório de `kb_nibo_snapshot` sem `client_id`, `kb_ops_health` sem vazar segredos e `kb_dev_resolve("AREAS.yaml")` quando o workspace DEV estiver presente | `6/6` chamadas RPC com comportamento esperado |

---

## 2. Matriz de Gates de Produção (Ondas 2, 3 e 4 — Pós-Aprovação de Deploy)

Estes testes comprovam `DEPLOYED` e `LIVE_VALIDATED` quando as Ondas 2–4 forem promovidas para produção:

| Gate | Alvo | Comando / Evidência de Aceite |
|---|---|---|
| **G1 — Supabase `tess_kb`** | `https://supabase.senamfo.com.br` | Aplicar `mcp_kb/schema_tess_kb.sql` e validar `select count(*) from tess_kb.contexts;` = `7` + RLS ativa (`relrowsecurity = true`). |
| **G2 — n8n Ingestão Web/DEV/Nibo** | `https://n8n.senamfo.com.br` | Executar workflows `wf_kb_sync_tess_web`, `wf_kb_sync_dev_manifests` e `wf_kb_sync_nibo` (com `client_id`); confirmar `documents` + `chunks` populados com `content_sha256` e `observed_at`. |
| **G3 — Coolify `tess-kb-mcp`** | `https://tess-kb-mcp.senamfo.com.br` | `GET /health` → `HTTP 200` com TLS válido; `POST /mcp` sem token → `HTTP 401`; `POST /mcp` com Bearer token → `kb_list_contexts` retorna `7` contextos. |
| **G4 — Isolamento de Cliente (Nibo)** | `tess-kb-mcp` + Supabase RLS | Chamada `kb_nibo_snapshot` sem `client_id` retorna erro explícito; consulta de `client_A` jamais retorna registros de `client_B`. |
| **G5 — Qualidade Conversacional das Skills** | Claude / Codex / Cursor | Testar 1 skill representativa por área (`tess-ges-boas-vindas`, `tess-bpo-dre-gerencial`, `tess-fis-reforma-tributaria`, `tess-com-plano-receita`, `tess-mkt-carrosseis`, `tess-tec-estrategia-ia`) comparando saída vs. backup original. |

---

## 3. Como Executar a Revisão Local Agora

```bash
cd /Users/luiz.sena88/Projects/rea/grupo-tess
python3 scripts/validar_tudo.py
```
