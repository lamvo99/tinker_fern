import { assembleWorkspacePdf, countPdfPages, type WorkspacePageRef } from '../../lib/pdf';
import { downloadBlob } from '../../lib/download';
import { formatBytes, required, setStatus } from '../../lib/tool-ui';

const MAX_FILE_BYTES = 100 * 1024 * 1024;
const MAX_FILES = 20;
const MAX_TOTAL_BYTES = 150 * 1024 * 1024;

interface WorkspaceDocument {
  name: string;
  size: number;
  buffer: ArrayBuffer;
}

interface WorkspacePage extends WorkspacePageRef {
  id: number;
  selected: boolean;
}

export function mountPdfWorkspace(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="pdf-workspace"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#ws-file', root);
  const status = required<HTMLElement>('#ws-status', root);
  const warning = required<HTMLElement>('#ws-warning', root);
  const panel = required<HTMLElement>('#ws-panel', root);
  const meta = required<HTMLElement>('#ws-meta', root);
  const empty = required<HTMLElement>('#ws-empty', root);
  const list = required<HTMLOListElement>('#ws-list', root);
  const buildAllButton = required<HTMLButtonElement>('#ws-build', root);
  const buildSelectedButton = required<HTMLButtonElement>('#ws-build-selected', root);
  const rotateAllButton = required<HTMLButtonElement>('#ws-rotate-all', root);
  const downloadAllButton = required<HTMLButtonElement>('#ws-download', root);
  const downloadSelectedButton = required<HTMLButtonElement>('#ws-selected-download', root);
  const clearButton = required<HTMLButtonElement>('#ws-clear', root);

  let documents: WorkspaceDocument[] = [];
  let pages: WorkspacePage[] = [];
  let nextId = 0;
  let resultAll: { blob: Blob; name: string } | null = null;
  let resultSelected: { blob: Blob; name: string } | null = null;
  let busy = false;

  const totalBytes = (): number => documents.reduce((sum, doc) => sum + doc.size, 0);
  const pageLabel = (page: WorkspacePage): string =>
    `${documents[page.docIndex]?.name ?? 'PDF'} · page ${page.pageIndex + 1}`;

  const clearResults = (): void => {
    resultAll = null;
    resultSelected = null;
    downloadAllButton.disabled = true;
    downloadSelectedButton.disabled = true;
  };

  const render = (): void => {
    list.textContent = '';
    panel.hidden = documents.length === 0 && pages.length === 0;
    empty.hidden = pages.length > 0;
    const hasPages = pages.length > 0;
    buildAllButton.disabled = !hasPages || busy;
    buildSelectedButton.disabled = !hasPages || busy;
    rotateAllButton.disabled = !hasPages || busy;
    meta.textContent = `${pages.length} page${pages.length === 1 ? '' : 's'} · ${documents.length} PDF${
      documents.length === 1 ? '' : 's'
    } · ${formatBytes(totalBytes())}`;
    const large = totalBytes() > 100 * 1024 * 1024 || pages.length > 500;
    warning.hidden = !large;
    if (large) {
      warning.textContent =
        'Large workspace: many pages or over 100 MiB can be slow and use more memory. Work is local; close other tabs if needed.';
    }

    pages.forEach((page, index) => {
      const row = document.createElement('li');
      row.className = 'pdf-workspace-row';

      const includeLabel = document.createElement('label');
      includeLabel.className = 'checkbox-row';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = page.selected;
      checkbox.setAttribute('aria-label', `Include ${pageLabel(page)} in selected export`);
      checkbox.addEventListener('change', () => {
        page.selected = checkbox.checked;
        clearResults();
      });
      includeLabel.append(checkbox, document.createTextNode('Include'));

      const label = document.createElement('strong');
      label.className = 'pdf-workspace-name';
      label.textContent = pageLabel(page);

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
        make('Up', `Move ${pageLabel(page)} up`, index === 0, () => {
          [pages[index - 1], pages[index]] = [page, pages[index - 1] as WorkspacePage];
          clearResults();
          render();
        }),
        make('Down', `Move ${pageLabel(page)} down`, index === pages.length - 1, () => {
          [pages[index], pages[index + 1]] = [pages[index + 1] as WorkspacePage, page];
          clearResults();
          render();
        }),
        make('Rotate', `Rotate ${pageLabel(page)} 90 degrees`, false, () => {
          page.rotation = (page.rotation + 90) % 360;
          clearResults();
          render();
        }),
        make('Delete', `Delete ${pageLabel(page)}`, false, () => {
          pages = pages.filter((entry) => entry !== page);
          clearResults();
          render();
        }),
      );
      row.append(includeLabel, label, rotation, controls);
      list.append(row);
    });
  };

  const addFiles = async (files: File[]): Promise<void> => {
    if (files.length === 0) return;
    let added = 0;
    for (const file of files) {
      if (documents.length >= MAX_FILES) {
        setStatus(status, `Maximum ${MAX_FILES} PDFs in one workspace.`, 'error');
        break;
      }
      if (file.size > MAX_FILE_BYTES) {
        setStatus(status, `${file.name} is larger than the 100 MiB per-file limit.`, 'error');
        continue;
      }
      if (totalBytes() + file.size > MAX_TOTAL_BYTES) {
        setStatus(status, 'The workspace exceeds the 150 MiB total limit.', 'error');
        break;
      }
      try {
        const buffer = await file.arrayBuffer();
        const head = new Uint8Array(buffer.slice(0, 5));
        if (String.fromCharCode(...head) !== '%PDF-') {
          setStatus(status, `${file.name} is not a valid PDF.`, 'error');
          continue;
        }
        let pageCount: number;
        try {
          pageCount = await countPdfPages(buffer);
        } catch (error) {
          const message = error instanceof Error ? error.message : '';
          setStatus(
            status,
            /encrypt|password/i.test(message)
              ? `${file.name} is password-protected; encrypted PDFs are not supported.`
              : `${file.name} is corrupt or could not be read.`,
            'error',
          );
          continue;
        }
        const docIndex = documents.length;
        documents.push({ name: file.name, size: file.size, buffer });
        for (let pageIndex = 0; pageIndex < pageCount; pageIndex += 1) {
          pages.push({ id: (nextId += 1), docIndex, pageIndex, rotation: 0, selected: true });
        }
        added += 1;
      } catch {
        setStatus(status, `${file.name} could not be read.`, 'error');
      }
    }
    fileInput.value = '';
    clearResults();
    render();
    if (added > 0) {
      setStatus(
        status,
        `Loaded ${added} PDF${added === 1 ? '' : 's'}. Reorder, rotate, delete or select pages, then build.`,
        'success',
      );
    }
  };

  const build = async (selectedOnly: boolean): Promise<void> => {
    if (busy) return;
    const chosen = selectedOnly ? pages.filter((page) => page.selected) : pages;
    if (chosen.length === 0) {
      setStatus(status, selectedOnly ? 'Select at least one page to extract.' : 'Keep at least one page.', 'error');
      return;
    }
    busy = true;
    buildAllButton.disabled = true;
    buildSelectedButton.disabled = true;
    setStatus(status, 'Building the new PDF locally…', 'info');
    try {
      const result = await assembleWorkspacePdf(
        documents.map((doc) => doc.buffer),
        chosen.map((page) => ({
          docIndex: page.docIndex,
          pageIndex: page.pageIndex,
          rotation: page.rotation,
        })),
      );
      if (!result.ok) {
        setStatus(status, result.error, 'error');
        return;
      }
      const blob = new Blob([new Uint8Array(result.data)], { type: 'application/pdf' });
      const name = selectedOnly ? 'workspace-selected.pdf' : 'workspace-merged.pdf';
      if (selectedOnly) {
        resultSelected = { blob, name };
        downloadSelectedButton.disabled = false;
      } else {
        resultAll = { blob, name };
        downloadAllButton.disabled = false;
      }
      setStatus(
        status,
        `Created a ${result.pages}-page PDF${selectedOnly ? ' from selected pages' : ''} from ${documents.length} file${
          documents.length === 1 ? '' : 's'
        }.`,
        'success',
      );
    } catch {
      setStatus(status, 'The PDF workspace could not be assembled.', 'error');
    } finally {
      busy = false;
      render();
    }
  };

  fileInput.addEventListener('change', () => void addFiles(Array.from(fileInput.files ?? [])));
  buildAllButton.addEventListener('click', () => void build(false));
  buildSelectedButton.addEventListener('click', () => void build(true));
  rotateAllButton.addEventListener('click', () => {
    for (const page of pages) page.rotation = (page.rotation + 90) % 360;
    clearResults();
    render();
  });
  downloadAllButton.addEventListener('click', () => {
    if (!resultAll) return;
    downloadBlob(resultAll.name, resultAll.blob);
    setStatus(status, `Download started: ${resultAll.name}`, 'success');
  });
  downloadSelectedButton.addEventListener('click', () => {
    if (!resultSelected) return;
    downloadBlob(resultSelected.name, resultSelected.blob);
    setStatus(status, `Download started: ${resultSelected.name}`, 'success');
  });
  clearButton.addEventListener('click', () => {
    documents = [];
    pages = [];
    resultAll = null;
    resultSelected = null;
    fileInput.value = '';
    render();
    clearResults();
    setStatus(status, 'Workspace cleared. PDF data was released from this tab.', 'info');
    fileInput.focus();
  });

  render();
  setStatus(status, 'Choose one or more PDFs to merge, reorder, rotate, split or delete pages locally.');
}
