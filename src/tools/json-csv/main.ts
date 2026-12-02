import { csvToJson, jsonToCsv, type ArrayMode, type Delimiter } from '../../lib/json-csv';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

export function mountJsonCsv(): void {
  const root = document.querySelector<HTMLElement>('[data-json-csv-mode]');
  if (!root) return;
  const mode = root.dataset.jsonCsvMode as 'json-to-csv' | 'csv-to-json';
  const isJsonToCsv = mode === 'json-to-csv';

  const input = required<HTMLTextAreaElement>('#jc-input', root);
  const output = required<HTMLElement>('#jc-output', root);
  const runButton = required<HTMLButtonElement>('#jc-run', root);
  const clearButton = required<HTMLButtonElement>('#jc-clear', root);
  const sampleButton = required<HTMLButtonElement>('#jc-sample', root);
  const copyButton = required<HTMLButtonElement>('#jc-copy', root);
  const downloadButton = required<HTMLButtonElement>('#jc-download', root);
  const status = required<HTMLElement>('#jc-status', root);
  const stats = required<HTMLElement>('#jc-stats', root);

  let current = '';

  const setOutput = (value: string): void => {
    current = value;
    output.textContent = value || '—';
    copyButton.disabled = !value;
    downloadButton.disabled = !value;
  };

  const run = (): void => {
    let result;
    if (isJsonToCsv) {
      result = jsonToCsv(input.value, {
        delimiter: required<HTMLSelectElement>('#jc-delimiter', root).value as Delimiter,
        newline: required<HTMLSelectElement>('#jc-newline', root).value === 'crlf' ? '\r\n' : '\n',
        bom: required<HTMLInputElement>('#jc-bom', root).checked,
        flatten: required<HTMLInputElement>('#jc-flatten', root).checked,
        maxDepth: Number(required<HTMLInputElement>('#jc-depth', root).value),
        arrays: required<HTMLSelectElement>('#jc-arrays', root).value as ArrayMode,
        protectFormulas: required<HTMLInputElement>('#jc-formulas', root).checked,
      });
    } else {
      result = csvToJson(input.value, {
        delimiter: required<HTMLSelectElement>('#jc-csv-delimiter', root).value as Delimiter | 'auto',
        header: required<HTMLInputElement>('#jc-header', root).checked,
        trim: required<HTMLInputElement>('#jc-trim', root).checked,
        inferTypes: required<HTMLInputElement>('#jc-infer', root).checked,
        pretty: required<HTMLInputElement>('#jc-pretty', root).checked,
      });
    }

    if (!result.ok) {
      setOutput('');
      stats.textContent = '';
      setStatus(status, result.error, 'error');
      return;
    }
    setOutput(result.output);
    stats.textContent = `${result.rows} row${result.rows === 1 ? '' : 's'} · ${result.columns} column${
      result.columns === 1 ? '' : 's'
    }`;
    setStatus(status, isJsonToCsv ? 'CSV generated locally.' : 'JSON generated locally.', 'success');
  };

  runButton.addEventListener('click', run);
  sampleButton.addEventListener('click', () => {
    input.value = isJsonToCsv
      ? '[{"name":"An","role":"designer"},{"name":"Bình","role":"developer","active":true}]'
      : 'name,role,active\nAn,designer,false\nBình,developer,true';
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
    downloadText(
      isJsonToCsv ? 'converted.csv' : 'converted.json',
      current,
      isJsonToCsv ? 'text/csv' : 'application/json',
    );
    setStatus(status, 'Download started.', 'success');
  });

  setOutput('');
  setStatus(status, isJsonToCsv ? 'Paste an array of JSON objects to convert.' : 'Paste CSV to convert to JSON.');
}
