#!/usr/bin/env python3
"""Gera e persiste embeddings vector(1536) (text-embedding-3-small) para chunks sem vetor em tess_kb.chunks.
Não altera tess_kb.documents nem observed_at. Lê segredos de ~/.env.global sem nunca logar valores."""
from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

ENV_GLOBAL = Path.home() / ".env.global"
MODEL = "text-embedding-3-small"


def load_env(keys: list[str]) -> dict[str, str]:
    found: dict[str, str] = {}
    for k in keys:
        if os.environ.get(k):
            found[k] = os.environ[k]
    if ENV_GLOBAL.is_file():
        for raw in ENV_GLOBAL.read_text(encoding="utf-8", errors="ignore").splitlines():
            line = raw.strip()
            if not line or line.startswith("#"):
                continue
            if line.startswith("export "):
                line = line[7:].strip()
            for k in keys:
                if k not in found and line.startswith(f"{k}="):
                    val = line.split("=", 1)[1].strip()
                    if len(val) >= 2 and val[0] == val[-1] and val[0] in "\"'":
                        val = val[1:-1]
                    if val:
                        found[k] = val
    return found


def http_json(url: str, method: str = "GET", headers: dict[str, str] | None = None, payload: object | None = None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers=headers or {})
    with urllib.request.urlopen(req, timeout=60) as resp:
        body = resp.read().decode("utf-8")
        return resp.status, (json.loads(body) if body.strip() else {})


def main() -> int:
    env = load_env([
        "OPENAI_API_KEY",
        "SUPABASE_SELF_HOSTED_URL",
        "SUPABASE_SELF_HOSTED_SERVICE_ROLE_KEY",
        "SUPABASE_URL",
        "SUPABASE_SERVICE_ROLE_KEY",
    ])
    openai_key = env.get("OPENAI_API_KEY")
    sb_url = (env.get("SUPABASE_SELF_HOSTED_URL") or env.get("SUPABASE_URL") or "https://supabase.senamfo.com.br").rstrip("/")
    sb_key = env.get("SUPABASE_SELF_HOSTED_SERVICE_ROLE_KEY") or env.get("SUPABASE_SERVICE_ROLE_KEY")
    if not openai_key or not sb_key:
        print("ERRO: OPENAI_API_KEY ou SUPABASE_SELF_HOSTED_SERVICE_ROLE_KEY ausente em ~/.env.global", file=sys.stderr)
        return 1

    sb_headers = {
        "apikey": sb_key,
        "Authorization": f"Bearer {sb_key}",
        "Accept-Profile": "tess_kb",
        "Content-Profile": "tess_kb",
        "Content-Type": "application/json",
    }

    _, rows = http_json(
        f"{sb_url}/rest/v1/chunks?select=id,content&embedding=is.null&order=created_at.asc",
        headers=sb_headers,
    )
    if not rows:
        print("OK: 0 chunks pendentes (todos já possuem embedding).")
        return 0

    texts = [str(r["content"])[:8000] for r in rows]
    _, emb_resp = http_json(
        "https://api.openai.com/v1/embeddings",
        method="POST",
        headers={
            "Authorization": f"Bearer {openai_key}",
            "Content-Type": "application/json",
        },
        payload={"model": MODEL, "input": texts},
    )
    vectors = [item["embedding"] for item in sorted(emb_resp["data"], key=lambda x: x["index"])]
    if len(vectors) != len(rows):
        print(f"ERRO: contagem de embeddings ({len(vectors)}) != chunks ({len(rows)})", file=sys.stderr)
        return 1

    updated = 0
    for row, vec in zip(rows, vectors):
        vec_str = "[" + ",".join(f"{x:.8f}" for x in vec) + "]"
        status, _ = http_json(
            f"{sb_url}/rest/v1/chunks?id=eq.{row['id']}",
            method="PATCH",
            headers={**sb_headers, "Prefer": "return=minimal"},
            payload={"embedding": vec_str},
        )
        if status not in (200, 204):
            print(f"ERRO ao atualizar chunk {row['id']}: HTTP {status}", file=sys.stderr)
            return 1
        updated += 1

    print(f"OK: {updated} embeddings ({MODEL}, 1536d) persistidos em tess_kb.chunks (observed_at intocado).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
