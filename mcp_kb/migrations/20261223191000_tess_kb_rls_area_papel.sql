-- Migration: 20261223191000_tess_kb_rls_area_papel.sql
-- Endurece RLS do schema tess_kb por area_id, papel (JWT app_metadata) e isolamento estrito de client_id.
-- Não altera observed_at nem conteúdo existente em tess_kb.documents.

alter table tess_kb.contexts enable row level security;
alter table tess_kb.documents enable row level security;
alter table tess_kb.chunks enable row level security;

-- Remove políticas amplas anteriores
drop policy if exists tess_kb_contexts_auth_read on tess_kb.contexts;
drop policy if exists tess_kb_docs_auth_non_client_read on tess_kb.documents;
drop policy if exists tess_kb_chunks_auth_non_client_read on tess_kb.chunks;

-- Remove versões anteriores caso reexecutada
drop policy if exists tess_kb_contexts_scoped_read on tess_kb.contexts;
drop policy if exists tess_kb_docs_scoped_read on tess_kb.documents;
drop policy if exists tess_kb_chunks_scoped_read on tess_kb.chunks;

-- 1. Contextos: leitura diferenciada por papel e área (JWT app_metadata)
create policy tess_kb_contexts_scoped_read
  on tess_kb.contexts
  for select
  to authenticated
  using (
    (
      coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') in ('admin', 'diretoria', 'gestao')
    )
    or (
      espaco = 'equipe'
    )
    or (
      espaco in ('sistemas_tess', 'desenvolvimento')
      and area_id = coalesce(auth.jwt() -> 'app_metadata' ->> 'area_id', '')
    )
    or (
      espaco = 'clientes'
      and area_id = coalesce(auth.jwt() -> 'app_metadata' ->> 'area_id', '')
      and (
        coalesce(auth.jwt() -> 'app_metadata' ->> 'client_id', '') <> ''
        or jsonb_typeof(auth.jwt() -> 'app_metadata' -> 'allowed_client_ids') = 'array'
      )
    )
  );

-- 2. Documentos: respeita escopo de contexto (área/papel) + isolamento estrito por client_id
create policy tess_kb_docs_scoped_read
  on tess_kb.documents
  for select
  to authenticated
  using (
    exists (
      select 1
      from tess_kb.contexts c
      where c.context_id = tess_kb.documents.context_id
        and (
          coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') in ('admin', 'diretoria', 'gestao')
          or c.espaco = 'equipe'
          or c.area_id = coalesce(auth.jwt() -> 'app_metadata' ->> 'area_id', '')
        )
    )
    and (
      (
        client_id is null
      )
      or (
        client_id is not null
        and (
          coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
          or client_id = coalesce(auth.jwt() -> 'app_metadata' ->> 'client_id', '')
          or (
            jsonb_typeof(auth.jwt() -> 'app_metadata' -> 'allowed_client_ids') = 'array'
            and (auth.jwt() -> 'app_metadata' -> 'allowed_client_ids') ? client_id
          )
        )
      )
    )
  );

-- 3. Chunks: herda exatamente o escopo de área, papel e client_id do documento/contexto pai
create policy tess_kb_chunks_scoped_read
  on tess_kb.chunks
  for select
  to authenticated
  using (
    exists (
      select 1
      from tess_kb.documents d
      join tess_kb.contexts c on c.context_id = d.context_id
      where d.id = tess_kb.chunks.document_id
        and (
          coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') in ('admin', 'diretoria', 'gestao')
          or c.espaco = 'equipe'
          or c.area_id = coalesce(auth.jwt() -> 'app_metadata' ->> 'area_id', '')
        )
        and (
          d.client_id is null
          or coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
          or d.client_id = coalesce(auth.jwt() -> 'app_metadata' ->> 'client_id', '')
          or (
            jsonb_typeof(auth.jwt() -> 'app_metadata' -> 'allowed_client_ids') = 'array'
            and (auth.jwt() -> 'app_metadata' -> 'allowed_client_ids') ? d.client_id
          )
        )
    )
  );

-- Índice vetorial para buscas por similaridade nos embeddings text-embedding-3-small (1536d)
create index if not exists idx_tess_kb_chunks_embedding_hnsw
  on tess_kb.chunks using hnsw (embedding vector_cosine_ops);
