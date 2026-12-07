import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { siteUrl } from './src/site/url';

const includeGallery = process.env['GALLERY'] === '1';
const sansFallbacks = ['ui-sans-serif', 'system-ui', 'sans-serif'];

export default defineConfig({
  site: siteUrl,
  output: 'static',
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['400', '500', '600', '700'],
      fallbacks: sansFallbacks,
    },
    {
      provider: fontProviders.google(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-jakarta',
      weights: ['600', '700', '800'],
      fallbacks: sansFallbacks,
    },
  ],
  integrations: [
    react(),
    sitemap({ filter: (page) => !page.includes('/gallery') }),
    {
      name: 'component-gallery',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev' || includeGallery) {
            injectRoute({ pattern: '/gallery', entrypoint: './src/gallery/Gallery.astro' });
          }
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
