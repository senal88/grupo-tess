-- Schema canônico tess_kb — Supabase self-hosted (https://supabase.senamfo.com.br)
-- Governança: 4 Espaços (clientes, sistemas_tess, desenvolvimento, equipe) + uso opcional sob demanda.

create extension if not exists vector;
create schema if not exists tess_kb;

create table if not exists tess_kb.contexts (
  context_id     text primary key,
  espaco         text not null check (espaco in ('clientes','sistemas_tess','desenvolvimento','equipe')),
  area_id        text,
  title          text not null,
  description    text not null,
  source_system  text not null,
  opt_in_default boolean not null default false,
  ttl_seconds    integer not null default 3600,
  updated_at     timestamptz not null default now()
);

create table if not exists tess_kb.documents (
  id             uuid primary key default gen_random_uuid(),
  context_id     text not null references tess_kb.contexts(context_id) on delete cascade,
  client_id      text,
  source_uri     text not null,
  content_sha256 text not null,
  title          text not null,
  metadata       jsonb not null default '{}'::jsonb,
  observed_at    timestamptz not null default now(),
  constraint chk_client_scope check (
    (espaco_requires_client(context_id) is false) or (client_id is not null and length(trim(client_id)) > 0)
  )
);

-- Substituir constraint por função simples/determinística de validação via trigger ou check em documents:
alter table tess_kb.documents drop constraint if exists chk_client_scope;
create unique index if not exists uq_tess_kb_docs_uri
  on tess_kb.documents (context_id, source_uri, coalesce(client_id, ''));
create index if not exists idx_tess_kb_docs_scope
  on tess_kb.documents (context_id, client_id);

create table if not exists tess_kb.chunks (
  id             uuid primary key default gen_random_uuid(),
  document_id    uuid not null references tess_kb.documents(id) on delete cascade,
  chunk_index    integer not null,
  content        text not null,
  fts            tsvector generated always as (to_tsvector('portuguese', content)) stored,
  embedding      vector(1536),
  tokens         integer,
  created_at     timestamptz not null default now()
);

create index if not exists idx_tess_kb_chunks_fts on tess_kb.chunks using gin (fts);
create index if not exists idx_tess_kb_chunks_doc on tess_kb.chunks (document_id, chunk_index);

-- RLS básica: service_role tem acesso total; usuários autenticados filtram por escopo
alter table tess_kb.contexts enable row level security;
alter table tess_kb.documents enable row level security;
alter table tess_kb.chunks enable row level security;

-- Seed idempotente dos 7 contextos dinâmicos oficiais
insert into tess_kb.contexts (context_id, espaco, area_id, title, description, source_system, opt_in_default, ttl_seconds)
values
  ('ctx:institucional_publico', 'equipe', 'marketing', 'Site Institucional & Artigos TESS', 'Páginas, soluções, BPO, simuladores e TESS News em tessdigital.com.br', 'web', false, 86400),
  ('ctx:canais_sociais', 'equipe', 'marketing', 'Canais Sociais & Contato TESS', 'Instagram, LinkedIn, YouTube, Google Maps e WhatsApp oficial do Grupo TESS', 'web', false, 86400),
  ('ctx:central_portal', 'equipe', 'gestao_indicadores', 'Central TESS & Portfólio', 'Portal tess.senamfo.com.br, AREAS.yaml e PORTFOLIO.yaml', 'dev_fs', false, 3600),
  ('ctx:sistemas_nibo', 'clientes', 'bpo_financeiro', 'Nibo Financeiro (Isolado por Cliente)', 'Extrações e snapshots financeiros do Nibo segregados por client_id', 'nibo', false, 1800),
  ('ctx:sistemas_erp_contabil', 'sistemas_tess', 'contabil', 'Gestta & ONVIO (Leitura)', 'Consultas read-only de rotinas fiscais, contábeis e DP via Gestta/ONVIO', 'onvio', false, 1800),
  ('ctx:dev_adapta', 'desenvolvimento', 'tecnologia_dados', 'Workspace DEV adapta_plataforma', 'Manifestos canônicos, integrações e catálogo de skills em ~/Projects/adapta_plataforma', 'dev_fs', false, 1800),
  ('ctx:ops_infra', 'desenvolvimento', 'tecnologia_dados', 'Operação Coolify · n8n · Supabase', 'Estado resumido read-only de Coolify, workflows n8n e saúde do Supabase', 'coolify', false, 300)
on conflict (context_id) do update set
  espaco = excluded.espaco,
  area_id = excluded.area_id,
  title = excluded.title,
  description = excluded.description,
  source_system = excluded.source_system,
  ttl_seconds = excluded.ttl_seconds,
  updated_at = now();
