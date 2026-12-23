# Entrega Final de Engenharia Reversa no Padrão Grupo TESS

Contrato operacional para concluir campanhas de engenharia reversa em `~/Projects/rea` com **entregável final 100% aderente ao design, brand e templates oficiais do Grupo TESS**.

- **Kit físico local (autocontido):** [`../brand/tess/`](../brand/tess/README.md)
- **Norma visual oficial:** [`../brand/tess/DESIGN.md`](../brand/tess/DESIGN.md)
- **Padrão de marca para apps:** [`../brand/tess/PADRAO_MARCA_APPS.md`](../brand/tess/PADRAO_MARCA_APPS.md)
- **Política white-label e proibidos:** [`../brand/tess/APP_BRAND.yaml`](../brand/tess/APP_BRAND.yaml)
- **Engines canônicos de renderização:** `~/Projects/templates/glob_00_templates/_core/engines/`

---

## 1. Regra Clean-Room + Rebrand (Obrigatória)

Toda engenharia reversa cujo entregável final se destina ao Grupo TESS segue o fluxo de 3 passos (`DESIGN.md` §14 + `metodologia-engenharia-reversa.md` Fases 2.5, 5 e 7):

1. **Extrair apenas comportamento e fatos:** recuperar regras de negócio, fluxos, máquinas de estado, contratos (`openapi.json`), modelos de dados e números — separando `observed_fact`, `inferred_hypothesis` e `unverified`.
2. **Sanitizar 100% da identidade do alvo (Fase 2.5):** remover logos, paletas, fontes, CSS proprietário, telemetria, strings de marca do terceiro e qualquer vestígio de plataforma (`APP_BRAND.yaml#proibido`). **Nunca** reaproveitar layout ou tema visual do sistema analisado.
3. **Renderizar exclusivamente no padrão Grupo TESS:** aplicar o **Registro Institucional** (para documentos, relatórios, decks e planilhas) ou o **Registro Produto** (para apps web, dashboards e interfaces reconstruídas). Os dois registros **não se misturam** no mesmo artefato.

---

## 2. Separação de Registros e Paleta Oficial

| Registro | Entregáveis de Engenharia Reversa | Paleta e Tipografia |
|---|---|---|
| **Institucional** | Relatório técnico/executivo, dossiê de alvo, proposta, deck de apresentação, checklist, planilha comparativa/inventário, documento A4 HTML/PDF | Tinta `#111111` + Paper `#F5F5F5` + Branco `#FFFFFF` + Neutros (`#1A1A1A`, `#6B6B6B`, `#DADADA`) + Dourado da folha `#D4A52F` (apenas acento: curva, fio, sobrancelha sobre tinta, destaque de gráfico). Fontes: **Poppins** + **JetBrains Mono**. |
| **Produto** | App web reconstruído, painel, protótipo navegável, CRM, portal, interface SaaS clean-room | Claro: `#FBFAF6` (`ui_cream`) + `#111111` (`ui_ink`) + `#D4A52F` (`gold_leaf`) / `#8A6812` (`gold_strong`). Escuro: `#202020` (`dark_base`) + `#171717` (`dark_card`) + `#D4A52F`. Variáveis via `brand/tess/app.css` e `brand/tess/tailwind.preset.cjs`. |

**Proibições absolutas (falha imediata no aceite):**
- Navy (`#00205B` ou similares), menta ou ouro antigo (`#BBA249`).
- Texto branco sobre dourado ou corpo de texto em dourado sobre fundo claro.
- Tabelas zebradas, gráficos 3D/pizza ou hex inventado fora de `brand/tess/tess.json`.
- Qualquer logo, nome, favicon, screenshot sem tarja/contexto de evidência ou texto residual do sistema alvo ou do Skip (`APP_BRAND.yaml#proibido`).

---

## 3. Matriz de Entregáveis Finais e Como Gerar

### 3.1 Registro Institucional (Documentos, Decks, Planilhas, HTML/PDF)

Use os modelos em `glob_00_rea/brand/tess/templates/` ou invoque os engines oficiais da central (`~/Projects/templates/glob_00_templates/_core/engines/`) com `--brand tess`:

| Entregável Final | Template Local (`brand/tess/`) | Comando Canônico de Geração |
|---|---|---|
| **Relatório / Dossiê / Manual / Proposta / Ata (`.docx`)** | `templates/docx/{relatorio_geral,dossie,manual,proposta,ata}.{docx,dotx}` | `python3 ~/Projects/templates/glob_00_templates/_core/engines/render_report_docx.py SPEC.yaml OUT.docx --brand tess` (ou `render_md_docx.py` / `render_docx.py`) |
| **Apresentação Executiva (`.pptx`)** | `templates/pptx/apresentacao.pptx` | `python3 ~/Projects/templates/glob_00_templates/_core/engines/render_pptx.py SPEC.yaml OUT.pptx --brand tess` |
| **Deck 16:9 (`.html` / `.pdf`)** | `tokens.css` + `fonts/` | `make -C ~/Projects/templates/glob_00_templates deck-pdf DECK_SPEC=SPEC.yaml DECK_OUT=OUT` (spec com `brand: tess`) |
| **Documento A4 (`.html` / `.pdf`)** | `templates/html/documento.html` + `tokens.css` + `fonts/` | `python3 ~/Projects/templates/glob_00_templates/_core/engines/render_page.py SPEC.yaml OUT.html --pdf` |
| **Planilha / Inventário / Matriz (`.xlsx`)** | `templates/xlsx/planilha.xlsx` | `python3 ~/Projects/templates/glob_00_templates/_core/engines/render_xlsx.py SPEC.yaml OUT.xlsx --brand tess` |

> **Observação:** Em HTML/PDF avulsos gerados sem engine Python, embutir `brand/tess/tokens.css` e citar a versão de `brand/tess/DESIGN.md` no comentário do cabeçalho (`DESIGN.md` §12).

### 3.2 Registro Produto (App Web / UI Reconstruída)

Para qualquer aplicação, protótipo ou módulo web reconstruído a partir de engenharia reversa:

1. **Tema e Tailwind:**
   - Copiar `brand/tess/app.css` para `src/styles/tess_theme.css` e importá-lo em `src/main.css` (sem declarar `--background`, `--primary`, `--brand`, `--ring` ou `--input` locais).
   - Adotar `brand/tess/tailwind.preset.cjs` (`--font-sans` Poppins, `--font-mono` JetBrains Mono).
2. **Ativos de Marca (`public/brand/`):**
   - Copiar os **9 ativos PNG** de `brand/tess/app-kit/` (`favicon-32.png`, `favicon-180.png`, `favicon-192.png`, `favicon-512.png`, `header-light.png`, `header-dark.png`, `badge-light.png`, `badge-dark.png`, `og-tess.png`) para `public/brand/` mantendo os hashes SHA-256 de `brand/tess/app-kit/kit.yaml`.
3. **Quatro Slots Obrigatórios (`PADRAO_MARCA_APPS.md`):**
   - `<head>` com `lang="pt-BR"`, `theme-color="#202020"`, favicons `/brand/favicon-*.png`, `og:image` (`/brand/og-tess.png` ou arte aprovada), `og:title`, `og:description`.
   - Cabeçalho superior esquerdo: `<a data-brand="header" href="/">` com `header-dark.png` (UI clara) ou `header-light.png` (UI escura).
   - Rodapé/canto inferior direito: `<a data-brand="badge" href="https://tessdigital.com.br" target="_blank" rel="noopener noreferrer">` com `badge-dark.png` ou `badge-light.png`.
   - Telas de entrada (login, erro, loading) também devem renderizar a marca e o tema oficiais.
4. **Validação de Gate (quando promovido para app Adapta/TESS):**
   ```bash
   python3 ~/Projects/adapta_plataforma/glob_00_adapta_plataforma/scripts/app_brand.py check --slug <slug>
   ```

---

## 4. Checklist de Aceite da Fase 7 (Encerramento)

Antes de considerar um entregável de engenharia reversa concluído para o Grupo TESS:

- [ ] Integridade do kit local validada (`npm run brand:tess:check`).
- [ ] Zero vestígio de marca, CSS, logo, domínio ou texto do sistema alvo analisado (e zero resquício do Skip conforme `brand/tess/APP_BRAND.yaml`).
- [ ] Paleta 100% aderente a `brand/tess/tess.json` (sem navy, sem menta, sem hex local).
- [ ] Tipografia Poppins + JetBrains Mono respeitando escala e piso (`DESIGN.md` §3).
- [ ] Separação estrita entre Registro Institucional e Registro Produto.
- [ ] Evidências classificadas (`observed_fact` / `inferred_hypothesis` / `unverified`) com referências exatas e hashes SHA-256.
- [ ] Documentos PDF/HTML revisados nas 4 bordas (texto selecionável, fontes embutidas, sem conteúdo invadindo rodapé).
- [ ] Em apps/UIs: 9 PNGs em `public/brand/`, slots `data-brand="header"` e `data-brand="badge"` ativos e contraste mínimo WCAG AA (4,5:1 texto; 3:1 UI).
