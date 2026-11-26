import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import node from '@astrojs/node';

// El sitio se despliega en Render como servicio Node persistente.
// Las páginas de marketing siguen siendo estáticas; /api, /admin y las
// páginas de catálogo se renderizan bajo demanda (prerender = false).
export default defineConfig({
  site: 'https://windytech.studio',
  integrations: [icon()],
  adapter: node({ mode: 'standalone' }),
  output: 'server',
  // Detrás de Render/Cloudflare el origen puede llegar como http/https o
  // apex/www. Nuestro middleware y `sameOrigin()` comparan el host real.
  security: {
    checkOrigin: false,
  },
  // El sitio dejó de vender equipos y se enfocó en servicios digitales.
  // Estas redirecciones conservan el valor SEO de las URLs antiguas.
  redirects: {
    // Servicios que cambiaron de nombre o se agruparon.
    '/servicios/automatizacion-whatsapp/': '/servicios/automatizaciones/',
    '/servicios/marketing-seo/': '/servicios/seo/',
    '/servicios/redes-e-infraestructura/': '/servicios/',
    '/servicios/equipos-informaticos/': '/servicios/',
    // El catálogo y el área de cliente ya no existen.
    '/catalogo': '/servicios/',
    '/catalogo/[...slug]': '/servicios/',
    '/carrito': '/servicios/',
    '/cotizacion': '/servicios/',
    '/cotizacion/[...slug]': '/servicios/',
    '/seguimiento': '/servicios/',
    '/seguimiento/[...slug]': '/servicios/',
    '/cuenta': '/servicios/',
    '/cuenta/[...slug]': '/servicios/',
    // Corrección del mapa local: "Valle de Aragua" es una región y
    // "Portuguesa" es un estado, no una ciudad de Barinas.
    '/valle-de-aragua/': '/la-victoria/',
    '/portuguesa/': '/guanare/',
  },
  // Precarga los enlaces al pasar el ratón para que la navegación cliente sea
  // casi instantánea, incluso en páginas renderizadas bajo demanda.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  build: {
    format: 'directory',
    // Hojas grandes como archivos con hash (caché de un año); solo se inlinian
    // las muy pequeñas para no hacer una petición extra por unas pocas reglas.
    inlineStylesheets: 'auto',
  },
  server: {
    host: true,
  },
});
