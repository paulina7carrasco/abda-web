import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Publicado en GitHub Pages con dominio propio: https://abda.com.ar/
// `public/CNAME` es lo que le dice a GitHub Pages qué dominio usar (hace falta porque el
// despliegue es con un workflow de Actions, no directo desde una rama: ahí GitHub no lo arma solo).
// Un dominio propio no necesita `base` (esa carpeta solo hacía falta en paulina7carrasco.github.io/abda-web/).
export default defineConfig({
  site: 'https://abda.com.ar',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  build: {
    inlineStylesheets: 'always',
  },
});
