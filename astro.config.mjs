import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://bryangallardo.dev',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    icon({
      include: {
        ph: [
          'arrow-up-right',
          'arrow-right',
          'arrow-left',
          'download-simple',
          'github-logo',
          'linkedin-logo',
          'list',
          'x',
          'envelope-simple',
          'rss-simple',
          'arrow-down',
        ],
      },
    }),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
