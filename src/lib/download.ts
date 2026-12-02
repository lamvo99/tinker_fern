/** Browser download and clipboard helpers with lifecycle cleanup. */

import { trackResult } from './analytics';

export function sanitizeFilename(name: string, fallback = 'download'): string {
  const cleaned = name
    // eslint-disable-next-line no-control-regex -- strip control characters that are invalid in filenames
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.-]+|[.-]+$/g, '')
    .slice(0, 120);
  return cleaned || fallback;
}

export function replaceExtension(name: string, extension: string): string {
  const base = name.replace(/\.[^.]+$/, '') || 'image';
  return sanitizeFilename(`${base}.${extension}`);
}

export function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = sanitizeFilename(filename);
  anchor.rel = 'noopener';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  const format = filename.split('.').pop()?.toLowerCase();
  trackResult('download', format && format.length <= 5 ? format : undefined);
  // Give the browser a tick to start the download before releasing memory.
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadText(filename: string, text: string, mime = 'text/plain'): void {
  downloadBlob(filename, new Blob([text], { type: `${mime};charset=utf-8` }));
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      trackResult('copy');
      return true;
    }
  } catch {
    /* Fall through to the legacy path. */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (ok) trackResult('copy');
    return ok;
  } catch {
    return false;
  }
}
