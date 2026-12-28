import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORIES } from '../../src/data/categories';
import { APPS, VERIFIED_APPS, validateAppEntry } from '../../src/data/apps';
import { PUBLISHED_TOOLS, TOOLS, getToolsByCategory } from '../../src/tools/registry';

const ROOT = join(process.cwd());

const EXPECTED_IDS = [
  'json-formatter',
  'text-toolkit',
  'text-diff',
  'base64',
  'qr-generator',
  'password-generator',
  'uuid-generator',
  'color-palette',
  'color-converter',
  'percentage-calculator',
  'date-calculator',
  'unit-converter',
  'image-compressor',
  'word-counter',
  'url-encoder-decoder',
  'unix-timestamp-converter',
  'hash-generator',
  'jwt-decoder',
  'json-to-csv',
  'csv-to-json',
  'case-converter',
  'remove-duplicate-lines',
  'sort-lines',
  'remove-extra-spaces',
  'jpg-to-pdf',
  'merge-pdf',
  'split-pdf',
  'color-contrast-checker',
  'image-to-base64',
  'json-yaml',
  'organize-pdf',
  'exif-remover',
  'favicon-generator',
  'pdf-to-jpg',
  'pdf-to-text',
  'pdf-workspace',
  'heic-to-jpg',
  'csv-cleaner',
];

describe('tool registry and documentation compliance', () => {
  it('contains the documented MVP tools plus the audit additions in registry order', () => {
    expect(TOOLS.map((tool) => tool.id)).toEqual(EXPECTED_IDS);
    expect(PUBLISHED_TOOLS).toHaveLength(38);
    expect(PUBLISHED_TOOLS.filter((tool) => tool.category === 'pdf')).toHaveLength(7);
    expect(PUBLISHED_TOOLS.find((tool) => tool.id === 'csv-to-json')?.maxInputBytes).toBe(5 * 1024 * 1024);
  });

  it('has complete, unique metadata for every tool', () => {
    for (const tool of TOOLS) {
      expect(tool.seo.title.length).toBeGreaterThan(10);
      expect(tool.seo.description.length).toBeGreaterThan(40);
      expect(tool.seo.intro.length).toBeGreaterThan(40);
      expect(tool.seo.faq.length).toBeGreaterThanOrEqual(2);
      expect(tool.seo.howItWorks.length).toBeGreaterThanOrEqual(2);
      expect(tool.seo.limitations.length).toBeGreaterThanOrEqual(1);
      expect(tool.keywords.length).toBeGreaterThanOrEqual(3);
      expect(tool.relatedToolIds.length).toBeGreaterThanOrEqual(1);
      expect(tool.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Array.isArray(tool.relatedGuides)).toBe(true);
      expect(Array.isArray(tool.relatedApps)).toBe(true);
      expect(tool.localProcessing).toBe(true);
      expect(tool.slug).toBe(tool.id);
    }
    expect(new Set(TOOLS.map((tool) => tool.seo.title)).size).toBe(TOOLS.length);
    expect(new Set(TOOLS.map((tool) => tool.seo.description)).size).toBe(TOOLS.length);
  });

  it('only references existing related tools', () => {
    const ids = new Set<string>(TOOLS.map((tool) => tool.id));
    for (const tool of TOOLS) {
      for (const related of tool.relatedToolIds) {
        expect(ids.has(related)).toBe(true);
        expect(related).not.toBe(tool.id);
      }
    }
  });

  it('assigns every tool to a valid category and every category has tools', () => {
    for (const tool of TOOLS) {
      expect(CATEGORIES.some((category) => category.id === tool.category)).toBe(true);
    }
    for (const category of CATEGORIES) {
      expect(getToolsByCategory(category.id).length).toBeGreaterThan(0);
    }
  });

  it('has a unit test and an E2E test for every tool', () => {
    const unitTestNames = readdirSync(join(ROOT, 'tests', 'unit'));
    const e2eTestNames = readdirSync(join(ROOT, 'tests', 'e2e'));
    const unitKeys: Record<string, string> = {
      'json-formatter': 'json.test.ts',
      'text-toolkit': 'text.test.ts',
      'text-diff': 'diff.test.ts',
      base64: 'base64.test.ts',
      'qr-generator': 'qr.test.ts',
      'password-generator': 'password.test.ts',
      'uuid-generator': 'uuid.test.ts',
      'color-palette': 'color.test.ts',
      'color-converter': 'color-converter.test.ts',
      'percentage-calculator': 'percentage.test.ts',
      'date-calculator': 'date.test.ts',
      'unit-converter': 'units.test.ts',
      'image-compressor': 'image.test.ts',
      'word-counter': 'word-counter.test.ts',
      'url-encoder-decoder': 'url-encoder.test.ts',
      'unix-timestamp-converter': 'unix-timestamp.test.ts',
      'hash-generator': 'hash-generator.test.ts',
      'jwt-decoder': 'jwt-decoder.test.ts',
      'json-to-csv': 'json-csv.test.ts',
      'csv-to-json': 'json-csv.test.ts',
      'case-converter': 'text.test.ts',
      'remove-duplicate-lines': 'text.test.ts',
      'sort-lines': 'text.test.ts',
      'remove-extra-spaces': 'text.test.ts',
      'jpg-to-pdf': 'pdf.test.ts',
      'merge-pdf': 'pdf.test.ts',
      'split-pdf': 'pdf.test.ts',
      'color-contrast-checker': 'color-contrast.test.ts',
      'image-to-base64': 'image-base64.test.ts',
      'json-yaml': 'json-yaml.test.ts',
      'organize-pdf': 'pdf.test.ts',
      'exif-remover': 'exif.test.ts',
      'favicon-generator': 'favicon.test.ts',
      'pdf-to-jpg': 'pdf.test.ts',
      'pdf-to-text': 'pdf-text.test.ts',
      'pdf-workspace': 'pdf.test.ts',
      'heic-to-jpg': 'heic-to-jpg.test.ts',
      'csv-cleaner': 'csv-cleaner.test.ts',
    };
    const e2eKeys: Record<string, string> = {
      'case-converter': 'text-presets.spec.ts',
      'remove-duplicate-lines': 'text-presets.spec.ts',
      'sort-lines': 'text-presets.spec.ts',
      'remove-extra-spaces': 'text-presets.spec.ts',
    };
    for (const tool of TOOLS) {
      const unitName = unitKeys[tool.id];
      expect(unitName).toBeDefined();
      expect(unitTestNames).toContain(unitName);
      expect(existsSync(join(ROOT, 'tests', 'e2e', e2eKeys[tool.id] ?? `${tool.id}.spec.ts`))).toBe(true);
      expect(e2eTestNames.length).toBeGreaterThan(0);
    }
  });

  it('has complete guide content with valid related tools or apps', () => {
    const guideDir = join(ROOT, 'src', 'content', 'guides');
    const files = readdirSync(guideDir).filter((file) => file.endsWith('.md'));
    expect(files.length).toBeGreaterThanOrEqual(6);
    const ids = new Set<string>(TOOLS.map((tool) => tool.id));
    const appIds = new Set<string>(APPS.map((app) => app.id));
    const parseList = (value: string | undefined): string[] =>
      (value ?? '')
        .split(',')
        .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    for (const file of files) {
      const content = readFileSync(join(guideDir, file), 'utf8');
      expect(content).toMatch(/^---/);
      expect(content).toMatch(/title: '.+'/);
      expect(content).toMatch(/description: '.+'/);
      expect(content).toMatch(/reviewed: '\d{4}-\d{2}-\d{2}'/);
      const relatedToolsLine = /^relatedTools: \[(.*)\]$/m.exec(content);
      const relatedAppsLine = /^relatedApps: \[(.*)\]$/m.exec(content);
      expect(relatedToolsLine, `${file} relatedTools`).not.toBeNull();
      const relatedTools = parseList(relatedToolsLine?.[1]);
      const relatedApps = parseList(relatedAppsLine?.[1]);
      expect(relatedTools.length + relatedApps.length, `${file} related target`).toBeGreaterThan(0);
      for (const id of relatedTools) expect(ids.has(id), `${file} unknown tool ${id}`).toBe(true);
      for (const id of relatedApps) expect(appIds.has(id), `${file} unknown app ${id}`).toBe(true);
      expect(content.split(/\s+/).length).toBeGreaterThan(300);
    }

    for (const tool of TOOLS) {
      for (const guideSlug of tool.relatedGuides) {
        expect(files, `${tool.id} references unknown guide ${guideSlug}`).toContain(`${guideSlug}.md`);
      }
    }
  });

  it('publishes only verified app claims and keeps pending apps unpublished', () => {
    expect(VERIFIED_APPS).toHaveLength(2);
    expect(VERIFIED_APPS.map((app) => app.slug)).toEqual(['batchlume', 'namerly']);
    expect(APPS.some((app) => app.status === 'pending-verification')).toBe(false);
    for (const app of APPS) {
      if (app.status === 'verified') {
        expect(validateAppEntry(app)).toEqual([]);
        expect(Object.values(app.downloads ?? {}).every((url) => /^https:\/\//.test(url ?? ''))).toBe(true);
        expect(app.platforms.length).toBeGreaterThan(0);
        expect((app.features ?? []).length).toBeGreaterThan(0);
        expect(app.description?.length ?? 0).toBeGreaterThanOrEqual(80);
      } else {
        expect(app.tagline).toBe('Pending verification');
      }
    }
  });

  it('keeps password generation free of Math.random and network calls', () => {
    const source = readFileSync(join(ROOT, 'src', 'tools', 'password', 'logic.ts'), 'utf8');
    expect(source).not.toMatch(/Math\.random\s*\(/);
    expect(source).toContain('crypto.getRandomValues');
  });

  it('keeps tool modules free of network APIs', () => {
    const toolsDir = join(ROOT, 'src', 'tools');
    const files: string[] = [];
    const walk = (directory: string): void => {
      for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (/\.(ts|astro)$/.test(entry.name)) files.push(path);
      }
    };
    walk(toolsDir);
    for (const file of files) {
      const source = readFileSync(file, 'utf8');
      expect(source).not.toMatch(/\bfetch\s*\(/);
      expect(source).not.toMatch(/XMLHttpRequest/);
      expect(source).not.toMatch(/sendBeacon/);
      expect(source).not.toMatch(/new WebSocket/);
    }
  });
});
