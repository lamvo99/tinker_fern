/** Pure helpers for the HEIC to JPG converter. */
import { isHeicFile } from '../../lib/heic';

export const HEIC_MAX_FILES = 20;
export const HEIC_MAX_BYTES = 20 * 1024 * 1024;
export const HEIC_MIN_QUALITY = 40;
export const HEIC_DEFAULT_QUALITY = 92;
export const HEIC_EXTENSIONS = /\.(heic|heif)$/i;

export interface HeicCandidate {
  name: string;
  type: string;
  size: number;
}

export function isHeicCandidate(file: Pick<HeicCandidate, 'name' | 'type'>): boolean {
  return isHeicFile(file);
}

export function validateHeicCandidate(file: HeicCandidate): string | null {
  if (!isHeicCandidate(file)) return 'Not a HEIC or HEIF file. Choose a .heic or .heif photo.';
  if (file.size === 0) return 'That file is empty.';
  if (file.size > HEIC_MAX_BYTES) return 'That photo is larger than the 20 MiB limit.';
  return null;
}

export function clampQuality(value: number): number {
  if (!Number.isFinite(value)) return HEIC_DEFAULT_QUALITY;
  return Math.min(100, Math.max(HEIC_MIN_QUALITY, Math.round(value)));
}

/** Build a safe, collision-free .jpg filename from a source .heic/.heif name. */
function sanitizeStem(value: string): string {
  let output = '';
  for (const char of value) {
    if (char.codePointAt(0)! < 32 || /[<>:"/\\|?*]/.test(char)) output += '-';
    else output += char;
  }
  return output;
}

export function jpgName(originalName: string, used: Set<string> = new Set()): string {
  const base = sanitizeStem(originalName.replace(/^.*[\\/]/, '').replace(HEIC_EXTENSIONS, '') || 'image')
    .replace(/[. ]+$/g, '')
    .trim();
  const stem = base || 'image';
  let candidate = `${stem}.jpg`;
  let index = 2;
  while (used.has(candidate.toLowerCase())) {
    candidate = `${stem}-${index}.jpg`;
    index += 1;
  }
  used.add(candidate.toLowerCase());
  return candidate;
}

export function conversionSummary(total: number, converted: number, failed: number): string {
  const parts = [`${converted} of ${total} photo${total === 1 ? '' : 's'} converted to JPG`];
  if (failed > 0) parts.push(`${failed} failed`);
  return `${parts.join(' · ')}. Files are ready to download.`;
}
