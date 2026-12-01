# Traffic, conversion and privacy-conscious measurement

## Distribution channels
- Organic search: task-specific tools and high-quality guides.
- Social short-form: demos showing a task and result; link to exact tool.
- Communities: answer relevant questions with value first; no spam.
- Product launches: publish useful tool bundles and app updates.
- Shareability: copy result/link where no user data is embedded; never create public share links without backend.

## Measurement model
Preferred baseline: Google Search Console for search visibility. Optional privacy-friendly aggregate analytics can measure route visits and events if policy/consent requirements are met.

Allowed event names (no arbitrary properties):
- `tool_open` {tool_id}
- `tool_start` {tool_id}
- `tool_complete` {tool_id}
- `tool_error` {tool_id, error_code}
- `app_cta_click` {app_id, placement_id}
- `guide_open` {guide_id}

Forbidden event properties: input text, output, filenames, file type if it can reveal sensitive info, password, URL payload, clipboard content, image metadata, exact file size unless justified and aggregated.

## Conversion UX
- Contextual app card after successful task or in related tools area.
- Use honest copy such as “For recurring batch workflows, see Pixora” only after features verified.
- No forced install interstitial, fake download button, dark pattern, notification request on first visit.
- Track app CTA click separately from actual app installation; don't claim download equals install.

## Review cadence
- Weekly during first 8 weeks: Search Console indexing/errors, broken routes, tool failures, app CTA events.
- Monthly: query/page performance, improve high-impression low-CTR pages, improve pages with exits/error rate, retire thin pages.
- After 6–8 weeks baseline: define realistic targets; don't invent targets before data.
