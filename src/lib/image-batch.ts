export interface BatchResult {
  name: string;
  originalBytes: number;
  outputBytes: number;
}

export function safeBaseName(filename: string): string {
  const base = filename.replace(/\.[^.]+$/, '') || 'image';
  return (
    Array.from(base)
      .map((char) => (char.charCodeAt(0) < 32 ? '-' : char))
      .join('')
      .replace(/[<>:"/\\|?*]/g, '-')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 80) || 'image'
  );
}

export function uniqueOutputName(filename: string, extension: string, used: Set<string>): string {
  const base = safeBaseName(filename);
  let candidate = `${base}-compressed.${extension}`;
  let index = 2;
  while (used.has(candidate)) {
    candidate = `${base}-compressed-${index}.${extension}`;
    index += 1;
  }
  used.add(candidate);
  return candidate;
}

export function savingsPercent(originalBytes: number, outputBytes: number): number {
  if (originalBytes <= 0) return 0;
  return ((originalBytes - outputBytes) / originalBytes) * 100;
}

export function totalBytes(results: BatchResult[]): { original: number; output: number } {
  return results.reduce(
    (total, result) => ({
      original: total.original + result.originalBytes,
      output: total.output + result.outputBytes,
    }),
    { original: 0, output: 0 },
  );
}
