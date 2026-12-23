# Fontes da marca

| Família | Arquivos | Licença | Origem |
|---|---|---|---|
| Poppins 400/500/600/700/800 | `poppins-*.woff2` + `poppins.css` | SIL Open Font License 1.1 (`OFL-Poppins.txt`) | Google Fonts, subset latin + latin-ext |
| JetBrains Mono 400/500/700 | `jetbrains-mono-*-latin.woff2` + `jetbrains-mono.css` | SIL Open Font License 1.1 (`OFL-JetBrainsMono.txt`) | Google Fonts, subset latin |

Poppins é a face do registro institucional. JetBrains Mono é a face de dado e rótulo. Não substituir por Helvetica no display; o fallback existe só para falha de carregamento.

Uso em HTML local:

```html
<link rel="stylesheet" href="../brand/fonts/poppins.css">
<link rel="stylesheet" href="../brand/fonts/jetbrains-mono.css">
```

Para PDF autocontido, embutir os woff2 em base64 no próprio HTML. O CSS relativo quebra quando o arquivo é movido ou enviado sozinho.
