# `tess-kb-mcp` — Servidor MCP de KB & Contextos Dinâmicos Opcionais

## 1. Aplicar schema no Supabase self-hosted (`https://supabase.senamfo.com.br`)

Executar `schema_tess_kb.sql` no banco canônico (schema `tess_kb`, com `pgvector`, `tsvector` PT-BR e seed dos 7 contextos).

## 2. Uso local DEV (stdio — opt-in)

```json
{
  "mcpServers": {
    "tess-kb": {
      "command": "/opt/homebrew/bin/node",
      "args": ["/Users/luiz.sena88/Projects/rea/2026-12-23_rea_design_tess/kb_features/mcp_kb/server.mjs"]
    }
  }
}
```

## 3. Deploy remoto no Coolify (`https://coolify.senamfo.com.br`)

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
