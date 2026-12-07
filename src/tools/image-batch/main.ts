import { zipSync } from 'fflate';
import { extensionForFormat, mimeForFormat } from '../../lib/image';
import { decodeImageFile, formatBytes, releaseImage, required, setStatus, type ImageFileInfo } from '../../lib/tool-ui';
import { drawToCanvas, encodeCanvas } from '../../lib/image-canvas';
import { downloadBlob } from '../../lib/download';
import { savingsPercent, totalBytes, uniqueOutputName } from './logic';

type OutputFormat = 'jpeg' | 'png' | 'webp';

interface Item {
  id: number;
  file: File;
  result?: { blob: Blob; name: string };
}

const MAX_FILES = 20;
const MAX_TOTAL = 150 * 1024 * 1024;

export function mountBatchImageCompressor(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="batch-image-compressor"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#bc-file', root);
  const status = required<HTMLElement>('#bc-status', root);
  const list = required<HTMLElement>('#bc-list', root);
  const empty = required<HTMLElement>('#bc-empty', root);
  const formatSelect = required<HTMLSelectElement>('#bc-format', root);
  const qualityInput = required<HTMLInputElement>('#bc-quality', root);
  const qualityValue = required<HTMLElement>('#bc-quality-value', root);
  const backgroundField = required<HTMLElement>('#bc-bg-field', root);
  const backgroundInput = required<HTMLInputElement>('#bc-bg', root);
  const runButton = required<HTMLButtonElement>('#bc-run', root);
  const clearButton = required<HTMLButtonElement>('#bc-clear', root);
  const downloadButton = required<HTMLButtonElement>('#bc-download', root);
  const totalMeta = required<HTMLElement>('#bc-total', root);

  let items: Item[] = [];
  let counter = 0;

  const usedNames = (): Set<string> => new Set(items.map((item) => item.result?.name).filter(Boolean) as string[]);

  const render = (): void => {
    list.textContent = '';
    empty.hidden = items.length > 0;
    runButton.disabled = items.length === 0;
    clearButton.disabled = items.length === 0;
    const results = items.filter((item) => item.result);
    const totals = totalBytes(
      results.map((item) => ({
        name: item.file.name,
        originalBytes: item.file.size,
        outputBytes: item.result?.blob.size ?? 0,
      })),
    );
    totalMeta.textContent = `${items.length} file${items.length === 1 ? '' : 's'} · ${formatBytes(
      items.reduce((sum, item) => sum + item.file.size, 0),
    )}`;

    if (results.length === items.length && results.length > 0) {
      const percent = savingsPercent(totals.original, totals.output).toFixed(1);
      totalMeta.textContent = `${results.length} files · ${percent}% smaller in total`;
    }

    for (const item of items) {
      const row = document.createElement('li');
      row.className = 'batch-row';
      const name = document.createElement('span');
      name.className = 'batch-row-name';
      name.textContent = item.file.name;
      const size = document.createElement('span');
      size.className = 'batch-row-size';
      if (item.result) {
        const percent = savingsPercent(item.file.size, item.result.blob.size);
        size.textContent = `${formatBytes(item.file.size)} → ${formatBytes(item.result.blob.size)} (${percent.toFixed(0)}%)`;
        const download = document.createElement('button');
        download.type = 'button';
        download.className = 'btn btn-ghost btn-sm';
        download.textContent = 'Save';
        download.setAttribute('aria-label', `Download ${item.result.name}`);
        download.addEventListener('click', () => {
          if (item.result) downloadBlob(item.result.name, item.result.blob);
        });
        row.append(name, size, download);
      } else {
        size.textContent = formatBytes(item.file.size);
        row.append(name, size, document.createElement('span'));
      }
      list.append(row);
    }
    downloadButton.disabled = results.length === 0;
  };

  const addFiles = async (files: File[]): Promise<void> => {
    for (const file of files) {
      if (items.length >= MAX_FILES) {
        setStatus(status, `Maximum ${MAX_FILES} images per batch.`, 'error');
        break;
      }
      if (items.reduce((sum, item) => sum + item.file.size, 0) + file.size > MAX_TOTAL) {
        setStatus(status, 'The batch exceeds the 150 MiB total limit.', 'error');
        break;
      }
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
        setStatus(status, `${file.name} is not a JPG, PNG or WebP image.`, 'error');
        continue;
      }
      const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
      const ascii = String.fromCharCode(...head);
      const validSignature =
        (head[0] === 0x89 && ascii.slice(1, 4) === 'PNG') ||
        (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) ||
        (ascii.slice(0, 4) === 'RIFF' && ascii.slice(8, 12) === 'WEBP');
      if (!validSignature) {
        setStatus(status, `${file.name} is not a valid image file.`, 'error');
        continue;
      }
      items.push({ id: (counter += 1), file });
    }
    fileInput.value = '';
    render();
    if (items.length > 0) setStatus(status, 'Add more images or compress the batch.', 'info');
  };

  const compressAll = async (): Promise<void> => {
    if (items.length === 0) return;
    const format = formatSelect.value as OutputFormat;
    const mime = mimeForFormat(format);
    const quality = Number(qualityInput.value) / 100;
    const background = format === 'jpeg' ? backgroundInput.value : null;
    const used = usedNames();
    runButton.disabled = true;
    runButton.setAttribute('aria-busy', 'true');

    for (const item of items) {
      if (item.result) continue;
      setStatus(status, `Compressing ${item.file.name}…`, 'info');
      let info: ImageFileInfo | null = null;
      try {
        info = await decodeImageFile(item.file);
        const canvas = drawToCanvas(info.source, {
          canvasWidth: info.width,
          canvasHeight: info.height,
          drawWidth: info.width,
          drawHeight: info.height,
          offsetX: 0,
          offsetY: 0,
          background,
        });
        const blob = await encodeCanvas(canvas, mime, format === 'png' ? undefined : quality);
        const name = uniqueOutputName(item.file.name, extensionForFormat(format), used);
        item.result = { blob, name };
      } catch (error) {
        setStatus(
          status,
          `${item.file.name}: ${error instanceof Error ? error.message : 'could not be compressed.'}`,
          'error',
        );
      } finally {
        releaseImage(info);
      }
      render();
    }

    runButton.disabled = false;
    runButton.removeAttribute('aria-busy');
    const results = items.filter((item) => item.result);
    if (results.length === items.length) {
      const totals = totalBytes(
        results.map((item) => ({
          name: item.file.name,
          originalBytes: item.file.size,
          outputBytes: item.result?.blob.size ?? 0,
        })),
      );
      const percent = savingsPercent(totals.original, totals.output).toFixed(1);
      setStatus(status, `Compressed ${results.length} images; ${percent}% smaller in total.`, 'success');
    }
  };

  downloadButton.addEventListener('click', () => {
    const results = items.filter((item) => item.result);
    if (results.length === 0) return;
    void (async () => {
      const archive: Record<string, Uint8Array> = {};
      for (const item of results) {
        if (item.result) archive[item.result.name] = new Uint8Array(await item.result.blob.arrayBuffer());
      }
      const zipped = zipSync(archive, { level: 6 });
      downloadBlob(
        `tinkerfern-compressed-${results.length}.zip`,
        new Blob([new Uint8Array(zipped)], { type: 'application/zip' }),
      );
      setStatus(status, `ZIP created with ${results.length} images.`, 'success');
    })();
  });

  fileInput.addEventListener('change', () => void addFiles(Array.from(fileInput.files ?? [])));

  formatSelect.addEventListener('change', () => {
    backgroundField.hidden = formatSelect.value !== 'jpeg';
    for (const item of items) item.result = undefined;
    render();
  });

  qualityInput.addEventListener('input', () => {
    qualityValue.textContent = `${qualityInput.value}%`;
    qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
    for (const item of items) item.result = undefined;
    render();
  });

  runButton.addEventListener('click', () => void compressAll());

  clearButton.addEventListener('click', () => {
    for (const item of items) item.result = undefined;
    items = [];
    fileInput.value = '';
    render();
    setStatus(status, 'Cleared. Image data was released from this tab.', 'info');
    fileInput.focus();
  });

  render();
  setStatus(status, 'Choose up to 20 images to compress locally.');
}
