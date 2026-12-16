// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import optimizeImages from './integrations/optimize-images.mjs';
import { site } from './src/data/site.js';

// L'URL publique du site est définie dans src/data/site.js (site.url).
// Elle sert au sitemap, aux URL canoniques et à l'Open Graph.
export default defineConfig({
  site: site.url,
  trailingSlash: 'ignore',
  integrations: [optimizeImages(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
