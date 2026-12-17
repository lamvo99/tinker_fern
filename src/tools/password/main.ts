import {
  DEFAULT_PASSPHRASE_OPTIONS,
  DEFAULT_PASSWORD_OPTIONS,
  entropyBits,
  generatePassphrase,
  generatePassword,
  isCryptoAvailable,
  passphraseEntropyBits,
  strengthLabel,
  validatePassphraseOptions,
  validatePasswordOptions,
  type PassphraseOptions,
  type PasswordOptions,
} from './logic';
import { copyTextToClipboard } from '../../lib/download';
import { required, setStatus, showToast } from '../../lib/tool-ui';

type GeneratorMode = 'password' | 'passphrase';

export function mountPasswordGenerator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="password-generator"]');
  if (!root) return;

  if (!isCryptoAvailable()) {
    const generate = required<HTMLButtonElement>('#pw-generate', root);
    generate.disabled = true;
    required<HTMLInputElement>('#pw-output', root).value = '';
    setStatus(
      required<HTMLElement>('#pw-status', root),
      'This browser does not expose crypto.getRandomValues, so a secure password cannot be generated. No insecure fallback is used.',
      'error',
    );
    return;
  }

  const output = required<HTMLInputElement>('#pw-output', root);
  const generateButton = required<HTMLButtonElement>('#pw-generate', root);
  const copyButton = required<HTMLButtonElement>('#pw-copy', root);
  const revealButton = required<HTMLButtonElement>('#pw-reveal', root);
  const resetButton = required<HTMLButtonElement>('#pw-reset', root);
  const lengthRange = required<HTMLInputElement>('#pw-length', root);
  const lengthNumber = required<HTMLInputElement>('#pw-length-number', root);
  const status = required<HTMLElement>('#pw-status', root);
  const entropy = required<HTMLElement>('#pw-entropy', root);
  const strength = required<HTMLElement>('#pw-strength', root);
  const groupsError = required<HTMLElement>('#pw-error', root);
  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-pw-mode]'));
  const passwordFields = required<HTMLElement>('#pw-password-fields', root);
  const passphraseFields = required<HTMLElement>('#pw-passphrase-fields', root);
  const wordsRange = required<HTMLInputElement>('#pw-words', root);
  const wordsNumber = required<HTMLInputElement>('#pw-words-number', root);
  const separatorSelect = required<HTMLSelectElement>('#pw-separator', root);
  const capitalizeCheck = required<HTMLInputElement>('#pw-capitalize', root);
  const addNumberCheck = required<HTMLInputElement>('#pw-add-number', root);

  const checkboxes = {
    uppercase: required<HTMLInputElement>('#pw-upper', root),
    lowercase: required<HTMLInputElement>('#pw-lower', root),
    numbers: required<HTMLInputElement>('#pw-numbers', root),
    symbols: required<HTMLInputElement>('#pw-symbols', root),
    excludeAmbiguous: required<HTMLInputElement>('#pw-ambiguous', root),
  };

  let mode: GeneratorMode = 'password';
  let revealed = false;
  let currentSecret = '';

  const readPasswordOptions = (): PasswordOptions => ({
    length: Number(lengthNumber.value),
    uppercase: checkboxes.uppercase.checked,
    lowercase: checkboxes.lowercase.checked,
    numbers: checkboxes.numbers.checked,
    symbols: checkboxes.symbols.checked,
    excludeAmbiguous: checkboxes.excludeAmbiguous.checked,
  });

  const readPassphraseOptions = (): PassphraseOptions => ({
    words: Number(wordsNumber.value),
    separator: separatorSelect.value,
    capitalize: capitalizeCheck.checked,
    addNumber: addNumberCheck.checked,
  });

  const refreshMetadata = (): void => {
    const bits =
      mode === 'password' ? entropyBits(readPasswordOptions()) : passphraseEntropyBits(readPassphraseOptions());
    entropy.textContent = `${bits} bits of entropy (estimate)`;
    const label = strengthLabel(bits);
    strength.textContent = label.label;
    strength.dataset.tone = label.tone;
  };

  const clearSecret = (message: string, tone: 'info' | 'error' = 'info'): void => {
    currentSecret = '';
    output.value = '';
    output.placeholder = mode === 'passphrase' ? 'No passphrase generated' : 'No password generated';
    copyButton.disabled = true;
    resetButton.disabled = true;
    setStatus(status, message, tone);
  };

  const generate = (): void => {
    if (mode === 'password') {
      const options = readPasswordOptions();
      const error = validatePasswordOptions(options);
      if (error) {
        groupsError.textContent = error;
        setStatus(status, error, 'error');
        return;
      }
      groupsError.textContent = '';
      try {
        currentSecret = generatePassword(options);
      } catch {
        clearSecret('Password generation failed. Reload the page and try again.', 'error');
        return;
      }
    } else {
      const options = readPassphraseOptions();
      const error = validatePassphraseOptions(options);
      if (error) {
        groupsError.textContent = error;
        setStatus(status, error, 'error');
        return;
      }
      groupsError.textContent = '';
      try {
        currentSecret = generatePassphrase(options);
      } catch {
        clearSecret('Passphrase generation failed. Reload the page and try again.', 'error');
        return;
      }
    }

    output.value = currentSecret;
    output.type = revealed ? 'text' : 'password';
    copyButton.disabled = false;
    resetButton.disabled = false;
    refreshMetadata();
    setStatus(
      status,
      mode === 'passphrase'
        ? 'Passphrase generated locally. Copy it somewhere safe; it is not stored on this page.'
        : 'Password generated locally. Copy it somewhere safe; it is not stored on this page.',
      'success',
    );
  };

  const syncLength = (value: string): void => {
    const parsed = Math.min(128, Math.max(8, Math.round(Number(value) || DEFAULT_PASSWORD_OPTIONS.length)));
    lengthRange.value = String(parsed);
    lengthNumber.value = String(parsed);
    refreshMetadata();
  };

  const syncWords = (value: string): void => {
    const parsed = Math.min(20, Math.max(4, Math.round(Number(value) || DEFAULT_PASSPHRASE_OPTIONS.words)));
    wordsRange.value = String(parsed);
    wordsNumber.value = String(parsed);
    refreshMetadata();
  };

  const setMode = (next: GeneratorMode): void => {
    if (mode === next) return;
    mode = next;
    for (const button of modeButtons) button.setAttribute('aria-selected', String(button.dataset.pwMode === next));
    passwordFields.hidden = next !== 'password';
    passphraseFields.hidden = next !== 'passphrase';
    groupsError.textContent = '';
    clearSecret(
      next === 'passphrase'
        ? 'Passphrase mode selected. Generate a new passphrase.'
        : 'Password mode selected. Generate a new password.',
    );
    refreshMetadata();
  };

  for (const button of modeButtons) {
    button.addEventListener('click', () => setMode((button.dataset.pwMode as GeneratorMode) ?? 'password'));
  }

  lengthRange.addEventListener('input', () => syncLength(lengthRange.value));
  lengthNumber.addEventListener('change', () => syncLength(lengthNumber.value));
  lengthNumber.addEventListener('input', () => {
    const value = Number(lengthNumber.value);
    if (Number.isFinite(value) && value >= 8 && value <= 128) {
      lengthRange.value = String(Math.round(value));
      refreshMetadata();
    }
  });

  wordsRange.addEventListener('input', () => syncWords(wordsRange.value));
  wordsNumber.addEventListener('change', () => syncWords(wordsNumber.value));
  wordsNumber.addEventListener('input', () => {
    const value = Number(wordsNumber.value);
    if (Number.isFinite(value) && value >= 4 && value <= 20) {
      wordsRange.value = String(Math.round(value));
      refreshMetadata();
    }
  });

  for (const checkbox of [...Object.values(checkboxes), capitalizeCheck, addNumberCheck]) {
    checkbox.addEventListener('change', () => {
      groupsError.textContent = '';
      refreshMetadata();
    });
  }
  separatorSelect.addEventListener('change', refreshMetadata);

  generateButton.addEventListener('click', generate);

  revealButton.addEventListener('click', () => {
    revealed = !revealed;
    output.type = revealed ? 'text' : 'password';
    revealButton.setAttribute('aria-pressed', String(revealed));
    revealButton.setAttribute('aria-label', revealed ? 'Hide password' : 'Reveal password');
    revealButton.textContent = revealed ? 'Hide' : 'Reveal';
  });

  copyButton.addEventListener('click', async () => {
    if (!currentSecret) return;
    const ok = await copyTextToClipboard(currentSecret);
    if (ok) {
      showToast('Password copied — clipboard history may retain it');
      setStatus(status, 'Copied to clipboard. Your operating system may keep clipboard history.', 'success');
    } else {
      setStatus(status, 'Copy failed. Reveal the password and copy it manually.', 'error');
    }
  });

  resetButton.addEventListener('click', () => {
    clearSecret('Password discarded. Generate a new one when needed.');
    output.focus();
  });

  window.addEventListener('pagehide', () => {
    currentSecret = '';
  });

  output.type = 'password';
  output.setAttribute('aria-describedby', 'pw-status');
  syncLength(String(DEFAULT_PASSWORD_OPTIONS.length));
  syncWords(String(DEFAULT_PASSPHRASE_OPTIONS.words));
  refreshMetadata();
  generate();
}
