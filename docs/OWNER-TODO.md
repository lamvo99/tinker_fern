# Owner TODO — external inputs and approvals

These items cannot be completed truthfully by the engineering agent. They are release blockers or inputs for backlog tasks.

## Hosting and search

1. **Canonical host** (T1.1): `https://www.tinkerfern.work` is now the canonical origin and matches the live Vercel redirect. Confirm the Vercel primary domain remains `www.tinkerfern.work`; do not flip it to apex without rebuilding canonical URLs. See `docs/HOSTING.md` if apex is preferred later.
2. Confirm one trailing-slash convention. Project convention is no trailing slash; host must 301 `/tools/` → `/tools`.
3. Verify Search Console and Bing Webmaster; supply DNS/meta tokens (T2.2), submit `sitemap.xml`, check Coverage at 7/14/28 days.

## Identity and content

4. Real monitored contact email (`PUBLIC_CONTACT_EMAIL`). Still unset after Batchlume privacy policy publication; `/privacy/batchlume` and `/contact` intentionally link to available contact options instead of showing an invented address. Supply and configure before Partner Center submission.
5. Legal operator name, address, jurisdiction; legal review of Privacy and Terms.
6. Approved About/team wording (no invented credentials).
7. Native-speaker review of the 12 localized home pages (`es`, `pt`, `fr`, `de`, `it`, `ru`, `id`, `ja`, `ko`, `zh`, `ar`, `vi`) before paid promotion. Automated completeness and layout checks pass, but tone and market vocabulary still need a human check.

## Apps (T4.1/T4.2)

7. **Namerly product data:** the Namerly listing and product page are now verified against the Namerly source/documentation, real screenshots and Microsoft Store link on 2026-12-21. Owner should still confirm the live Store price (website uses the owner-supplied US$4.99; older internal Namerly docs mention a US$14.99 target), current version, Store association/publication state and any regional availability differences. For **Pixora**, still supply slug, name, tagline, description, platforms, official store/download URL, version, price/free tier, data handling, 3–6 screenshots with alt text, icon, feature list and related web tools. Mark `verified` only after checking every field.

## Measurement / monetisation

8. Choose analytics vendor and endpoint (T2.1). Options: Plausible, Umami, Cloudflare Web Analytics. No vendor is configured by default. If enabling, set `PUBLIC_ANALYTICS_ENABLED=true` and `PUBLIC_ANALYTICS_ENDPOINT`; events are allowlisted tool lifecycle events with tool IDs only (never input, files, filenames or output), and DNT/GPC are respected.
9. Decide whether ads will be enabled (T3.x). If yes: AdSense/ad-network publisher ID, CMP choice, consent regions, ads.txt lines. Code requires `ADS_ENABLED=true` and `PUBLIC_ADS_CLIENT`; slots are allowlisted to guides plus non-sensitive calculator and colour tools only and never appear on security, token or private-file tools. Default builds render no ads and load no ad script.
10. Approve privacy copy for the analytics/ads configuration actually chosen. The current `/privacy`, `/about`, `/contact` and footer copy is truthful for the default off state and switches text when the build flags are enabled, but legal review is still required.
11. Supply `PUBLIC_LEGAL_ENTITY` and `PUBLIC_STUDIO_NAME` for the About operator table (optional slots; no entity is invented).

## Backlog research and licenses

11. Keyword data export for N0 (Search Console/Keyword Planner) — no invented volumes.
12. Approve WASM codec licenses for F1/F2/N3 (`@jsquash/*`, libheif is LGPL and needs explicit approval).
13. Decide whether to proceed with HEIC support given the LGPL license question.
