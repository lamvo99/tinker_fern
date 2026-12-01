# Screen specifications and acceptance

This file defines the 15 route templates. Individual route metadata is driven by typed content and tool registry.

## S01 Home
**Goal:** help user discover and launch a task quickly.  
**Primary action:** search or choose popular tool.  
**Acceptance:** first viewport contains value statement, search, and at least 4 popular tools; no modal/pop-up on first visit; mobile navigation accessible.

## S02 Tools index
**Goal:** browse all tools.  
**Controls:** search, category chips, sort (popular/name).  
**Acceptance:** filtering updates without full reload; URL query optional and sanitized; keyboard focus remains stable; zero-result recovery.

## S03 Category detail
**Goal:** discover tools in one category.  
**Acceptance:** unique category intro and list; canonical URL; links to every included tool; no empty category.

## S04 Tool detail
**Goal:** complete one task.  
**Acceptance:** tool module loaded, controls labelled, processing status announced, output actions available, related links below main task, tool-specific tests pass.

## S05 Guides index
**Goal:** find useful educational content.  
**Acceptance:** crawlable cards, categories, unique descriptions, no auto-generated thin pages.

## S06 Guide detail
**Goal:** answer a specific question and connect to a tool.  
**Acceptance:** article has original useful content, citations when factual, working tool link, accessible TOC when long, reviewed date only if reviewed.

## S07 Apps index
**Goal:** discover apps by platform/use case.  
**Acceptance:** only verified products and current platform metadata; filter controls usable by keyboard.

## S08 App detail
**Goal:** evaluate/download an app.  
**Acceptance:** truthful features, screenshots with alt text, platform requirements, privacy claims reviewed, verified outbound download links.

## S09 About
**Goal:** explain studio/platform and editorial/quality principles.  
**Acceptance:** no invented company identity or credentials; TinkerFern brand is configured, while legal operator and contact details remain owner-supplied.

## S10 Privacy
**Goal:** transparently explain local processing, storage, analytics and third-party links.  
**Acceptance:** actual implementation matches policy; state local storage keys; analytics vendor/config if present; contact/legal owner provided before release.

## S11 Terms
**Goal:** explain acceptable use, limitations, intellectual property and liability in plain language.  
**Acceptance:** legal review by owner; no copied generic terms claimed as legal advice.

## S12 Contact
**Goal:** give a reliable feedback route.  
**Acceptance:** no fake contact form that needs backend; use verified email or issue/report link configured by owner. Explain no file attachment unless explicitly supported.

## S13 Search results
**Goal:** find matching tools, guides and apps.  
**Acceptance:** deterministic local search; query shown safely as text; no HTML injection; no result content indexed as crawlable duplicate pages.

## S14 Offline fallback
**Goal:** explain offline state and let user navigate cached tools.  
**Acceptance:** no false promise that uncached tool assets work offline; include retry and home link.

## S15 404
**Goal:** recover from invalid URL.  
**Acceptance:** helpful message, search, popular tools, home link; correct 404 status on host where supported.
