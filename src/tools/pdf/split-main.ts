import { countPdfPages, extractPdfPages, parsePageRanges } from '../../lib/pdf';
import { downloadBlob } from '../../lib/download';
import { formatBytes, required, setFieldError, setStatus } from '../../lib/tool-ui';

const MAX_BYTES = 100 * 1024 * 1024;

export function mountSplitPdf(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="split-pdf"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#sp-file', root);
  const status = required<HTMLElement>('#sp-status', root);
  const panel = required<HTMLElement>('#sp-panel', root);
  const meta = required<HTMLElement>('#sp-meta', root);
  const range = required<HTMLInputElement>('#sp-range', root);
  const errorText = required<HTMLElement>('#sp-error', root);
  const runButton = required<HTMLButtonElement>('#sp-run', root);
  const allButton = required<HTMLButtonElement>('#sp-all', root);
  const downloadButton = required<HTMLButtonElement>('#sp-download', root);
  const clearButton = required<HTMLButtonElement>('#sp-clear', root);

  let file: File | null = null;
  let pageCount = 0;
  let result: Blob | null = null;
  let resultName = 'extracted-pages.pdf';

  const render = (): void => {
    if (!file) return;
    const parsed = parsePageRanges(range.value, pageCount);
    setFieldError(range, errorText, parsed.ok ? '' : parsed.error);
    downloadButton.disabled = !result;
    meta.textContent = `${pageCount} page${pageCount === 1 ? '' : 's'} · ${formatBytes(file.size)}`;
    runButton.disabled = !parsed.ok;
  };

  const load = async (next: File): Promise<void> => {
    if (next.size > MAX_BYTES) {
      setStatus(status, 'That PDF is larger than the 100 MiB limit.', 'error');
      return;
    }
    setStatus(status, 'Reading PDF…', 'info');
    try {
      const buffer = await next.arrayBuffer();
      const head = new Uint8Array(buffer.slice(0, 5));
      if (String.fromCharCode(...head) !== '%PDF-') throw new Error('That file is not a valid PDF.');
      pageCount = await countPdfPages(buffer);
      file = next;
      result = null;
      resultName = `${next.name.replace(/\.pdf$/i, '')}-pages.pdf`;
      range.value = '1';
      panel.hidden = false;
      render();
      setStatus(status, `Loaded ${next.name}. Choose the pages to keep.`, 'success');
    } catch (error) {
      file = null;
      panel.hidden = true;
      setStatus(status, error instanceof Error ? error.message : 'That PDF could not be read.', 'error');
    }
  };

  fileInput.addEventListener('change', () => {
    const next = fileInput.files?.[0];
    if (next) void load(next);
  });

  range.addEventListener('input', () => {
    result = null;
    render();
  });

  allButton.addEventListener('click', () => {
    range.value = `1-${pageCount}`;
    result = null;
    render();
    range.focus();
  });

  runButton.addEventListener('click', async () => {
    if (!file) return;
    const parsed = parsePageRanges(range.value, pageCount);
    if (!parsed.ok) {
      setFieldError(range, errorText, parsed.error);
      return;
    }
    setStatus(status, 'Extracting pages locally…', 'info');
    try {
      const buffer = await file.arrayBuffer();
      const output = await extractPdfPages(buffer, range.value);
      if (!output.ok) {
        setStatus(status, output.error, 'error');
        return;
      }
      result = new Blob([new Uint8Array(output.data)], { type: 'application/pdf' });
      downloadButton.disabled = false;
      setStatus(status, `Extracted ${output.pages} page${output.pages === 1 ? '' : 's'} into a new PDF.`, 'success');
    } catch {
      setStatus(status, 'The pages could not be extracted.', 'error');
    }
  });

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
    setFieldError(range, errorText, '');
    setStatus(status, 'Cleared. The PDF was released from this tab.', 'info');
    fileInput.focus();
  });

  setStatus(status, 'Choose a PDF to extract a page range. Nothing is uploaded.');
}
