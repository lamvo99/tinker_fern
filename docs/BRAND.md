# TinkerFern Brand Reference

**Brand:** TinkerFern  
**Tagline:** Simple, Useful Online Tools  
**Canonical origin:** `https://tinkerfern.work`  
**Canonical hostname:** `tinkerfern.work`

## Positioning

TinkerFern is a simple, useful, privacy-friendly collection of online tools. The
site exists to finish everyday tasks quickly: text, data, images, colors and
calculations. Normal tool use happens locally in the browser, without a backend,
account or upload.

TinkerFern also serves as a discovery platform for related applications,
including Pixora and Namerly, but only after their product details and download
links are verified.

## Logo and assets

| Asset | Path | Use |
| --- | --- | --- |
| Logo mark | `public/logo.svg` | Header, footer, press/use |
| Favicon | `public/favicon.svg` | Browser tab |
| PWA icons | `public/icons/icon-192.png`, `icon-512.png` | Installed app |
| Maskable icon | `public/icons/icon-maskable-512.png` | Android adaptive icon |
| Apple touch icon | `public/icons/apple-touch-icon.png` | iOS home screen |
| Social image | `public/og-default.png` | Open Graph / Twitter cards |

The mark uses mint `#62E6C5` and periwinkle `#8B9CFF` tiles on a dark navy
`#0F172A` app-icon background. The existing interface accent colors remain in
the design tokens; the logo is the primary new brand signal.

Regenerate the PNG assets with:

```bash
npm run icons
```

The generator is dependency-free and derives from the same geometry as the SVG
logo. Do not replace one asset family without regenerating the others.

## Source of truth

- **Runtime name, tagline, description, URL, storage keys:** `src/config/site.ts`
- **Build-time canonical origin:** `SITE_URL`, defaulted in `astro.config.mjs`
- **PWA name and colors:** `public/manifest.webmanifest`
- **Service worker cache namespace:** `public/sw.js`
- **Contact/operator environment values:** `.env.example`

## SEO and canonical behavior

- Every page canonical points at `https://tinkerfern.work`.
- Sitemap and `robots.txt` use the same canonical origin.
- Open Graph site name is `TinkerFern`.
- The site title pattern is `Page title | TinkerFern`.
- The home title is `TinkerFern — Simple, Useful Online Tools`.

## Storage namespace

Local preferences use:

- `tinkerfern.theme.v1`
- `tinkerfern.favorites.v1`
- `tinkerfern.recent.v1`

The service worker caches use `tinkerfern-shell-v2` and
`tinkerfern-runtime-v2`. The version bump prevents a renamed brand from serving
old cached pages.

## Still owner-supplied

The domain and brand are supplied. The following must not be invented:

- A real monitored contact email (`PUBLIC_CONTACT_EMAIL`)
- Legal operator identity, address and jurisdiction
- Legal review of privacy and terms
- Verified Pixora/Namerly product metadata and download links
- Deployment, DNS, TLS, Store listing or search-console status

A successful local build does not prove that `tinkerfern.work` is registered,
deployed, indexed or reachable.
