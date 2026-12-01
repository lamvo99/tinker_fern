# QA matrix — release coverage

| Area | Test | Pass criteria |
|---|---|---|
| Navigation | all nav links, breadcrumbs, footer | no dead links; current route indicated |
| Search | query, clear, no results, keyboard | correct results; no injection; focus stable |
| Tool state | idle/validating/processing/success/error | all states visible and announced |
| Storage | localStorage blocked/cleared/corrupt | app remains usable; safe defaults |
| File input | drag/drop, picker, wrong type, oversized | validated; clear actionable error |
| Export | copy, download, filename, MIME | output exact and correct extension/type |
| Privacy | inspect Network for all tools | no input/file payload leaves browser |
| PWA | install, update, offline, cache cleanup | no stale/broken assets; accurate offline state |
| SEO | static HTML, title, canonical, robots, sitemap | valid and unique metadata; crawlable links |
| Accessibility | keyboard, focus, labels, contrast, zoom | WCAG 2.2 AA target; no critical issue |
| Responsive | 320px to wide desktop | no unintended overflow or clipped controls |
| Performance | CWV, JS budget, tool processing | budgets met or documented approved exception |
| Browser | Edge/Chrome, Firefox core, Android Chrome | no critical compatibility failure |
| Content | claims, app links, guide sources | verified, no placeholder/legal misinformation |
