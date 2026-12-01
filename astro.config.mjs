// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://tinkerfern.work';

// Static output only. No adapter, no SSR, no server runtime.
export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/offline') && !page.includes('/search'),
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname !== '/') {
          url.pathname = url.pathname.replace(/\/+$/, '');
          item.url = url.href;
        }
        return item;
      },
    }),
  ],
  vite: {
    // Expose the canonical origin to client/build config even though it is not
    // a PUBLIC_ variable. The value is public by definition (canonical URLs).
    define: {
      'import.meta.env.SITE_URL': JSON.stringify(process.env.SITE_URL ?? ''),
    },
  },
  devToolbar: { enabled: false },
});
