#!/usr/bin/env python3
"""Gera SQL idempotente de ingestão inicial para tess_kb.documents + tess_kb.chunks
a partir dos manifestos oficiais locais (zero segredos, zero dados de cliente)."""
import hashlib
import json
from pathlib import Path

REPO_ROOT = Path("/Users/luiz.sena88/Projects/rea/grupo-tess")
MANIFEST = json.loads((REPO_ROOT / "mcp_kb" / "sources_manifest.json").read_text(encoding="utf-8"))
OUT_SQL = Path("/Users/luiz.sena88/.gemini/antigravity/brain/777ca809-ed4f-40c2-8179-7b00d232a1ba/scratch/seed_tess_kb_docs.sql")


def sql_str(val: str) -> str:
    return "'" + val.replace("'", "''") + "'"


def chunk_text(text: str, size: int = 1800) -> list[str]:
    text = text.strip()
    if not text:
        return []
    return [text[i : i + size] for i in range(0, len(text), size)]


def main():
    docs = []

    # 1. ctx:dev_adapta + ctx:central_portal (manifestos reais do disco)
    file_entries = [
        ("ctx:central_portal", "AREAS.yaml — Áreas Oficiais Grupo TESS", Path("/Users/luiz.sena88/Projects/adapta_plataforma/glob_00_tess/manifests/AREAS.yaml")),
        ("ctx:central_portal", "presenca_publica.yaml — Canais Oficiais Grupo TESS", Path("/Users/luiz.sena88/Projects/adapta_plataforma/glob_00_tess/manifests/presenca_publica.yaml")),
        ("ctx:dev_adapta", "tess_integracoes_hub.yaml — Hub de Integrações TESS", Path("/Users/luiz.sena88/Projects/adapta_plataforma/glob_00_tess/manifests/tess_integracoes_hub.yaml")),
        ("ctx:dev_adapta", "DEPARTAMENTOS_OPENBOT.yaml — 37 Bots OpenBot por Departamento", REPO_ROOT / "docs" / "DEPARTAMENTOS_OPENBOT.yaml"),
        ("ctx:dev_adapta", "catalogo.json — 34 Skills Oficiais Grupo TESS", REPO_ROOT / "catalogo.json"),
    ]
    for ctx_id, title, path in file_entries:
        if path.is_file():
            content = path.read_text(encoding="utf-8")
            docs.append((ctx_id, str(path), title, content, {"kind": "local_manifest"}))

    # 2. ctx:institucional_publico + ctx:canais_sociais (índice estruturado das 27 URLs oficiais)
    for ctx in MANIFEST["contexts"]:
        if ctx["context_id"] in {"ctx:institucional_publico", "ctx:canais_sociais"}:
            body = "\n".join(f"- {u}" for u in ctx["sources"])
            docs.append((
                ctx["context_id"],
                f"manifest://{ctx['context_id']}/urls",
                f"Índice Canônico de URLs — {ctx['context_id']}",
                f"Fontes oficiais registradas para {ctx['context_id']} ({len(ctx['sources'])} URLs):\n{body}",
                {"kind": "url_catalog", "urls_count": len(ctx["sources"])},
            ))

    lines = ["begin;"]
    for ctx_id, uri, title, content, meta in docs:
        sha = hashlib.sha256(content.encode("utf-8")).hexdigest()
        chunks = chunk_text(content)
        lines.append(f"""
with upserted as (
  insert into tess_kb.documents (context_id, client_id, source_uri, content_sha256, title, metadata, observed_at)
  values ({sql_str(ctx_id)}, null, {sql_str(uri)}, {sql_str(sha)}, {sql_str(title)}, {sql_str(json.dumps(meta, ensure_ascii=False))}::jsonb, now())
  on conflict (context_id, source_uri, coalesce(client_id, '')) do update set
    content_sha256 = excluded.content_sha256,
    title = excluded.title,
    metadata = excluded.metadata,
    observed_at = now()
  returning id
),
cleaned as (
  delete from tess_kb.chunks where document_id in (select id from upserted)
)
insert into tess_kb.chunks (document_id, chunk_index, content, tokens)
select upserted.id, c.idx, c.txt, greatest(1, length(c.txt) / 4)
from upserted
cross join (values
  {",".join(f"({i}, {sql_str(ch)})" for i, ch in enumerate(chunks))}
) as c(idx, txt);
""")
    lines.append("commit;")
    OUT_SQL.write_text("\n".join(lines), encoding="utf-8")
    print(f"GENERATED_SQL: {len(docs)} documents -> {OUT_SQL}")


if __name__ == "__main__":
    main()
