import { describe, expect, it } from 'vitest';
import { joinTextItems, pageDocument } from '../../src/lib/pdf-text';

describe('pdf text extraction helpers', () => {
  it('joins items with spaces and honours end-of-line flags', () => {
    expect(
      joinTextItems([
        { str: 'Hello', hasEOL: false },
        { str: 'world', hasEOL: true },
        { str: 'Second line', hasEOL: true },
      ]),
    ).toBe('Hello world\nSecond line');
  });

  it('does not invent spaces before existing whitespace', () => {
    expect(joinTextItems([{ str: 'Hello ' }, { str: 'world' }])).toBe('Hello world');
  });

  it('adds optional page markers', () => {
    expect(pageDocument(['One', 'Two'], true)).toBe('--- Page 1 ---\n\nOne\n\n--- Page 2 ---\n\nTwo');
    expect(pageDocument(['One', 'Two'], false)).toBe('One\n\nTwo');
  });
});
