#!/usr/bin/env node
/**
 * tess-kb-mcp — Servidor MCP leve (stdio + HTTP) para Base de Conhecimento e Contextos Dinâmicos Opcionais do Grupo TESS.
 * Zero dependências externas obrigatórias: usa JSON-RPC 2.0 sobre stdio (padrão MCP) ou HTTP (--http --port 8787, fail-closed).
 */
import { readFileSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const MANIFEST = JSON.parse(readFileSync(join(HERE, "sources_manifest.json"), "utf8"));
const DEV_ROOT = process.env.TESS_DEV_ROOT || MANIFEST.backend.dev_root;
const ELEVATED_ROLES = new Set(["admin", "diretoria", "gestao"]);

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
    name: "kb_search",
    description: "Busca PT-BR (FTS) na KB do Grupo TESS com filtros por contexts/espaco/area_id/client_id e limites rígidos de retorno.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        contexts: { type: "array", items: { type: "string" } },
        espaco: { type: "string", enum: ["clientes", "sistemas_tess", "desenvolvimento", "equipe"] },
        area_id: { type: "string" },
        client_id: { type: "string" },
        top_k: { type: "number" },
        max_chars: { type: "number" },
      },
      required: ["query"],
    },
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

function checkAreaScope(ctx, reqCtx = {}) {
  const role = String(reqCtx.role || "").toLowerCase();
  const callerArea = reqCtx.area_id ? String(reqCtx.area_id) : "";
  if (!callerArea || ELEVATED_ROLES.has(role)) return true;
  return ctx.espaco === "equipe" || ctx.area_id === callerArea;
}

async function querySupabaseDocs(contextId, clientId) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const params = new URLSearchParams({
    select: "id,title,source_uri,observed_at",
    context_id: `eq.${contextId}`,
    limit: "8",
  });
  if (clientId) {
    params.set("client_id", `eq.${clientId}`);
  } else {
    params.set("client_id", "is.null");
  }
  const resp = await fetch(`${url.replace(/\/$/, "")}/rest/v1/documents?${params}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Accept-Profile": "tess_kb" },
  });
  if (!resp.ok) return { error: `supabase HTTP ${resp.status}` };
  return await resp.json();
}

async function searchSupabaseChunks({ query, allowedContextIds, clientId, topK, maxChars }) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const params = new URLSearchParams({
    select: "id,chunk_index,content,documents!inner(id,context_id,client_id,title,source_uri,observed_at)",
    fts: `plfts(portuguese).${query}`,
    limit: String(topK),
  });
  if (allowedContextIds.length > 0) {
    params.set("documents.context_id", `in.(${allowedContextIds.join(",")})`);
  }
  if (clientId) {
    params.set("documents.client_id", `eq.${clientId}`);
  } else {
    params.set("documents.client_id", "is.null");
  }
  const resp = await fetch(`${url.replace(/\/$/, "")}/rest/v1/chunks?${params}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Accept-Profile": "tess_kb" },
  });
  if (!resp.ok) return { error: `supabase HTTP ${resp.status}` };
  const rows = await resp.json();
  let used = 0;
  const hits = [];
  for (const row of rows) {
    const content = String(row.content || "");
    const remaining = maxChars - used;
    if (remaining <= 0) break;
    const snippet = content.slice(0, remaining);
    used += snippet.length;
    hits.push({
      chunk_id: row.id,
      chunk_index: row.chunk_index,
      context_id: row.documents?.context_id,
      title: row.documents?.title,
      source_uri: row.documents?.source_uri,
      observed_at: row.documents?.observed_at,
      snippet,
    });
  }
  return { source: "supabase:tess_kb", total_hits: hits.length, hits };
}

function searchOfflineManifest({ query, allowedContexts, topK, maxChars }) {
  const terms = String(query).toLowerCase().split(/\s+/).filter((t) => t.length >= 2);
  let used = 0;
  const hits = [];
  for (const ctx of allowedContexts) {
    for (const src of ctx.sources || []) {
      const hay = `${ctx.context_id} ${ctx.area_id} ${src.title || ""} ${src.uri || ""}`.toLowerCase();
      const score = terms.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
      if (score > 0 || terms.length === 0) {
        const snippet = `${src.title || src.uri} (${src.uri})`.slice(0, Math.max(0, maxChars - used));
        if (!snippet) break;
        used += snippet.length;
        hits.push({
          context_id: ctx.context_id,
          espaco: ctx.espaco,
          area_id: ctx.area_id,
          title: src.title || ctx.context_id,
          source_uri: src.uri,
          score,
          snippet,
        });
      }
      if (hits.length >= topK) break;
    }
    if (hits.length >= topK) break;
  }
  hits.sort((a, b) => b.score - a.score);
  return { source: "offline_manifest_fallback", total_hits: hits.length, hits: hits.slice(0, topK) };
}

async function callTool(name, args = {}, reqCtx = {}) {
  if (name === "kb_list_contexts") {
    const visible = MANIFEST.contexts.filter((c) => checkAreaScope(c, reqCtx));
    return {
      schema: MANIFEST.schema,
      contexts: visible.map((c) => ({
        context_id: c.context_id,
        espaco: c.espaco,
        area_id: c.area_id,
        requires_client_id: Boolean(c.requires_client_id),
        sources_count: c.sources.length,
      })),
    };
  }

  if (name === "kb_search") {
    const query = String(args.query || "").trim();
    if (!query) throw new Error("Bloqueado: kb_search exige query não vazia.");
    const topK = Math.max(1, Math.min(Number(args.top_k || 6), 20));
    const maxChars = Math.max(200, Math.min(Number(args.max_chars || 4000), 12000));
    const reqContexts = Array.isArray(args.contexts) ? args.contexts : [];
    const clientId = args.client_id ? String(args.client_id).trim() : "";

    const requestsClientSpace =
      args.espaco === "clientes" ||
      reqContexts.some((cid) => {
        const c = MANIFEST.contexts.find((x) => x.context_id === cid);
        return c && c.requires_client_id;
      });
    if (requestsClientSpace && !clientId) {
      throw new Error("Bloqueado: busca em espaço de clientes (ou ctx:sistemas_nibo) exige client_id explícito.");
    }

    let allowed = MANIFEST.contexts.filter((c) => checkAreaScope(c, reqCtx));
    if (reqContexts.length > 0) {
      allowed = allowed.filter((c) => reqContexts.includes(c.context_id));
    }
    if (args.espaco) {
      allowed = allowed.filter((c) => c.espaco === args.espaco);
    }
    if (args.area_id) {
      allowed = allowed.filter((c) => c.area_id === args.area_id);
    }
    if (!clientId) {
      allowed = allowed.filter((c) => !c.requires_client_id);
    }
    if (allowed.length === 0) {
      return { query, top_k: topK, max_chars: maxChars, source: "filtered_empty", total_hits: 0, hits: [] };
    }

    const dbRes = await searchSupabaseChunks({
      query,
      allowedContextIds: allowed.map((c) => c.context_id),
      clientId: clientId || null,
      topK,
      maxChars,
    });
    const result = dbRes && !dbRes.error ? dbRes : searchOfflineManifest({ query, allowedContexts: allowed, topK, maxChars });
    return {
      query,
      top_k: topK,
      max_chars: maxChars,
      client_id: clientId || null,
      scoped_contexts: allowed.map((c) => c.context_id),
      ...result,
    };
  }

  if (name === "kb_load_context") {
    const ctx = MANIFEST.contexts.find((c) => c.context_id === args.context_id);
    if (!ctx) throw new Error(`Contexto desconhecido: ${args.context_id}`);
    if (!checkAreaScope(ctx, reqCtx)) {
      throw new Error(`Acesso negado ao contexto ${ctx.context_id} para área '${reqCtx.area_id || ""}'.`);
    }
    if (ctx.requires_client_id && !args.client_id) {
      throw new Error(`Contexto ${ctx.context_id} exige client_id explícito (isolamento de clientes).`);
    }
    const dbDocs = await querySupabaseDocs(ctx.context_id, args.client_id);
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
    const dbDocs = await querySupabaseDocs("ctx:sistemas_nibo", args.client_id);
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
        TESS_KB_MCP_TOKEN: Boolean((process.env.TESS_KB_MCP_TOKEN || "").trim()),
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

async function handleRpc(msg, reqCtx = {}) {
  const { id, method, params } = msg;
  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "tess-kb-mcp", version: "1.1.0" },
      },
    };
  }
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  }
  if (method === "tools/call") {
    try {
      const data = await callTool(params?.name, params?.arguments || {}, reqCtx);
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
  const token = (process.env.TESS_KB_MCP_TOKEN || "").trim();
  if (!token) {
    console.error("ERRO FATAL (fail-closed): TESS_KB_MCP_TOKEN é obrigatório em modo --http.");
    process.exit(1);
  }
  const portIdx = process.argv.indexOf("--port");
  const port = Number(portIdx >= 0 ? process.argv[portIdx + 1] : process.env.PORT || 8787);
  createServer((req, res) => {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ status: "ok", server: "tess-kb-mcp", version: "1.1.0", contexts: MANIFEST.contexts.length }));
    }
    if (req.method === "POST" && req.url === "/mcp") {
      if (req.headers.authorization !== `Bearer ${token}`) {
        res.writeHead(401, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "unauthorized" }));
      }
      const reqCtx = {
        area_id: typeof req.headers["x-tess-area"] === "string" ? req.headers["x-tess-area"].trim() : "",
        role: typeof req.headers["x-tess-role"] === "string" ? req.headers["x-tess-role"].trim() : "",
      };
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", async () => {
        try {
          const reply = await handleRpc(JSON.parse(body), reqCtx);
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
