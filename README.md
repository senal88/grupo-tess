# Grupo TESS — Design System, Catálogo de Skills & KB-MCP

Repositório oficial com o **Design System completo do Grupo TESS**, **catálogo de 34 skills** alinhadas às áreas de `AREAS.yaml`, **site vitrine** no padrão Grupo TESS, **servidor MCP `tess-kb-mcp`** (contextos dinâmicos opcionais com Supabase, n8n, Coolify, Nibo e DEV) e **suíte automatizada de testes**.

- **Repositório:** `https://github.com/senal88/grupo-tess.git`
- **Planejamento completo KB-MCP & Taxonomia:** [`docs/PLANO_KB_MCP_E_TAXONOMIA.md`](docs/PLANO_KB_MCP_E_TAXONOMIA.md)
- **Plano de Testes e Comprovação de Validade:** [`docs/PLANO_TESTES_E_VALIDACAO.md`](docs/PLANO_TESTES_E_VALIDACAO.md)
- **Recibo da última validação executada:** [`docs/VALIDACAO_RESULTADO.json`](docs/VALIDACAO_RESULTADO.json)
- **Guia de conversão de design e logomarca:** [`docs/COMO_CONVERTER_DESIGN_E_LOGO.md`](docs/COMO_CONVERTER_DESIGN_E_LOGO.md)
- **Playbook de entrega RE → Grupo TESS:** [`docs/ENTREGA_BRAND_TESS.md`](docs/ENTREGA_BRAND_TESS.md)

---

## Estrutura do Repositório

| Caminho | Conteúdo |
|---|---|
| `brand/` | Cópia física derivada somente-leitura do SSOT (`~/Projects/templates/glob_00_templates/_core/tokens/tess.json` + `glob_00_adapta_plataforma`): `DESIGN.md` v1.3, `tess.json`, `tokens.css`, `app.css`, `tailwind.preset.cjs`, `fonts/`, `app-kit/`, `templates/` e `PROVENANCE.json` (auditada via SHA-256 em T1) |
| `plugins/grupo-tess/` | Plugin oficial `grupo-tess` v3.0.0 com 34 pastas de skills (`tess-<area>-<funcao>` + `optional_contexts`) |
| `.claude-plugin/marketplace.json` | Manifesto de marketplace para instalação no Claude (`senal88/grupo-tess`) |
| `catalogo.json` | SSOT do catálogo de skills (33 skills declaradas; 29 na vitrine + 4 sub-skills internas de carrossel; +1 skill `tess-ges-boas-vindas` gerada por `scripts/gerar.py` = 34 pastas) |
| `compartilhado/` | `guia-de-voz-grupo-tess.md` e `artefato.md` replicados nas skills via `scripts/gerar.py` |
| `site/` | Vitrine e guia passo a passo 100% no padrão Grupo TESS (Registro Produto Dark + assets `brand/`, `fonts/`, `img/`) |
| `mcp_kb/` | Servidor MCP `tess-kb-mcp` (`server.mjs` com `kb_search` + HTTP fail-closed, `schema_tess_kb.sql`, `migrations/`, `sources_manifest.json`, `Dockerfile`, `README.md`) |
| `scripts/` | `gerar.py` (gera `tess-ges-boas-vindas` e `site/catalogo.js`) e `validar_tudo.py` (suíte automatizada T1–T8) |
| `docs/` | Planejamento KB-MCP, plano de testes, recibo de validação e guias de marca |

---

## Contagens Oficiais das Skills (`34 / 33 / 29`)

- **34 pastas** em `plugins/grupo-tess/skills/` = **33 skills** declaradas em `catalogo.json` + **1 skill gerada dinamicamente** (`tess-ges-boas-vindas`, gerada por `scripts/gerar.py`).
- **29 skills na vitrine** (`site/index.html`) = **33 skills** do `catalogo.json` menos **4 sub-skills internas** da Máquina de Carrosséis (`tess-mkt-carrosseis-{config,temas,ganchos,roteiro}`, marcadas com `"vitrine": false`).

---

## Validação Rápida

```bash
python3 scripts/validar_tudo.py
```

Executa T1–T8 (hashes SHA-256 do Brand Kit, JSONs, 34 skills + `gerar.py`, paridade vs. backup original, auditoria zero-resíduo, assets/sintaxe do `site/`, smoke tests stdio + `kb_search` + HTTP fail-closed do `tess-kb-mcp` e zero links quebrados/IDs legados nas 34 skills) e grava o recibo em `docs/VALIDACAO_RESULTADO.json`.
