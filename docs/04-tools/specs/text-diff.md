# Text Diff Checker

## Metadata
- **ID:** `text-diff`
- **Category:** Text & Data
- **Input:** original and modified text
- **Output:** line-based diff
- **Processing:** client-side only
- **Priority:** MVP

## UI/UX
- Two labeled text panels; mobile stacks vertically.
- Compare button; output shows added/removed/unchanged lines with text labels/icons as well as color.
- Swap, clear, copy unified/simple output.
- Keep input accessible; no color-only distinction.

## Logic and implementation notes
- Line-based diff with deterministic algorithm (Myers or approved tested library).
- Preserve line order and trailing newline status.
- Limit default each side 500 KiB; large inputs show warning and can cancel.
- Escape/render as text; no HTML injection.
- Worker for large diff.

## Acceptance test cases
1. identical text -> all unchanged.
2. insertion/deletion/change recognized.
3. empty vs nonempty.
4. CRLF and LF normalize for comparison but display note if needed.
5. Unicode lines safe.
6. adversarial large input stays responsive/cancel works.
7. screen reader announces added/removed text labels.

## Definition of done
- Meets this specification and shared tool lifecycle contract.
- Unit tests for pure logic and edge cases pass.
- Playwright E2E covers happy path, invalid input, reset, output action.
- Accessibility and network/privacy tests pass.
- Tool registry metadata, SEO content, related tools and docs are complete.
