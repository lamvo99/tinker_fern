# Hosting and canonical host

## Canonical host decision

Canonical origin: **`https://tinkerfern.work`** (apex, no `www`, no trailing slash).

The application already emits:

- canonical and OG URLs on apex,
- relative internal links,
- a sitemap and robots.txt using apex,
- no trailing slashes in canonical/sitemap URLs.

## Observed live mismatch (2026-12-02)

`https://tinkerfern.work/` returns **308 → `https://www.tinkerfern.work/`**, while every canonical says apex. Both `/tools` and `/tools/` return 200.

This is a hosting/DNS configuration issue, not a code issue. The owner must choose one of:

### Option A — keep apex (recommended, matches current canonical)

1. In Vercel → Project → Settings → Domains, set `tinkerfern.work` as the **primary** domain and redirect `www.tinkerfern.work` to it.
2. Keep `vercel.json` as committed. It sets `trailingSlash: false` and 301s `/:path+/` → `/:path+`.
3. Re-run:
   ```bash
   curl -sI https://www.tinkerfern.work/tools | grep -iE '^(HTTP|location)'
   curl -sI https://tinkerfern.work/tools/ | grep -iE '^(HTTP|location)'
   ```
   Expect one 301 hop to `https://tinkerfern.work/tools`, then 200.

### Option B — switch to www

1. Set `SITE_URL=https://www.tinkerfern.work` in the build environment.
2. Rebuild so canonical, OG, sitemap and robots all use www.
3. Keep the existing apex→www redirect.
4. Re-run all checks with `SITE_URL` set to www.

## Headers

- `vercel.json` applies security headers on Vercel, including a **Report-Only** CSP (ads will require allowlisting before enforcement).
- `public/_headers` provides the same for Netlify/Cloudflare Pages compatible hosts.
- Hashed assets are immutable for one year; `sw.js` is `no-cache`.

## Verification

```bash
npm run build
npm run seo:lint
npm run check:host
npm run check:sitemap
```

Live checks after deployment:

```bash
curl -sI https://tinkerfern.work/tools | head -5
curl -sI https://tinkerfern.work/tools/ | head -5
curl -s https://tinkerfern.work/robots.txt
curl -s https://tinkerfern.work/sitemap.xml | head
curl -sI https://tinkerfern.work/ | grep -iE 'strict-transport|x-content-type|referrer-policy|content-security|permissions-policy'
```
