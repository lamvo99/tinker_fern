import { describe, expect, it } from 'vitest';
import { csvToJson, detectDelimiter, jsonToCsv } from '../../src/lib/json-csv';

describe('json/csv conversion', () => {
  it('converts objects to a union header and RFC 4180 rows', () => {
    const result = jsonToCsv('[{"a":1,"b":"x,y"},{"a":2,"c":true}]');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.output).toBe('a,b,c\n1,"x,y",\n2,,true');
    expect(result.rows).toBe(2);
    expect(result.columns).toBe(3);
  });

  it('wraps a single object into one row', () => {
    const result = jsonToCsv('{"a":1,"b":"x"}');
    expect(result.ok && result.output).toBe('a,b\n1,x');
  });

  it('flattens nested objects up to the configured depth', () => {
    const result = jsonToCsv('{"user":{"name":"A","address":{"city":"Hanoi"}}}', { maxDepth: 3 });
    expect(result.ok && result.output).toBe('user.name,user.address.city\nA,Hanoi');
    const shallow = jsonToCsv('{"user":{"name":"A","address":{"city":"Hanoi"}}}', { maxDepth: 1 });
    expect(shallow.ok && shallow.output).toBe('user.name,user.address\nA,"{""city"":""Hanoi""}"');
  });

  it('supports semicolon, CRLF, BOM and formula protection', () => {
    const result = jsonToCsv('[{"a":"=1+1","b":"x;y"}]', {
      delimiter: ';',
      newline: '\r\n',
      bom: true,
      protectFormulas: true,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.output.startsWith('\uFEFF')).toBe(true);
    expect(result.output).toContain("'=1+1");
    expect(result.output).toContain('"x;y"');
    expect(result.output).toContain('\r\n');
  });

  it('round-trips JSON → CSV → JSON with type inference', () => {
    const original = [
      { a: 1, b: 'x,y', c: true },
      { a: 2, b: 'line\nbreak', c: false },
    ];
    const csv = jsonToCsv(JSON.stringify(original));
    expect(csv.ok).toBe(true);
    if (!csv.ok) return;
    const back = csvToJson(csv.output, { inferTypes: true });
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(JSON.parse(back.output)).toEqual(original);
  });

  it('detects semicolon and parses multiline quoted cells', () => {
    expect(detectDelimiter('a;b;c\n1;2;3')).toBe(';');
    const result = csvToJson('name,note\nA,"line one\nline two"');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(JSON.parse(result.output)).toEqual([{ name: 'A', note: 'line one\nline two' }]);
  });

  it('supports CSV without a header as arrays', () => {
    const result = csvToJson('1,2\n3,4', { header: false });
    expect(result.ok).toBe(true);
    if (result.ok)
      expect(JSON.parse(result.output)).toEqual([
        ['1', '2'],
        ['3', '4'],
      ]);
  });

  it('reports invalid JSON and empty input', () => {
    expect(jsonToCsv('{bad').ok).toBe(false);
    expect(jsonToCsv('[]').ok).toBe(false);
    expect(jsonToCsv('').ok).toBe(false);
    expect(csvToJson('').ok).toBe(false);
  });
});
