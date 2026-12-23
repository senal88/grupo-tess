# Kit Oficial de Brand, Design & Templates — Grupo TESS (Cópia Física)

Cópia física autocontida do kit oficial completo do **Grupo TESS** para uso direto nos entregáveis finais de engenharia reversa do workspace `rea`.

- **Fontes únicas (SSOT):**
  - Design system, tokens (`_core/tokens/tess.json`), fontes e templates de documentos: `~/Projects/templates/glob_00_templates` (dono único da marca; `brand/tess.json` neste repositório é cópia derivada somente-leitura)
  - Kit de marca de apps e gate white-label: `~/Projects/adapta_plataforma/glob_00_adapta_plataforma`
- **Proveniência e hashes:** [`PROVENANCE.json`](PROVENANCE.json) (auditada contra drift via `scripts/validar_tudo.py` — T1)
- **Playbook de entrega RE → Grupo TESS:** [`../docs/ENTREGA_BRAND_TESS.md`](../docs/ENTREGA_BRAND_TESS.md)

## Conteúdo desta Pasta

| Caminho | Papel |
|---|---|
| [`DESIGN.md`](DESIGN.md) | Norma visual oficial TESS (v1.3 — Tinta `#111111` + Dourado da folha `#D4A52F`, Poppins + JetBrains Mono, Registro Institucional vs. Registro Produto) |
| [`tess.json`](tess.json) | Tokens canônicos (paleta, tipografia, escala, grade e tema UI claro/escuro) |
| [`tokens.css`](tokens.css) | Variáveis CSS para Registro Institucional (HTML/PDF/Decks) |
| [`app.css`](app.css) | Tema HSL claro/escuro para Registro Produto (apps React/Tailwind/shadcn) |
| [`tailwind.preset.cjs`](tailwind.preset.cjs) | Preset Tailwind com cores, fontes e raios oficiais |
| `fonts/` | Fontes Poppins e JetBrains Mono (`.woff2`, OFL) para embutimento em HTML/PDF |
| `app-kit/` | Kit de ativos de app (`kit.yaml`, 9 PNGs com SHA-256: favicons, `header-{light,dark}`, `badge-{light,dark}`, `og-tess`, `source/`) |
| [`APP_BRAND.yaml`](APP_BRAND.yaml) | Política white-label e lista de textos/padrões/hashes proibidos |
| [`PADRAO_MARCA_APPS.md`](PADRAO_MARCA_APPS.md) | Regras de instalação dos 4 slots obrigatórios em apps |
| `templates/docx/` | Modelos `.docx` e `.dotx` (`relatorio_geral`, `proposta`, `ata`, `dossie`, `manual`, `_styles_reference`) |
| `templates/pptx/` | Modelo `apresentacao.pptx` (+ exemplo `.pdf`) |
| `templates/xlsx/` | Modelo `planilha.xlsx` |
| `templates/html/` | Modelo A4 `documento.html` |

## Regra de Manutenção (Zero Edição Manual)

**Não editar manualmente** arquivos copiados nesta pasta. Qualquer alteração de cor, tipografia, logo ou template acontece no SSOT (`glob_00_templates` ou `glob_00_adapta_plataforma`) e é sincronizada para cá via:

```bash
cd ~/Projects/rea/glob_00_rea
npm run brand:tess:sync    # atualiza cópia física e PROVENANCE.json
npm run brand:tess:check   # confere integridade SHA-256 e drift vs SSOT
```
