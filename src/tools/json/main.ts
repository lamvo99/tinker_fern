import {
  diffJsonValues,
  formatJson,
  jsonToTypeScript,
  minifyJson,
  sizeWarning,
  suggestJsonFix,
  validateJson,
  type IndentOption,
  type JsonErrorLocation,
  type JsonResult,
} from './logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { getPreference, setPreference } from '../../lib/prefs';
import { formatBytes, required, setFieldError, setStatus, showToast, el } from '../../lib/tool-ui';

type OutputKind = 'json' | 'types';

let jsonWorker: Worker | null = null;
let workerRequestId = 0;

function getJsonWorker(): Worker | null {
  if (jsonWorker) return jsonWorker;
  try {
    jsonWorker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    return jsonWorker;
  } catch {
    return null;
  }
}

function runJsonWorker(
  action: 'format' | 'minify' | 'validate',
  text: string,
  indent: IndentOption,
  sortKeys: boolean,
): Promise<JsonResult> {
  const worker = getJsonWorker();
  if (!worker) return Promise.resolve(formatJson(text, indent, sortKeys));
  workerRequestId += 1;
  const id = workerRequestId;
  return new Promise((resolve) => {
    const timeout = window.setTimeout(() => {
      worker.removeEventListener('message', listener);
      resolve({
        ok: false,
        error: {
          message: 'Processing took too long in the background worker. Try a smaller input.',
          line: null,
          column: null,
          position: null,
        },
      });
    }, 20_000);
    const listener = (event: MessageEvent<{ id: number; ok: boolean; result?: JsonResult; error?: string }>) => {
      if (event.data.id !== id) return;
      window.clearTimeout(timeout);
      worker.removeEventListener('message', listener);
      if (event.data.ok && event.data.result) {
        resolve(event.data.result);
      } else {
        resolve({
          ok: false,
          error: {
            message: event.data.error ?? 'JSON processing failed.',
            line: null,
            column: null,
            position: null,
          },
        });
      }
    };
    worker.addEventListener('message', listener);
    worker.postMessage({ id, action, text, indent, sortKeys });
  });
}

export function mountJsonFormatter(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="json-formatter"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#json-input', root);
  const output = required<HTMLElement>('#json-output', root);
  const empty = required<HTMLElement>('#json-empty', root);
  const status = required<HTMLElement>('#json-status', root);
  const indent = required<HTMLSelectElement>('#json-indent', root);
  const counter = required<HTMLElement>('#json-count', root);
  const errorText = required<HTMLElement>('#json-error', root);
  const copyButton = required<HTMLButtonElement>('#json-copy', root);
  const downloadButton = required<HTMLButtonElement>('#json-download', root);
  const clearButton = required<HTMLButtonElement>('#json-clear', root);
  const fileInput = el<HTMLInputElement>('#json-file', root);
  const sortKeys = required<HTMLInputElement>('#json-sort', root);
  const jumpButton = required<HTMLButtonElement>('#json-jump', root);
  const suggestButton = required<HTMLButtonElement>('#json-suggest', root);
  const suggestNote = required<HTMLElement>('#json-suggest-note', root);
  const treeToggle = required<HTMLButtonElement>('#json-tree-toggle', root);
  const tree = required<HTMLElement>('#json-tree', root);
  const typesButton = required<HTMLButtonElement>('#json-types', root);
  const compareInput = required<HTMLTextAreaElement>('#json-compare-input', root);
  const compareRun = required<HTMLButtonElement>('#json-compare-run', root);
  const diffOutput = required<HTMLElement>('#json-diff-output', root);

  let lastErrorPosition: number | null = null;
  let treeVisible = false;
  let currentValue: unknown = null;
  let currentOutput = '';
  let outputKind: OutputKind = 'json';

  indent.value = getPreference('json-formatter', 'indent', indent.value);
  indent.addEventListener('change', () => setPreference('json-formatter', 'indent', indent.value));

  const updateCounter = (): void => {
    const bytes = new TextEncoder().encode(input.value).length;
    counter.textContent = `${input.value.length.toLocaleString()} characters · ${formatBytes(bytes)}`;
    const warning = sizeWarning(input.value);
    if (warning && input.value.trim()) setStatus(status, warning, 'warning');
  };

  const renderTree = (value: unknown): void => {
    tree.textContent = '';
    let nodes = 0;
    const build = (entry: unknown, path: string, label: string): HTMLElement => {
      nodes += 1;
      if (entry !== null && typeof entry === 'object') {
        const details = document.createElement('details');
        details.open = nodes < 50;
        const summary = document.createElement('summary');
        const prefix = document.createElement('code');
        prefix.textContent = label;
        const type = document.createElement('span');
        type.className = 'text-muted text-xs';
        type.textContent = Array.isArray(entry) ? ` array[${entry.length}]` : ' object';
        const copy = document.createElement('button');
        copy.type = 'button';
        copy.className = 'btn btn-ghost btn-sm';
        copy.textContent = 'Copy path';
        copy.addEventListener('click', (event) => {
          event.preventDefault();
          void copyTextToClipboard(path);
          showToast(`Copied ${path}`);
        });
        summary.append(prefix, type, copy);
        details.append(summary);
        if (nodes < 2000) {
          const entries = Array.isArray(entry)
            ? entry.map((item, index) => [String(index), item] as const)
            : Object.entries(entry);
          for (const [key, child] of entries) {
            if (nodes >= 2000) break;
            const childPath = Array.isArray(entry) ? `${path}[${key}]` : `${path}.${key}`;
            const childLabel = Array.isArray(entry) ? `[${key}]` : key;
            details.append(build(child, childPath, childLabel));
          }
        }
        return details;
      }
      const row = document.createElement('div');
      row.className = 'json-tree-leaf';
      const key = document.createElement('code');
      key.textContent = label;
      const valueNode = document.createElement('span');
      valueNode.className = `json-tree-value json-tree-value--${entry === null ? 'null' : typeof entry}`;
      valueNode.textContent = entry === null ? 'null' : typeof entry === 'string' ? `"${entry}"` : String(entry);
      row.append(key, document.createTextNode(': '), valueNode);
      return row;
    };
    tree.append(build(value, '$', '$'));
    if (nodes >= 2000) {
      const note = document.createElement('p');
      note.className = 'hint';
      note.textContent = 'Tree display is capped at 2,000 nodes. Use the text output for the full document.';
      tree.append(note);
    }
  };

  const showError = (error: JsonErrorLocation, message = 'Invalid JSON.'): void => {
    currentOutput = '';
    currentValue = null;
    output.textContent = '';
    output.hidden = true;
    tree.hidden = true;
    treeVisible = false;
    treeToggle.disabled = true;
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    input.setAttribute('aria-invalid', 'true');
    lastErrorPosition = error.position;
    jumpButton.hidden = lastErrorPosition === null;
    const fix = suggestJsonFix(input.value);
    suggestButton.hidden = fix === null;
    suggestNote.textContent = fix ? fix.notes.join(' ') : '';
    const location = error.line !== null && error.column !== null ? `Line ${error.line}, column ${error.column}: ` : '';
    setFieldError(input, errorText, `${message} ${location}${error.message}`);
    setStatus(status, `${message} ${location}${error.message}`, 'error');
  };

  const renderResult = async (kind: 'format' | 'minify' | 'validate'): Promise<void> => {
    const text = input.value;
    if (!text.trim()) {
      setFieldError(input, errorText, 'Enter JSON before running this action.');
      setStatus(status, 'Enter JSON before running this action.', 'error');
      input.focus();
      return;
    }

    const indentOption = indent.value as IndentOption;
    const shouldSort = sortKeys.checked;
    const bytes = new TextEncoder().encode(text).length;
    const result: JsonResult =
      bytes > 256 * 1024 && typeof Worker !== 'undefined'
        ? await runJsonWorker(kind, text, indentOption, shouldSort)
        : kind === 'format'
          ? formatJson(text, indentOption, shouldSort)
          : kind === 'minify'
            ? minifyJson(text, shouldSort)
            : validateJson(text);

    if (!result.ok) {
      showError(result.error);
      return;
    }

    lastErrorPosition = null;
    jumpButton.hidden = true;
    suggestButton.hidden = true;
    suggestNote.textContent = '';
    setFieldError(input, errorText, '');
    input.setAttribute('aria-invalid', 'false');
    currentOutput = result.output;
    currentValue = JSON.parse(text);
    outputKind = 'json';
    output.textContent = currentOutput;
    output.hidden = treeVisible;
    empty.hidden = true;
    treeToggle.disabled = false;
    copyButton.disabled = false;
    downloadButton.disabled = false;
    if (treeVisible) renderTree(currentValue);

    if (kind === 'validate') {
      setStatus(
        status,
        `Valid JSON · ${result.valueType} · ${formatBytes(new TextEncoder().encode(text).length)} input.`,
        'success',
      );
    } else {
      setStatus(
        status,
        `${kind === 'format' ? 'Formatted' : 'Minified'} valid JSON · ${result.valueType} · ${formatBytes(result.bytes)} output.`,
        'success',
      );
    }
  };

  const renderTypes = (): void => {
    const text = input.value;
    if (!text.trim()) {
      setStatus(status, 'Enter JSON before generating TypeScript types.', 'error');
      input.focus();
      return;
    }
    const result = jsonToTypeScript(text);
    if (!result.ok) {
      showError({ message: result.error, line: null, column: null, position: null });
      return;
    }
    lastErrorPosition = null;
    jumpButton.hidden = true;
    suggestButton.hidden = true;
    suggestNote.textContent = '';
    setFieldError(input, errorText, '');
    input.setAttribute('aria-invalid', 'false');
    currentOutput = result.output;
    outputKind = 'types';
    currentValue = JSON.parse(text);
    output.textContent = currentOutput;
    output.hidden = treeVisible;
    empty.hidden = true;
    treeToggle.disabled = false;
    copyButton.disabled = false;
    downloadButton.disabled = false;
    if (treeVisible) renderTree(currentValue);
    setStatus(status, 'Generated TypeScript types from valid JSON.', 'success');
  };

  required<HTMLButtonElement>('#json-format', root).addEventListener('click', () => void renderResult('format'));
  required<HTMLButtonElement>('#json-minify', root).addEventListener('click', () => void renderResult('minify'));
  required<HTMLButtonElement>('#json-validate', root).addEventListener('click', () => void renderResult('validate'));
  typesButton.addEventListener('click', renderTypes);

  compareRun.addEventListener('click', () => {
    if (!input.value.trim() || !compareInput.value.trim()) {
      setStatus(status, 'Enter JSON in both fields to compare them.', 'error');
      diffOutput.hidden = true;
      return;
    }
    const result = diffJsonValues(input.value, compareInput.value);
    if (!result.ok) {
      diffOutput.hidden = true;
      setStatus(status, result.error, 'error');
      return;
    }
    diffOutput.textContent = result.output;
    diffOutput.hidden = false;
    setStatus(
      status,
      result.changes.length === 0
        ? 'No structural differences between the two JSON documents.'
        : `Found ${result.changes.length} structural difference${result.changes.length === 1 ? '' : 's'}.`,
      result.changes.length === 0 ? 'info' : 'success',
    );
  });

  jumpButton.addEventListener('click', () => {
    if (lastErrorPosition === null) return;
    input.focus();
    input.setSelectionRange(lastErrorPosition, lastErrorPosition);
    const line = input.value.slice(0, lastErrorPosition).split('\n').length;
    const lineHeight = Number.parseFloat(getComputedStyle(input).lineHeight) || 22;
    input.scrollTop = Math.max(0, (line - 3) * lineHeight);
  });

  suggestButton.addEventListener('click', () => {
    const fix = suggestJsonFix(input.value);
    if (!fix) return;
    input.value = fix.fixed;
    updateCounter();
    setStatus(status, `Applied suggested fix: ${fix.notes.join(' ')}`, 'info');
    void renderResult('format');
  });

  treeToggle.addEventListener('click', () => {
    treeVisible = !treeVisible;
    tree.hidden = !treeVisible;
    output.hidden = treeVisible;
    treeToggle.setAttribute('aria-pressed', String(treeVisible));
    if (treeVisible && currentValue !== null) renderTree(currentValue);
  });

  input.addEventListener('input', () => {
    updateCounter();
    if (input.getAttribute('aria-invalid') === 'true') setFieldError(input, errorText, '');
  });

  input.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      void renderResult('format');
    }
  });

  copyButton.addEventListener('click', async () => {
    if (!currentOutput) return;
    const ok = await copyTextToClipboard(currentOutput);
    if (ok) showToast(outputKind === 'types' ? 'TypeScript types copied' : 'JSON copied to clipboard');
    else setStatus(status, 'Copy failed. Select the output and copy it manually.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!currentOutput) return;
    if (outputKind === 'types') {
      downloadText('types.ts', currentOutput, 'text/plain');
      setStatus(status, 'Download started: types.ts', 'success');
    } else {
      downloadText('formatted.json', currentOutput, 'application/json');
      setStatus(status, 'Download started: formatted.json', 'success');
    }
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    compareInput.value = '';
    output.textContent = '';
    output.hidden = true;
    tree.hidden = true;
    tree.textContent = '';
    treeVisible = false;
    treeToggle.setAttribute('aria-pressed', 'false');
    treeToggle.disabled = true;
    currentValue = null;
    jumpButton.hidden = true;
    suggestButton.hidden = true;
    suggestNote.textContent = '';
    currentOutput = '';
    outputKind = 'json';
    diffOutput.textContent = '';
    diffOutput.hidden = true;
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setFieldError(input, errorText, '');
    input.removeAttribute('aria-invalid');
    updateCounter();
    setStatus(status, 'Cleared. Paste JSON to start again.', 'info');
    input.focus();
  });

  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setStatus(status, 'That file is larger than the 10 MiB limit.', 'error');
      fileInput.value = '';
      return;
    }
    const text = await file.text();
    input.value = text;
    updateCounter();
    setStatus(status, `Loaded ${file.name} · ${formatBytes(file.size)}.`, 'info');
    fileInput.value = '';
    await renderResult('format');
  });

  updateCounter();
  setStatus(status, '');
}
