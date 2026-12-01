import { decodeBase64, encodeWithLimit, type Base64Mode } from './logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setFieldError, setStatus, showToast } from '../../lib/tool-ui';

export function mountBase64(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="base64"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#b64-input', root);
  const output = required<HTMLTextAreaElement>('#b64-output', root);
  const empty = required<HTMLElement>('#b64-empty', root);
  const status = required<HTMLElement>('#b64-status', root);
  const errorText = required<HTMLElement>('#b64-error', root);
  const runButton = required<HTMLButtonElement>('#b64-run', root);
  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-b64-mode]'));
  const inputLabel = required<HTMLElement>('#b64-input-label', root);
  const outputLabel = required<HTMLElement>('#b64-output-label', root);
  const copyButton = required<HTMLButtonElement>('#b64-copy', root);
  const downloadButton = required<HTMLButtonElement>('#b64-download', root);
  const swapButton = required<HTMLButtonElement>('#b64-swap', root);
  const clearButton = required<HTMLButtonElement>('#b64-clear', root);

  let mode: Base64Mode = 'encode';

  const updateMode = (next: Base64Mode): void => {
    mode = next;
    for (const button of modeButtons) button.setAttribute('aria-selected', String(button.dataset.b64Mode === next));
    inputLabel.textContent = next === 'encode' ? 'Text input (UTF-8)' : 'Base64 input';
    outputLabel.textContent = next === 'encode' ? 'Base64 output' : 'Decoded UTF-8 text';
    runButton.textContent = next === 'encode' ? 'Encode to Base64' : 'Decode to text';
    input.placeholder =
      next === 'encode' ? 'The quick brown fox jumps over the lazy dog.' : 'VGhlIHF1aWNrIGJyb3duIGZveA==';
    setFieldError(input, errorText, '');
    output.value = '';
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setStatus(
      status,
      next === 'encode'
        ? 'Encoding uses UTF-8 bytes, so Unicode survives the round trip.'
        : 'Decoding is strict: standard alphabet, correct padding and valid UTF-8.',
      'info',
    );
  };

  for (const button of modeButtons) {
    button.addEventListener('click', () => {
      updateMode((button.dataset.b64Mode as Base64Mode) ?? 'encode');
      input.focus();
    });
  }

  const run = (): void => {
    if (!input.value) {
      setFieldError(input, errorText, 'Enter text to convert.');
      setStatus(status, 'Enter text before converting.', 'error');
      input.focus();
      return;
    }

    const result = mode === 'encode' ? encodeWithLimit(input.value) : decodeBase64(input.value);
    if (!result.ok) {
      setFieldError(input, errorText, result.error);
      setStatus(status, result.error, 'error');
      output.value = '';
      empty.hidden = false;
      copyButton.disabled = true;
      downloadButton.disabled = true;
      return;
    }

    setFieldError(input, errorText, '');
    input.setAttribute('aria-invalid', 'false');
    output.value = result.text;
    empty.hidden = result.text.length > 0;
    copyButton.disabled = false;
    downloadButton.disabled = false;
    setStatus(
      status,
      mode === 'encode'
        ? `Encoded ${new TextEncoder().encode(input.value).length.toLocaleString()} bytes to Base64.`
        : `Decoded to ${Array.from(result.text).length.toLocaleString()} characters of UTF-8 text.`,
      'success',
    );
  };

  runButton.addEventListener('click', run);
  input.addEventListener('input', () => setFieldError(input, errorText, ''));

  copyButton.addEventListener('click', async () => {
    if (!output.value) return;
    const ok = await copyTextToClipboard(output.value);
    if (ok) showToast('Output copied to clipboard');
    else setStatus(status, 'Copy failed. Select the output and copy it manually.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!output.value) return;
    downloadText(mode === 'encode' ? 'base64-encoded.txt' : 'base64-decoded.txt', output.value, 'text/plain');
    setStatus(status, 'Download started.', 'success');
  });

  swapButton.addEventListener('click', () => {
    if (!output.value) {
      setStatus(status, 'Nothing to swap yet. Convert something first.', 'info');
      return;
    }
    const previousOutput = output.value;
    mode = mode === 'encode' ? 'decode' : 'encode';
    updateMode(mode);
    input.value = previousOutput;
    setStatus(status, 'Input and output swapped. Convert again to reverse the operation.', 'info');
    input.focus();
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    output.value = '';
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setFieldError(input, errorText, '');
    setStatus(status, 'Cleared.', 'info');
    input.focus();
  });

  updateMode('encode');
}
