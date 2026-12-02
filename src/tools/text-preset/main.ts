import { applyOperation, countText, type TextOperation } from '../text/logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

const PRESETS: Record<string, { defaultOperation: TextOperation; operations: TextOperation[] }> = {
  'case-converter': {
    defaultOperation: 'sentence',
    operations: ['upper', 'lower', 'title', 'sentence'],
  },
  'remove-duplicate-lines': { defaultOperation: 'dedupe', operations: ['dedupe', 'dedupe-trim'] },
  'sort-lines': { defaultOperation: 'sort', operations: ['sort', 'sort-locale'] },
  'remove-extra-spaces': { defaultOperation: 'collapse', operations: ['collapse', 'trim'] },
};

export function mountTextPreset(): void {
  const root = document.querySelector<HTMLElement>('[data-text-preset]');
  if (!root) return;
  const preset = root.dataset.textPreset ?? '';
  const config = PRESETS[preset];
  if (!config) return;

  const input = required<HTMLTextAreaElement>('#tp-input', root);
  const output = required<HTMLTextAreaElement>('#tp-output', root);
  const empty = required<HTMLElement>('#tp-empty', root);
  const status = required<HTMLElement>('#tp-status', root);
  const copyButton = required<HTMLButtonElement>('#tp-copy', root);
  const downloadButton = required<HTMLButtonElement>('#tp-download', root);
  const clearButton = required<HTMLButtonElement>('#tp-clear', root);
  const count = required<HTMLElement>('#tp-count', root);
  const opButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tp-op]'));

  let current = '';

  const setOutput = (value: string, label: string): void => {
    current = value;
    output.value = value;
    output.hidden = value.length === 0;
    empty.hidden = value.length > 0;
    copyButton.disabled = value.length === 0;
    downloadButton.disabled = value.length === 0;
    setStatus(status, value ? `${label} applied.` : 'Enter text first.', value ? 'success' : 'info');
  };

  let defaultTimer: number | undefined;

  const apply = (operation: TextOperation): void => {
    if (defaultTimer !== undefined) {
      window.clearTimeout(defaultTimer);
      defaultTimer = undefined;
    }
    if (!input.value.trim()) {
      setOutput('', 'Nothing');
      return;
    }
    const label = opButtons.find((button) => button.dataset.tpOp === operation)?.textContent?.trim() ?? operation;
    setOutput(applyOperation(input.value, operation), label);
  };

  const updateCount = (): void => {
    const stats = countText(input.value);
    count.textContent = `${stats.words.toLocaleString()} words · ${stats.characters.toLocaleString()} characters · ${stats.lines.toLocaleString()} lines`;
  };

  input.addEventListener('input', () => {
    updateCount();
    if (defaultTimer !== undefined) window.clearTimeout(defaultTimer);
    defaultTimer = window.setTimeout(() => apply(config.defaultOperation), 150);
  });

  for (const button of opButtons) {
    button.addEventListener('click', () => apply((button.dataset.tpOp as TextOperation) ?? config.defaultOperation));
  }

  copyButton.addEventListener('click', async () => {
    if (!current) return;
    const ok = await copyTextToClipboard(current);
    if (ok) showToast('Result copied');
    else setStatus(status, 'Copy failed. Select the text manually.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (!current) return;
    downloadText('text-result.txt', current, 'text/plain');
    setStatus(status, 'Download started.', 'success');
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    setOutput('', 'Cleared');
    updateCount();
    input.focus();
  });

  updateCount();
  setOutput('', 'Ready');
}
