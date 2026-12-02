import {
  buildQrPayload,
  buildQrSvg,
  checkContrast,
  generateMatrix,
  type QrEc,
  type QrMatrix,
  type QrMode,
} from './logic';
import { downloadBlob } from '../../lib/download';
import { getPreference, setPreference } from '../../lib/prefs';
import { required, setFieldError, setStatus } from '../../lib/tool-ui';

export function mountQrGenerator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="qr-generator"]');
  if (!root) return;

  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-qr-mode]'));
  const panels: Record<QrMode, HTMLElement> = {
    url: required<HTMLElement>('#qr-panel-url', root),
    text: required<HTMLElement>('#qr-panel-text', root),
    wifi: required<HTMLElement>('#qr-panel-wifi', root),
  };
  const urlInput = required<HTMLInputElement>('#qr-url', root);
  const textInput = required<HTMLTextAreaElement>('#qr-text', root);
  const ssidInput = required<HTMLInputElement>('#qr-ssid', root);
  const passwordInput = required<HTMLInputElement>('#qr-wifi-password', root);
  const securitySelect = required<HTMLSelectElement>('#qr-security', root);
  const hiddenCheckbox = required<HTMLInputElement>('#qr-hidden', root);
  const sizeSelect = required<HTMLSelectElement>('#qr-size', root);
  const ecSelect = required<HTMLSelectElement>('#qr-ec', root);
  const fgInput = required<HTMLInputElement>('#qr-fg', root);
  const bgInput = required<HTMLInputElement>('#qr-bg', root);
  const generateButton = required<HTMLButtonElement>('#qr-generate', root);
  const clearButton = required<HTMLButtonElement>('#qr-clear', root);
  const downloadPng = required<HTMLButtonElement>('#qr-download-png', root);
  const downloadSvg = required<HTMLButtonElement>('#qr-download-svg', root);
  const status = required<HTMLElement>('#qr-status', root);
  const errorText = required<HTMLElement>('#qr-error', root);
  const preview = required<HTMLImageElement>('#qr-preview', root);
  const placeholder = required<HTMLElement>('#qr-placeholder', root);
  const meta = required<HTMLElement>('#qr-meta', root);
  const contrastText = required<HTMLElement>('#qr-contrast', root);

  let mode: QrMode = 'url';
  let previewUrl: string | null = null;

  sizeSelect.value = getPreference('qr-generator', 'size', sizeSelect.value);
  ecSelect.value = getPreference('qr-generator', 'ec', ecSelect.value);
  sizeSelect.addEventListener('change', () => setPreference('qr-generator', 'size', sizeSelect.value));
  ecSelect.addEventListener('change', () => setPreference('qr-generator', 'ec', ecSelect.value));
  let pngBlob: Blob | null = null;
  let svgMarkup = '';

  const revokePreview = (): void => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  };

  const updateMode = (next: QrMode): void => {
    mode = next;
    for (const button of modeButtons) button.setAttribute('aria-selected', String(button.dataset.qrMode === next));
    for (const [key, panel] of Object.entries(panels)) panel.hidden = key !== next;
    setFieldError(urlInput, errorText, '');
    setFieldError(textInput, errorText, '');
    setFieldError(ssidInput, errorText, '');
  };

  const updateSecurity = (): void => {
    const open = securitySelect.value === 'nopass';
    passwordInput.disabled = open;
    if (open) passwordInput.value = '';
    passwordInput.setAttribute('aria-disabled', String(open));
  };

  const resetPreview = (): void => {
    revokePreview();
    preview.removeAttribute('src');
    preview.hidden = true;
    placeholder.hidden = false;
    meta.textContent = '';
    pngBlob = null;
    svgMarkup = '';
    downloadPng.disabled = true;
    downloadSvg.disabled = true;
  };

  const drawPng = async (value: QrMatrix, size: number, fg: string, bg: string): Promise<Blob> => {
    const margin = 4;
    const cells = value.size + margin * 2;
    const cell = Math.max(1, Math.floor(size / cells));
    const actual = cell * cells;
    const canvas = document.createElement('canvas');
    canvas.width = actual;
    canvas.height = actual;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is unavailable.');
    context.fillStyle = bg;
    context.fillRect(0, 0, actual, actual);
    context.fillStyle = fg;
    for (let row = 0; row < value.size; row += 1) {
      for (let column = 0; column < value.size; column += 1) {
        if (value.data[row * value.size + column]) {
          context.fillRect((column + margin) * cell, (row + margin) * cell, cell, cell);
        }
      }
    }
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob && blob.type === 'image/png') resolve(blob);
        else reject(new Error('PNG encoding failed.'));
      }, 'image/png');
    });
  };

  const generate = async (): Promise<void> => {
    const payload = buildQrPayload(mode, {
      url: urlInput.value,
      text: textInput.value,
      wifi: {
        ssid: ssidInput.value,
        password: passwordInput.value,
        security: securitySelect.value as 'WPA' | 'WEP' | 'nopass',
        hidden: hiddenCheckbox.checked,
      },
    });

    if (!payload.ok) {
      setStatus(status, payload.error, 'error');
      setFieldError(mode === 'url' ? urlInput : mode === 'text' ? textInput : ssidInput, errorText, payload.error);
      (mode === 'url' ? urlInput : mode === 'text' ? textInput : ssidInput).focus();
      return;
    }
    setFieldError(mode === 'url' ? urlInput : mode === 'text' ? textInput : ssidInput, errorText, '');

    const contrast = checkContrast(fgInput.value, bgInput.value);
    if (!contrast.ok) {
      setStatus(
        status,
        `These colors are too similar to scan reliably (contrast ${contrast.ratio.toFixed(2)}:1, minimum 4.5:1). Choose a darker module color or lighter background.`,
        'error',
      );
      return;
    }

    const generated = generateMatrix(payload.value, ecSelect.value as QrEc);
    if (!generated.ok) {
      setStatus(status, generated.error, 'error');
      return;
    }

    try {
      const size = Number(sizeSelect.value);
      const blob = await drawPng(generated.value, size, fgInput.value, bgInput.value);
      resetPreview();
      previewUrl = URL.createObjectURL(blob);
      preview.src = previewUrl;
      preview.hidden = false;
      placeholder.hidden = true;
      pngBlob = blob;
      svgMarkup = buildQrSvg(generated.value, fgInput.value, bgInput.value);
      downloadPng.disabled = false;
      downloadSvg.disabled = false;
      meta.textContent = `${size}×${size} PNG · SVG vector available · ${generated.value.size}×${generated.value.size} modules`;
      setStatus(status, `QR code generated at ${size}×${size}. Scan-test it before printing.`, 'success');
    } catch {
      setStatus(status, 'The QR image could not be encoded in this browser.', 'error');
    }
  };

  for (const button of modeButtons) {
    button.addEventListener('click', () => {
      updateMode((button.dataset.qrMode as QrMode) ?? 'url');
      (mode === 'url' ? urlInput : mode === 'text' ? textInput : ssidInput).focus();
    });
  }

  securitySelect.addEventListener('change', updateSecurity);
  generateButton.addEventListener('click', () => void generate());

  document.querySelectorAll('[data-qr-color]').forEach((input) => {
    input.addEventListener('input', () => {
      const contrast = checkContrast(fgInput.value, bgInput.value);
      contrastText.textContent = `Contrast ${contrast.ratio.toFixed(2)}:1 ${contrast.ok ? '(passes 4.5:1)' : '(too low — generation blocked)'}`;
      contrastText.className = `hint ${contrast.ok ? '' : 'text-danger'}`;
    });
  });

  clearButton.addEventListener('click', () => {
    urlInput.value = '';
    textInput.value = '';
    ssidInput.value = '';
    passwordInput.value = '';
    hiddenCheckbox.checked = false;
    securitySelect.value = 'WPA';
    updateSecurity();
    resetPreview();
    setFieldError(urlInput, errorText, '');
    setFieldError(textInput, errorText, '');
    setFieldError(ssidInput, errorText, '');
    setStatus(status, 'Cleared. Enter new content to generate a QR code.', 'info');
    urlInput.focus();
  });

  downloadPng.addEventListener('click', () => {
    if (!pngBlob) return;
    downloadBlob('qr-code.png', pngBlob);
    setStatus(status, 'Download started: qr-code.png', 'success');
  });

  downloadSvg.addEventListener('click', () => {
    if (!svgMarkup) return;
    downloadBlob('qr-code.svg', new Blob([svgMarkup], { type: 'image/svg+xml' }));
    setStatus(status, 'Download started: qr-code.svg', 'success');
  });

  const initialContrast = checkContrast(fgInput.value, bgInput.value);
  contrastText.textContent = `Contrast ${initialContrast.ratio.toFixed(2)}:1 ${initialContrast.ok ? '(passes 4.5:1)' : '(too low)'}`;

  updateMode('url');
  updateSecurity();
  resetPreview();
  setStatus(status, 'Choose a mode, enter content and generate. Wi-Fi codes contain the password in the code itself.');
}
