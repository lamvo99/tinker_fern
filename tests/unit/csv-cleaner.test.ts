import { describe, expect, it } from 'vitest';
import { cleanCsv, normalizeDateCell } from '../../src/tools/csv-cleaner/logic';

describe('CSV cleaner', () => {
  it('trims cells, collapses spaces, drops empty rows/columns and removes duplicates', () => {
    const input = [
      'name, email, , joined,',
      ' An , an@example.com , , 2026/12/01 ,',
      'Binh,binh@example.com,,2026.12.02,',
      ', , , ,',
      'An,an@example.com,,2026-12-01,',
      'An,an@example.com,,2026-12-01,',
    ].join('\n');
    const result = cleanCsv(input);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.output).toBe(
      ['name,email,joined', 'An,an@example.com,2026-12-01', 'Binh,binh@example.com,2026-12-02'].join('\n'),
    );
    expect(result.stats).toMatchObject({
      rowsIn: 6,
      rowsOut: 3,
      duplicatesRemoved: 2,
      emptyRowsRemoved: 1,
      emptyColumnsRemoved: 2,
      datesNormalized: 2,
      columns: 3,
    });
  });

  it('quotes cells with commas, quotes and newlines on output', () => {
    const input = 'id,note\n1,"Hello, ""team""\nsecond line"\n';
    const result = cleanCsv(input, { normalizeDates: false, removeDuplicateRows: false });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.output).toContain('1,"Hello, ""team""');
    expect(result.output).toContain('second line"');
  });

  it('detects semicolon delimiters and keeps them in output', () => {
    const result = cleanCsv('name;city\nAn; Ha Noi \nBinh;Da Nang');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.output).toBe('name;city\nAn;Ha Noi\nBinh;Da Nang');
  });

  it('normalizes only unambiguous dates', () => {
    expect(normalizeDateCell('2026/12/01').value).toBe('2026-12-01');
    expect(normalizeDateCell('2026.1.9').value).toBe('2026-01-09');
    expect(normalizeDateCell('31/12/2026').value).toBe('2026-12-31');
    expect(normalizeDateCell('12/31/2026').value).toBe('2026-12-31');
    expect(normalizeDateCell('01/02/2026')).toEqual({ value: '01/02/2026', changed: false });
    expect(normalizeDateCell('2026-02-30')).toEqual({ value: '2026-02-30', changed: false });
    expect(normalizeDateCell('2026-12-01 10:30').changed).toBe(false);
  });

  it('reports errors for empty input and empty result', () => {
    expect(cleanCsv('   ')).toEqual({ ok: false, error: 'Paste CSV or load a .csv file to clean.' });
    const blank = cleanCsv(',,\n,,\n');
    expect(blank.ok).toBe(false);
  });

  it('supports optional BOM and newline-free standard output', () => {
    const result = cleanCsv('a,b\n1,2', { bom: true });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.output.startsWith('\uFEFF')).toBe(true);
  });
});
