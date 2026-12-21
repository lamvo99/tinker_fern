import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  NAMERLY_COMPARE_PATH,
  NAMERLY_FAQS,
  NAMERLY_FREE_PRO_ROWS,
  NAMERLY_GETTING_STARTED_PATH,
  NAMERLY_PRODUCT_PATH,
  NAMERLY_SCREENSHOTS,
  NAMERLY_STORE_URL,
  NAMERLY_STORE_URL_VI,
} from '../../src/data/namerly';
import { getApp } from '../../src/data/apps';

const ROOT = join(process.cwd());

const newGuides = [
  'namerly-getting-started',
  'how-to-rename-multiple-files-in-windows',
  'how-to-rename-files-with-sequential-numbers',
  'how-to-rename-photo-files-in-bulk',
  'how-to-avoid-file-renaming-conflicts',
  'namerly-free-vs-pro',
];

describe('Namerly product content', () => {
  it('uses the verified Microsoft Store links and product paths', () => {
    expect(NAMERLY_STORE_URL).toBe('https://apps.microsoft.com/detail/9p6cdd45psmd?hl=en-US&gl=US');
    expect(NAMERLY_STORE_URL_VI).toContain('9p6cdd45psmd');
    expect(NAMERLY_STORE_URL_VI).toContain('hl=vi-VN');
    expect(NAMERLY_PRODUCT_PATH).toBe('/apps/namerly');
    expect(NAMERLY_GETTING_STARTED_PATH).toBe('/guides/namerly-getting-started');
    expect(NAMERLY_COMPARE_PATH).toBe('/compare/namerly-vs-other-batch-file-renamers');
    const app = getApp('namerly');
    expect(app).toBeDefined();
    expect(app?.downloads?.windows).toBe(NAMERLY_STORE_URL);
    expect(app?.platforms).toEqual(['windows']);
    expect(app?.verifiedAt).toBe('2026-12-21');
  });

  it('ships the real screenshots and icon as optimized local assets', () => {
    expect(NAMERLY_SCREENSHOTS).toHaveLength(4);
    expect(existsSync(join(ROOT, 'public', 'namerly', 'namerly-icon.png'))).toBe(true);
    for (const shot of NAMERLY_SCREENSHOTS) {
      expect(shot.alt.length).toBeGreaterThan(30);
      expect(shot.width).toBe(1600);
      expect(shot.height).toBe(900);
      expect(existsSync(join(ROOT, 'public', `${shot.basePath.slice(1)}-800.webp`))).toBe(true);
      expect(existsSync(join(ROOT, 'public', `${shot.basePath.slice(1)}-1600.webp`))).toBe(true);
    }
  });

  it('states the Free/Pro limits and current lifetime price without duplicate or banned claims', () => {
    const rows = NAMERLY_FREE_PRO_ROWS.map((row) => `${row.feature} ${row.free} ${row.pro}`).join('\n');
    expect(rows).toContain('200');
    expect(rows).toContain('5 simple presets');
    expect(rows).toContain('last 10 resolved batches');
    expect(rows).toContain('Regex replace');
    expect(rows).toContain('metadata');
    expect(rows).toContain('Recursive folder inclusion');
    expect(rows).toContain('Auto-skip conflicts');
    const faqText = NAMERLY_FAQS.map((item) => `${item.question} ${item.answer}`).join('\n');
    expect(faqText).toContain('US$4.99');
    expect(faqText).toContain('not a recurring subscription');
    expect(faqText).toContain('does not require you to sign in');
    expect(faqText).toContain('no analytics, telemetry, advertising');
    expect(faqText).toContain('renames files only');
    expect(faqText).not.toMatch(/AI[- ]powered|cloud service|subscription plan/i);
    expect(NAMERLY_FAQS.length).toBeGreaterThanOrEqual(10);
  });

  it('keeps product markdown files complete and free of placeholder text', () => {
    const compare = readFileSync(
      join(ROOT, 'src', 'content', 'compare', 'namerly-vs-other-batch-file-renamers.md'),
      'utf8',
    );
    expect(compare).toContain('Bulk Rename Utility');
    expect(compare).toContain('Advanced Renamer');
    expect(compare).toContain('PowerRename');
    expect(compare).toContain('21 December 2026');
    expect(compare).toContain('https://www.bulkrenameutility.co.uk/');
    expect(compare).toContain('https://www.advancedrenamer.com/');
    expect(compare).toContain('https://learn.microsoft.com/en-us/windows/powertoys/powerrename');
    expect(compare).not.toMatch(/TODO|PLACEHOLDER|lorem ipsum/i);

    for (const slug of newGuides) {
      const content = readFileSync(join(ROOT, 'src', 'content', 'guides', `${slug}.md`), 'utf8');
      expect(content, slug).toMatch(/category: software/);
      expect(content, slug).toMatch(/relatedApps: \['namerly'\]/);
      expect(content, slug).toMatch(/reviewed: '2026-12-21'/);
      expect(content, slug).not.toMatch(/TODO|PLACEHOLDER|lorem ipsum/i);
      expect(content.split(/\s+/).length, slug).toBeGreaterThan(600);
    }
  });

  it('does not fabricate ratings, reviews or unsupported schema claims', () => {
    const sources = [
      JSON.stringify({ faqs: NAMERLY_FAQS, rows: NAMERLY_FREE_PRO_ROWS }),
      readFileSync(join(ROOT, 'src', 'pages', 'apps', '[slug].astro'), 'utf8'),
      readFileSync(join(ROOT, 'src', 'content', 'compare', 'namerly-vs-other-batch-file-renamers.md'), 'utf8'),
    ].join('\n');
    expect(sources).not.toMatch(/aggregateRating|ratingValue|reviewCount|testimonials?/i);
    expect(sources).not.toMatch(/AI[- ]powered/i);
  });
});
