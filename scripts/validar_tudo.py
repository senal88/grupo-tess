#!/usr/bin/env python3
"""Bateria automatizada de testes e comprovação de validade do repositório Grupo TESS.
Executa T1..T7 e grava recibo em docs/VALIDACAO_RESULTADO.json."""
import hashlib
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BACKUP_ROOT = Path("/Users/luiz.sena88/Projects/rea/2026-12-23_rea_design_tess/kb_features__backup_original")

OLD_TO_NEW = {
    "boas-vindas": "tess-ges-boas-vindas",
    "head-de-ia-de-donos": "tess-tec-estrategia-ia",
    "expert-servicos-ia-manualdedonos": "tess-tec-servicos-ia",
    "engenheiro-prompt-manualdedonos": "tess-tec-engenheiro-prompt",
    "negocio-eficiente-ia-manual": "tess-tec-eficiencia-ia",
    "construtor-ia-manual": "tess-tec-construtor-ia",
    "expert-modelo-negocio-manual-de-donos": "tess-ges-modelo-negocio",
    "consultor-assinatura-manualdedonos": "tess-ges-modelo-assinatura",
    "radar-de-concorrentes-donos": "tess-com-radar-concorrentes",
    "raio-x-do-site-donos": "tess-mkt-raio-x-site",
    "gerador-plano-receita": "tess-com-plano-receita",
    "consultor-calendario-comercial": "tess-com-calendario-comercial",
    "mecanismos-de-aquisicao-donos": "tess-com-mecanismos-aquisicao",
    "criador-agente-vendas-manualdedonos": "tess-com-agente-vendas-whatsapp",
    "diretor-comercial-manualdedonos": "tess-com-diretor-comercial",
    "consultora-engenharia-marketing": "tess-mkt-engenharia-marketing",
    "construtora-ferramenta-marketing": "tess-mkt-construtora-ferramentas",
    "ia-education-marketing-manual": "tess-edu-education-marketing",
    "videos-virais-manualdedonos": "tess-mkt-videos-curtos",
    "motion-video": "tess-mkt-motion-video",
    "maquina-de-carrosseis": "tess-mkt-carrosseis",
    "configurar-maquina": "tess-mkt-carrosseis-config",
    "buscar-temas": "tess-mkt-carrosseis-temas",
    "criar-hooks": "tess-mkt-carrosseis-ganchos",
    "storyteller-carrossel": "tess-mkt-carrosseis-roteiro",
    "consultora-experiencia-manualdedonos": "tess-cs-experiencia-cliente",
    "consultor-processos-chave": "tess-qld-processos-chave",
    "agente-qualidade-manualdedonos": "tess-qld-agente-qualidade",
    "consultor-reforma-tributaria-manual": "tess-fis-reforma-tributaria",
    "diretor-financeiro-manualdedonos": "tess-bpo-diretor-financeiro",
    "dre-de-donos": "tess-bpo-dre-gerencial",
    "diretora-de-gente-manualdedonos": "tess-dp-gestao-pessoas",
    "consultora-fim-escala-6x1": "tess-dp-transicao-escala-6x1",
    "consultor-modelo-de-gestao-manualdedonos": "tess-ges-modelo-gestao",
}


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def test_t1_brand_provenance() -> dict:
    prov = json.loads((ROOT / "brand" / "PROVENANCE.json").read_text(encoding="utf-8"))
    files = prov.get("files", [])
    checked = 0
    errors = []
    for entry in files:
        rel = entry.get("target") or entry.get("path")
        expected = entry.get("sha256")
        if not rel or not expected:
            continue
        if rel.startswith("brand/tess/"):
            rel = "brand/" + rel[len("brand/tess/"):]
        elif not rel.startswith("brand/"):
            rel = "brand/" + rel
        p = ROOT / rel
        if not p.is_file():
            errors.append(f"missing: {rel}")
            continue
        actual = sha256_file(p)
        if actual != expected:
            errors.append(f"sha256 mismatch: {rel}")
        checked += 1
    return {"id": "T1", "name": "brand_provenance_sha256", "status": "PASS" if (checked > 0 and not errors) else "FAIL", "checked": checked, "errors": errors}


def test_t2_json_manifests() -> dict:
    targets = [
        "catalogo.json",
        ".claude-plugin/marketplace.json",
        "plugins/grupo-tess/.claude-plugin/plugin.json",
        "mcp_kb/sources_manifest.json",
        "brand/tess.json",
        "brand/PROVENANCE.json",
    ]
    errors = []
    for rel in targets:
        try:
            json.loads((ROOT / rel).read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"{rel}: {exc}")
    return {"id": "T2", "name": "json_manifests_valid", "status": "PASS" if not errors else "FAIL", "checked": len(targets), "errors": errors}


def test_t3_catalog_and_skills() -> dict:
    proc = subprocess.run([sys.executable, str(ROOT / "scripts" / "gerar.py")], capture_output=True, text=True)
    skills_dir = ROOT / "plugins" / "grupo-tess" / "skills"
    skill_dirs = sorted(d.name for d in skills_dir.iterdir() if d.is_dir() and (d / "SKILL.md").is_file())
    errors = []
    if proc.returncode != 0:
        errors.append(f"gerar.py failed: {proc.stderr or proc.stdout}")
    if len(skill_dirs) != 34:
        errors.append(f"expected 34 skills, got {len(skill_dirs)}")
    for sd in skill_dirs:
        text = (skills_dir / sd / "SKILL.md").read_text(encoding="utf-8")
        for key in (f"name: {sd}", "area_id:", "optional_contexts:"):
            if key not in text:
                errors.append(f"{sd}/SKILL.md missing '{key}'")
    return {"id": "T3", "name": "catalog_and_34_skills", "status": "PASS" if not errors else "FAIL", "skills_count": len(skill_dirs), "gerar_output": proc.stdout.strip(), "errors": errors}


def test_t4_parity_vs_backup() -> dict:
    if not BACKUP_ROOT.is_dir():
        return {"id": "T4", "name": "parity_vs_original_backup", "status": "SKIP", "reason": f"backup not present at {BACKUP_ROOT}"}
    orig_dir = BACKUP_ROOT / "plugins" / "sistema-de-donos" / "skills"
    new_dir = ROOT / "plugins" / "grupo-tess" / "skills"
    errors = []
    min_ratio = 1.0
    compared = 0
    for old_id, new_id in OLD_TO_NEW.items():
        if old_id == "boas-vindas":
            continue  # gerado dinamicamente
        o_file = orig_dir / old_id / "SKILL.md"
        n_file = new_dir / new_id / "SKILL.md"
        if not o_file.is_file() or not n_file.is_file():
            errors.append(f"missing pair: {old_id} -> {new_id}")
            continue
        o_len = len(o_file.read_text(encoding="utf-8"))
        n_len = len(n_file.read_text(encoding="utf-8"))
        ratio = n_len / max(o_len, 1)
        min_ratio = min(min_ratio, ratio)
        if ratio < 0.90:
            errors.append(f"content shrinkage in {new_id}: {ratio:.2%}")
        compared += 1
    return {"id": "T4", "name": "parity_vs_original_backup", "status": "PASS" if not errors else "FAIL", "compared": compared, "min_size_ratio": round(min_ratio, 4), "errors": errors}


def test_t5_zero_residues() -> dict:
    brand_pattern = re.compile(r"manualdedonos|sistema-de-donos|manual de donos|sistema de donos|chip-mdd|kit-do-dono", re.I)
    site_theme_pattern = re.compile(r"fe4435|350d0e|220708|170405|oswald|instrument serif|bricolage|fonts\.googleapis", re.I)
    scan_paths = [
        ROOT / "plugins" / "grupo-tess",
        ROOT / "site",
        ROOT / "catalogo.json",
        ROOT / "compartilhado",
        ROOT / ".claude-plugin",
        ROOT / "mcp_kb",
    ]
    hits = []
    for sp in scan_paths:
        files = [sp] if sp.is_file() else [f for f in sp.rglob("*") if f.is_file()]
        for f in files:
            if f.suffix.lower() in {".png", ".webp", ".woff2", ".pdf", ".docx", ".dotx", ".pptx", ".xlsx"}:
                continue
            text = f.read_text(encoding="utf-8", errors="ignore")
            m = brand_pattern.search(text)
            if m:
                hits.append(f"{f.relative_to(ROOT)}: brand '{m.group(0)}'")
            if sp == ROOT / "site":
                m2 = site_theme_pattern.search(text)
                if m2:
                    hits.append(f"{f.relative_to(ROOT)}: theme '{m2.group(0)}'")
    return {"id": "T5", "name": "zero_legacy_residues", "status": "PASS" if not hits else "FAIL", "hits": hits[:20]}


def test_t6_site_assets_and_js() -> dict:
    required = [
        "site/index.html",
        "site/estilo.css",
        "site/app.js",
        "site/conteudo.js",
        "site/catalogo.js",
        "site/jornada.js",
        "site/armazenamento.js",
        "site/efeitos.js",
        "site/img/chip-tess.webp",
        "site/img/menu-personalizacao.png",
        "site/img/janela-marketplace.png",
        "site/brand/header-light.png",
        "site/brand/badge-light.png",
        "site/brand/favicon-32.png",
        "site/brand/og-tess.png",
        "site/brand/folha.png",
        "site/fonts/poppins.css",
        "site/fonts/jetbrains-mono.css",
    ]
    errors = [r for r in required if not (ROOT / r).is_file()]
    js_files = list((ROOT / "site").glob("*.js")) + [ROOT / "mcp_kb" / "server.mjs"]
    for jf in js_files:
        proc = subprocess.run(["node", "--check", str(jf)], capture_output=True, text=True)
        if proc.returncode != 0:
            errors.append(f"node --check failed for {jf.relative_to(ROOT)}: {proc.stderr.strip()}")
    return {"id": "T6", "name": "site_assets_and_js_syntax", "status": "PASS" if not errors else "FAIL", "checked_assets": len(required), "checked_js": len(js_files), "errors": errors}


def test_t7_mcp_smoke() -> dict:
    payload = "\n".join([
        json.dumps({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}}),
        json.dumps({"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}}),
        json.dumps({"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "kb_list_contexts", "arguments": {}}}),
        json.dumps({"jsonrpc": "2.0", "id": 4, "method": "tools/call", "params": {"name": "kb_nibo_snapshot", "arguments": {}}}),
        json.dumps({"jsonrpc": "2.0", "id": 5, "method": "tools/call", "params": {"name": "kb_ops_health", "arguments": {}}}),
    ]) + "\n"
    proc = subprocess.run(["node", str(ROOT / "mcp_kb" / "server.mjs")], input=payload, capture_output=True, text=True, timeout=15)
    errors = []
    if proc.returncode != 0:
        errors.append(f"mcp exit {proc.returncode}: {proc.stderr}")
    lines = [json.loads(l) for l in proc.stdout.strip().splitlines() if l.strip()]
    if len(lines) != 5:
        errors.append(f"expected 5 RPC responses, got {len(lines)}")
    else:
        if lines[0].get("result", {}).get("serverInfo", {}).get("name") != "tess-kb-mcp":
            errors.append("bad serverInfo")
        if len(lines[1].get("result", {}).get("tools", [])) != 6:
            errors.append("expected 6 MCP tools")
        ctx_text = lines[2]["result"]["content"][0]["text"]
        if len(ctx_text) > 2048 or len(json.loads(ctx_text)["contexts"]) != 7:
            errors.append("kb_list_contexts size/count out of contract")
        if not lines[3]["result"].get("isError"):
            errors.append("kb_nibo_snapshot failed to block missing client_id")
    return {"id": "T7", "name": "mcp_kb_stdio_smoke", "status": "PASS" if not errors else "FAIL", "rpc_checked": len(lines), "errors": errors}


def main():
    results = [
        test_t1_brand_provenance(),
        test_t2_json_manifests(),
        test_t3_catalog_and_skills(),
        test_t4_parity_vs_backup(),
        test_t5_zero_residues(),
        test_t6_site_assets_and_js(),
        test_t7_mcp_smoke(),
    ]
    failed = [r for r in results if r["status"] == "FAIL"]
    report = {
        "schema": "tess.validation_receipt.v1",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "overall": "PASS" if not failed else "FAIL",
        "passed": sum(1 for r in results if r["status"] == "PASS"),
        "total": len(results),
        "checks": results,
    }
    out = ROOT / "docs" / "VALIDACAO_RESULTADO.json"
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
