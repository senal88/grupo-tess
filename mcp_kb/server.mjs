#!/usr/bin/env node
/**
 * tess-kb-mcp — Servidor MCP leve (stdio + HTTP) para Base de Conhecimento e Contextos Dinâmicos Opcionais do Grupo TESS.
 * Zero dependências externas obrigatórias: usa JSON-RPC 2.0 sobre stdio (padrão MCP) ou HTTP (--http --port 8787).
 */
import { readFileSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const MANIFEST = JSON.parse(readFileSync(join(HERE, "sources_manifest.json"), "utf8"));
const DEV_ROOT = process.env.TESS_DEV_ROOT || MANIFEST.backend.dev_root;

const ALLOWED_DEV_MANIFESTS = {
  "AREAS.yaml": "glob_00_tess/manifests/AREAS.yaml",
  "PORTFOLIO.yaml": "glob_00_tess/manifests/PORTFOLIO.yaml",
  "INTEGRACOES.yaml": "glob_00_tess/manifests/INTEGRACOES.yaml",
  "PROCESSOS.yaml": "glob_00_tess/manifests/PROCESSOS.yaml",
  "presenca_publica.yaml": "glob_00_tess/manifests/presenca_publica.yaml",
  "tess_integracoes_hub.yaml": "glob_00_tess/manifests/tess_integracoes_hub.yaml",
};

const TOOLS = [
  {
    name: "kb_list_contexts",
    description: "Lista os contextos dinâmicos opcionais disponíveis na KB do Grupo TESS (resposta ultraleve).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "kb_load_context",
    description: "Carrega sob demanda metadados/fontes ou trechos de um context_id específico (opt-in).",
    inputSchema: {
      type: "object",
      properties: {
        context_id: { type: "string" },
        query: { type: "string" },
        client_id: { type: "string" },
        max_chars: { type: "number" },
      },
      required: ["context_id"],
    },
  },
  {
    name: "kb_nibo_snapshot",
    description: "Consulta snapshot financeiro Nibo (read-only) exigindo isolamento estrito por client_id.",
    inputSchema: {
      type: "object",
      properties: {
        client_id: { type: "string" },
        competencia: { type: "string" },
      },
      required: ["client_id"],
    },
  },
  {
    name: "kb_dev_resolve",
    description: "Lê um manifesto oficial autorizado em ~/Projects/adapta_plataforma (AREAS.yaml, PORTFOLIO.yaml, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        manifest: { type: "string", enum: Object.keys(ALLOWED_DEV_MANIFESTS) },
        max_chars: { type: "number" },
      },
      required: ["manifest"],
    },
  },
  {
    name: "kb_ops_health",
    description: "Retorna endpoints configurados e estado de variáveis para Coolify, n8n e Supabase (sem expor segredos).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "kb_sync_trigger",
    description: "Dispara webhook de sincronização no n8n para um context_id quando TESS_KB_SYNC_WEBHOOK estiver definido.",
    inputSchema: {
      type: "object",
      properties: { context_id: { type: "string" } },
      required: ["context_id"],
    },
  },
];

async function querySupabaseChunks(contextId, query, clientId) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const params = new URLSearchParams({ select: "id,title,source_uri,observed_at", context_id: `eq.${contextId}`, limit: "8" });
  if (clientId) params.set("client_id", `eq.${clientId}`);
  const resp = await fetch(`${url.replace(/\/$/, "")}/rest/v1/documents?${params}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Accept-Profile": "tess_kb" },
  });
  if (!resp.ok) return { error: `supabase HTTP ${resp.status}` };
  return await resp.json();
}

async function callTool(name, args = {}) {
  if (name === "kb_list_contexts") {
    return {
      schema: MANIFEST.schema,
      contexts: MANIFEST.contexts.map((c) => ({
        context_id: c.context_id,
        espaco: c.espaco,
        area_id: c.area_id,
        requires_client_id: Boolean(c.requires_client_id),
        sources_count: c.sources.length,
      })),
    };
  }

  if (name === "kb_load_context") {
    const ctx = MANIFEST.contexts.find((c) => c.context_id === args.context_id);
    if (!ctx) throw new Error(`Contexto desconhecido: ${args.context_id}`);
    if (ctx.requires_client_id && !args.client_id) {
      throw new Error(`Contexto ${ctx.context_id} exige client_id explícito (isolamento de clientes).`);
    }
    const dbDocs = await querySupabaseChunks(ctx.context_id, args.query, args.client_id);
    return {
      context_id: ctx.context_id,
      espaco: ctx.espaco,
      area_id: ctx.area_id,
      client_id: args.client_id || null,
      sources: ctx.sources,
      supabase_documents: dbDocs ?? "offline_or_env_unset",
    };
  }

  if (name === "kb_nibo_snapshot") {
    if (!args.client_id || !String(args.client_id).trim()) {
      throw new Error("Bloqueado: kb_nibo_snapshot exige client_id explícito.");
    }
    const dbDocs = await querySupabaseChunks("ctx:sistemas_nibo", args.competencia || "", args.client_id);
    return {
      client_id: args.client_id,
      competencia: args.competencia || "latest",
      source: dbDocs ? "supabase:tess_kb" : "pending_n8n_sync",
      records: dbDocs || [],
    };
  }

  if (name === "kb_dev_resolve") {
    const rel = ALLOWED_DEV_MANIFESTS[args.manifest];
    if (!rel) throw new Error(`Manifesto não autorizado: ${args.manifest}`);
    const fullPath = resolve(DEV_ROOT, rel);
    if (!existsSync(fullPath)) throw new Error(`Arquivo ausente: ${fullPath}`);
    const limit = Math.min(Number(args.max_chars || 8000), 20000);
    const content = readFileSync(fullPath, "utf8");
    return {
      manifest: args.manifest,
      path: fullPath,
      truncated: content.length > limit,
      content: content.slice(0, limit),
    };
  }

  if (name === "kb_ops_health") {
    return {
      coolify_url: MANIFEST.backend.coolify_url,
      n8n_url: MANIFEST.backend.n8n_url,
      supabase_url: process.env.SUPABASE_URL || "https://supabase.senamfo.com.br",
      supabase_schema: MANIFEST.backend.supabase_schema,
      env_configured: {
        SUPABASE_URL: Boolean(process.env.SUPABASE_URL),
        SUPABASE_KEY: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY),
        TESS_KB_SYNC_WEBHOOK: Boolean(process.env.TESS_KB_SYNC_WEBHOOK),
      },
    };
  }

  if (name === "kb_sync_trigger") {
    const ctx = MANIFEST.contexts.find((c) => c.context_id === args.context_id);
    if (!ctx) throw new Error(`Contexto desconhecido: ${args.context_id}`);
    const webhook = process.env.TESS_KB_SYNC_WEBHOOK;
    if (!webhook) {
      return { status: "DRY_RUN", reason: "TESS_KB_SYNC_WEBHOOK não configurado", context_id: ctx.context_id };
    }
    const resp = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ context_id: ctx.context_id, sources: ctx.sources }),
    });
    return { status: resp.ok ? "TRIGGERED" : "ERROR", http_status: resp.status, context_id: ctx.context_id };
  }

  throw new Error(`Tool desconhecida: ${name}`);
}

async function handleRpc(msg) {
  const { id, method, params } = msg;
  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "tess-kb-mcp", version: "1.0.0" },
      },
    };
  }
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  }
  if (method === "tools/call") {
    try {
      const data = await callTool(params?.name, params?.arguments || {});
      return {
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] },
      };
    } catch (err) {
      return {
        jsonrpc: "2.0",
        id,
        result: { isError: true, content: [{ type: "text", text: String(err.message || err) }] },
      };
    }
  }
  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}

if (process.argv.includes("--http")) {
  const portIdx = process.argv.indexOf("--port");
  const port = Number(portIdx >= 0 ? process.argv[portIdx + 1] : process.env.PORT || 8787);
  createServer((req, res) => {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ status: "ok", server: "tess-kb-mcp", contexts: MANIFEST.contexts.length }));
    }
    if (req.method === "POST" && req.url === "/mcp") {
      const token = process.env.TESS_KB_MCP_TOKEN;
      if (token && req.headers.authorization !== `Bearer ${token}`) {
        res.writeHead(401, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "unauthorized" }));
      }
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", async () => {
        try {
          const reply = await handleRpc(JSON.parse(body));
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(reply ? JSON.stringify(reply) : "");
        } catch (err) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: String(err.message || err) }));
        }
      });
      return;
    }
    res.writeHead(404);
    res.end();
  }).listen(port, () => console.error(`tess-kb-mcp HTTP listening on :${port}`));
} else {
  let buffer = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", async (chunk) => {
    buffer += chunk;
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const reply = await handleRpc(JSON.parse(line));
        if (reply) process.stdout.write(JSON.stringify(reply) + "\n");
      } catch (err) {
        process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: String(err) } }) + "\n");
      }
    }
  });
}
