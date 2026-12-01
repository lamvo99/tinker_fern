# Production release checklist

## Product/content
- [x] Brand, canonical domain and logo configured (TinkerFern / `https://tinkerfern.work`; see `docs/BRAND.md`).
- [ ] Monitored contact address and legal operator identity finalized.
- [ ] All 15 tools implemented or scope explicitly reduced with owner approval.
- [ ] Every tool has specific content, limitations and privacy statement.
- [ ] Pixora/Namerly metadata, screenshots, platform requirements and official URLs verified.
- [ ] About, contact, privacy and terms reviewed and completed by owner.
- [ ] No lorem ipsum, placeholder CTA, fake ratings, fake testimonials or unsupported claims.

## Engineering
- [ ] Static build output; no server runtime/API route/database.
- [ ] Lint, format, typecheck, unit, integration, E2E and production build pass.
- [ ] Dependency/license/security review completed.
- [ ] CSP/security headers configured.
- [ ] File limits, MIME handling, object URL cleanup and worker teardown tested.
- [ ] No secrets in bundle.

## Privacy
- [ ] Network audit for every tool confirms no user input/file upload.
- [ ] Analytics optional and configured per policy; no payload capture.
- [ ] localStorage content documented; clear-local-data behavior tested.
- [ ] Service worker does not cache user files or sensitive data.

## UX/accessibility
- [ ] Desktop and mobile screenshots reviewed.
- [ ] 320px width, 200% zoom and keyboard-only checked.
- [ ] Contrast, labels, focus, error announcement and reduced motion checked.
- [ ] No blocking modal/pop-up on first visit.

## SEO/performance
- [ ] Static HTML includes title, H1, description, canonical and links.
- [ ] Sitemap and robots.txt valid; no draft/noindex mistakes.
- [ ] Structured data validated and matches visible content.
- [ ] Core Web Vitals targets measured; Lighthouse budgets pass or exception documented.
- [ ] Search Console property verified and sitemap submitted after launch.

## Deployment
- [ ] HTTPS, redirects, cache headers, 404 and security headers tested.
- [ ] Production smoke test for each route/tool category.
- [ ] Rollback path documented; previous deployment retained.
- [ ] Release notes and version tag created.
- [ ] Owner gives explicit release approval.
