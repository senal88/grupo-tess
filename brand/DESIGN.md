# DESIGN.md — TESS Contabilidade Estratégica

> **Norma do visual TESS.** Os valores (cor, fonte, escala, grade) têm um dono só: [`_core/tokens/tess.json`](../../tokens/tess.json) (SYSTEM §13). As tabelas marcadas como *gerado* e o [`tokens.css`](tokens.css) saem dele por `make tess-tokens`; não editar à mão. Se um artefato divergir desta norma, o artefato está errado. Versão 1.3 · 25/11/2026 · dono: `glob_00_templates/_core/brands/tess` (a pasta `glob_00_tess/brand` aponta para cá por symlink).

## 1. Princípio

**A TESS não decora; orienta.** O visual existe para reduzir esforço de leitura e sustentar uma decisão. Isso vale para uma proposta comercial, um diagnóstico, um deck de reunião, um checklist, uma planilha, uma tela do app ou um e-mail.

A marca tem **dois registros** e eles não se misturam no mesmo artefato:

| Registro | Onde | Paleta | Papel do dourado |
|---|---|---|---|
| **Institucional** | apresentação, diagnóstico, proposta, relatório, checklist, deck, planilha ao cliente | tinta + branco + neutro + dourado da folha + fotografia | acento editorial: curva, fio, sobrancelha, destaque de gráfico |
| **Produto** | app, data room, painel, CRM | tinta + creme + dourado da folha (claro); `#202020` + dourado (escuro) | marca e ação: `gold_leaf` preenche, `gold_strong` escreve sobre claro |

Os dois registros usam a mesma identidade do site e do logo: tinta (`ui_ink` `#111111`) e o dourado da folha (`gold_leaf` `#D4A52F`). O que muda é o papel do dourado. No institucional ele é tinta de impressão (fio, curva, sobrancelha sobre tinta, destaque de gráfico) e nunca escreve sobre fundo claro. No produto ele é marca e ação. Navy e menta não fazem parte da TESS.

> **D-08 decidida em 25/11/2026 pelo operador: tinta + dourado também nos documentos.** O navy `#00205B` usado até a v1.2 era o mesmo hex da `primary` de [`apex.json`](../../tokens/apex.json), e documentos TESS saíam com a cor da Apex. O site oficial da TESS não usa navy: a cor global é o dourado `#D5A630` e o texto `#222222` (kit Elementor `post-5.css`, lido em 24/11/2026). Navy, menta e ouro antigo (`#BBA249`) saíram da paleta.

## 2. Cores

<!-- gerado:cores -->
| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `--tess-black` | `#000000` | título em superfície clara institucional | 19,3:1 sobre paper |
| `--tess-paper` | `#F5F5F5` | superfície clara institucional | — |
| `--tess-white` | `#FFFFFF` | texto sobre tinta, superfície de produto e de documento | 18,9:1 sobre ui_ink |
| `--tess-ink` | `#1A1A1A` | corpo de texto longo | 16,0:1 sobre paper |
| `--tess-muted` | `#6B6B6B` | texto secundário, fonte, rodapé | 4,9:1 sobre paper |
| `--tess-line` | `#DADADA` | fios, bordas, grade | — |
| `--tess-alert` | `#A33A2E` | risco, vencido, negativo | 6,0:1 sobre paper |
| `--tess-alert-soft` | `#F3E3DF` | fundo de risco | — |
| `--tess-ui-ink` | `#111111` | Identidade TESS: texto, ação primária, sidebar; faixa, cabeçalho de tabela e título no documento | 18,1:1 sobre ui_cream |
| `--tess-ui-cream` | `#FBFAF6` | UI de produto: fundo da página (tema claro) | — |
| `--tess-ui-sand` | `#F3F0E8` | UI de produto: secundário e hover neutro | — |
| `--tess-ui-sand-light` | `#FAF8F3` | UI de produto: superfície muted | — |
| `--tess-ui-muted` | `#6F6C65` | UI de produto: texto secundário | 5,0:1 sobre ui_cream |
| `--tess-ui-line` | `#E7E1D5` | UI de produto: borda e divisória | — |
| `--tess-ui-input` | `#8C867A` | UI de produto: borda de campo (WCAG 1.4.11) | 3,6:1 sobre white |
| `--tess-gold-leaf` | `#D4A52F` | Dourado da folha: marca, preenchimento, gráfico, foco no escuro; no documento, sobrancelha sobre tinta, fio e destaque | 8,3:1 sobre ui_ink |
| `--tess-gold-strong` | `#8A6812` | UI de produto: texto e ícone dourado sobre claro | 4,9:1 sobre ui_cream |
| `--tess-gold-tint` | `#FBF6E8` | UI de produto: fundo de destaque e aviso | — |
| `--tess-sage` | `#4E6152` | UI de produto: sucesso | 6,7:1 sobre white |
| `--tess-sage-soft` | `#EDF1EC` | UI de produto: fundo de sucesso | — |
| `--tess-sage-mid` | `#6E8170` | UI de produto: série 3 de gráfico | — |
| `--tess-slate` | `#56646F` | UI de produto: informação | 6,1:1 sobre white |
| `--tess-slate-soft` | `#ECEFF2` | UI de produto: fundo de informação | — |
| `--tess-slate-mid` | `#6C7C89` | UI de produto: série 4 de gráfico | — |
| `--tess-terracotta` | `#A65C56` | UI de produto: erro e ação destrutiva | 4,9:1 sobre white |
| `--tess-terracotta-soft` | `#FCF6F4` | UI de produto: fundo de erro | — |
| `--tess-dark-base` | `#202020` | UI de produto: fundo da página (tema escuro); theme_color do kit | — |
| `--tess-dark-card` | `#171717` | UI de produto: cartão e sidebar (tema escuro) | — |
| `--tess-dark-raised` | `#262626` | UI de produto: muted e hover (tema escuro) | — |
| `--tess-dark-line` | `#2E2E2E` | UI de produto: borda (tema escuro) | — |
| `--tess-dark-input` | `#7A766E` | UI de produto: borda de campo (tema escuro) | 4,0:1 sobre dark_card |
| `--tess-dark-muted` | `#A8A49C` | UI de produto: texto secundário (tema escuro) | 6,6:1 sobre dark_base |
| `--tess-gold-dark-tint` | `#2A2312` | UI de produto: fundo de destaque (tema escuro) | — |
| `--tess-sage-light` | `#90AD92` | UI de produto: sucesso (tema escuro) | 6,7:1 sobre dark_base |
| `--tess-sage-dark-tint` | `#1F2820` | UI de produto: fundo de sucesso (tema escuro) | — |
| `--tess-slate-light` | `#98A7B3` | UI de produto: informação (tema escuro) | 6,6:1 sobre dark_base |
| `--tess-slate-dark-tint` | `#22272B` | UI de produto: fundo de informação (tema escuro) | — |
| `--tess-terracotta-light` | `#CA7872` | UI de produto: erro (tema escuro) | 5,0:1 sobre dark_base |
| `--tess-terracotta-dark-tint` | `#321C1B` | UI de produto: fundo de erro (tema escuro) | — |
<!-- /gerado:cores -->

**Proibido:** texto branco sobre dourado; corpo de texto em dourado; navy ou menta em qualquer artefato TESS; bege `#F2F0EB`, `#F8F7F3` ou `#EFE9DA` (não são TESS — o neutro é `paper`); tabela zebrada; mais de dois acentos na mesma página; qualquer hex que não esteja nesta tabela (`make validate` recusa).

## 3. Tipografia

**Display e corpo:** **Poppins** (400, 500, 600, 700, 800). Geométrica, 'a' e 'g' de andar único — é a face da apresentação institucional. Fallback: `Avenir Next`, `Helvetica Neue`, `Arial`.

**Dado e rótulo:** **JetBrains Mono** (400, 500, 700). Números tabulares, CNPJ, fontes, prazos, sobrancelha, rodapé. Fallback: `SFMono-Regular`, `Menlo`, `Consolas`.

Helvetica não é face de display. Só entra como fallback de corpo.

Em HTML e PDF as fontes vão **embutidas** (woff2 em base64, de [`_core/assets/tess/fonts/`](../../assets/tess/fonts/)). Em `.docx`, `.pptx` e `.xlsx` o arquivo nomeia Poppins; quem abre precisa da fonte instalada (Google Fonts, OFL) — sem ela, o Office cai em Arial e a grade se mantém.

### Escala para deck 1280×720

<!-- gerado:escala -->
| Papel | Tamanho / entrelinha | Peso | Tracking |
|---|---|---|---|
| Capa | 88 / 0,95 | 800 | −0,045em |
| Título de slide | 56 / 1,00 | 800 | −0,035em |
| Título de seção | 40 / 1,05 | 700 | −0,03em |
| Título de card | 22 / 1,20 | 700 | −0,02em |
| Corpo grande | 17 / 1,50 | 400 | 0 |
| Corpo | 14 / 1,55 | 400 | 0 |
| Legenda | 11 / 1,40 | 500 | 0 |
| Micro / rodapé | 9 / 1,40 mono | 500 | +0,12em, caixa alta |
| Número KPI | 64 / 0,95 | 800 | −0,04em, tabular |
| Número secundário | 40 / 1,00 | 800 | −0,04em, tabular |
<!-- /gerado:escala -->

**Piso:** 12 px para corpo no deck; 9 px só para fonte, rodapé e rótulo mono. No app, corpo mínimo 14 px. No A4, corpo 10 pt e micro 7 pt.

## 4. Grade

### 4.1 Deck

- 16:9, 1280×720 px; PDF 13,333×7,5 in (960×540 pt).
- Margem: 64 px laterais, 56 px topo, 52 px base. 12 colunas, gutter 24 px.
- Área segura de conteúdo: y = 176 a 648. Rodapé em y = 672–690.
- Bloco de título: sobrancelha em 56, título em 84, linha de apoio em 156, fio em 168, conteúdo em 200.
- Limites: 5 cards, 9 barras, 4 KPIs ou 4 colunas de tabela por slide. Se não couber, **divida o slide**; não reduza a fonte abaixo do piso.

### 4.2 Documento A4 (checklist, relatório, guia, proposta curta)

- A4 retrato, 210×297 mm. Margem 18 mm laterais, 16 mm topo e base.
- **Página 1:** faixa tinta de 62 mm sangrando no topo. Dentro dela: sobrancelha mono em dourado, título Poppins 800 em branco (22 pt), linha de apoio em `on_dark_muted`. Sem logo de terceiro; o mark TESS só quando o documento for da TESS.
- **Páginas seguintes:** faixa tinta de 12 mm com o título do documento em mono caixa alta.
- Seção: título Poppins 700 12,5 pt em tinta, fio dourado de 18×1,5 mm abaixo. Um fio por seção; sem caixa.
- Corpo 10 pt `ink`; texto secundário 8,5 pt `muted`.
- Item de checklist: caixa de 3,2 mm com borda tinta de 0,3 mm; texto 10 pt; espaço de 2,2 mm entre itens.
- Rodapé: mono 7 pt caixa alta, `muted`. Esquerda: contexto ou razão social; direita: `n / total`. Fio `line` acima.
- Em Word (`.docx`) vale a margem do token (`margins_cm`) e a mesma hierarquia.

**Densidade é decisão editorial, não consequência.** O que não pode é o conteúdo encostar no rodapé ou sair do quadro.

## 5. Componentes

### Capa
Dois campos separados por uma curva dourada. Esquerda: mark, sobrancelha, título, subtítulo, pills. Direita: tinta (`cover` `#202020`) com 3 números-âncora e o selo de base. Rodapé com razão social, CNPJ e página. A curva é a assinatura; não repetir em todos os slides.

### Cabeçalho de slide
Sobrancelha mono em `gold_strong`, título em preto, linha de apoio opcional, fio dourado de 54×3 px. Um único fio; não usar caixa ou sombra.

### KPI
Sem cartão. Número grande + rótulo mono. Alinhar pela base. Máximo 4. A cor do número é semântica: tinta = leitura, `gold_strong` = referência, vermelho = risco. No app: tinta = leitura, `brand-strong` = referência, `success` = ganho, `destructive` = risco.

### Card de decisão
Número `01` em `gold_strong`, título, valor, corpo de 2–3 linhas e fonte em mono. Altura fixa; cinco no máximo. Se o corpo passar de 3 linhas, o card está carregando texto demais: corte ou divida.

### Tabela
Máximo 4 colunas no deck (no A4 e no Word, 6). Cabeçalho tinta com texto branco; corpo 9–10 pt; linha de total tinta. **Só fios horizontais** (`line`): sem zebra, sem grade vertical, sem borda externa.

### Gráfico
Eixo Y com no máximo 4 marcações, linha de base, rótulo de valor acima da barra, fonte abaixo. Uma barra de destaque no dourado, uma de comparação no vermelho; o resto em tinta. Sem 3D, sem sombra, sem gradiente, sem pizza.

### Nota
Fio esquerdo de 3 px em dourado, fundo `subtle` areia `#F3F0E8` (informativa) ou `gold_tint` `#FBF6E8` (atenção), 13 px (A4: 9,5 pt). Card e bloco grande nunca em `gold_tint`. Máximo 2 por página. A nota não substitui o corpo; ela guarda a ressalva.

### Rodapé
9 px mono (A4: 7 pt), caixa alta. Esquerda: contexto ou razão social. Direita: `n / total`. Nunca sobrepor conteúdo, selo ou imagem.

### Selo
Só na capa ou no fechamento. Borda dupla dourada, rotação −6°, fundo tinta. Não colocar sobre texto.

### Planilha
Título 14 pt em preto, linha de data-base e fonte em `muted`, cabeçalho tinta, fios horizontais, células de entrada identificadas por legenda. Cor condicional só da paleta.

## 6. Fotografia

Só no registro institucional. Foto real da TESS, do cliente ou do ambiente — nunca banco de imagem genérico. A foto ocupa 45–55% da página, nunca fica atrás de texto e é separada do campo claro pela curva dourada. Se não houver foto real, use tipografia e dado; não invente atmosfera.

## 7. Movimento

Deck e PDF: nenhum. App: 120–200 ms, `ease-out`, só em estado, entrada de painel e feedback. Respeitar `prefers-reduced-motion`.

## 8. Acessibilidade

- Contraste mínimo 4,5:1 para corpo; 3:1 para título grande. O contraste da tabela de cores é conferido por `make validate`.
- Foco visível em todo controle: 2 px `--tess-mint` com offset de 2 px.
- Status nunca só por cor: sempre cor + rótulo (“vencido”, “coberto”, “a confirmar”).
- `alt` descritivo em imagem; gráfico com resumo textual e tabela equivalente no HTML.
- PDF com texto selecionável, nunca página rasterizada.

## 9. Impressão e PDF

```css
@page { size: 13.333in 7.5in; margin: 0; }   /* deck */
@page { size: A4; margin: 0; }               /* documento */
```

- Imprimir em 100%; “ajustar à página” deforma a grade.
- Fundos e cores exatas ligados; sem sombra, sem transparência sobre foto.
- Fontes embutidas no HTML para o PDF não cair no fallback (os engines já embutem).
- Conferir as 4 bordas de cada página: nenhum texto pode cruzar a margem.

## 10. Do / Don't

| Faça | Não faça |
|---|---|
| Um acento por página | Dourado + vermelho + outro acento juntos |
| Título preto sobre neutro | Título branco sobre dourado |
| Curva dourada como assinatura | Curva em todo slide |
| 3–4 números-âncora | 8 KPIs pequenos |
| Dividir a página quando não couber | Reduzir fonte abaixo do piso |
| Foto real com curva | Stock photo com overlay |
| Fonte em mono | Fonte em corpo 12 px |
| Tinta + dourado da folha no app e no documento | Navy ou menta em qualquer artefato; texto em `gold_leaf` sobre claro |
| Gerar pelo template da central | Montar layout à mão a partir do arquivo de terceiro |

## 11. Checklist antes de entregar

- [ ] Gerado por um template da central (§13); nenhum hex local.
- [ ] Título, corpo e fonte respeitam a escala e o piso.
- [ ] Nenhum conteúdo cruza a área segura nem o rodapé.
- [ ] Máximo de 5 cards, 9 barras, 4 KPIs e 4 colunas no deck.
- [ ] Um acento dominante; dourado só em traço/destaque.
- [ ] Números com fonte e data; hipótese marcada como hipótese.
- [ ] Contraste e foco conferidos; status com rótulo, não só cor.
- [ ] Nenhuma marca, logo ou nome de terceiro.
- [ ] PDF gerado a 100%, com fonte embutida e texto selecionável.
- [ ] Revisão visual nas 4 bordas de cada página.

## 11-A. Tema de app (registro Produto)

O tema dos apps sai da seção `ui` do token: `ui.themes.light` e `ui.themes.dark` mapeiam cada variável shadcn (`--background`, `--primary`, `--brand`, `--ring`, `--sidebar-*`, `--chart-*`…) para um **nome** da paleta, nunca para um hex. `make tess-tokens` gera:

- [`app.css`](app.css): variáveis em HSL para `:root` (claro, padrão) e `.dark`, mais o anel de foco duplo (tinta 2 px + dourado 4 px) em `:where(:focus-visible)`;
- [`tailwind.preset.cjs`](tailwind.preset.cjs): cores, fontes (`--font-sans` Poppins, `--font-wordmark` Playfair Display, `--font-mono` JetBrains Mono) e raio.

O gate recusa um tema sem a mesma lista de variáveis nos dois modos e um par de `ui.text_pairs` abaixo de 4,5:1 ou de `ui.ui_pairs` (campo, foco) abaixo de 3:1. O app recebe `app.css` como `src/styles/tess_theme.css` pelo `make brand-install` do `glob_00_adapta_plataforma`, e o `make brand-check` confere o sha256 contra este arquivo. Cor local no `main.css` do app é drift.

## 12. Governança

1. Token novo ou alterado entra em `_core/tokens/tess.json` (`palette`) e em seguida `make tess-tokens`; `make validate` recusa hex fora da paleta, contraste declarado errado e derivado vencido.
2. Artefato que não consegue usar um engine copia o bloco de `tokens.css` e cita a versão deste arquivo no comentário.
3. Mudança de paleta ou tipografia exige preview (`make tess`) e aprovação do operador.
4. Exceção é registrada no artefato, com motivo e prazo. Exceção silenciosa é drift.
5. Este arquivo e os exemplos não guardam dado de cliente. Exemplo usa “Empresa Exemplo”, nunca CNPJ real.

## 13. Templates TESS (central `glob_00_templates`)

| Formato | Template / exemplo | Gerar |
|---|---|---|
| `.docx` / `.dotx` | `docx/tess/{relatorio_geral,proposta,ata,dossie,manual}` | `make build-tess`; preencher com `make render TEMPLATE=docx/tess/<tipo>.dotx DATA=… OUT=…` |
| `.pptx` | `pptx/tess/apresentacao.pptx` | `python3 _core/engines/render_pptx.py SPEC OUT --brand tess` |
| `.xlsx` | `xlsx/tess/planilha.xlsx` | `python3 _core/engines/render_xlsx.py SPEC OUT --brand tess` |
| `.html` (A4) | `html/tess/documento.html` | `python3 _core/engines/render_page.py SPEC OUT.html` |
| `.pdf` (A4) | `pdf/tess/documento.pdf` | `python3 _core/engines/render_page.py SPEC OUT.html --pdf` |
| `.html` / `.pdf` (deck 16:9) | `html/deck/exemplo.html` | `make deck-pdf DECK_SPEC=… DECK_OUT=…` (spec com `brand: tess`) |
| canvas (Claude Design) | design system [TESS](https://claude.ai/artifact/2tr2mT6fxYzbQYUmeo8w5t) no claude.ai | `/design` escolhendo o design system TESS; atualizar com `python3 _core/engines/derive_brand.py --brand tess --export-ds DIR` e republicar `project/` |
| tokens CSS | [`tokens.css`](tokens.css) | `make tess-tokens` |

`make tess` regenera todos os exemplos acima.

## 14. Documento de terceiro → TESS (caminho curto)

Quando o insumo é um arquivo de outra marca (curso, fornecedor, modelo baixado):

1. **Extrair só o conteúdo** (texto, tabelas, números). Não aproveitar layout, logo, cor nem nome do terceiro.
2. **Escrever a spec** no formato do engine (`examples/tess/*.yaml|json`): título, seções, itens, tabelas, notas.
3. **Renderizar com `brand: tess`** no formato pedido (§13). Nunca reconstruir o layout à mão.
4. **Conferir** com o checklist (§11) e `make validate`.

Se o pedido for só “retirar a marca” sem rebrand, use o perfil `neutral` (sem logo e sem nome) no mesmo engine.

## 15. Arquivos

- [`../../tokens/tess.json`](../../tokens/tess.json): dono de cor, tipografia, escala e grade.
- [`tokens.css`](tokens.css): variáveis CSS, geradas.
- [`app.css`](app.css) e [`tailwind.preset.cjs`](tailwind.preset.cjs): tema de app claro/escuro, gerados de `ui`.
- [`../../assets/tess/fonts/`](../../assets/tess/fonts/): Poppins e JetBrains Mono em woff2, com OFL.
