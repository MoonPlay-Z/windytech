# Windytech — sitio web

Sitio en español para Windytech, construido con Astro y CSS propio. Es un sitio
**solo de servicios**: SEO, GEO, automatizaciones (WhatsApp Business), creación de
páginas y sitios web, landing pages y software a medida. Incluye panel de
administración, datos en vivo y navegación con transiciones fluidas.

No hay catálogo de productos, carrito, tienda, cuentas de cliente ni integración
con eBay.

## Requisitos

- Node.js 22.23.4 o superior (Astro 7)
- npm 9.6.5 o superior

## Comandos

```bash
npm install
npm run dev       # servidor local en http://localhost:4321
npm run build     # compila el servidor SSR en dist/ y genera el sitemap
npm run preview   # previsualiza el build
npm run check     # revisión de tipos y plantillas Astro
npm run css:audit # detecta clases CSS huérfanas y plantillas sin estilo
npm test          # pruebas unitarias (node:test + tsx)
npm run sitemap   # genera dist/sitemap.xml sobre un build
npm run seo:check # valida canonical, títulos, JSON-LD y enlaces
npm run indexnow  # avisa a Bing/Brave/Yandex de las URLs del sitemap
npm run db:push   # sincroniza el esquema Drizzle con la base de datos
npm run db:studio # abre Drizzle Studio
npm run seed:planes  # crea/actualiza los paquetes de servicios
```

`npm run seo:check` necesita HTML estático en `dist/` o el sitio publicado:
`node scripts/check-seo.mjs --site=https://windytech.studio`. Como el sitio se
sirve con SSR (`@astrojs/node`), el build de producción no genera HTML estático y el
chequeo automático se hace contra el sitio desplegado, no en el CI.

## Estructura

```
src/
  components/     Header, Footer, Icon, ContactForm, HomePage, AboutPage, ServicePage, admin/*
  data/           site.ts (contenido en español), services.ts, about.ts, legal.ts, ciudades.ts
  layouts/        BaseLayout.astro (SEO, iconos, Open Graph, schema)
  lib/            API, auth, base de datos Drizzle, seguridad, contenido
  pages/          marketing (/, /servicios/*, /proyectos/*, /blog/*, /nosotros/…), /admin/*, /api/*
  scripts/        JS de cliente (panel, formularios, datos en vivo, progreso)
  styles/         estilos base: global.css, catalog.css, detail.css, admin.css, live.css
  styles/responsive/  ajustes por dispositivo (desktop, tablet, mobile, small)
  lib/icons.ts    registro de iconos del sitio (grupos por familia)
  middleware.ts   cabeceras de seguridad y caché
drizzle/          SQL histórico de referencia (el esquema se sincroniza con db:push)
public/
  assets/         logos WebP/PNG, fuentes WOFF2, favicons 48–512, imagen Open Graph
  robots.txt
  llms.txt        resumen de empresa y servicios para sistemas de IA
  llms-full.txt   perfil completo para sistemas de IA
  site.webmanifest
  <clave>.txt     verificación de IndexNow
scripts/
  bootstrap-admin.ts    crea el administrador inicial
  generate-sitemap.ts   genera dist/sitemap.xml desde servicios, blog y proyectos
  check-seo.mjs         comprobaciones SEO sobre dist o el sitio live
  indexnow.mjs          aviso de cambios a Bing, Brave, Yandex y otros
  audit-css.mjs         auditoría de clases CSS (npm run css:audit)
render.yaml       despliegue del servicio web Node en Render
.github/workflows/seo.yml  CI de check y build
documentacion/    guías en español (ver sección «Documentación»)
```

## Documentación

Las guías en español están agrupadas en `documentacion/`:

| Archivo | Contenido |
| --- | --- |
| `SEO-GEO.md` | Estrategia SEO/GEO y presencia en buscadores y motores de IA |
| `MANUAL-SEO.md` | Tareas SEO manuales y optimización on-page |
| `GUIA-SEARCH-CONSOLE.md` | Search Console, verificaciones y datos estructurados |
| `PROTOCOLO-REVISION-CSS.md` | Auditoría de clases CSS y checklist de revisión |
| `SISTEMA-TIEMPO-REAL.md` | Datos en vivo y navegación con transiciones fluidas |
| `ESTADOS-VENEZUELA.md` | Entidades federales, capitales y corrección del mapa local |

## Sistema responsive (modular por dispositivo)

Los estilos base de cada bloque viven en `src/styles/*.css` y **todos los ajustes
de pantalla están separados por dispositivo** en `src/styles/responsive/`:

| Archivo | Dispositivo | Anchos |
|---|---|---|
| `desktop.css` | PC | desde 1181 px |
| `tablet.css` | Tablet | 721 – 1180 px (y vertical ≤ 980 px) |
| `mobile.css` | Móvil | hasta 720 px |
| `small.css` | Móvil pequeño | hasta 420 px |

`src/styles/responsive/index.css` los importa y declara el orden de capas
(`@layer base, responsive`): así los ajustes de pantalla **siempre ganan** a los
estilos base, sin importar cómo se empaqueten los archivos.

Los iconos están centralizados en `src/lib/icons.ts`, agrupados por familia. El test
`npm test` comprueba que ningún `<Icon name="...">` de las plantillas use un nombre
sin registrar.

## Dónde editar

- **Textos, precios, servicios y campañas:** `src/data/site.ts`
- **Páginas de servicio:** `src/data/services.ts` (6 servicios)
- **Política de privacidad y términos:** `src/data/legal.ts`
- **WhatsApp, correo y dominio:** `src/data/site.ts`
- **Colores, tipografías y estilos:** `src/styles/global.css`

El formulario de contacto guarda la solicitud en la tabla `leads` y abre WhatsApp
con el mensaje ya escrito. Las consultas se atienden en `/admin/leads/`.

## Rutas

El sitio se publica **solo en español**. Las rutas `/en/...` de la anterior versión
responden con un **301** a su equivalente en español (`src/middleware.ts`).

- `/` — portada
- `/servicios/` — hub de servicios
- `/servicios/seo/`, `/servicios/geo/`, `/servicios/automatizaciones/`,
  `/servicios/paginas-web/`, `/servicios/landing-pages/`,
  `/servicios/desarrollo-de-software/`
- `/nosotros/` — acerca de la empresa
- `/proyectos/`, `/blog/`
- `/legal/privacidad/` y `/legal/terminos/`
- `/admin/` — panel de administración (consultas, paquetes, proyectos, blog, redes)

Las antiguas Rutas comerciales (`/catalogo/*`, `/carrito/`, `/cotizacion/*`,
`/cuenta/*`, `/seguimiento/*`) y los servicios retirados redirigen con 301 a
`/servicios/` (`astro.config.mjs`).

## Base de datos

El esquema vive en `src/lib/db/schema.ts` y se sincroniza con:

```bash
npm run db:push
```

Los archivos de `drizzle/` son SQL histórico de referencia: se aplicaron antes de que
existiera un journal de migraciones. Por eso **no** se debe ejecutar
`drizzle-kit migrate` sobre la base actual (intentaría recrear tablas existentes).
Para un entorno nuevo, aplica el esquema con `db:push`; para generar SQL a partir de
cambios futuros, usa `npm run db:generate` después de crear un baseline.

**Al retirar el comercio, `db:push` eliminará tablas y columnas.** Haz una copia de
seguridad de la base antes de aplicarlo en producción.

El administrador inicial se crea una sola vez con:

```bash
npx tsx scripts/bootstrap-admin.ts
```

## Deploy (Render)

1. Sube el proyecto a GitHub.
2. Crea un **Web Service** en Render apuntando al repositorio (o importa `render.yaml`).
3. Build command: `npm ci && npm run build`
4. Start command: `node dist/server/entry.mjs`
5. Configura las variables de `.env.example` en el panel de Render. `DATABASE_URL`
   debe apuntar a la base PostgreSQL de Neon.
6. Añade `windytech.studio` como dominio canónico y verifica `/api/health`.
7. Ejecuta `npm run db:push` una vez contra la base y envía `/sitemap.xml` en Google
   Search Console y Bing Webmaster Tools.

Las cabeceras de seguridad y caché se aplican desde `src/middleware.ts`, así que no
dependen del proveedor de hosting.

El sitio incluye metadatos estructurados en español, páginas de servicio, una página
`/nosotros/`, preguntas frecuentes visibles, iconos para resultados de búsqueda, Open Graph
para vistas previas, directivas para rastreadores y `llms.txt` + `llms-full.txt`. Estas
mejoras ayudan a interpretar el contenido y a construir la entidad de la empresa, pero no
garantizan posiciones ni un panel de conocimiento automático. La guía completa está en
[`documentacion/SEO-GEO.md`](documentacion/SEO-GEO.md).

La portada incluye enlaces de compartir en WhatsApp, Facebook y LinkedIn, más una
acción para copiar el enlace; son enlaces directos y no cargan widgets externos de seguimiento.

## Imágenes (Cloudinary)

Las fotos de proyectos, publicaciones y tarjetas sociales se guardan en Cloudinary. El panel
firma la subida en el servidor y el navegador envía el archivo directamente a Cloudinary
(sin pasar por el servidor), con `f_auto,q_auto` en la entrega.

Variables de entorno:

| Variable | Dónde | Valor |
|---|---|---|
| `PUBLIC_CLOUDINARY_CLOUD_NAME` | `.env` y Render | `cxy5wtgr` (público) |
| `CLOUDINARY_API_KEY` | `.env` y Render | clave de la API (privada) |
| `CLOUDINARY_API_SECRET` | `.env` y Render | secret de la API (privado) |

Mientras falten esas variables, el panel responde
`Cloudinary no está configurado en este entorno` y el resto del sitio sigue funcionando.

Las carpetas permitidas son `windytech/proyectos`, `windytech/publicaciones`,
`windytech/media` y `windytech/redes`; el servidor valida la ruta antes de firmar.
Al borrar una publicación o un proyecto, sus imágenes se eliminan de Cloudinary.

## Pendientes antes de publicar

- [ ] Revisar el número de WhatsApp y el correo en `src/data/site.ts`.
- [ ] Revisar los textos legales con un abogado/contador.
- [ ] Confirmar que el dominio `windytech.studio` apunta al deploy.
- [ ] Configurar correo profesional (`hola@windytech.studio`) y redirigirlo si hace falta.
- [ ] Añadir analítica (GA4 o Plausible) cuando exista una cuenta.
- [ ] Verificar el sitio en Google Search Console y Bing Webmaster Tools y pegar los códigos en `site.verification`.
- [ ] Enviar el sitemap y ejecutar `npm run indexnow` después de cada despliegue.
- [ ] Crear Google Business Profile y Bing Places, y añadir sus URLs a `site.sameAs`.
- [ ] Crear/reclamar Instagram, LinkedIn y Facebook, y añadirlos a `site.sameAs`.
- [ ] Revisar `foundingDate` en `site.ts` si la empresa existe desde antes de 2026.
- [ ] Ejecutar `npm run db:push` con copia de seguridad para retirar las tablas de comercio.
