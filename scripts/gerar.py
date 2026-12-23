"""Gera, a partir de catalogo.json, a skill tess-ges-boas-vindas e o site/catalogo.js.
Uso: python3 scripts/gerar.py   (na raiz do repositório)"""
import json, os, shutil, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cat = json.load(open(os.path.join(RAIZ, "catalogo.json"), encoding="utf-8"))
pasta_skills = os.path.join(RAIZ, "plugins", "grupo-tess", "skills")

no_plugin = {d for d in os.listdir(pasta_skills) if os.path.isfile(os.path.join(pasta_skills, d, "SKILL.md"))} - {"tess-ges-boas-vindas"}
no_catalogo = {s["id"] for s in cat["skills"]}
if no_plugin != no_catalogo:
    sys.exit(f"Catálogo e plugin divergem. Só no plugin: {sorted(no_plugin - no_catalogo)}. Só no catálogo: {sorted(no_catalogo - no_plugin)}")

ids = {s["id"] for s in cat["skills"]}
partes_ruins = [(s["id"], x) for s in cat["skills"] for x in s.get("partes", []) if x not in ids or x == s["id"]]
if partes_ruins:
    sys.exit(f"Parte inexistente ou apontando para si mesma: {partes_ruins}")

areas_invalidas = [s["id"] for s in cat["skills"] if s["area"] not in cat["areas"]]
if areas_invalidas:
    sys.exit(f"Área fora da lista em: {areas_invalidas}")

for s in cat["skills"]:
    for ref in s.get("referencias", []):
        origem = os.path.join(RAIZ, "compartilhado", ref)
        if not os.path.isfile(origem):
            sys.exit(f"{s['id']}: referência compartilhada inexistente: {ref}")
        destino = os.path.join(pasta_skills, s["id"], "references")
        os.makedirs(destino, exist_ok=True)
        shutil.copyfile(origem, os.path.join(destino, ref))

versao = json.load(open(os.path.join(RAIZ, "plugins", "grupo-tess", ".claude-plugin", "plugin.json"), encoding="utf-8"))["version"]
linhas = []
for area in cat["areas"]:
    itens = [s for s in cat["skills"] if s["area"] == area]
    if not itens:
        continue
    linhas.append(f"   **{area}**")
    linhas += [f"   - **{s['nome']}** (`{s['id']}`): {s['paraQue']}" + (f" (só no {s['onde']} no computador)" if s.get("onde") else "") for s in itens]

boas_vindas = f"""---
name: tess-ges-boas-vindas
description: Confirma que o catálogo Grupo TESS está instalado e lista as skills oficiais por área. Use quando o usuário disser "grupo tess", "testar o sistema grupo tess" ou pedir para ver as skills disponíveis.
area_id: gestao_indicadores
optional_contexts: ["ctx:central_portal"]
---

Responda em português, em tom direto e consultivo:

1. Confirme: "O catálogo Grupo TESS está instalado e funcionando (versão {versao}), com {len(cat['skills'])} skills organizadas por área oficial."
2. Liste as skills por área, uma linha cada:
{chr(10).join(linhas)}
3. Termine com um exemplo de pedido que o usuário pode fazer agora: "{cat['skills'][0]['exemplo']}"
"""

os.makedirs(os.path.join(pasta_skills, "tess-ges-boas-vindas"), exist_ok=True)
open(os.path.join(pasta_skills, "tess-ges-boas-vindas", "SKILL.md"), "w", encoding="utf-8").write(boas_vindas)

campos = ("id", "nome", "area", "area_id", "paraQue", "exemplo", "onde", "optional_contexts")
skills_js = [{k: s[k] for k in campos if k in s} for s in cat["skills"] if s.get("vitrine", True) is not False]
js = (
    "// Gerado por scripts/gerar.py a partir de catalogo.json. Não edite à mão.\n"
    f"export const AREAS = {json.dumps(cat['areas'], ensure_ascii=False)};\n"
    f"export const SKILLS = {json.dumps(skills_js, ensure_ascii=False, indent=2)};\n"
)
open(os.path.join(RAIZ, "site", "catalogo.js"), "w", encoding="utf-8").write(js)
print(f"ok: {len(cat['skills'])} skills (vitrine: {len(skills_js)}), versão {versao}")
