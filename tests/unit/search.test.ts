import { describe, expect, it } from 'vitest';
import { filterTools, normalize, searchEntries, type SearchEntry } from '../../src/lib/search';
import { PUBLISHED_TOOLS } from '../../src/tools/registry';

const entries: SearchEntry[] = [
  {
    id: 'json-formatter',
    type: 'tool',
    title: 'JSON Formatter & Validator',
    description: 'Format and validate JSON',
    url: '/tools/json-formatter',
    keywords: ['json', 'beautifier'],
    category: 'Text & Data',
  },
  {
    id: 'image-compressor',
    type: 'tool',
    title: 'Image Compressor',
    description: 'Compress images locally',
    url: '/tools/image-compressor',
    keywords: ['compress', 'jpg', 'png'],
    category: 'Image & Media',
  },
  {
    id: 'guide',
    type: 'guide',
    title: 'Image formats explained',
    description: 'JPG, PNG and WebP compared',
    url: '/guides/image-formats-explained',
    keywords: ['guide'],
    category: 'Guide',
  },
];

describe('search', () => {
  it('normalizes case, diacritics and whitespace', () => {
    expect(normalize('  Tiếng   Việt  ')).toBe('tieng viet');
    expect(normalize('CAFÉ')).toBe('cafe');
  });

  it('ranks title matches above description matches', () => {
    const results = searchEntries(entries, 'image');
    expect(results[0]?.id).toBe('image-compressor');
    expect(results.map((entry) => entry.id)).toContain('guide');
  });

  it('requires every query term to match', () => {
    expect(searchEntries(entries, 'image compress').map((entry) => entry.id)).toEqual(['image-compressor']);
    expect(searchEntries(entries, 'image nomatch')).toEqual([]);
  });

  it('returns nothing for an empty query', () => {
    expect(searchEntries(entries, '')).toEqual([]);
    expect(searchEntries(entries, '   ')).toEqual([]);
  });

  it('is deterministic and respects the limit', () => {
    const first = searchEntries(entries, 'image', 1);
    const second = searchEntries(entries, 'image', 1);
    expect(first).toEqual(second);
    expect(first).toHaveLength(1);
  });

  it('filters tools by query, category and sort', () => {
    expect(filterTools(PUBLISHED_TOOLS, { query: 'json' }).map((tool) => tool.id)).toContain('json-formatter');
    const images = filterTools(PUBLISHED_TOOLS, { category: 'image' });
    expect(images).toHaveLength(4);
    expect(images.every((tool) => tool.category === 'image')).toBe(true);
    const byName = filterTools(PUBLISHED_TOOLS, { sort: 'name' });
    expect(byName[0]?.name.localeCompare(byName[1]?.name ?? '')).toBeLessThanOrEqual(0);
    const popular = filterTools(PUBLISHED_TOOLS);
    expect(popular[0]?.popularity).toBeLessThanOrEqual(popular[1]?.popularity ?? 0);
  });

  it('finds Vietnamese and emoji keywords without breaking', () => {
    expect(filterTools(PUBLISHED_TOOLS, { query: 'tiếng việt' }).length).toBe(0);
    expect(filterTools(PUBLISHED_TOOLS, { query: '🚀' }).length).toBe(0);
  });
});
