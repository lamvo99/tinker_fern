import { expect, type Page } from '@playwright/test';

export async function gotoRoute(page: Page, path: string): Promise<void> {
  const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
  expect(response?.status(), `route ${path} should respond 200`).toBe(200);
  await page.waitForLoadState('load');
}

export async function readClipboard(page: Page): Promise<string> {
  const text = await page.evaluate(() => navigator.clipboard.readText());
  // Windows clipboard normalizes LF to CRLF; compare logical text.
  return text.replace(/\r\n/g, '\n');
}

export interface ImageOptions {
  width?: number;
  height?: number;
  mime?: 'image/png' | 'image/jpeg' | 'image/webp';
  transparent?: boolean;
}

/** Generates a real image in the browser and returns it as an uploadable buffer. */
export async function makeImageBuffer(
  page: Page,
  options: ImageOptions = {},
): Promise<{ name: string; mimeType: string; buffer: Buffer }> {
  const { width = 240, height = 160, mime = 'image/png', transparent = false } = options;
  const base64 = await page.evaluate(
    async ({ width: w, height: h, mime: type, transparent: alpha }) => {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('no canvas');
      if (!alpha) {
        context.fillStyle = '#3157D5';
        context.fillRect(0, 0, w, h);
      }
      context.fillStyle = '#FFFFFF';
      context.fillRect(w * 0.1, h * 0.1, w * 0.3, h * 0.3);
      context.fillStyle = '#18202B';
      context.font = '24px sans-serif';
      context.fillText('TinkerFern', w * 0.1, h * 0.75);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.92));
      if (!blob) throw new Error('encoding failed');
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let binary = '';
      for (const byte of bytes) binary += String.fromCharCode(byte);
      return btoa(binary);
    },
    { width, height, mime, transparent },
  );
  const extension = mime === 'image/jpeg' ? 'jpg' : mime.replace('image/', '');
  return {
    name: `fixture.${extension}`,
    mimeType: mime,
    buffer: Buffer.from(base64, 'base64'),
  };
}

export async function uploadImage(page: Page, inputSelector: string, options: ImageOptions = {}): Promise<void> {
  const file = await makeImageBuffer(page, options);
  await page.setInputFiles(inputSelector, file);
}

export function signatureOf(buffer: Buffer): string {
  return Array.from(buffer.subarray(0, 12))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function isPng(buffer: Buffer): boolean {
  return signatureOf(buffer).startsWith('89504e470d0a1a0a');
}

export function isJpeg(buffer: Buffer): boolean {
  return signatureOf(buffer).startsWith('ffd8ff');
}

export function isWebp(buffer: Buffer): boolean {
  return signatureOf(buffer).startsWith('52494646') && buffer.subarray(8, 12).toString('ascii') === 'WEBP';
}
