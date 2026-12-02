import { analyzeUrl, buildUrl, decodeUrl, encodeUrl, type ParsedUrl, type UrlMode } from './logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

export function mountUrlEncoder(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="url-encoder-decoder"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#url-input', root);
  const output = required<HTMLTextAreaElement>('#url-output', root);
  const modeSelect = required<HTMLSelectElement>('#url-mode', root);
  const directionButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-url-direction]'));
  const runButton = required<HTMLButtonElement>('#url-run', root);
  const swapButton = required<HTMLButtonElement>('#url-swap', root);
  const copyButton = required<HTMLButtonElement>('#url-copy', root);
  const downloadButton = required<HTMLButtonElement>('#url-download', root);
  const clearButton = required<HTMLButtonElement>('#url-clear', root);
  const status = required<HTMLElement>('#url-status', root);
  const analysisInput = required<HTMLInputElement>('#url-analyze', root);
  const analyzeButton = required<HTMLButtonElement>('#url-analyze-run', root);
  const analysis = required<HTMLElement>('#url-analysis', root);

  let direction: 'encode' | 'decode' = 'encode';
  let parsed: ParsedUrl | null = null;

  const setDirection = (next: 'encode' | 'decode'): void => {
    direction = next;
    for (const button of directionButtons)
      button.setAttribute('aria-pressed', String(button.dataset.urlDirection === next));
    runButton.textContent = next === 'encode' ? 'Encode' : 'Decode';
    input.placeholder = next === 'encode' ? 'a b&c=d/é' : 'a%20b%26c%3Dd%2F%C3%A9';
    setStatus(
      status,
      next === 'encode' ? 'Encoding mode.' : 'Decoding mode. Malformed percent sequences are rejected.',
      'info',
    );
  };

  const run = (): void => {
    if (!input.value) {
      setStatus(status, 'Enter text or a URL first.', 'error');
      input.focus();
      return;
    }
    const mode = modeSelect.value as UrlMode;
    if (direction === 'encode') {
      output.value = encodeUrl(input.value, mode);
      setStatus(status, `Encoded with ${mode} mode.`, 'success');
    } else {
      const result = decodeUrl(input.value, mode);
      if (!result.ok) {
        output.value = '';
        setStatus(status, result.error, 'error');
        return;
      }
      output.value = result.text;
      setStatus(status, 'Decoded successfully.', 'success');
    }
    copyButton.disabled = false;
    downloadButton.disabled = false;
  };

  for (const button of directionButtons) {
    button.addEventListener('click', () =>
      setDirection((button.dataset.urlDirection as 'encode' | 'decode') ?? 'encode'),
    );
  }

  runButton.addEventListener('click', run);
  input.addEventListener('input', () => {
    if (output.value) {
      output.value = '';
      copyButton.disabled = true;
      downloadButton.disabled = true;
    }
  });

  swapButton.addEventListener('click', () => {
    if (!output.value) {
      setStatus(status, 'Nothing to swap yet.', 'info');
      return;
    }
    input.value = output.value;
    setDirection(direction === 'encode' ? 'decode' : 'encode');
    output.value = '';
    copyButton.disabled = true;
    downloadButton.disabled = true;
    input.focus();
  });

  copyButton.addEventListener('click', async () => {
    if (!output.value) return;
    const ok = await copyTextToClipboard(output.value);
    if (ok) showToast('Output copied');
    else setStatus(status, 'Copy failed. Select the output manually.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!output.value) return;
    downloadText('url-result.txt', output.value, 'text/plain');
    setStatus(status, 'Download started.', 'success');
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    output.value = '';
    analysisInput.value = '';
    analysis.textContent = '';
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setStatus(status, 'Cleared.', 'info');
    input.focus();
  });

  const renderAnalysis = (): void => {
    const result = analyzeUrl(analysisInput.value);
    if (!result.ok) {
      parsed = null;
      analysis.textContent = result.error;
      setStatus(status, result.error, 'error');
      return;
    }
    parsed = result.value;
    analysis.textContent = '';
    const table = document.createElement('table');
    const body = document.createElement('tbody');
    const rows: Array<[string, string]> = [
      ['Protocol', parsed.protocol],
      ['Host', parsed.host],
      ['Path', parsed.pathname],
      ['Hash', parsed.hash || '—'],
    ];
    for (const [key, value] of rows) {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = key;
      const td = document.createElement('td');
      td.textContent = value;
      tr.append(th, td);
      body.append(tr);
    }
    for (const param of parsed.params) {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = `?${param.key}`;
      const td = document.createElement('td');
      const field = document.createElement('input');
      field.className = 'input';
      field.value = param.value;
      field.setAttribute('aria-label', `Value for ${param.key}`);
      field.addEventListener('input', () => {
        if (!parsed) return;
        const target = parsed.params.find((entry) => entry.key === param.key);
        if (target) target.value = field.value;
      });
      td.append(field);
      tr.append(th, td);
      body.append(tr);
    }
    table.append(body);
    analysis.append(table);
    if (parsed.params.length > 0) {
      const apply = document.createElement('button');
      apply.type = 'button';
      apply.className = 'btn btn-secondary btn-sm mt-2';
      apply.textContent = 'Rebuild URL';
      apply.addEventListener('click', () => {
        if (!parsed) return;
        analysisInput.value = buildUrl(parsed.href, parsed.params);
        renderAnalysis();
      });
      analysis.append(apply);
    }
    setStatus(status, `Parsed URL with ${parsed.params.length} query parameter(s).`, 'success');
  };

  analyzeButton.addEventListener('click', renderAnalysis);
  setDirection('encode');
  copyButton.disabled = true;
  downloadButton.disabled = true;
}
