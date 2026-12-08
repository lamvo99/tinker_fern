import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { parsePageRanges } from '../../lib/pdf';
import { joinTextItems, pageDocument, type TextItemLike } from '../../lib/pdf-text';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { formatBytes, required, setFieldError, setStatus } from '../../lib/tool-ui';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const MAX_BYTES = 100 * 1024 * 1024;

export function mountPdfToText(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="pdf-to-text"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#pt-file', root);
  const status = required<HTMLElement>('#pt-status', root);
  const panel = required<HTMLElement>('#pt-panel', root);
  const meta = required<HTMLElement>('#pt-meta', root);
  const range = required<HTMLInputElement>('#pt-range', root);
  const markers = required<HTMLInputElement>('#pt-markers', root);
  const errorText = required<HTMLElement>('#pt-error', root);
  const runButton = required<HTMLButtonElement>('#pt-run', root);
  const copyButton = required<HTMLButtonElement>('#pt-copy', root);
  const downloadButton = required<HTMLButtonElement>('#pt-download', root);
  const pagesNote = required<HTMLElement>('#pt-pages', root);
  const outputField = required<HTMLElement>('#pt-output-field', root);
  const output = required<HTMLTextAreaElement>('#pt-output', root);
  const clearButton = required<HTMLButtonElement>('#pt-clear', root);

  let file: File | null = null;
  let pageCount = 0;
  let text = '';

  const render = (): void => {
    if (!file) return;
    const parsed = parsePageRanges(range.value, pageCount);
    setFieldError(range, errorText, parsed.ok ? '' : parsed.error);
    runButton.disabled = !parsed.ok;
    pagesNote.textContent = parsed.ok
      ? `${parsed.indices.length} page${parsed.indices.length === 1 ? '' : 's'} selected.`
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
      const task = pdfjs.getDocument({ data: new Uint8Array(await next.arrayBuffer()) });
      const pdf = await task.promise;
      pageCount = pdf.numPages;
      await task.destroy();
      file = next;
      range.value = `1-${pageCount}`;
      text = '';
      output.value = '';
      outputField.hidden = true;
      copyButton.disabled = true;
      downloadButton.disabled = true;
      panel.hidden = false;
      render();
      setStatus(status, `Loaded ${pageCount} pages. Choose a range and extract.`, 'success');
    } catch {
      file = null;
      panel.hidden = true;
      setStatus(status, 'That file is not a readable PDF, or it is password-protected.', 'error');
    }
  };

  const extract = async (): Promise<void> => {
    if (!file) return;
    const parsed = parsePageRanges(range.value, pageCount);
    if (!parsed.ok) {
      setFieldError(range, errorText, parsed.error);
      return;
    }
    runButton.disabled = true;
    try {
      const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
      const pdf = await task.promise;
      const pages: string[] = [];
      for (let index = 0; index < parsed.indices.length; index += 1) {
        const pageNumber = (parsed.indices[index] ?? 0) + 1;
        setStatus(status, `Extracting page ${index + 1} of ${parsed.indices.length}…`, 'info');
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        pages.push(joinTextItems(content.items as TextItemLike[]));
        page.cleanup();
      }
      await task.destroy();
      text = pageDocument(pages, markers.checked);
      output.value = text;
      outputField.hidden = false;
      copyButton.disabled = text.length === 0;
      downloadButton.disabled = text.length === 0;
      const characters = text.length.toLocaleString();
      setStatus(
        status,
        text.length === 0
          ? 'No selectable text was found. The PDF may be a scan; OCR is a different tool.'
          : `Extracted ${characters} characters from ${parsed.indices.length} pages.`,
        text.length === 0 ? 'warning' : 'success',
      );
    } catch (error) {
      text = '';
      output.value = '';
      outputField.hidden = true;
      setStatus(status, error instanceof Error ? error.message : 'Text could not be extracted.', 'error');
    } finally {
      runButton.disabled = false;
    }
  };

  fileInput.addEventListener('change', () => {
    const next = fileInput.files?.[0];
    if (next) void load(next);
  });
  range.addEventListener('input', render);
  runButton.addEventListener('click', () => void extract());
  copyButton.addEventListener('click', async () => {
    if (!text) return;
    const ok = await copyTextToClipboard(text);
    setStatus(status, ok ? 'Text copied.' : 'Copy failed. Select the text manually.', ok ? 'success' : 'error');
  });
  downloadButton.addEventListener('click', () => {
    if (!text) return;
    downloadText('extracted-text.txt', text, 'text/plain');
    setStatus(status, 'Download started.', 'success');
  });
  clearButton.addEventListener('click', () => {
    file = null;
    pageCount = 0;
    text = '';
    panel.hidden = true;
    outputField.hidden = true;
    output.value = '';
    copyButton.disabled = true;
    downloadButton.disabled = true;
    fileInput.value = '';
    setStatus(status, 'Cleared. The PDF was released from this tab.', 'info');
    fileInput.focus();
  });

  setStatus(status, 'Choose a PDF to extract selectable text locally.');
}
