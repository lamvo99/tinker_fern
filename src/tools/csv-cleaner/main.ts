import { cleanCsv, type CsvCleanOptions, type CsvCleanStats } from './logic';
import type { Delimiter } from '../../lib/json-csv';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

const MAX_CSV_BYTES = 5 * 1024 * 1024;

const SAMPLE_CSV = [
  'name, email, joined, notes',
  ' An , an@example.com , 2026/12/01 ,  VIP   customer ',
  'Binh,binh@example.com,12/31/2026,',
  ', , , ',
  'An,an@example.com,2026/12/01,VIP customer',
  'Chi,chi@example.com,31/12/2026,New',
  'Chi,chi@example.com,2026-12-31,New',
  'Dung,dung@example.com,01/02/2026,Ambiguous date stays unchanged',
].join('\n');

function statsText(stats: CsvCleanStats): string {
  const details: string[] = [];
  if (stats.duplicatesRemoved > 0) details.push(`${stats.duplicatesRemoved} duplicate row${stats.duplicatesRemoved === 1 ? '' : 's'} removed`);
  if (stats.emptyRowsRemoved > 0) details.push(`${stats.emptyRowsRemoved} empty row${stats.emptyRowsRemoved === 1 ? '' : 's'} removed`);
  if (stats.emptyColumnsRemoved > 0)
    details.push(`${stats.emptyColumnsRemoved} empty column${stats.emptyColumnsRemoved === 1 ? '' : 's'} removed`);
  if (stats.datesNormalized > 0)
    details.push(`${stats.datesNormalized} date${stats.datesNormalized === 1 ? '' : 's'} normalized`);
  const summary = `${stats.rowsIn} rows in → ${stats.rowsOut} rows out · ${stats.columns} column${stats.columns === 1 ? '' : 's'}`;
  return details.length > 0 ? `${summary} · ${details.join(' · ')}` : summary;
}

export function mountCsvCleaner(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="csv-cleaner"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#cc-input', root);
  const fileInput = required<HTMLInputElement>('#cc-file', root);
  const output = required<HTMLElement>('#cc-output', root);
  const status = required<HTMLElement>('#cc-status', root);
  const statsEl = required<HTMLElement>('#cc-stats', root);
  const runButton = required<HTMLButtonElement>('#cc-run', root);
  const sampleButton = required<HTMLButtonElement>('#cc-sample', root);
  const clearButton = required<HTMLButtonElement>('#cc-clear', root);
  const copyButton = required<HTMLButtonElement>('#cc-copy', root);
  const downloadButton = required<HTMLButtonElement>('#cc-download', root);

  let current = '';

  const readOptions = (): CsvCleanOptions => ({
    delimiter: required<HTMLSelectElement>('#cc-delimiter', root).value as Delimiter | 'auto',
    trim: required<HTMLInputElement>('#cc-trim', root).checked,
    collapseSpaces: required<HTMLInputElement>('#cc-spaces', root).checked,
    removeEmptyRows: required<HTMLInputElement>('#cc-empty-rows', root).checked,
    removeDuplicateRows: required<HTMLInputElement>('#cc-duplicates', root).checked,
    removeEmptyColumns: required<HTMLInputElement>('#cc-empty-cols', root).checked,
    normalizeDates: required<HTMLInputElement>('#cc-dates', root).checked,
    bom: required<HTMLInputElement>('#cc-bom', root).checked,
  });

  const setOutput = (value: string): void => {
    current = value;
    output.textContent = value || '—';
    copyButton.disabled = !value;
    downloadButton.disabled = !value;
  };

  const run = (): void => {
    const result = cleanCsv(input.value, readOptions());
    if (!result.ok) {
      setOutput('');
      statsEl.textContent = '';
      setStatus(status, result.error, 'error');
      return;
    }
    setOutput(result.output);
    statsEl.textContent = statsText(result.stats);
    const changed =
      result.stats.rowsIn !== result.stats.rowsOut ||
      result.stats.duplicatesRemoved > 0 ||
      result.stats.emptyRowsRemoved > 0 ||
      result.stats.emptyColumnsRemoved > 0 ||
      result.stats.datesNormalized > 0;
    setStatus(
      status,
      changed
        ? `Cleaned CSV locally: ${result.stats.rowsOut} row${result.stats.rowsOut === 1 ? '' : 's'} ready.`
        : 'No changes were needed — the CSV already looks clean with these options.',
      'success',
    );
  };

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (file.size > MAX_CSV_BYTES) {
      setStatus(status, 'That file is larger than the 5 MiB limit.', 'error');
      fileInput.value = '';
      return;
    }
    void file.text().then((text) => {
      input.value = text;
      run();
    });
    fileInput.value = '';
  });

  runButton.addEventListener('click', run);
  sampleButton.addEventListener('click', () => {
    input.value = SAMPLE_CSV;
    run();
    input.focus();
  });
  clearButton.addEventListener('click', () => {
    input.value = '';
    setOutput('');
    statsEl.textContent = '';
    setStatus(status, 'Cleared.', 'info');
    input.focus();
  });
  copyButton.addEventListener('click', async () => {
    if (!current) return;
    const ok = await copyTextToClipboard(current);
    if (ok) showToast('Cleaned CSV copied');
  });
  downloadButton.addEventListener('click', () => {
    if (!current) return;
    downloadText('cleaned.csv', current, 'text/csv');
    setStatus(status, 'Download started.', 'success');
  });

  setOutput('');
  setStatus(status, 'Paste CSV or load a .csv file up to 5 MiB, then select Clean CSV.');
}
