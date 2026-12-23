# Padrão de marca dos apps

Todo app entregue pela Adapta é white-label. O app não carrega marca, favicon,
texto, imagem ou selo do Skip em nenhuma tela, aba, metadado ou arquivo público.
No lugar disso, recebe o kit da própria marca, sempre pelos mesmos quatro slots.

**Fonte única:** [`manifests/APP_BRAND.yaml`](../manifests/APP_BRAND.yaml) indexa
os kits e a lista do que é proibido. O kit da marca é o `kit.yaml` em
`brand/<kit>/` (ativos e sha256). Nenhum app recria, redesenha ou baixa um ativo
por conta própria; o app copia o kit e aponta para ele.

## Obrigatório em todo app

| Slot | O que é | Onde |
|---|---|---|
| Favicon | `favicon-32`, `favicon-180`, `favicon-192` e `favicon-512` do kit, com `rel=icon` e `apple-touch-icon` | `public/brand/` + `<head>` |
| Imagem superior esquerda | `header-light` (UI escura) ou `header-dark` (UI clara), dentro de um link para `/` | cabeçalho, canto superior esquerdo |
| Link com imagem inferior direito | `badge-light` ou `badge-dark`, dentro de um link para o site da marca | rodapé ou canto inferior direito |
| Imagem social | `og:image` do app (padrão do kit ou arte própria aprovada), `og:title` e `og:description` | `<head>` |
| Metadados | `title`, `description` e `theme-color` próprios, `lang="pt-BR"` | `<head>` |
| Tema | cores claro/escuro, foco e fontes do dono da marca (TESS: `glob_00_templates/_core/brands/tess/app.css`), sem cor local | `src/styles/tess_theme.css` + import no `src/main.css` |

Marcação canônica (o gate procura por ela):

```tsx
<a data-brand="header" href="/" aria-label="TESS — início">
  <img src="/brand/header-dark.png" alt="TESS" height={28} />
</a>

<a data-brand="badge" href="https://tessdigital.com.br" target="_blank" rel="noopener noreferrer"
   aria-label="TESS — site oficial">
  <img src="/brand/badge-dark.png" alt="TESS" height={20} />
</a>
```

Os componentes prontos são gerados em `src/components/brand/BrandHeader.tsx` e
`BrandBadge.tsx`. Renderize os dois uma vez, no layout que já existe; não crie
cabeçalho ou rodapé paralelo.

## Nunca pode aparecer

- `goskip.dev/skip.js`, selo, banner, `skip.png`, `placeholder.svg`, `.skip.config.json`;
- favicon, `og-image.png` ou `favicon.svg` com o hash do template do Skip;
- `Um incrível projeto do Skip`, `Projeto gerado usando Skip`, `palavra1, palavra2, palavra3`,
  `author=Skip`, `Feito com Skip`, `Powered by Skip`, `Skip Cloud`;
- link, ícone, texto ou comentário visível da plataforma na interface.

A lista executável é a seção `proibido` de `manifests/APP_BRAND.yaml`. O guard do
Builder (`// whitelabel-ok:`) continua valendo só para o carregamento técnico do
`skip.js` dentro do Builder e do preview; nunca para selo ou marca visível.

## Instalar e conferir

```bash
# 1. copia ativos e o tema, gera src/brand.ts e os componentes, ajusta o <head>,
#    o main.css (import do tema, sem cor local) e as fontes do Tailwind
python3 scripts/app_brand.py install --slug <slug> --apply

# 2. renderize <BrandHeader /> e <BrandBadge /> no layout do app
# 3. confira
python3 scripts/app_brand.py check --slug <slug>
make brand-check SLUG=<slug>
make app SLUG=<slug>        # linha "marca app"
```

`install` é idempotente e não sobrescreve componente editado à mão: só grava
arquivo com o cabeçalho `GERADO`. `check` não escreve nada.

## O que o gate verifica

1. Os nove ativos do kit estão em `public/brand/` com o sha256 do `kit.yaml`.
2. O `<head>` tem favicon, `apple-touch-icon`, `title`, `description`, `theme-color`
   e as três tags `og:`; o `og:image` existe e não é default do Skip.
3. Existe `data-brand="header"` e `data-brand="badge"` no código, com `<img>` e o
   link do kit, e os componentes gerados são importados por outra tela.
4. Nenhum nome, hash ou texto proibido aparece em `index.html`, `public/` ou `src/`.
5. Tema (kit com `tema:`): `src/styles/tess_theme.css` é byte a byte o `app.css` do dono,
   o `main.css` o importa e não declara `--background`, `--primary`, `--brand`, `--ring` ou
   `--input` próprios, e o Tailwind usa `var(--font-sans)`. Cor nova muda no `tess.json` do
   `glob_00_templates` (`make tess-tokens`); depois `install --apply` em cada app.

Falha em qualquer item é `FAIL`; app ativo sem kit no índice é `ATUALIZAR` com a
instrução de registrar o kit da própria marca. `make app` mostra os dois estados.
A posição dos slots (canto superior esquerdo e canto inferior direito) é conferida
nas capturas de 390 e 1280 do U8, não por análise estática.

## Regras de uso

- **Um kit por marca.** TESS usa `brand/tess`; MFO Trust, Adapta e qualquer outra
  marca registram o próprio kit antes de publicar. Não se copia o kit da TESS
  para outro cliente.
- **Marca e tema UI são camadas complementares.** O kit fornece os ativos oficiais; cores e fontes derivam de `glob_00_templates/_core/tokens/tess.json#ui` e de `app.css`. A norma é `glob_00_templates/_core/brands/tess/DESIGN.md`. Wordmark tipográfico não substitui o logo em imagem. Navy e menta não pertencem à marca TESS.
- **Entrada também é produto.** Login, recuperação, carregamento e erros públicos devem usar a marca e o tema oficiais. A presença de arquivos em `public/brand/` não comprova que a tela renderiza o kit.
- **Entrega de ativos PNG (limite técnico verificado em 23/11/2026).** O conector
  `skip_file_write` grava apenas texto e não grava binários PNG. Os ativos em
  `public/brand/` entram exclusivamente via `app_brand.py install --apply` + `git push`
  no repositório sincronizado com o Skip.
- **Gate bloqueante em produção (8 critérios live).** `make app SLUG=<slug>` (`etapa_prod`)
  bloqueia com `FAIL` qualquer app publicado cujo HTML ou ativos `/brand/*` falhem em:
  `lang="pt-BR"`, `theme-color`, `guarda_skipjs`, ausência de `author=Skip`, ausência
  de texto default/proibido (inclusive `"Skip Cloud"` em `src/`), `favicon` `/brand/*`
  HTTP 200, `og:image` do kit HTTP 200 e `header-dark.png` HTTP 200.
- **Variante é escolha de tema, não de gosto.** UI clara usa `*-dark`; UI escura
  usa `*-light`. O componente recebe `variant`.
- **Arte própria de app é permitida no `og:image`**, desde que não seja o default
  do Skip e mantenha a marca do kit no cabeçalho e no badge.
- **Ativo novo é ativo do kit.** Se o app precisa de outro tamanho ou formato,
  ele entra em `brand/<kit>/` com hash, papel e uso no `kit.yaml`.
- **Documento não é app.** Este padrão vale para app publicado; docx, pptx e HTML
  de entrega seguem `SYSTEM.md` §13.
