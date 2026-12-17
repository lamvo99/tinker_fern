import {
  convertData,
  modeForDirection,
  sourceFormat,
  swapDirection,
  targetFormat,
  type DataDirection,
  type Delimiter,
  type ArrayMode,
} from '../../lib/data-converter';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

type JsonCsvMode = 'json-to-csv' | 'csv-to-json';

export function mountJsonCsv(): void {
  const root = document.querySelector<HTMLElement>('[data-json-csv-mode]');
  if (!root) return;
  const initialMode = root.dataset.jsonCsvMode as JsonCsvMode;
  let direction: DataDirection = initialMode === 'json-to-csv' ? 'forward' : 'reverse';

  const input = required<HTMLTextAreaElement>('#jc-input', root);
  const output = required<HTMLElement>('#jc-output', root);
  const runButton = required<HTMLButtonElement>('#jc-run', root);
  const swapButton = required<HTMLButtonElement>('#jc-swap', root);
  const clearButton = required<HTMLButtonElement>('#jc-clear', root);
  const sampleButton = required<HTMLButtonElement>('#jc-sample', root);
  const copyButton = required<HTMLButtonElement>('#jc-copy', root);
  const downloadButton = required<HTMLButtonElement>('#jc-download', root);
  const status = required<HTMLElement>('#jc-status', root);
  const stats = required<HTMLElement>('#jc-stats', root);
  const inputLabel = required<HTMLElement>('#jc-input-label', root);
  const outputLabel = required<HTMLElement>('#jc-output-label', root);
  const jsonOptions = required<HTMLElement>('#jc-json-options', root);
  const csvOptions = required<HTMLElement>('#jc-csv-options', root);
  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-jc-mode]'));

  let current = '';

  const currentMode = (): JsonCsvMode => modeForDirection('json-csv', direction) as JsonCsvMode;
  const isJsonToCsv = (): boolean => sourceFormat('json-csv', direction) === 'json';

  const setOutput = (value: string): void => {
    current = value;
    output.textContent = value || '—';
    copyButton.disabled = !value;
    downloadButton.disabled = !value;
  };

  const updateUi = (): void => {
    const mode = currentMode();
    const jsonToCsv = isJsonToCsv();
    for (const button of modeButtons) {
      button.setAttribute('aria-selected', String(button.dataset.jcMode === mode));
    }
    jsonOptions.hidden = !jsonToCsv;
    csvOptions.hidden = jsonToCsv;
    inputLabel.textContent = jsonToCsv ? 'JSON input' : 'CSV input';
    outputLabel.textContent = jsonToCsv ? 'CSV output' : 'JSON output';
    input.placeholder = jsonToCsv ? '[{"name":"An","role":"designer"}]' : 'name,role\nAn,designer';
  };

  const setDirection = (next: DataDirection): void => {
    direction = next;
    updateUi();
    setOutput('');
    stats.textContent = '';
    setStatus(
      status,
      isJsonToCsv() ? 'Paste an array of JSON objects to convert.' : 'Paste CSV to convert to JSON.',
      'info',
    );
  };

  const run = (): void => {
    const result = convertData('json-csv', direction, input.value, {
      jsonToCsv: {
        delimiter: required<HTMLSelectElement>('#jc-delimiter', root).value as Delimiter,
        newline: required<HTMLSelectElement>('#jc-newline', root).value === 'crlf' ? '\r\n' : '\n',
        bom: required<HTMLInputElement>('#jc-bom', root).checked,
        flatten: required<HTMLInputElement>('#jc-flatten', root).checked,
        maxDepth: Number(required<HTMLInputElement>('#jc-depth', root).value),
        arrays: required<HTMLSelectElement>('#jc-arrays', root).value as ArrayMode,
        protectFormulas: required<HTMLInputElement>('#jc-formulas', root).checked,
      },
      csvToJson: {
        delimiter: required<HTMLSelectElement>('#jc-csv-delimiter', root).value as Delimiter | 'auto',
        header: required<HTMLInputElement>('#jc-header', root).checked,
        trim: required<HTMLInputElement>('#jc-trim', root).checked,
        inferTypes: required<HTMLInputElement>('#jc-infer', root).checked,
        pretty: required<HTMLInputElement>('#jc-pretty', root).checked,
      },
    });

    if (!result.ok) {
      setOutput('');
      stats.textContent = '';
      setStatus(status, result.error, 'error');
      return;
    }
    setOutput(result.output);
    stats.textContent =
      result.rows !== undefined && result.columns !== undefined
        ? `${result.rows} row${result.rows === 1 ? '' : 's'} · ${result.columns} column${result.columns === 1 ? '' : 's'}`
        : '';
    setStatus(status, isJsonToCsv() ? 'CSV generated locally.' : 'JSON generated locally.', 'success');
  };

  for (const button of modeButtons) {
    button.addEventListener('click', () => {
      const next = (button.dataset.jcMode as JsonCsvMode) ?? 'json-to-csv';
      if (next !== currentMode()) setDirection(next === 'json-to-csv' ? 'forward' : 'reverse');
    });
  }
  runButton.addEventListener('click', run);
  swapButton.addEventListener('click', () => {
    if (!current) {
      setStatus(status, 'Convert something first, then swap the result into the input.', 'info');
      return;
    }
    const nextInput = current;
    setDirection(swapDirection(direction));
    input.value = nextInput;
    setStatus(
      status,
      isJsonToCsv()
        ? 'Swapped to JSON input. Select Convert to convert back.'
        : 'Swapped to CSV input. Select Convert to convert back.',
      'info',
    );
    input.focus();
  });
  sampleButton.addEventListener('click', () => {
    input.value = isJsonToCsv()
      ? '[{"name":"An","role":"designer"},{"name":"Binh","role":"developer","active":true}]'
      : 'name,role,active\nAn,designer,false\nBinh,developer,true';
    run();
  });
  clearButton.addEventListener('click', () => {
    input.value = '';
    setOutput('');
    stats.textContent = '';
    setStatus(status, 'Cleared.', 'info');
    input.focus();
  });
  copyButton.addEventListener('click', async () => {
    if (!current) return;
    const ok = await copyTextToClipboard(current);
    if (ok) showToast('Output copied');
  });
  downloadButton.addEventListener('click', () => {
    if (!current) return;
    const target = targetFormat('json-csv', direction);
    downloadText(`converted.${target}`, current, target === 'csv' ? 'text/csv' : 'application/json');
    setStatus(status, 'Download started.', 'success');
  });

  updateUi();
  setOutput('');
  setStatus(status, isJsonToCsv() ? 'Paste an array of JSON objects to convert.' : 'Paste CSV to convert to JSON.');
}
