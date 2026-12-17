# btea.dev

Source code for [btea.dev](https://btea.dev).

## Typefaces

Self-hosted under the SIL Open Font License; see `fonts/`.

- [Archivo](https://www.omnibus-type.com/fonts/archivo/) — headings and navigation
- [Source Serif 4](https://github.com/adobe-fonts/source-serif) — body text
- [IBM Plex Mono](https://github.com/IBM/plex) — dates and code

## Response headers

The page-level CSP cannot set framing restrictions. Configure these at the edge/origin:

- `Content-Security-Policy: default-src 'self'; img-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
