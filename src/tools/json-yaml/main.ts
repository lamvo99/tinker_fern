import { jsonToYaml, yamlToJson, type JsonYamlMode } from '../../lib/json-yaml';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setFieldError, setStatus, showToast } from '../../lib/tool-ui';

const MAX_BYTES = 5 * 1024 * 1024;

export function mountJsonYaml(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="json-yaml"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#jy-input', root);
  const output = required<HTMLTextAreaElement>('#jy-output', root);
  const empty = required<HTMLElement>('#jy-empty', root);
  const status = required<HTMLElement>('#jy-status', root);
  const errorText = required<HTMLElement>('#jy-error', root);
  const inputLabel = required<HTMLElement>('#jy-input-label', root);
  const outputLabel = required<HTMLElement>('#jy-output-label', root);
  const count = required<HTMLElement>('#jy-count', root);
  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-yaml-mode]'));
  const convertButton = required<HTMLButtonElement>('#jy-convert', root);
  const swapButton = required<HTMLButtonElement>('#jy-swap', root);
  const copyButton = required<HTMLButtonElement>('#jy-copy', root);
  const downloadButton = required<HTMLButtonElement>('#jy-download', root);
  const clearButton = required<HTMLButtonElement>('#jy-clear', root);
  const indentSelect = required<HTMLSelectElement>('#jy-indent', root);

  let mode: JsonYamlMode = 'json-to-yaml';
  let currentOutput = '';

  const updateCount = (): void => {
    const bytes = new TextEncoder().encode(input.value).length;
    count.textContent = `${input.value.length.toLocaleString()} characters · ${(bytes / 1024).toFixed(1)} KiB`;
  };

  const setMode = (next: JsonYamlMode): void => {
    mode = next;
    for (const button of modeButtons) button.setAttribute('aria-pressed', String(button.dataset.yamlMode === next));
    inputLabel.textContent = next === 'json-to-yaml' ? 'JSON input' : 'YAML input';
    outputLabel.textContent = next === 'json-to-yaml' ? 'YAML output' : 'JSON output';
    input.placeholder =
      next === 'json-to-yaml'
        ? '{"name":"TinkerFern","tools":32,"local":true}'
        : 'name: TinkerFern\ntools: 32\nlocal: true';
    output.value = '';
    empty.hidden = false;
    currentOutput = '';
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setFieldError(input, errorText, '');
    setStatus(status, next === 'json-to-yaml' ? 'Converting JSON to YAML.' : 'Converting YAML to JSON.', 'info');
  };

  const convert = (): void => {
    if (!input.value.trim()) {
      setStatus(status, 'Enter a document first.', 'error');
      input.focus();
      return;
    }
    if (new TextEncoder().encode(input.value).length > MAX_BYTES) {
      setStatus(status, 'Input is larger than the 5 MiB limit.', 'error');
      return;
    }
    const indent = Number(indentSelect.value);
    const result = mode === 'json-to-yaml' ? jsonToYaml(input.value, indent) : yamlToJson(input.value, indent);
    if (!result.ok) {
      currentOutput = '';
      output.value = '';
      empty.hidden = false;
      copyButton.disabled = true;
      downloadButton.disabled = true;
      input.setAttribute('aria-invalid', 'true');
      setFieldError(input, errorText, result.error);
      setStatus(status, result.error, 'error');
      return;
    }
    input.setAttribute('aria-invalid', 'false');
    setFieldError(input, errorText, '');
    currentOutput = result.output;
    output.value = currentOutput;
    empty.hidden = true;
    copyButton.disabled = false;
    downloadButton.disabled = false;
    setStatus(
      status,
      mode === 'json-to-yaml' ? 'Valid JSON converted to YAML.' : 'Valid YAML converted to JSON.',
      'success',
    );
  };

  for (const button of modeButtons) {
    button.addEventListener('click', () => setMode((button.dataset.yamlMode as JsonYamlMode) ?? 'json-to-yaml'));
  }
  convertButton.addEventListener('click', convert);
  input.addEventListener('input', () => {
    updateCount();
    setFieldError(input, errorText, '');
  });
  indentSelect.addEventListener('change', () => {
    if (currentOutput) convert();
  });

  swapButton.addEventListener('click', () => {
    if (!currentOutput) {
      setStatus(status, 'Convert something first, then swap.', 'info');
      return;
    }
    input.value = currentOutput;
    setMode(mode === 'json-to-yaml' ? 'yaml-to-json' : 'json-to-yaml');
    updateCount();
    input.focus();
  });

  copyButton.addEventListener('click', async () => {
    if (!currentOutput) return;
    const ok = await copyTextToClipboard(currentOutput);
    if (ok) showToast('Output copied');
    else setStatus(status, 'Copy failed. Select the output manually.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!currentOutput) return;
    const extension = mode === 'json-to-yaml' ? 'yaml' : 'json';
    downloadText(`converted.${extension}`, currentOutput, 'text/plain');
    setStatus(status, 'Download started.', 'success');
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    output.value = '';
    currentOutput = '';
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setFieldError(input, errorText, '');
    updateCount();
    setStatus(status, 'Cleared.', 'info');
    input.focus();
  });

  setMode('json-to-yaml');
  updateCount();
}
