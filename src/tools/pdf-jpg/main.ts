import { zipSync } from 'fflate';
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { parsePageRanges } from '../../lib/pdf';
import { downloadBlob } from '../../lib/download';
import { formatBytes, required, setFieldError, setStatus } from '../../lib/tool-ui';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const MAX_BYTES = 100 * 1024 * 1024;

function baseName(filename: string): string {
  return (
    Array.from(filename.replace(/\.pdf$/i, ''))
      .map((char) => (char.charCodeAt(0) < 32 ? '-' : char))
      .join('')
      .replace(/[<>:"/\\|?*]/g, '-')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'document'
  );
}

export function mountPdfToJpg(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="pdf-to-jpg"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#pj-file', root);
  const status = required<HTMLElement>('#pj-status', root);
  const panel = required<HTMLElement>('#pj-panel', root);
  const meta = required<HTMLElement>('#pj-meta', root);
  const range = required<HTMLInputElement>('#pj-range', root);
  const dpiSelect = required<HTMLSelectElement>('#pj-dpi', root);
  const formatSelect = required<HTMLSelectElement>('#pj-format', root);
  const qualityField = required<HTMLElement>('#pj-quality-field', root);
  const qualityInput = required<HTMLInputElement>('#pj-quality', root);
  const qualityValue = required<HTMLElement>('#pj-quality-value', root);
  const errorText = required<HTMLElement>('#pj-error', root);
  const runButton = required<HTMLButtonElement>('#pj-run', root);
  const downloadButton = required<HTMLButtonElement>('#pj-download', root);
  const pagesNote = required<HTMLElement>('#pj-pages', root);
  const clearButton = required<HTMLButtonElement>('#pj-clear', root);

  let file: File | null = null;
  let pageCount = 0;
  let result: Blob | null = null;
  let resultName = 'pages.zip';

  const updateFormat = (): void => {
    const jpeg = formatSelect.value === 'jpeg';
    qualityField.hidden = !jpeg;
    qualityInput.disabled = !jpeg;
  };

  const render = (): void => {
    if (!file) return;
    const parsed = parsePageRanges(range.value, pageCount);
    setFieldError(range, errorText, parsed.ok ? '' : parsed.error);
    runButton.disabled = !parsed.ok;
    pagesNote.textContent = parsed.ok
      ? `${parsed.indices.length} page${parsed.indices.length === 1 ? '' : 's'} selected at ${dpiSelect.value} DPI. 300 DPI can use a lot of memory.`
      : '';
    meta.textContent = `${pageCount} pages · ${formatBytes(file.size)}`;
  };

  const load = async (next: File): Promise<void> => {
    if (next.size > MAX_BYTES) {
      setStatus(status, 'That PDF is larger than the 100 MiB limit.', 'error');
      return;
    }
    setStatus(status, 'Reading PDF…', 'info');
    try {
      const bytes = new Uint8Array(await next.arrayBuffer());
      const task = pdfjs.getDocument({ data: bytes });
      const pdf = await task.promise;
      pageCount = pdf.numPages;
      await task.destroy();
      file = next;
      range.value = `1-${pageCount}`;
      result = null;
      resultName = `${baseName(next.name)}-pages.zip`;
      panel.hidden = false;
      render();
      setStatus(status, `Loaded ${pageCount} pages. Choose a range and render.`, 'success');
    } catch {
      file = null;
      panel.hidden = true;
      setStatus(status, 'That file is not a readable PDF, or it is password-protected.', 'error');
    }
  };

  const convert = async (): Promise<void> => {
    if (!file) return;
    const parsed = parsePageRanges(range.value, pageCount);
    if (!parsed.ok) {
      setFieldError(range, errorText, parsed.error);
      return;
    }
    const format = formatSelect.value === 'png' ? 'png' : 'jpeg';
    const mime = format === 'png' ? 'image/png' : 'image/jpeg';
    const extension = format === 'png' ? 'png' : 'jpg';
    const quality = Number(qualityInput.value) / 100;
    const dpi = Number(dpiSelect.value);
    runButton.disabled = true;
    downloadButton.disabled = true;
    try {
      const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
      const pdf = await task.promise;
      const archive: Record<string, Uint8Array> = {};
      for (let index = 0; index < parsed.indices.length; index += 1) {
        const pageNumber = (parsed.indices[index] ?? 0) + 1;
        setStatus(status, `Rendering page ${index + 1} of ${parsed.indices.length}…`, 'info');
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: dpi / 72 });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas 2D is unavailable.');
        context.fillStyle = '#FFFFFF';
        context.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: context, viewport }).promise;
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, mime, format === 'png' ? undefined : quality),
        );
        page.cleanup();
        if (!blob) throw new Error('The page could not be encoded.');
        archive[`page-${String(index + 1).padStart(3, '0')}.${extension}`] = new Uint8Array(await blob.arrayBuffer());
      }
      await task.destroy();
      const zipped = zipSync(archive, { level: 6 });
      result = new Blob([new Uint8Array(zipped)], { type: 'application/zip' });
      downloadButton.disabled = false;
      setStatus(status, `Rendered ${parsed.indices.length} pages into a ZIP.`, 'success');
    } catch (error) {
      result = null;
      setStatus(status, error instanceof Error ? error.message : 'The pages could not be rendered.', 'error');
    } finally {
      runButton.disabled = false;
    }
  };

  fileInput.addEventListener('change', () => {
    const next = fileInput.files?.[0];
    if (next) void load(next);
  });
  range.addEventListener('input', () => {
    result = null;
    downloadButton.disabled = true;
    render();
  });
  dpiSelect.addEventListener('change', render);
  formatSelect.addEventListener('change', () => {
    updateFormat();
    result = null;
    downloadButton.disabled = true;
  });
  qualityInput.addEventListener('input', () => {
    qualityValue.textContent = `${qualityInput.value}%`;
    result = null;
    downloadButton.disabled = true;
  });
  runButton.addEventListener('click', () => void convert());
  downloadButton.addEventListener('click', () => {
    if (!result) return;
    downloadBlob(resultName, result);
    setStatus(status, `Download started: ${resultName}`, 'success');
  });
  clearButton.addEventListener('click', () => {
    file = null;
    pageCount = 0;
    result = null;
    panel.hidden = true;
    fileInput.value = '';
    setStatus(status, 'Cleared. The PDF was released from this tab.', 'info');
    fileInput.focus();
  });

  updateFormat();
  setStatus(status, 'Choose a PDF to render pages as JPG or PNG locally.');
}
