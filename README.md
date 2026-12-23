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
| `brand/` | Kit oficial completo: `DESIGN.md` v1.3, `tess.json`, `tokens.css`, `app.css`, `tailwind.preset.cjs`, `fonts/` (Poppins + JetBrains Mono), `app-kit/` (9 PNGs + `source/`), `templates/` (`docx`, `pptx`, `xlsx`, `html`) e `PROVENANCE.json` |
| `plugins/grupo-tess/` | Plugin oficial `grupo-tess` v3.0.0 com 34 skills `tess-<area>-<funcao>` e `optional_contexts` no frontmatter |
| `.claude-plugin/marketplace.json` | Manifesto de marketplace para instalação no Claude (`senal88/grupo-tess`) |
| `catalogo.json` | SSOT do catálogo de skills (áreas oficiais de `AREAS.yaml`) |
| `compartilhado/` | `guia-de-voz-grupo-tess.md` replicado nas skills via `scripts/gerar.py` |
| `site/` | Vitrine e guia passo a passo 100% no padrão Grupo TESS (Registro Produto Dark + assets `brand/`, `fonts/`, `img/`) |
| `mcp_kb/` | Servidor MCP `tess-kb-mcp` (`server.mjs`, `schema_tess_kb.sql`, `sources_manifest.json`, `Dockerfile`, `README.md`) |
| `scripts/` | `gerar.py` (gera `tess-ges-boas-vindas` e `site/catalogo.js`) e `validar_tudo.py` (suíte automatizada T1–T7) |
| `docs/` | Planejamento KB-MCP, plano de testes, recibo de validação e guias de marca |

---

## Validação Rápida

```bash
python3 scripts/validar_tudo.py
```

Executa T1–T7 (hashes SHA-256 do Brand Kit, JSONs, 34 skills + `gerar.py`, paridade vs. backup original, auditoria zero-resíduo, assets/sintaxe do `site/` e smoke tests stdio do `tess-kb-mcp`) e grava o recibo em `docs/VALIDACAO_RESULTADO.json`.
