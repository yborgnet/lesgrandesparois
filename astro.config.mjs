// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Aperçu GitHub Pages servi sous /lesgrandesparois/. À la mise en ligne sur
// lesgrandesparois.com : construire avec BASE_PATH=/ (voir README).
const base = process.env.BASE_PATH || '/lesgrandesparois/';
const enLigne = base === '/';

export default defineConfig({
  site: enLigne ? 'https://lesgrandesparois.com' : 'https://yborgnet.github.io',
  base,
  trailingSlash: 'always',
  integrations: enLigne ? [sitemap()] : [],
});
