# Hosting and canonical host

## Canonical host decision

Canonical origin: **`https://www.tinkerfern.work`** (no trailing slash). This matches the host Vercel already serves and the URLs Search Console discovered.

The application emits:

- canonical and OG URLs on `www`,
- relative internal links,
- a sitemap and robots.txt using `www`,
- no trailing slashes in canonical/sitemap URLs,
- a 308 from apex `tinkerfern.work` to `www.tinkerfern.work`, which now agrees with the canonical.

## Observed live behaviour (2026-12-07)

`https://tinkerfern.work/` returns **308 → `https://www.tinkerfern.work/`**, and canonical/OG/sitemap URLs use `https://www.tinkerfern.work`. Apex is still reachable only through the redirect, which is the intended setup.

Do not flip the Vercel primary domain to apex unless the canonical is changed back and the whole site is rebuilt. One host must be primary.

## If the owner later prefers apex

1. Change the canonical constant in `src/config/site.ts` and `astro.config.mjs` to `https://tinkerfern.work`.
2. In Vercel → Project → Settings → Domains, make apex primary and redirect `www` to apex.
3. Rebuild and re-run `check:host`, `check:sitemap`, and a live canonical check.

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
