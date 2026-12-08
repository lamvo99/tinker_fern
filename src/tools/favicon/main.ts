import { zipSync } from 'fflate';
import {
  FAVICON_PNG_SIZES,
  ICO_SIZES,
  buildIco,
  headSnippet,
  manifestJson,
  type RenderedIcon,
} from '../../lib/favicon';
import { decodeImageFile, formatBytes, releaseImage, required, setStatus, type ImageFileInfo } from '../../lib/tool-ui';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';

const MAX_BYTES = 10 * 1024 * 1024;

async function renderIcon(info: ImageFileInfo, size: number): Promise<Uint8Array> {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable.');
  const scale = Math.min(size / info.width, size / info.height);
  const width = info.width * scale;
  const height = info.height * scale;
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(info.source, (size - width) / 2, (size - height) / 2, width, height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('The icon could not be encoded.');
  return new Uint8Array(await blob.arrayBuffer());
}

export function mountFaviconGenerator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="favicon-generator"]');
  if (!root) return;

  const zone = required<HTMLElement>('#fv-zone', root);
  const fileInput = required<HTMLInputElement>('#fv-file', root);
  const status = required<HTMLElement>('#fv-status', root);
  const panel = required<HTMLElement>('#fv-panel', root);
  const preview = required<HTMLImageElement>('#fv-preview', root);
  const meta = required<HTMLElement>('#fv-meta', root);
  const generateButton = required<HTMLButtonElement>('#fv-generate', root);
  const clearButton = required<HTMLButtonElement>('#fv-clear', root);

  let info: ImageFileInfo | null = null;
  let previewUrl: string | null = null;

  const revoke = (url: string | null): null => {
    if (url) URL.revokeObjectURL(url);
    return null;
  };

  const load = async (file: File): Promise<void> => {
    if (file.size > MAX_BYTES) {
      setStatus(status, 'That image is larger than the 10 MiB limit.', 'error');
      return;
    }
    setStatus(status, 'Reading image locally…', 'info');
    try {
      const decoded = await decodeImageFile(file);
      releaseImage(info);
      info = decoded;
      previewUrl = revoke(previewUrl);
      previewUrl = URL.createObjectURL(file);
      preview.src = previewUrl;
      preview.alt = `Preview of ${file.name}`;
      meta.textContent = `${file.name} · ${decoded.width}×${decoded.height} · ${formatBytes(file.size)}`;
      panel.hidden = false;
      generateButton.disabled = false;
      setDropzoneFile(zone, file.name, 'Choose a different image, or drop/paste a square logo.');
      setStatus(status, 'Image loaded. Generate the ICO and PNG package.', 'success');
    } catch (error) {
      info = null;
      panel.hidden = true;
      generateButton.disabled = true;
      setStatus(status, error instanceof Error ? error.message : 'That image could not be read.', 'error');
      resetDropzone(
        zone,
        'Drop a square logo or image',
        'PNG, JPG or WebP · up to 10 MiB · transparent backgrounds welcome',
      );
    }
  };

  setupDropzone({ zone, input: fileInput, onFile: (file) => void load(file) });

  generateButton.addEventListener('click', async () => {
    if (!info) return;
    generateButton.disabled = true;
    setStatus(status, 'Rendering icons locally…', 'info');
    try {
      const rendered = await Promise.all(
        FAVICON_PNG_SIZES.map(async (size) => ({ size, png: await renderIcon(info as ImageFileInfo, size) })),
      );
      const bySize = new Map(rendered.map((icon) => [icon.size, icon]));
      const icoIcons = ICO_SIZES.map((size) => bySize.get(size)).filter(Boolean) as RenderedIcon[];
      const files: Record<string, Uint8Array> = {
        'favicon.ico': buildIco(icoIcons),
        'favicon-16x16.png': bySize.get(16)!.png,
        'favicon-32x32.png': bySize.get(32)!.png,
        'apple-touch-icon.png': bySize.get(180)!.png,
        'android-chrome-192x192.png': bySize.get(192)!.png,
        'android-chrome-512x512.png': bySize.get(512)!.png,
        'site.webmanifest': new TextEncoder().encode(manifestJson()),
        'head-snippet.html': new TextEncoder().encode(headSnippet()),
      };
      const zipped = zipSync(files, { level: 6 });
      downloadBlob('favicon-package.zip', new Blob([new Uint8Array(zipped)], { type: 'application/zip' }));
      setStatus(status, 'ZIP created with ICO, PNGs, manifest and head snippet.', 'success');
    } catch (error) {
      setStatus(status, error instanceof Error ? error.message : 'The icon package could not be created.', 'error');
    } finally {
      generateButton.disabled = false;
    }
  });

  clearButton.addEventListener('click', () => {
    releaseImage(info);
    info = null;
    previewUrl = revoke(previewUrl);
    preview.removeAttribute('src');
    panel.hidden = true;
    generateButton.disabled = true;
    fileInput.value = '';
    resetDropzone(
      zone,
      'Drop a square logo or image',
      'PNG, JPG or WebP · up to 10 MiB · transparent backgrounds welcome',
    );
    setStatus(status, 'Cleared. The image was released from this tab.', 'info');
    fileInput.focus();
  });

  setStatus(status, 'Choose an image to generate favicons locally.');
}
