import { applyOperation, countText, hasWindowsNewlines, type TextOperation } from './logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

export function mountTextToolkit(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="text-toolkit"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#text-input', root);
  const output = required<HTMLTextAreaElement>('#text-output', root);
  const empty = required<HTMLElement>('#text-empty', root);
  const status = required<HTMLElement>('#text-status', root);
  const copyButton = required<HTMLButtonElement>('#text-copy', root);
  const downloadButton = required<HTMLButtonElement>('#text-download', root);
  const useButton = required<HTMLButtonElement>('#text-use-result', root);
  const clearButton = required<HTMLButtonElement>('#text-clear', root);

  const countFields: Record<string, HTMLElement> = {
    characters: required<HTMLElement>('#count-characters', root),
    words: required<HTMLElement>('#count-words', root),
    lines: required<HTMLElement>('#count-lines', root),
    bytes: required<HTMLElement>('#count-bytes', root),
    sentences: required<HTMLElement>('#count-sentences', root),
  };

  const updateCounts = (): void => {
    const counts = countText(input.value);
    for (const [key, element] of Object.entries(countFields)) {
      element.textContent = counts[key as keyof typeof counts].toLocaleString();
    }
  };

  const setOutput = (value: string, message: string): void => {
    output.value = value;
    output.hidden = value.length === 0;
    empty.hidden = value.length > 0;
    copyButton.disabled = value.length === 0;
    downloadButton.disabled = value.length === 0;
    useButton.disabled = value.length === 0;
    setStatus(status, message, value.length > 0 ? 'success' : 'info');
  };

  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-text-op]')) {
    button.addEventListener('click', () => {
      const operation = button.dataset.textOp as TextOperation;
      if (!input.value.trim()) {
        setOutput('', 'Enter some text first.');
        setStatus(status, 'Enter some text before applying an operation.', 'error');
        input.focus();
        return;
      }
      const result = applyOperation(input.value, operation);
      const label = button.textContent?.trim() ?? 'Operation';
      const note = hasWindowsNewlines(input.value) ? ' Line endings normalized to LF.' : '';
      setOutput(result, `${label} applied.${note} Review the preview, then copy or download.`);
    });
  }

  input.addEventListener('input', () => {
    updateCounts();
    if (output.value) output.value = '';
    output.hidden = true;
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    useButton.disabled = true;
  });

  copyButton.addEventListener('click', async () => {
    const ok = await copyTextToClipboard(output.value);
    if (ok) showToast('Result copied to clipboard');
    else setStatus(status, 'Copy failed. Select the result and copy it manually.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!output.value) return;
    downloadText('text-result.txt', output.value, 'text/plain');
    setStatus(status, 'Download started: text-result.txt', 'success');
  });

  useButton.addEventListener('click', () => {
    if (!output.value) return;
    input.value = output.value;
    updateCounts();
    setOutput('', 'Result moved to the input. Apply another operation or reset.');
    input.focus();
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    output.value = '';
    output.hidden = true;
    empty.hidden = false;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    useButton.disabled = true;
    updateCounts();
    setStatus(status, 'Cleared. Paste text to start again.', 'info');
    input.focus();
  });

  updateCounts();
  setStatus(status, '');
}
