import {
  computeDiff,
  diffSummary,
  normalizeLabel,
  type DiffGranularity,
  type DiffOptions,
  type DiffResult,
  type DiffRow,
} from './logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

let worker: Worker | null = null;
let requestId = 0;
let pending: ((result: DiffResult | { error: string }) => void) | null = null;

function getWorker(): Worker | null {
  if (worker) return worker;
  try {
    worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    worker.addEventListener(
      'message',
      (event: MessageEvent<{ id: number; ok: boolean; result?: DiffResult; error?: string }>) => {
        if (event.data.id !== requestId) return;
        const resolve = pending;
        pending = null;
        if (!resolve) return;
        if (event.data.ok && event.data.result) resolve(event.data.result);
        else resolve({ error: event.data.error ?? 'The comparison failed.' });
      },
    );
    worker.addEventListener('error', () => {
      const resolve = pending;
      pending = null;
      resolve?.({ error: 'The background comparison worker stopped unexpectedly.' });
      worker?.terminate();
      worker = null;
    });
    return worker;
  } catch {
    return null;
  }
}

export function mountTextDiff(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="text-diff"]');
  if (!root) return;

  const oldInput = required<HTMLTextAreaElement>('#diff-old', root);
  const newInput = required<HTMLTextAreaElement>('#diff-new', root);
  const compareButton = required<HTMLButtonElement>('#diff-compare', root);
  const swapButton = required<HTMLButtonElement>('#diff-swap', root);
  const clearButton = required<HTMLButtonElement>('#diff-clear', root);
  const copyButton = required<HTMLButtonElement>('#diff-copy', root);
  const downloadButton = required<HTMLButtonElement>('#diff-download', root);
  const cancelButton = required<HTMLButtonElement>('#diff-cancel', root);
  const status = required<HTMLElement>('#diff-status', root);
  const view = required<HTMLElement>('#diff-view', root);
  const empty = required<HTMLElement>('#diff-empty', root);
  const legend = required<HTMLElement>('#diff-legend', root);
  const granularitySelect = required<HTMLSelectElement>('#diff-granularity', root);
  const ignoreWhitespace = required<HTMLInputElement>('#diff-ignore-whitespace', root);
  const unifiedButton = required<HTMLButtonElement>('#diff-view-unified', root);
  const splitButton = required<HTMLButtonElement>('#diff-view-split', root);

  let lastUnified = '';
  let lastResult: DiffResult | null = null;
  let viewMode: 'unified' | 'split' = 'unified';

  const setBusy = (busy: boolean): void => {
    compareButton.disabled = busy;
    compareButton.setAttribute('aria-busy', String(busy));
    cancelButton.hidden = !busy;
    swapButton.disabled = busy;
  };

  const makeLine = (row: DiffRow, granularity: DiffGranularity): HTMLElement => {
    const line = document.createElement('div');
    line.className = `diff-line diff-line--${row.type}`;

    const number = document.createElement('span');
    number.className = 'diff-line-num';
    number.textContent = String(row.type === 'add' ? (row.newLine ?? '') : (row.oldLine ?? ''));
    number.setAttribute('aria-hidden', 'true');

    const marker = document.createElement('span');
    marker.className = 'diff-marker';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = row.type === 'add' ? '+' : row.type === 'remove' ? '−' : ' ';

    const text = document.createElement('span');
    if (row.type === 'add') {
      const label = document.createElement('span');
      label.className = 'visually-hidden';
      label.textContent = granularity === 'lines' ? 'Added line: ' : 'Added: ';
      text.append(label);
    } else if (row.type === 'remove') {
      const label = document.createElement('span');
      label.className = 'visually-hidden';
      label.textContent = granularity === 'lines' ? 'Removed line: ' : 'Removed: ';
      text.append(label);
    }
    text.append(document.createTextNode(row.text || ' '));
    line.append(number, marker, text);
    return line;
  };

  const renderUnified = (rows: DiffRow[], granularity: DiffGranularity): void => {
    view.className = 'diff-view mt-4';
    view.textContent = '';
    const fragment = document.createDocumentFragment();
    for (const row of rows) fragment.append(makeLine(row, granularity));
    view.append(fragment);
  };

  const makeSplitCell = (row: DiffRow | null, side: 'old' | 'new'): HTMLElement => {
    const cell = document.createElement('div');
    cell.className = `diff-split-cell diff-line diff-line--${row?.type ?? 'empty'}`;
    if (!row) return cell;
    const marker = document.createElement('span');
    marker.className = 'diff-marker';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = row.type === 'add' ? '+' : row.type === 'remove' ? '−' : ' ';
    const text = document.createElement('span');
    if (row.type === 'add' && side === 'new') {
      const label = document.createElement('span');
      label.className = 'visually-hidden';
      label.textContent = 'Added: ';
      text.append(label);
    } else if (row.type === 'remove' && side === 'old') {
      const label = document.createElement('span');
      label.className = 'visually-hidden';
      label.textContent = 'Removed: ';
      text.append(label);
    }
    text.append(document.createTextNode(row.text || ' '));
    cell.append(marker, text);
    return cell;
  };

  const renderSplit = (rows: DiffRow[]): void => {
    view.className = 'diff-view diff-view--split mt-4';
    view.textContent = '';
    const fragment = document.createDocumentFragment();
    let index = 0;
    while (index < rows.length) {
      const row = rows[index] as DiffRow;
      if (row.type === 'equal') {
        const line = document.createElement('div');
        line.className = 'diff-split-row';
        line.append(makeSplitCell(row, 'old'), makeSplitCell(row, 'new'));
        fragment.append(line);
        index += 1;
        continue;
      }
      const removed: DiffRow[] = [];
      const added: DiffRow[] = [];
      while (index < rows.length && (rows[index] as DiffRow).type !== 'equal') {
        const next = rows[index] as DiffRow;
        if (next.type === 'remove') removed.push(next);
        else added.push(next);
        index += 1;
      }
      const count = Math.max(removed.length, added.length);
      for (let pair = 0; pair < count; pair += 1) {
        const line = document.createElement('div');
        line.className = 'diff-split-row';
        line.append(makeSplitCell(removed[pair] ?? null, 'old'), makeSplitCell(added[pair] ?? null, 'new'));
        fragment.append(line);
      }
    }
    view.append(fragment);
  };

  const renderRows = (rows: DiffRow[], granularity: DiffGranularity): void => {
    if (viewMode === 'split') renderSplit(rows);
    else renderUnified(rows, granularity);
    view.hidden = rows.length === 0;
    legend.hidden = rows.length === 0;
    empty.hidden = rows.length > 0;
  };

  const finish = (result: DiffResult | { error: string }): void => {
    setBusy(false);
    if ('error' in result) {
      lastUnified = '';
      lastResult = null;
      copyButton.disabled = true;
      downloadButton.disabled = true;
      view.hidden = true;
      legend.hidden = true;
      empty.hidden = false;
      setStatus(status, result.error, 'error');
      return;
    }

    lastUnified = result.unified;
    lastResult = result;
    renderRows(result.rows, result.granularity);
    copyButton.disabled = result.rows.length === 0;
    downloadButton.disabled = result.rows.length === 0;
    const notes = normalizeLabel(result);
    setStatus(
      status,
      `${diffSummary(result.stats, result.granularity)}${notes.length ? ` ${notes.join(' ')}` : ''}`,
      result.stats.added || result.stats.removed ? 'success' : 'info',
    );
  };

  const compare = async (): Promise<void> => {
    if (!oldInput.value && !newInput.value) {
      setStatus(status, 'Enter text in at least one panel to compare.', 'error');
      oldInput.focus();
      return;
    }

    setBusy(true);
    setStatus(status, 'Comparing texts…', 'info');
    const options: DiffOptions = {
      granularity: granularitySelect.value as DiffGranularity,
      ignoreWhitespace: ignoreWhitespace.checked,
    };
    const combined = new TextEncoder().encode(oldInput.value).length + new TextEncoder().encode(newInput.value).length;

    if (combined > 40_000) {
      const activeWorker = getWorker();
      if (activeWorker) {
        requestId += 1;
        const current = requestId;
        const timeout = window.setTimeout(() => {
          pending = null;
          activeWorker.terminate();
          worker = null;
          finish({ error: 'The comparison took too long and was stopped. Try smaller inputs.' });
        }, 20_000);

        const result = await new Promise<DiffResult | { error: string }>((resolve) => {
          pending = (value) => {
            window.clearTimeout(timeout);
            resolve(value);
          };
          activeWorker.postMessage({ id: current, oldText: oldInput.value, newText: newInput.value, options });
        });
        finish(result);
        return;
      }
      if (combined > 200_000) {
        finish({ error: 'This browser could not start a background worker for large inputs. Try smaller texts.' });
        return;
      }
    }

    try {
      finish(computeDiff(oldInput.value, newInput.value, options));
    } catch {
      finish({ error: 'The comparison failed unexpectedly. Try smaller inputs.' });
    }
  };

  const setViewMode = (next: 'unified' | 'split'): void => {
    viewMode = next;
    unifiedButton.setAttribute('aria-pressed', String(next === 'unified'));
    splitButton.setAttribute('aria-pressed', String(next === 'split'));
    if (lastResult) renderRows(lastResult.rows, lastResult.granularity);
  };

  compareButton.addEventListener('click', () => void compare());
  unifiedButton.addEventListener('click', () => setViewMode('unified'));
  splitButton.addEventListener('click', () => setViewMode('split'));

  cancelButton.addEventListener('click', () => {
    worker?.terminate();
    worker = null;
    pending = null;
    setBusy(false);
    setStatus(status, 'Comparison cancelled.', 'info');
  });

  swapButton.addEventListener('click', () => {
    const oldValue = oldInput.value;
    oldInput.value = newInput.value;
    newInput.value = oldValue;
    lastUnified = '';
    lastResult = null;
    view.textContent = '';
    view.hidden = true;
    legend.hidden = true;
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setStatus(status, 'Panels swapped. Compare again.', 'info');
  });

  clearButton.addEventListener('click', () => {
    oldInput.value = '';
    newInput.value = '';
    lastUnified = '';
    lastResult = null;
    view.textContent = '';
    view.hidden = true;
    legend.hidden = true;
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setStatus(status, 'Cleared. Both panels are empty.', 'info');
    oldInput.focus();
  });

  copyButton.addEventListener('click', async () => {
    if (!lastUnified) return;
    const ok = await copyTextToClipboard(lastUnified);
    if (ok) showToast('Diff copied to clipboard');
    else setStatus(status, 'Copy failed. Select the output and copy it manually.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!lastUnified) return;
    downloadText('text-diff.diff', lastUnified, 'text/plain');
    setStatus(status, 'Download started: text-diff.diff', 'success');
  });

  for (const input of [oldInput, newInput]) {
    input.addEventListener('input', () => {
      if (!view.hidden) {
        view.hidden = true;
        legend.hidden = true;
        empty.hidden = false;
        copyButton.disabled = true;
        downloadButton.disabled = true;
        lastResult = null;
      }
    });
  }

  setStatus(status, 'Paste two versions and select Compare. Line endings are normalized for comparison.');
}
