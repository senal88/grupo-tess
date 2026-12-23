# Kit de marca TESS para apps

Ativos canônicos que todo app TESS recebe em `public/brand/`. O dono do kit é
`brand/tess/kit.yaml`; o índice e as regras valem em
[`manifests/APP_BRAND.yaml`](../../manifests/APP_BRAND.yaml). O padrão está em
[`docs/PADRAO_MARCA_APPS.md`](../../docs/PADRAO_MARCA_APPS.md).

| Arquivo | Uso |
|---|---|
| `favicon-32.png` | `link rel="icon"` 32×32 |
| `favicon-180.png` | `apple-touch-icon` |
| `favicon-192.png` / `favicon-512.png` | Android/PWA |
| `header-light.png` | logo do canto superior esquerdo em UI escura |
| `header-dark.png` | logo do canto superior esquerdo em UI clara |
| `badge-light.png` / `badge-dark.png` | imagem do link no canto inferior direito |
| `og-tess.png` | `og:image` padrão (1098×578) |

## Procedência

- Folha e logo: site oficial `tessdigital.com.br` (arquivos em `source/`).
- Favicon: folha sobre tile grafite `#202020`, 22,5% de raio; gerado de
  `source/folha.png` por reamostragem LANCZOS.
- Lockups: `source/lockup.html` e `source/badge.html` renderizados no Chrome
  headless com `--force-device-scale-factor=4`, fundo transparente, Poppins 500.
- `og-tess.png`: imagem de marca com a missão da TESS, mesmo padrão da OG do
  workspace.

## Refazer um ativo

```bash
cd brand/tess
# favicons: reamostrar source/folha.png sobre o tile grafite e salvar 512/192/180/32
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --default-background-color=00000000 --force-device-scale-factor=4 \
  --window-size=900,320 --screenshot=source/lockups@4x.png "file://$PWD/source/lockup.html"
# recortar cada lockup pelo alfa e atualizar os sha256 em kit.yaml
```

Depois de trocar qualquer ativo, atualize o `sha256` correspondente em
`kit.yaml` e rode `make brand-check`.
