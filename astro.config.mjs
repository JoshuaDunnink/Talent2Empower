import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://talent2empower.nl',
  output: 'static',
  build: {
    assets: '_assets',
  },
  // Pages from before 25 December 2026, when begeleiding left this site (ticket I-02). The hosting
  // has no server redirects, so Astro writes small forwarding pages.
  redirects: {
    '/voor-sportverenigingen': '/turncoaching/',
    '/begeleiding': 'https://dynamic-iq.nl/',
    '/voor-ouders': 'https://dynamic-iq.nl/',
    '/checklist-ouders': 'https://dynamic-iq.nl/',
    '/voor-scholen': 'https://dynamic-iq.nl/',
    '/cofun': 'https://cofun.nl/',
    '/kennisbank': '/',
  },
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
