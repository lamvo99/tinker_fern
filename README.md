# TinkerFern

Simple, useful, privacy-friendly online tools at **https://tinkerfern.work**.

TinkerFern is a static Astro site with 16 browser tools. Every tool runs entirely in the browser: there is no backend, database, account system or file upload.

## Brand

| Item                  | Value                                 |
| --------------------- | ------------------------------------- |
| Brand name            | TinkerFern                            |
| Tagline               | Simple, Useful Online Tools           |
| Canonical origin      | `https://www.tinkerfern.work`         |
| Canonical hostname    | `www.tinkerfern.work`                 |
| Logo                  | `public/logo.svg`                     |
| Favicon / app icons   | `public/favicon.svg`, `public/icons/` |
| Brand source of truth | `src/config/site.ts`                  |

The wordmark is rendered from the supplied TinkerFern mark: four rounded tiles in mint (`#62E6C5`) and periwinkle (`#8B9CFF`), with a plus sign. `npm run icons` regenerates the PNG app icons and Open Graph image.

## Requirements

- Node.js 22+
- npm 10+
- Chromium (installed automatically for Playwright with `npx playwright install chromium`)

## Commands

```bash
npm install                 # install dependencies
npm run dev                 # development server (http://localhost:4321)
npm run build               # static production build in dist/
npm run preview             # preview the built static site
npm run typecheck           # Astro + TypeScript diagnostics
npm run lint                # ESLint
npm run format:check        # Prettier check
npm run test:unit           # Vitest
npm run test:e2e            # build + Playwright
npm run seo:lint            # static title/canonical/OG checks
npm run check:links         # internal links + inbound minimum
npm run check:sitemap       # sitemap/canonical/lastmod checks
npm run check:host          # canonical host consistency
npm run check:ads           # ads.txt / ADS_ENABLED gate
npm run lighthouse          # 5-URL mobile Lighthouse baseline
npm run baseline:screens    # 240 screenshots (3 viewports × light/dark)
npm run verify              # full lint/type/unit/build/SEO/browser/axe gate
npm run release:check       # owner-value release gate
npm run icons               # regenerate icons, favicon and og-default
```

## Configuration

| Variable                   | Purpose                                                                         | Default               |
| -------------------------- | ------------------------------------------------------------------------------- | --------------------- |
| `SITE_URL`                 | Deprecated override; canonical origin is fixed to `https://www.tinkerfern.work` | —                     |
| `PUBLIC_CONTACT_EMAIL`     | Monitored contact/support address shown on `/contact`, `/about`, `/privacy`     | `qingxun5201314@gmail.com` |
| `PUBLIC_STUDIO_NAME`       | Public brand name                                                               | `TinkerFern`          |
| `PUBLIC_LEGAL_ENTITY`      | Legal entity shown in the About operator table                                  | `XingZhuang`          |
| `PUBLIC_GSC_VERIFICATION`  | Optional Google Search Console HTML-tag verification token                      | unset                 |
| `PUBLIC_ANALYTICS_ENABLED` | Optional extra privacy-wrapper event forwarding (Vercel Web Analytics is built in on production) | `false` |
| `PUBLIC_ANALYTICS_ENDPOINT`| HTTPS endpoint used only when the optional forwarder is enabled                 | unset                 |

Build with production values:

```bash
PUBLIC_CONTACT_EMAIL=qingxun5201314@gmail.com \
PUBLIC_LEGAL_ENTITY="XingZhuang" \
npm run build
```

`qingxun5201314@gmail.com` is the default public support address; override it with another monitored inbox when needed. Production `www.tinkerfern.work` loads cookieless Vercel Web Analytics from `/_vercel/insights/script.js` (owner must enable Web Analytics in Vercel), and loads no analytics on local/preview/test hosts. `npm run release:check` fails on placeholder content.

## Structure

```text
src/
  components/        shell, UI and tool components
  config/site.ts     brand, URL, storage keys, file limits
  content/guides/    six original markdown guides
  data/              categories and app catalog
  layouts/           base, tool and document layouts
  lib/               storage, search, download, color, image, worker helpers
  pages/             all static routes
  styles/            design tokens and global CSS
  tools/             registry + one folder per tool (logic, UI, client module)
public/              logo, manifest, service worker, icons, security headers
tests/unit/          Vitest logic tests
tests/e2e/           Playwright tool, SEO, PWA, privacy, a11y and responsive tests
docs/                product documentation, plans, QA and release reports
```

## Deployment

1. Run `npm run verify` and `npm run release:check` with production values.
2. Upload `dist/` to a static host over HTTPS at `tinkerfern.work`.
3. Apply the headers in `public/_headers` (Netlify/Cloudflare Pages compatible) or translate them to your host configuration.
4. Ensure unknown paths return `404.html`, and `/tools/` style trailing slashes redirect to the canonical no-slash URL.
5. Verify `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` and offline reload after the service worker installs.

No external services, credentials or runtime secrets are required.

## Privacy

All tool input is processed in browser memory; HEIC decoding uses a local decoder script downloaded on first use. Preferences are limited to a theme value, favorite tool IDs and recent tool IDs under `tinkerfern.*.localStorage` keys. Production uses cookieless Vercel Web Analytics for aggregate page views and allowlisted non-content events, and Store links carry UTM campaign codes; no tool input, filenames or outputs are sent. The service worker caches only site assets, never user files or generated outputs. See `/privacy` for the full policy.

## Known release blockers

Brand, canonical domain and logo are configured. A monitored contact address, legal operator identity/address, legal review and verified app metadata remain owner-supplied. The app detail template publishes only verified entries; no placeholder claims or links are generated.
