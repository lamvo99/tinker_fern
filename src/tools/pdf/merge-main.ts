import { mergePdfs } from '../../lib/pdf';
import { downloadBlob } from '../../lib/download';
import { formatBytes, required, setStatus } from '../../lib/tool-ui';

interface PdfItem {
  file: File;
  id: number;
}

const MAX_FILES = 20;
const MAX_TOTAL = 100 * 1024 * 1024;

export function mountMergePdf(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="merge-pdf"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#mp-file', root);
  const list = required<HTMLElement>('#mp-list', root);
  const empty = required<HTMLElement>('#mp-empty', root);
  const mergeButton = required<HTMLButtonElement>('#mp-merge', root);
  const clearButton = required<HTMLButtonElement>('#mp-clear', root);
  const downloadButton = required<HTMLButtonElement>('#mp-download', root);
  const status = required<HTMLElement>('#mp-status', root);
  const totalMeta = required<HTMLElement>('#mp-total', root);

  let items: PdfItem[] = [];
  let counter = 0;
  let resultBlob: Blob | null = null;

  const totalBytes = (): number => items.reduce((total, item) => total + item.file.size, 0);

  const render = (): void => {
    resultBlob = null;
    list.textContent = '';
    empty.hidden = items.length > 0;
    mergeButton.disabled = items.length < 2;
    clearButton.disabled = items.length === 0;
    downloadButton.disabled = !resultBlob;
    totalMeta.textContent = `${items.length} file${items.length === 1 ? '' : 's'} · ${formatBytes(totalBytes())}`;

    items.forEach((item, index) => {
      const row = document.createElement('li');
      row.className = 'pdf-row';
      const name = document.createElement('span');
      name.className = 'pdf-name';
      name.textContent = item.file.name;
      const size = document.createElement('span');
      size.className = 'text-xs text-muted';
      size.textContent = formatBytes(item.file.size);
      const controls = document.createElement('span');
      controls.className = 'inline';
      const up = document.createElement('button');
      up.type = 'button';
      up.className = 'btn btn-ghost btn-sm';
      up.textContent = 'Up';
      up.disabled = index === 0;
      up.setAttribute('aria-label', `Move ${item.file.name} up`);
      up.addEventListener('click', () => {
        [items[index - 1], items[index]] = [item, items[index - 1] as PdfItem];
        render();
      });
      const down = document.createElement('button');
      down.type = 'button';
      down.className = 'btn btn-ghost btn-sm';
      down.textContent = 'Down';
      down.disabled = index === items.length - 1;
      down.setAttribute('aria-label', `Move ${item.file.name} down`);
      down.addEventListener('click', () => {
        [items[index], items[index + 1]] = [items[index + 1] as PdfItem, item];
        render();
      });
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-ghost btn-sm';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', `Remove ${item.file.name}`);
      remove.addEventListener('click', () => {
        items = items.filter((entry) => entry.id !== item.id);
        render();
      });
      controls.append(up, down, remove);
      row.append(name, size, controls);
      list.append(row);
    });
  };

  fileInput.addEventListener('change', async () => {
    const files = Array.from(fileInput.files ?? []);
    for (const file of files) {
      if (items.length >= MAX_FILES) {
        setStatus(status, `Maximum ${MAX_FILES} PDFs per merge.`, 'error');
        break;
      }
      if (file.size === 0) {
        setStatus(status, `${file.name} is empty.`, 'error');
        continue;
      }
      if (totalBytes() + file.size > MAX_TOTAL) {
        setStatus(status, 'The combined files exceed the 100 MiB limit.', 'error');
        break;
      }
      const head = new Uint8Array(await file.slice(0, 5).arrayBuffer());
      if (String.fromCharCode(...head) !== '%PDF-') {
        setStatus(status, `${file.name} is not a valid PDF.`, 'error');
        continue;
      }
      items.push({ file, id: (counter += 1) });
    }
    fileInput.value = '';
    resultBlob = null;
    render();
    if (items.length >= 2) setStatus(status, 'Ready to merge. Reorder the list if needed.', 'info');
  });

  mergeButton.addEventListener('click', async () => {
    if (items.length < 2) return;
    mergeButton.disabled = true;
    setStatus(status, 'Merging PDFs locally…', 'info');
    try {
      const buffers = await Promise.all(items.map((item) => item.file.arrayBuffer()));
      const result = await mergePdfs(buffers);
      if (!result.ok) {
        setStatus(status, result.error, 'error');
        return;
      }
      resultBlob = new Blob([new Uint8Array(result.data)], { type: 'application/pdf' });
      downloadButton.disabled = false;
      setStatus(status, `Merged ${items.length} PDFs into one file.`, 'success');
    } catch {
      setStatus(status, 'The PDFs could not be merged.', 'error');
    } finally {
      mergeButton.disabled = false;
    }
  });

  downloadButton.addEventListener('click', () => {
    if (!resultBlob) return;
    downloadBlob('merged.pdf', resultBlob);
    setStatus(status, 'Download started: merged.pdf', 'success');
  });

  clearButton.addEventListener('click', () => {
    items = [];
    resultBlob = null;
    render();
    setStatus(status, 'Cleared. Files were released from this tab.', 'info');
    fileInput.focus();
  });

  render();
  setStatus(status, 'Add at least two PDFs. Files stay in the browser.');
}
