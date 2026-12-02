import { formatJson, minifyJson, validateJson, sizeWarning, type IndentOption } from './logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { getPreference, setPreference } from '../../lib/prefs';
import { formatBytes, required, setFieldError, setStatus, showToast, el } from '../../lib/tool-ui';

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

  let currentOutput = '';

  indent.value = getPreference('json-formatter', 'indent', indent.value);
  indent.addEventListener('change', () => setPreference('json-formatter', 'indent', indent.value));

  const updateCounter = (): void => {
    const bytes = new TextEncoder().encode(input.value).length;
    counter.textContent = `${input.value.length.toLocaleString()} characters · ${formatBytes(bytes)}`;
    const warning = sizeWarning(input.value);
    if (warning && input.value.trim()) setStatus(status, warning, 'warning');
  };

  const renderResult = (kind: 'format' | 'minify' | 'validate'): void => {
    const text = input.value;
    if (!text.trim()) {
      setFieldError(input, errorText, 'Enter JSON before running this action.');
      setStatus(status, 'Enter JSON before running this action.', 'error');
      input.focus();
      return;
    }

    const indentOption = indent.value as IndentOption;
    const result =
      kind === 'format' ? formatJson(text, indentOption) : kind === 'minify' ? minifyJson(text) : validateJson(text);

    if (!result.ok) {
      currentOutput = '';
      output.textContent = '';
      output.hidden = true;
      empty.hidden = false;
      copyButton.disabled = true;
      downloadButton.disabled = true;
      input.setAttribute('aria-invalid', 'true');
      const location =
        result.error.line !== null && result.error.column !== null
          ? `Line ${result.error.line}, column ${result.error.column}: `
          : '';
      setFieldError(input, errorText, `Invalid JSON. ${location}${result.error.message}`);
      setStatus(status, `Invalid JSON. ${location}${result.error.message}`, 'error');
      return;
    }

    setFieldError(input, errorText, '');
    input.setAttribute('aria-invalid', 'false');
    currentOutput = kind === 'validate' ? result.output : result.output;
    output.textContent = currentOutput;
    output.hidden = false;
    empty.hidden = true;
    copyButton.disabled = false;
    downloadButton.disabled = false;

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

  required<HTMLButtonElement>('#json-format', root).addEventListener('click', () => renderResult('format'));
  required<HTMLButtonElement>('#json-minify', root).addEventListener('click', () => renderResult('minify'));
  required<HTMLButtonElement>('#json-validate', root).addEventListener('click', () => renderResult('validate'));

  input.addEventListener('input', () => {
    updateCounter();
    if (input.getAttribute('aria-invalid') === 'true') setFieldError(input, errorText, '');
  });

  input.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      renderResult('format');
    }
  });

  copyButton.addEventListener('click', async () => {
    if (!currentOutput) return;
    const ok = await copyTextToClipboard(currentOutput);
    if (ok) showToast('JSON copied to clipboard');
    else setStatus(status, 'Copy failed. Select the output and copy it manually.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!currentOutput) return;
    downloadText('formatted.json', currentOutput, 'application/json');
    setStatus(status, 'Download started: formatted.json', 'success');
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    output.textContent = '';
    output.hidden = true;
    currentOutput = '';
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
    if (file.size > 1024 * 1024) {
      setStatus(status, 'That file is larger than the 1 MiB limit.', 'error');
      fileInput.value = '';
      return;
    }
    const text = await file.text();
    input.value = text;
    updateCounter();
    setStatus(status, `Loaded ${file.name} · ${formatBytes(file.size)}.`, 'info');
    fileInput.value = '';
    renderResult('format');
  });

  updateCounter();
  setStatus(status, '');
}
