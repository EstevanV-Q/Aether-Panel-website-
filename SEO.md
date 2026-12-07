# SEO — Aether Panel (aetherpanel.es)

Estado de la parte técnica y pasos manuales que quedan fuera del código.

## Qué queda implementado

| Archivo | Qué hace |
| --- | --- |
| `lib/site.ts` | Fuente única del dominio, versión, licencia, redes y fecha de actualización. |
| `lib/seo.ts` | Metadatos por idioma (title, description, canonical, hreflang, OG, Twitter, robots) y JSON-LD. |
| `app/robots.ts` | `robots.txt` abierto a Google, Bing y motores de IA + sitemap y host. |
| `app/sitemap.ts` | `sitemap.xml` con `/` y `/es`, `hreflang` y URLs de imagen. |
| `app/manifest.ts` | `manifest.webmanifest` (PWA, iconos, color de tema). |
| `app/llms.txt/route.ts` | `llms.txt` con resumen del producto y enlaces oficiales para buscadores con IA. |
| `app/(en)/layout.tsx` | Metadatos y JSON-LD en inglés. |
| `app/(es)/layout.tsx` | Metadatos y JSON-LD en español. |

Datos estructurados emitidos en ambas rutas (`@graph`):

- `Organization` — marca, logo, `sameAs` (GitHub y Discord) y áreas de conocimiento.
- `WebSite` — nombre, idiomas y editor.
- `WebPage` — URL, idioma, imagen principal, fecha de modificación y enlaces relacionados (docs, plantillas, servicios).
- `SoftwareApplication` — versión, licencia Apache 2.0, sistema operativo, `offers` a 0 €, `featureList`, captura y enlace de descarga.
- `FAQPage` — las 6 preguntas del FAQ, en el idioma de la ruta.

También están activos: `canonical` absoluto, `hreflang` `en` / `es` / `x-default`, Open Graph, Twitter Card `summary_large_image`, `robots` con `max-image-preview:large`, `max-snippet:-1` y `manifest`.

## Puesta en marcha (manual, una sola vez)

1. **Google Search Console** — https://search.google.com/search-console
   - Añade la propiedad **Dominio** `aetherpanel.es` y verifica con un registro DNS `TXT` (recomendado: cubre `www`, `docs`, `services`…).
   - Alternativa por prefijo de URL: verifica `https://aetherpanel.es` con etiqueta HTML. Para eso, define la variable de entorno en Vercel **antes del build**:
     - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = el token que da Google.
     - Redespliega. La etiqueta `<meta name="google-site-verification">` aparecerá automáticamente.
   - Envía `https://aetherpanel.es/sitemap.xml` en *Sitemaps*.
2. **Bing Webmaster Tools** — https://www.bing.com/webmasters
   - Importa el sitio desde Search Console; también alimenta a Copilot.
3. **Validar datos estructurados**
   - Rich Results Test: https://search.google.com/test/rich-results?url=https://aetherpanel.es
   - Schema Markup Validator: https://validator.schema.org/
4. **Comprobar rastreo**
   - `https://aetherpanel.es/robots.txt` debe mostrar `Allow: /` y el sitemap.
   - `https://aetherpanel.es/llms.txt` debe responder `text/plain`.
   - `https://aetherpanel.es/manifest.webmanifest` debe ser JSON válido.
5. **Rendimiento**
   - PageSpeed Insights: https://pagespeed.web.dev/analysis?url=https://aetherpanel.es
   - Mantener Lighthouse móvil ≥ 95 (estado actual: 99 / 100).

## Mantenimiento

- Al cambiar textos, imágenes o versiones, actualiza `siteUpdatedAt` en `lib/site.ts` (alimenta `lastmod` del sitemap y `dateModified` del JSON-LD).
- Al publicar una versión nueva del panel, actualiza `softwareVersion` en `lib/site.ts`.
- Si se añaden páginas nuevas (comparativas, casos de uso, legales), añadirlas a `app/sitemap.ts` con su `hreflang` y su `canonical`.

## Siguiente fase recomendada (contenido y autoridad)

Esto ya no son archivos de configuración, sino contenido que hay que escribir y enlazar:

1. **Páginas de confianza (E-E-A-T)**: `sobre-nosotros`, `privacidad`, `terminos` y contacto real. Ahora mismo el footer usa botones que hacen scroll; conviene sustituirlos por URLs indexables.
2. **Comparativas**: `aether-panel-vs-pterodactyl`, `alternativa-a-pufferpanel`, `aether-panel-vs-pelican`, con tabla técnica honesta (RAM, arquitectura, licencia, nodos).
3. **Casos de uso por plantilla**: una URL por juego/servicio con más demanda (`/minecraft`, `/rust`, `/palworld`, `/discord-bots`), enlazadas entre sí y con la home.
4. **Documentación**: definir si posiciona `docs.aetherpanel.es` o la home para cada consulta, y enlazar en ambos sentidos para evitar canibalización.
5. **Backlinks**: GitHub (README y releases), Reddit (`r/selfhosted`, `r/admincraft`), Hacker News, foros de Pterodactyl y directorios de software libre.
6. **Búsquedas de marca**: usar siempre el mismo nombre, logo y descripción en GitHub, Discord, X, YouTube y directorios para consolidar la entidad.

## Palabras clave objetivo propuestas

- EN: `open source game server panel`, `Pterodactyl alternative`, `self-hosted Minecraft panel`, `Docker game server manager`, `Rust server panel`.
- ES: `panel open source servidores de juegos`, `alternativa a Pterodactyl`, `panel para Minecraft autohospedado`, `gestor de servidores Docker`.
