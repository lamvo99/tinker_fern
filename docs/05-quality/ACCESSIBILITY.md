# Accessibility requirements (WCAG 2.2 AA target)

- Semantic landmarks: header, nav, main, footer; one clear H1 per page.
- Every form control has visible label; placeholders are not labels.
- Full keyboard operation; logical focus order; no keyboard trap except correctly managed modal.
- Visible focus indicator with sufficient contrast and area.
- Use text plus icon/state, never color alone for diff/status/errors.
- Contrast targets: text 4.5:1 normal, 3:1 large; UI components/focus 3:1 where required.
- Touch target design goal >=44x44 CSS px; review WCAG 2.2 target size criteria and exceptions.
- Respect reduced motion; no flashing.
- Announce asynchronous status and validation via live regions.
- Dialog focus moves in, remains contained, closes with Escape and returns to trigger.
- Support 200% zoom and reflow at 320 CSS px; code/output may use labeled horizontal scroll region.
- Image previews have useful alt text; decorative images empty alt.
- Automated axe test is not sufficient: perform manual keyboard and screen-reader spot checks.
