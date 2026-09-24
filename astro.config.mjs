import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://talent2empower.nl',
  output: 'static',
  build: {
    assets: '_assets',
  },
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // Thank-you pages are noindex and have no place in the sitemap.
      filter: (page) => !page.includes('/bedankt/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
