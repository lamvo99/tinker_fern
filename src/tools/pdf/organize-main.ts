import { countPdfPages, organizePdf, type PdfPageOperation } from '../../lib/pdf';
import { downloadBlob } from '../../lib/download';
import { formatBytes, required, setStatus } from '../../lib/tool-ui';

const MAX_BYTES = 100 * 1024 * 1024;

export function mountOrganizePdf(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="organize-pdf"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#op-file', root);
  const status = required<HTMLElement>('#op-status', root);
  const panel = required<HTMLElement>('#op-panel', root);
  const meta = required<HTMLElement>('#op-meta', root);
  const empty = required<HTMLElement>('#op-empty', root);
  const list = required<HTMLOListElement>('#op-list', root);
  const createButton = required<HTMLButtonElement>('#op-create', root);
  const rotateAllButton = required<HTMLButtonElement>('#op-rotate-all', root);
  const resetButton = required<HTMLButtonElement>('#op-reset', root);
  const downloadButton = required<HTMLButtonElement>('#op-download', root);
  const clearButton = required<HTMLButtonElement>('#op-clear', root);

  let file: File | null = null;
  let sourcePageCount = 0;
  let pages: PdfPageOperation[] = [];
  let result: Blob | null = null;
  let resultName = 'organized.pdf';

  const render = (): void => {
    list.textContent = '';
    empty.hidden = pages.length > 0;
    createButton.disabled = pages.length === 0;
    rotateAllButton.disabled = pages.length === 0;
    resetButton.disabled = pages.length === 0;
    downloadButton.disabled = !result;
    if (!file) return;
    meta.textContent = `${pages.length} of ${sourcePageCount} pages · ${formatBytes(file.size)}`;

    pages.forEach((page, index) => {
      const row = document.createElement('li');
      row.className = 'pdf-page-row';
      const label = document.createElement('strong');
      label.textContent = `Page ${page.sourceIndex + 1}`;
      const rotation = document.createElement('span');
      rotation.className = 'text-xs text-muted';
      rotation.textContent = `${page.rotation}°`;
      const controls = document.createElement('span');
      controls.className = 'inline';
      const make = (text: string, aria: string, disabled: boolean, action: () => void): HTMLButtonElement => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-ghost btn-sm';
        button.textContent = text;
        button.setAttribute('aria-label', aria);
        button.disabled = disabled;
        button.addEventListener('click', action);
        return button;
      };
      controls.append(
        make('Up', `Move page ${page.sourceIndex + 1} up`, index === 0, () => {
          [pages[index - 1], pages[index]] = [page, pages[index - 1] as PdfPageOperation];
          result = null;
          render();
        }),
        make('Down', `Move page ${page.sourceIndex + 1} down`, index === pages.length - 1, () => {
          [pages[index], pages[index + 1]] = [pages[index + 1] as PdfPageOperation, page];
          result = null;
          render();
        }),
        make('Rotate', `Rotate page ${page.sourceIndex + 1} 90 degrees`, false, () => {
          page.rotation = (page.rotation + 90) % 360;
          result = null;
          render();
        }),
        make('Delete', `Delete page ${page.sourceIndex + 1}`, false, () => {
          pages = pages.filter((entry) => entry !== page);
          result = null;
          render();
        }),
      );
      row.append(label, rotation, controls);
      list.append(row);
    });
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
      sourcePageCount = await countPdfPages(buffer);
      file = next;
      pages = Array.from({ length: sourcePageCount }, (_, index) => ({ sourceIndex: index, rotation: 0 }));
      result = null;
      resultName = `${next.name.replace(/\.pdf$/i, '')}-organized.pdf`;
      panel.hidden = false;
      render();
      setStatus(status, `Loaded ${next.name}. Rotate, reorder or delete pages, then create the PDF.`, 'success');
    } catch (error) {
      file = null;
      pages = [];
      panel.hidden = true;
      setStatus(status, error instanceof Error ? error.message : 'That PDF could not be read.', 'error');
    }
  };

  fileInput.addEventListener('change', () => {
    const next = fileInput.files?.[0];
    if (next) void load(next);
  });

  rotateAllButton.addEventListener('click', () => {
    for (const page of pages) page.rotation = (page.rotation + 90) % 360;
    result = null;
    render();
  });

  resetButton.addEventListener('click', () => {
    pages = Array.from({ length: sourcePageCount }, (_, index) => ({ sourceIndex: index, rotation: 0 }));
    result = null;
    render();
  });

  createButton.addEventListener('click', async () => {
    if (!file || pages.length === 0) return;
    setStatus(status, 'Building the new PDF locally…', 'info');
    createButton.disabled = true;
    try {
      const buffer = await file.arrayBuffer();
      const output = await organizePdf(buffer, pages);
      if (!output.ok) {
        setStatus(status, output.error, 'error');
        return;
      }
      result = new Blob([new Uint8Array(output.data)], { type: 'application/pdf' });
      downloadButton.disabled = false;
      setStatus(status, `Created a ${output.pages}-page PDF.`, 'success');
    } catch {
      setStatus(status, 'The PDF could not be created.', 'error');
    } finally {
      createButton.disabled = false;
    }
  });

  downloadButton.addEventListener('click', () => {
    if (!result) return;
    downloadBlob(resultName, result);
    setStatus(status, `Download started: ${resultName}`, 'success');
  });

  clearButton.addEventListener('click', () => {
    file = null;
    sourcePageCount = 0;
    pages = [];
    result = null;
    panel.hidden = true;
    fileInput.value = '';
    setStatus(status, 'Cleared. The PDF was released from this tab.', 'info');
    fileInput.focus();
  });

  setStatus(status, 'Choose a PDF to rotate, reorder or delete pages locally.');
}
