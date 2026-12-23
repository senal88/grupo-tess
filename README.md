# Grupo TESS — Design System, Brand Kit & Guia de Conversão

Repositório oficial com o **kit completo de identidade visual, design tokens, tipografia, logomarcas e templates do Grupo TESS**, além do guia prático de **como converter design e logomarca** em sites, apps e documentos para o padrão Grupo TESS.

- **Repositório:** `https://github.com/senal88/grupo-tess.git`
- **Norma visual oficial:** [`brand/DESIGN.md`](brand/DESIGN.md)
- **Padrão de marca para apps:** [`brand/PADRAO_MARCA_APPS.md`](brand/PADRAO_MARCA_APPS.md)
- **Política white-label e itens proibidos:** [`brand/APP_BRAND.yaml`](brand/APP_BRAND.yaml)
- **Playbook de entrega RE → Grupo TESS:** [`docs/ENTREGA_BRAND_TESS.md`](docs/ENTREGA_BRAND_TESS.md)
- **Guia passo a passo de conversão de design e logomarca:** [`docs/COMO_CONVERTER_DESIGN_E_LOGO.md`](docs/COMO_CONVERTER_DESIGN_E_LOGO.md)

---

## Estrutura do Repositório

| Caminho | Conteúdo |
|---|---|
| `brand/DESIGN.md` | Norma visual oficial TESS v1.3 (Registro Institucional vs. Registro Produto) |
| `brand/tess.json` | Tokens canônicos (paleta, tipografia, escala, grade e tema claro/escuro) |
| `brand/tokens.css` | Variáveis CSS para **Registro Institucional** (documentos A4, decks, relatórios HTML/PDF) |
| `brand/app.css` | Variáveis HSL claro/escuro para **Registro Produto** (apps web, portals, UIs) |
| `brand/tailwind.preset.cjs` | Preset Tailwind com cores, fontes e raios oficiais |
| `brand/fonts/` | Fontes **Poppins** e **JetBrains Mono** (`.woff2`, OFL) |
| `brand/app-kit/` | Kit de logomarca e ícones oficiais (9 PNGs validados por SHA-256 em `kit.yaml` + fontes originais em `source/`) |
| `brand/templates/` | Modelos oficiais: `docx/` (`.docx`/`.dotx`), `pptx/` (`apresentacao.pptx`), `xlsx/` (`planilha.xlsx`) e `html/` (`documento.html`) |
| `brand/PROVENANCE.json` | Manifesto de integridade SHA-256 de todos os 55 arquivos do kit |
| `docs/COMO_CONVERTER_DESIGN_E_LOGO.md` | Procedimento prático de conversão de design, CSS, fontes, logomarca e imagens |
| `docs/ENTREGA_BRAND_TESS.md` | Contrato operacional de clean-room + rebrand e checklist de aceite |

---

## Resumo Rápido de Identidade Visual

- **Registro Institucional** (relatórios, propostas, dossiês, decks, planilhas, A4 HTML/PDF):
  - Tinta `#111111` · Paper `#F5F5F5` · Branco `#FFFFFF` · Neutros (`#1A1A1A`, `#6B6B6B`, `#DADADA`) · Dourado da folha `#D4A52F` (apenas acento).
- **Registro Produto** (apps web, sites, portais, dashboards):
  - Claro: `#FBFAF6` (`ui_cream`) + `#111111` (`ui_ink`) + `#D4A52F` (`gold_leaf`) / `#8A6812` (`gold_strong`).
  - Escuro: `#202020` (`dark_base`) + `#171717` (`dark_card`) + `#D4A52F`.
- **Tipografia obrigatória:** `Poppins` (interface/títulos/corpo) + `JetBrains Mono` (dados/código/métricas).
- **Proibições absolutas:** Navy (`#00205B` ou similares), menta, ouro antigo (`#BBA249`), texto branco sobre dourado, corpo de texto dourado em fundo claro, tabelas zebradas, gráficos 3D/pizza ou qualquer vestígio de marca de terceiros.

---

## Logomarca TESS (`brand/app-kit/`)

| Arquivo | Uso |
|---|---|
| `brand/app-kit/header-dark.png` | Cabeçalho (`data-brand="header"`) em interface **clara** |
| `brand/app-kit/header-light.png` | Cabeçalho (`data-brand="header"`) em interface **escura** |
| `brand/app-kit/badge-dark.png` | Rodapé/badge (`data-brand="badge"`) em interface **clara** |
| `brand/app-kit/badge-light.png` | Rodapé/badge (`data-brand="badge"`) em interface **escura** |
| `brand/app-kit/favicon-32.png` / `180` / `192` / `512` | Favicons, Apple Touch Icon e PWA manifest |
| `brand/app-kit/og-tess.png` | Open Graph (`og:image`) para compartilhamento |
| `brand/app-kit/source/logo.png` e `folha.png` | Matriz de logomarca e símbolo da folha para composição (`lockup.html`, `badge.html`) |

---

## Ajuste Posterior Mapeado (`kb_features/site/img`)

Os ativos de imagem do protótipo em `/Users/luiz.sena88/Projects/rea/2026-12-23_rea_design_tess/kb_features/site/img` foram mapeados para **ajuste posterior** (ver detalhamento em [`docs/COMO_CONVERTER_DESIGN_E_LOGO.md`](docs/COMO_CONVERTER_DESIGN_E_LOGO.md#5-ajuste-posterior-mapeado-kb_featuressiteimg)):
- `chip-mdd.webp` — substituir por arte/chip com identidade e logomarca Grupo TESS
- `janela-marketplace.png` — recapturar/recriar captura sem marca de terceiros e no padrão visual TESS
- `menu-personalizacao.png` — recapturar/recriar captura sem marca de terceiros e no padrão visual TESS
