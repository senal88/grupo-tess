# `tess-kb-mcp` — Servidor MCP de KB & Contextos Dinâmicos Opcionais

## 1. Schema e Migrações no Supabase self-hosted (`https://supabase.senamfo.com.br`)

- Schema canônico: `schema_tess_kb.sql` (`tess_kb.contexts`, `tess_kb.documents`, `tess_kb.chunks` com `pgvector(1536)` e `tsvector` PT-BR).
- Migrações RLS formais versionadas em `mcp_kb/migrations/` e aplicadas exclusivamente via `supabase_self_hosted_agent_ops.py migrate` (nunca SQL ad-hoc).

## 2. Tools Disponíveis (7)

| Tool | Uso |
|---|---|
| `kb_list_contexts` | Lista os 7 contextos dinâmicos (resposta ultraleve; respeita escopo de área em HTTP) |
| `kb_search` | Busca PT-BR (`fts` / fallback manifesto) com filtros `contexts`, `espaco`, `area_id`, `client_id` e limites `top_k` (máx. 20) / `max_chars` (máx. 12000) |
| `kb_load_context` | Carrega fontes e documentos de um `context_id` sob demanda |
| `kb_nibo_snapshot` | Snapshot financeiro Nibo (read-only) exigindo `client_id` explícito |
| `kb_dev_resolve` | Lê manifesto autorizado em `~/Projects/adapta_plataforma/glob_00_tess/manifests/` |
| `kb_ops_health` | Estado resumido read-only de Coolify, n8n, Supabase e presença de envs |
| `kb_sync_trigger` | Dispara webhook de sincronização no n8n quando `TESS_KB_SYNC_WEBHOOK` estiver definido |

## 3. Segurança HTTP (Fail-Closed)

Em modo `--http`, o servidor **recusa iniciar (`exit 1`)** se `TESS_KB_MCP_TOKEN` estiver ausente ou vazio. Todas as chamadas `POST /mcp` exigem:

- `Authorization: Bearer <TESS_KB_MCP_TOKEN>`
- Opcionais de escopo: `x-tess-area` (ex.: `marketing`, `bpo_financeiro`) e `x-tess-role` (`admin`, `diretoria`, `gestao` ou papel operacional).

## 4. Uso local DEV (stdio — opt-in)

```json
{
  "mcpServers": {
    "tess-kb": {
      "command": "/opt/homebrew/bin/node",
      "args": ["/Users/luiz.sena88/Projects/rea/grupo-tess/mcp_kb/server.mjs"]
    }
  }
}
```

## 5. Deploy remoto no Coolify (`https://coolify.senamfo.com.br`)

- Build context: `mcp_kb/Dockerfile`
- Porta: `8787` · Healthcheck: `GET /health` · Endpoint MCP: `POST /mcp`
- Variáveis de ambiente (definidas via `~/.env.global` / Coolify, nunca no Git):

```text
PORT=8787
SUPABASE_URL=https://supabase.senamfo.com.br
SUPABASE_SERVICE_ROLE_KEY=
TESS_KB_MCP_TOKEN=
TESS_KB_SYNC_WEBHOOK=https://n8n.senamfo.com.br/webhook/tess-kb-sync
```
