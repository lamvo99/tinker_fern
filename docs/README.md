# TinkerFern — Engineering & Product Docs

**Status:** implementation baseline / brand and canonical domain configured.  
**Product principle:** no custom backend; static-first, client-side tools, privacy-forward.  
**Audience:** OpenCode and human reviewer.

## How to use this documentation
1. Read `01-product/MASTER_PRD.md`, `01-product/SCOPE_AND_DECISIONS.md`, `03-architecture/ARCHITECTURE.md`.
2. Read design docs and inspect `assets/ui-reference/` before coding UI.
3. Read each tool specification under `04-tools/` and implement through the shared Tool Registry.
4. Follow `05-quality/TEST_STRATEGY.md` and each tool's acceptance cases.
5. Work through `07-release/PHASED_IMPLEMENTATION.md`; do not skip gates.
6. Release only when `07-release/RELEASE_CHECKLIST.md` is fully green.

## Document map
- `01-product/`: vision, scope, personas, requirements, decisions.
- `02-design/`: UI/UX, screen inventory, design tokens, interaction and responsive rules.
- `03-architecture/`: static architecture, folder structure, code standards, dependencies, privacy/security, PWA.
- `04-tools/`: catalog, tool contract, detailed specifications and acceptance tests.
- `05-quality/`: test strategy, QA matrix, accessibility, performance.
- `06-growth/`: SEO, content and distribution strategy, measurement without mandatory backend.
- `07-release/`: phased execution, CI, release gates and operations.
- `08-research/`: market references, source register and research limitations.
- `assets/ui-reference/`: SVG reference mockups and diagrams. These are design references, not final assets.

## Important implementation constraints
- Do not add a database, API server, user account system, cloud upload, or server-side file processing.
- Do not add AI/API features requiring secret keys.
- Tools must work without network after page/tool assets are cached, where technically feasible.
- No file is transmitted to the site owner by tool operation. Any optional third-party analytics must be documented and disabled by default until configured.
- Brand name, logo and canonical domain are TinkerFern / `https://tinkerfern.work`; do not change them without updating `src/config/site.ts`, the manifest and SEO tests. Contact, social handles, legal business details and app store URLs remain owner-supplied. Never invent them.
- Use exact tool catalog IDs and specs; don't add tools beyond approved scope without a documented decision.
