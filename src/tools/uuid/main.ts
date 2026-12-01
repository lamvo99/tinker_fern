import { generateUuidV4, parseCount } from './logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { required, setFieldError, setStatus, showToast } from '../../lib/tool-ui';

export function mountUuidGenerator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="uuid-generator"]');
  if (!root) return;

  const countInput = required<HTMLInputElement>('#uuid-count', root);
  const generateButton = required<HTMLButtonElement>('#uuid-generate', root);
  const copyAllButton = required<HTMLButtonElement>('#uuid-copy-all', root);
  const downloadButton = required<HTMLButtonElement>('#uuid-download', root);
  const clearButton = required<HTMLButtonElement>('#uuid-clear', root);
  const list = required<HTMLOListElement>('#uuid-list', root);
  const empty = required<HTMLElement>('#uuid-empty', root);
  const status = required<HTMLElement>('#uuid-status', root);
  const errorText = required<HTMLElement>('#uuid-error', root);

  let values: string[] = [];

  const setValues = (next: string[]): void => {
    values = next;
    list.textContent = '';
    empty.hidden = next.length > 0;
    copyAllButton.disabled = next.length === 0;
    downloadButton.disabled = next.length === 0;

    next.forEach((uuid, index) => {
      const row = document.createElement('li');
      row.className = 'uuid-row';

      const number = document.createElement('span');
      number.className = 'uuid-index';
      number.textContent = String(index + 1);

      const code = document.createElement('code');
      code.className = 'uuid-value';
      code.textContent = uuid;

      const copy = document.createElement('button');
      copy.className = 'btn btn-ghost btn-sm';
      copy.type = 'button';
      copy.textContent = 'Copy';
      copy.setAttribute('aria-label', `Copy UUID ${index + 1}`);
      copy.addEventListener('click', async () => {
        const ok = await copyTextToClipboard(uuid);
        if (ok) showToast('UUID copied');
        else setStatus(status, 'Copy failed. Select the value and copy it manually.', 'error');
      });

      row.append(number, code, copy);
      list.append(row);
    });
  };

  const generate = (): void => {
    const parsed = parseCount(countInput.value);
    if (!parsed.ok) {
      setFieldError(countInput, errorText, parsed.error);
      setStatus(status, parsed.error, 'error');
      countInput.focus();
      return;
    }
    setFieldError(countInput, errorText, '');
    try {
      const next = Array.from({ length: parsed.count }, () => generateUuidV4());
      setValues(next);
      setStatus(status, `Generated ${parsed.count} version 4 UUID${parsed.count === 1 ? '' : 's'}.`, 'success');
    } catch {
      setStatus(status, 'This browser cannot generate secure random values.', 'error');
    }
  };

  generateButton.addEventListener('click', generate);
  countInput.addEventListener('input', () => setFieldError(countInput, errorText, ''));

  copyAllButton.addEventListener('click', async () => {
    if (values.length === 0) return;
    const ok = await copyTextToClipboard(values.join('\n'));
    if (ok) showToast(`${values.length} UUIDs copied`);
    else setStatus(status, 'Copy failed. Use the individual copy buttons.', 'error');
  });

  downloadButton.addEventListener('click', () => {
    if (values.length === 0) return;
    downloadText('uuid-list.txt', `${values.join('\n')}\n`, 'text/plain');
    setStatus(status, 'Download started: uuid-list.txt', 'success');
  });

  clearButton.addEventListener('click', () => {
    setValues([]);
    setStatus(status, 'Cleared. Generated values were removed from the page.', 'info');
    countInput.focus();
  });

  setValues([]);
  setStatus(status, 'Choose a count and generate. Version 4 UUIDs are random; nothing is stored.');
}
