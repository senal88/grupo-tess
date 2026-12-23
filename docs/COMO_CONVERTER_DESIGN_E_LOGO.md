# Como Converter Design e Logomarca para o Padrão Grupo TESS

Guia prático e reproduzível para converter qualquer site, app web, protótipo ou documento de terceiros para a identidade visual oficial do **Grupo TESS**, usando os ativos versionados em `brand/`.

---

## 1. Escolher o Registro Correto (Não Misturar)

1. **Registro Produto** (sites, portais, apps web, dashboards, protótipos HTML/CSS/JS ou React/Tailwind):
   - Usar `brand/app.css` e, se houver Tailwind, `brand/tailwind.preset.cjs`.
   - Superfícies claras `#FBFAF6` + tinta `#111111` + acento `#D4A52F` / `#8A6812`.
   - Superfícies escuras `#202020` + cards `#171717` + acento `#D4A52F`.
2. **Registro Institucional** (relatórios, dossiês, decks, propostas, atas, planilhas, A4 HTML/PDF):
   - Usar `brand/tokens.css`, `brand/fonts/` e os modelos em `brand/templates/{docx,pptx,xlsx,html}`.
   - Tinta `#111111` + papel `#F5F5F5` + branco `#FFFFFF` + dourado `#D4A52F` apenas como acento.

---

## 2. Passo a Passo de Conversão de Design (HTML/CSS/Apps)

### Passo 1 — Sanitização Clean-Room (Remover 100% da Marca Anterior)
- Remover todas as ocorrências de nomes, domínios, logos, favicons, meta tags OG, fontes proprietárias e paletas do sistema de origem.
- Conferir a lista de proibidos em `brand/APP_BRAND.yaml` (sem navy, sem menta, sem ouro antigo `#BBA249`, sem marca de terceiros ou plataforma).

### Passo 2 — Aplicar Tokens e Tipografia Oficiais
- **Projetos HTML/CSS puros (ex.: `site/estilo.css`):**
  1. Copiar `brand/app.css` (ou `brand/tokens.css` para páginas institucionais) e `brand/fonts/*.woff2` para o projeto.
  2. Importar as fontes `Poppins` e `JetBrains Mono` via `@font-face` apontando para os `.woff2` locais.
  3. Substituir cores hardcoded no CSS pelos tokens oficiais de `brand/tess.json` / `brand/app.css`.
  4. Garantir contraste mínimo **WCAG AA** (`4.5:1` texto normal; `3:1` componentes UI). Nunca colocar texto branco sobre `#D4A52F` nem texto corrido dourado sobre fundo claro.
- **Projetos React / Tailwind:**
  1. Copiar `brand/app.css` para `src/styles/tess_theme.css` e importar em `src/main.css`.
  2. Adotar `brand/tailwind.preset.cjs` no `tailwind.config.*`.
  3. Não redeclarar `--background`, `--primary`, `--brand`, `--ring` ou `--input` fora do tema oficial.

---

## 3. Passo a Passo de Conversão da Logomarca TESS

### 3.1 Copiar o Kit Oficial de Logomarca
Copiar os 9 PNGs de `brand/app-kit/` para `public/brand/` (em apps) ou `site/img/brand/` (em sites estáticos):
- `favicon-32.png`, `favicon-180.png`, `favicon-192.png`, `favicon-512.png`
- `header-dark.png`, `header-light.png`
- `badge-dark.png`, `badge-light.png`
- `og-tess.png`

> **Regra de integridade:** manter os PNGs exatamente como estão em `brand/app-kit/` (hashes verificáveis em `brand/app-kit/kit.yaml`). Não distorcer proporção, não recolorir a folha dourada e não adicionar sombras/contornos artificiais.

### 3.2 Instalar os 4 Slots Obrigatórios (`brand/PADRAO_MARCA_APPS.md`)

1. **`<head>` (Meta tags, Favicon e Open Graph):**
   ```html
   <html lang="pt-BR">
   <head>
     <meta name="theme-color" content="#202020" />
     <link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon-32.png" />
     <link rel="apple-touch-icon" sizes="180x180" href="/brand/favicon-180.png" />
     <meta property="og:image" content="/brand/og-tess.png" />
   </head>
   ```
2. **Slot Header (topo esquerdo):**
   - Em fundo claro: usar `header-dark.png`.
   - Em fundo escuro: usar `header-light.png`.
   ```html
   <a data-brand="header" href="/">
     <img src="/brand/header-dark.png" alt="Grupo TESS" />
   </a>
   ```
3. **Slot Badge (rodapé / canto inferior direito):**
   - Em fundo claro: usar `badge-dark.png`.
   - Em fundo escuro: usar `badge-light.png`.
   ```html
   <a data-brand="badge" href="https://tessdigital.com.br" target="_blank" rel="noopener noreferrer">
     <img src="/brand/badge-dark.png" alt="Grupo TESS" />
   </a>
   ```
4. **Telas auxiliares:** login, loading, erro e estados vazios devem manter o mesmo tema e marca.

### 3.3 Como Gerar/Converter Imagens Derivadas com a Logomarca TESS
Quando precisar gerar novas imagens ilustrativas, chips, banners ou thumbnails mantendo a identidade visual:
- Usar como matriz apenas `brand/app-kit/source/logo.png` (lockup completo) e `brand/app-kit/source/folha.png` (símbolo isolado), com referência de composição em `brand/app-kit/source/lockup.html` e `badge.html`.
- Converter para `.webp` (web leve) ou `.png` (UI nítida) preservando transparência (`alpha`), fundo oficial (`#111111`, `#202020`, `#FBFAF6` ou `#FFFFFF`) e margem de respiro ao redor da marca.
- Exemplo de conversão de PNG para WebP mantendo qualidade alta no macOS (`cwebp` ou `ffmpeg` / `sips`):
  ```bash
  cwebp -q 90 entrada.png -o saida.webp
  ```

---

## 4. Checklist de Validação Pós-Conversão

- [ ] 0 ocorrências de marca/domínio/CSS do projeto de origem (`brand/APP_BRAND.yaml#proibido`).
- [ ] Apenas cores de `brand/tess.json` (sem navy, menta ou hex fora da paleta).
- [ ] Fontes `Poppins` + `JetBrains Mono` carregando sem fallback para fontes genéricas.
- [ ] Todos os 9 PNGs de `brand/app-kit/` presentes com os mesmos hashes de `kit.yaml`.
- [ ] Slots `data-brand="header"` e `data-brand="badge"` visíveis e com contraste WCAG AA.
- [ ] Nenhuma imagem em `img/` ou `public/` contendo logomarca ou captura da marca original.

---

## 5. Ajuste Posterior Mapeado (`kb_features/site/img`)

Caminho local pendente de ajuste de imagens:
`/Users/luiz.sena88/Projects/rea/2026-12-23_rea_design_tess/kb_features/site/img`

| Arquivo atual | Ação planejada (ajuste posterior) |
|---|---|
| `chip-mdd.webp` | Substituir por arte de chip com `folha.png` / `logo.png` do Grupo TESS sobre fundo `#202020` / `#111111` com acento `#D4A52F` |
| `janela-marketplace.png` | Substituir por captura/mockup limpo no tema Grupo TESS (sem referências à marca anterior) |
| `menu-personalizacao.png` | Substituir por captura/mockup limpo no tema Grupo TESS (sem referências à marca anterior) |
