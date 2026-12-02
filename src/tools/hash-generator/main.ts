import { MD5_SECURITY_NOTE, compareHashes, hashBuffer, hashText, hmacText, type HashAlgorithm } from './logic';
import { copyTextToClipboard, downloadText } from '../../lib/download';
import { formatBytes, required, setStatus, showToast } from '../../lib/tool-ui';

export function mountHashGenerator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="hash-generator"]');
  if (!root) return;

  const input = required<HTMLTextAreaElement>('#hash-input', root);
  const fileInput = required<HTMLInputElement>('#hash-file', root);
  const fileMeta = required<HTMLElement>('#hash-file-meta', root);
  const algorithm = required<HTMLSelectElement>('#hash-algorithm', root);
  const hmacCheck = required<HTMLInputElement>('#hash-hmac', root);
  const hmacKey = required<HTMLInputElement>('#hash-key', root);
  const runButton = required<HTMLButtonElement>('#hash-run', root);
  const clearButton = required<HTMLButtonElement>('#hash-clear', root);
  const output = required<HTMLElement>('#hash-output', root);
  const compareInput = required<HTMLInputElement>('#hash-compare', root);
  const compareResult = required<HTMLElement>('#hash-compare-result', root);
  const copyButton = required<HTMLButtonElement>('#hash-copy', root);
  const downloadButton = required<HTMLButtonElement>('#hash-download', root);
  const status = required<HTMLElement>('#hash-status', root);
  const note = required<HTMLElement>('#hash-note', root);

  let selectedFile: File | null = null;
  let currentHash = '';

  const updateHmacUi = (): void => {
    const hmac = hmacCheck.checked;
    hmacKey.disabled = !hmac;
    if (hmac) {
      const option = Array.from(algorithm.options).find((entry) => entry.value === 'MD5');
      if (option) option.disabled = true;
      if (algorithm.value === 'MD5') algorithm.value = 'SHA-256';
    } else {
      const option = Array.from(algorithm.options).find((entry) => entry.value === 'MD5');
      if (option) option.disabled = false;
    }
    note.textContent = algorithm.value === 'MD5' ? MD5_SECURITY_NOTE : '';
  };

  const run = async (): Promise<void> => {
    const algo = algorithm.value as HashAlgorithm;
    const hmac = hmacCheck.checked;
    if (hmac && algo === 'MD5') {
      setStatus(status, 'HMAC is not available with MD5 here. Choose SHA-1/256/384/512.', 'error');
      return;
    }

    let result;
    if (selectedFile) {
      if (selectedFile.size > 100 * 1024 * 1024) {
        setStatus(status, 'File exceeds the 100 MiB limit.', 'error');
        return;
      }
      result = await hashBuffer(await selectedFile.arrayBuffer(), algo);
    } else if (hmac) {
      result = await hmacText(input.value, hmacKey.value, algo as Exclude<HashAlgorithm, 'MD5'>);
    } else {
      result = await hashText(input.value, algo);
    }

    if (!result.ok) {
      currentHash = '';
      output.textContent = '—';
      copyButton.disabled = true;
      downloadButton.disabled = true;
      setStatus(status, result.error, 'error');
      return;
    }

    currentHash = result.value;
    output.textContent = currentHash;
    copyButton.disabled = false;
    downloadButton.disabled = false;
    compareResult.textContent = '';
    setStatus(status, `${hmac ? 'HMAC-' : ''}${algo} computed locally.`, 'success');
  };

  algorithm.addEventListener('change', updateHmacUi);
  hmacCheck.addEventListener('change', updateHmacUi);
  runButton.addEventListener('click', () => void run());

  fileInput.addEventListener('change', () => {
    selectedFile = fileInput.files?.[0] ?? null;
    if (selectedFile) {
      fileMeta.textContent = `${selectedFile.name} · ${formatBytes(selectedFile.size)}`;
      input.disabled = true;
      input.value = '';
    } else {
      fileMeta.textContent = '';
      input.disabled = false;
    }
  });

  copyButton.addEventListener('click', async () => {
    if (!currentHash) return;
    const ok = await copyTextToClipboard(currentHash);
    if (ok) showToast('Hash copied');
  });

  downloadButton.addEventListener('click', () => {
    if (!currentHash) return;
    downloadText('hash.txt', `${currentHash}\n`, 'text/plain');
    setStatus(status, 'Download started.', 'success');
  });

  compareInput.addEventListener('input', () => {
    if (!currentHash || !compareInput.value.trim()) {
      compareResult.textContent = '';
      return;
    }
    const matches = compareHashes(compareInput.value, currentHash);
    compareResult.textContent = matches ? 'Match' : 'No match';
    compareResult.className = matches ? 'text-success' : 'text-danger';
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    input.disabled = false;
    selectedFile = null;
    fileInput.value = '';
    fileMeta.textContent = '';
    currentHash = '';
    output.textContent = '—';
    compareInput.value = '';
    compareResult.textContent = '';
    copyButton.disabled = true;
    downloadButton.disabled = true;
    setStatus(status, 'Cleared.', 'info');
    input.focus();
  });

  updateHmacUi();
  setStatus(status, 'Hashing happens in your browser. MD5 is available for legacy checksums only.');
}
