// @ts-check
import { defineConfig } from 'astro/config';

const site = 'https://www.tinkerfern.work';

// Static output only. No adapter, no SSR, no server runtime.
export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  redirects: {
    '/tools/image-resizer': '/tools/image-compressor?mode=resize',
    '/tools/image-converter': '/tools/image-compressor?mode=convert',
    '/tools/batch-image-compressor': '/tools/image-compressor?mode=batch',
  },
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [],
  markdown: {
    // High-contrast token colours keep code comments readable on the dark code background.
    shikiConfig: { theme: 'github-dark-high-contrast' },
  },
  vite: {
    // Expose the canonical origin to client/build config even though it is not
    // a PUBLIC_ variable. The value is public by definition (canonical URLs).
    define: {
      'import.meta.env.SITE_URL': JSON.stringify('https://www.tinkerfern.work'),
    },
  },
  devToolbar: { enabled: false },
});
