import { buildImageOutput, bytesToBase64, outputExtension, type DataUrlMode } from './logic';
import { formatBytes, required, setStatus } from '../../lib/tool-ui';
import { copyTextToClipboard, downloadText } from '../../lib/download';

const MAX_BYTES = 8 * 1024 * 1024;

interface LoadedImage {
  width: number;
  height: number;
  size: number;
  type: string;
}

function detectImageType(file: File, head: Uint8Array): string | null {
  const ascii = String.fromCharCode(...head);
  if (head[0] === 0x89 && ascii.slice(1, 4) === 'PNG') return 'image/png';
  if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return 'image/jpeg';
  if (ascii.slice(0, 4) === 'RIFF' && ascii.slice(8, 12) === 'WEBP') return 'image/webp';
  if (ascii.slice(0, 4) === 'GIF8') return 'image/gif';
  const text = ascii.trimStart().toLowerCase();
  if (file.type === 'image/svg+xml' || text.startsWith('<svg') || text.startsWith('<?xml')) return 'image/svg+xml';
  return null;
}

export function mountImageBase64(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="image-to-base64"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#ib-file', root);
  const status = required<HTMLElement>('#ib-status', root);
  const previewPanel = required<HTMLElement>('#ib-preview-panel', root);
  const preview = required<HTMLImageElement>('#ib-preview', root);
  const meta = required<HTMLElement>('#ib-meta', root);
  const modeSelect = required<HTMLSelectElement>('#ib-mode', root);
  const sizeNote = required<HTMLElement>('#ib-size-note', root);
  const copyButton = required<HTMLButtonElement>('#ib-copy', root);
  const downloadButton = required<HTMLButtonElement>('#ib-download', root);
  const outputField = required<HTMLElement>('#ib-output-field', root);
  const output = required<HTMLTextAreaElement>('#ib-output', root);
  const length = required<HTMLElement>('#ib-length', root);
  const clearButton = required<HTMLButtonElement>('#ib-clear', root);

  let info: LoadedImage | null = null;
  let previewUrl: string | null = null;
  let base64 = '';
  let mime = '';
  let filename = 'image';

  const revoke = (url: string | null): null => {
    if (url) URL.revokeObjectURL(url);
    return null;
  };

  const render = (): void => {
    if (!base64) return;
    const value = buildImageOutput(base64, mime, modeSelect.value as DataUrlMode, filename);
    output.value = value;
    length.textContent = `${value.length.toLocaleString()} characters`;
    outputField.hidden = false;
    sizeNote.textContent = `Base64 is about 33% larger than the ${formatBytes(info?.size ?? 0)} image.`;
    copyButton.disabled = false;
    downloadButton.disabled = false;
  };

  const load = async (file: File): Promise<void> => {
    if (file.size > MAX_BYTES) {
      setStatus(status, 'That image is larger than the 8 MiB limit.', 'error');
      return;
    }
    setStatus(status, 'Reading image locally…', 'info');
    try {
      const head = new Uint8Array(await file.slice(0, 512).arrayBuffer());
      const detected = detectImageType(file, head);
      if (!detected) throw new Error('Unsupported image format. Use PNG, JPEG, WebP, GIF or SVG.');
      const url = URL.createObjectURL(file);
      const dimensions = await new Promise<{ width: number; height: number }>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
        image.onerror = () => reject(new Error('The image could not be decoded.'));
        image.src = url;
      });
      const bytes = new Uint8Array(await file.arrayBuffer());
      base64 = bytesToBase64(bytes);
      mime = detected;
      filename = file.name.replace(/\.[^.]+$/, '') || 'image';
      info = { ...dimensions, size: file.size, type: detected };
      previewUrl = revoke(previewUrl);
      previewUrl = url;
      preview.src = url;
      preview.alt = `Preview of ${file.name}`;
      meta.textContent = `${file.name} · ${dimensions.width}×${dimensions.height} · ${formatBytes(file.size)}`;
      previewPanel.hidden = false;
      render();
      setStatus(status, 'Base64 generated in this tab. The image was not uploaded.', 'success');
    } catch (error) {
      base64 = '';
      info = null;
      previewPanel.hidden = true;
      outputField.hidden = true;
      copyButton.disabled = true;
      downloadButton.disabled = true;
      const message = error instanceof Error ? error.message : 'That image could not be read.';
      setStatus(status, `${file.name}: ${message}`, 'error');
    }
  };

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) void load(file);
  });

  modeSelect.addEventListener('change', render);

  copyButton.addEventListener('click', async () => {
    if (!output.value) return;
    const ok = await copyTextToClipboard(output.value);
    setStatus(status, ok ? 'Output copied.' : 'Copy failed. Select the output manually.', ok ? 'success' : 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!output.value) return;
    const mode = modeSelect.value as DataUrlMode;
    downloadText(`${filename}-base64.${outputExtension(mode)}`, output.value, 'text/plain');
    setStatus(status, 'Download started.', 'success');
  });

  clearButton.addEventListener('click', () => {
    info = null;
    previewUrl = revoke(previewUrl);
    preview.removeAttribute('src');
    base64 = '';
    output.value = '';
    outputField.hidden = true;
    previewPanel.hidden = true;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    fileInput.value = '';
    setStatus(status, 'Cleared. The image data was released from this tab.', 'info');
    fileInput.focus();
  });

  setStatus(status, 'Choose an image to generate a data URL locally.');
}
