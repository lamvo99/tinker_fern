import jsQR from 'jsqr';
import { zipSync } from 'fflate';
import {
  buildQrPayload,
  buildQrSvg,
  checkContrast,
  generateMatrix,
  type QrEc,
  type QrMatrix,
  type QrMode,
} from './logic';
import { parseCsv } from '../../lib/json-csv';
import { copyTextToClipboard } from '../../lib/download';
import { downloadBlob } from '../../lib/download';
import { getPreference, setPreference } from '../../lib/prefs';
import { required, setFieldError, setStatus } from '../../lib/tool-ui';

const MAX_LOGO_BYTES = 2 * 1024 * 1024;
const MAX_BATCH_ROWS = 100;

function safeFileName(value: string): string {
  const base = value.trim().replace(/\.[a-z0-9]+$/i, '') || 'qr-code';
  return (
    Array.from(base)
      .map((char) => (char.charCodeAt(0) < 32 ? '-' : char))
      .join('')
      .replace(/[<>:"/\\|?*]/g, '-')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60) || 'qr-code'
  );
}

export function mountQrGenerator(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="qr-generator"]');
  if (!root) return;

  const modeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-qr-mode]'));
  const panels: Record<QrMode, HTMLElement> = {
    url: required<HTMLElement>('#qr-panel-url', root),
    text: required<HTMLElement>('#qr-panel-text', root),
    wifi: required<HTMLElement>('#qr-panel-wifi', root),
    vcard: required<HTMLElement>('#qr-panel-vcard', root),
    email: required<HTMLElement>('#qr-panel-email', root),
    sms: required<HTMLElement>('#qr-panel-sms', root),
    whatsapp: required<HTMLElement>('#qr-panel-whatsapp', root),
  };
  const urlInput = required<HTMLInputElement>('#qr-url', root);
  const textInput = required<HTMLTextAreaElement>('#qr-text', root);
  const ssidInput = required<HTMLInputElement>('#qr-ssid', root);
  const passwordInput = required<HTMLInputElement>('#qr-wifi-password', root);
  const securitySelect = required<HTMLSelectElement>('#qr-security', root);
  const hiddenCheckbox = required<HTMLInputElement>('#qr-hidden', root);
  const vcardName = required<HTMLInputElement>('#qr-vcard-name', root);
  const vcardPhone = required<HTMLInputElement>('#qr-vcard-phone', root);
  const vcardEmail = required<HTMLInputElement>('#qr-vcard-email', root);
  const vcardOrg = required<HTMLInputElement>('#qr-vcard-org', root);
  const emailTo = required<HTMLInputElement>('#qr-email-to', root);
  const emailSubject = required<HTMLInputElement>('#qr-email-subject', root);
  const emailBody = required<HTMLTextAreaElement>('#qr-email-body', root);
  const smsPhone = required<HTMLInputElement>('#qr-sms-phone', root);
  const smsMessage = required<HTMLTextAreaElement>('#qr-sms-message', root);
  const whatsappPhone = required<HTMLInputElement>('#qr-whatsapp-phone', root);
  const whatsappMessage = required<HTMLTextAreaElement>('#qr-whatsapp-message', root);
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
  const logoInput = required<HTMLInputElement>('#qr-logo', root);
  const logoClear = required<HTMLButtonElement>('#qr-logo-clear', root);
  const logoHint = required<HTMLElement>('#qr-logo-hint', root);
  const decodeFile = required<HTMLInputElement>('#qr-decode-file', root);
  const decodeResult = required<HTMLElement>('#qr-decode-result', root);
  const decodeStatus = required<HTMLElement>('#qr-decode-status', root);
  const decodeCopy = required<HTMLButtonElement>('#qr-decode-copy', root);
  const decodeClear = required<HTMLButtonElement>('#qr-decode-clear', root);
  const batchInput = required<HTMLTextAreaElement>('#qr-batch-input', root);
  const batchRun = required<HTMLButtonElement>('#qr-batch-run', root);
  const batchClear = required<HTMLButtonElement>('#qr-batch-clear', root);
  const batchStatus = required<HTMLElement>('#qr-batch-status', root);

  let mode: QrMode = 'url';
  let previewUrl: string | null = null;
  let pngBlob: Blob | null = null;
  let svgMarkup = '';
  let logoFile: File | null = null;
  let decodedText = '';

  sizeSelect.value = getPreference('qr-generator', 'size', sizeSelect.value);
  ecSelect.value = getPreference('qr-generator', 'ec', ecSelect.value);
  sizeSelect.addEventListener('change', () => setPreference('qr-generator', 'size', sizeSelect.value));
  ecSelect.addEventListener('change', () => setPreference('qr-generator', 'ec', ecSelect.value));

  const revokePreview = (): void => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  };

  const modeAnchor = (): HTMLInputElement | HTMLTextAreaElement => {
    switch (mode) {
      case 'url':
        return urlInput;
      case 'text':
        return textInput;
      case 'wifi':
        return ssidInput;
      case 'vcard':
        return vcardName;
      case 'email':
        return emailTo;
      case 'sms':
        return smsPhone;
      case 'whatsapp':
        return whatsappPhone;
    }
  };

  const clearModeError = (): void => {
    for (const element of [
      urlInput,
      textInput,
      ssidInput,
      vcardName,
      vcardPhone,
      vcardEmail,
      emailTo,
      smsPhone,
      whatsappPhone,
    ]) {
      setFieldError(element, errorText, '');
    }
  };

  const updateMode = (next: QrMode): void => {
    mode = next;
    for (const button of modeButtons) button.setAttribute('aria-selected', String(button.dataset.qrMode === next));
    for (const [key, panel] of Object.entries(panels)) panel.hidden = key !== next;
    clearModeError();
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

  const buildCanvas = (value: QrMatrix, size: number, fg: string, bg: string): HTMLCanvasElement => {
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
    return canvas;
  };

  const canvasToPng = (canvas: HTMLCanvasElement): Promise<Blob> =>
    new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob && blob.type === 'image/png') resolve(blob);
        else reject(new Error('PNG encoding failed.'));
      }, 'image/png');
    });

  const loadLogoBitmap = async (file: File): Promise<ImageBitmap> => createImageBitmap(file);

  const drawLogo = (canvas: HTMLCanvasElement, bitmap: ImageBitmap): void => {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is unavailable.');
    const box = Math.round(canvas.width * 0.2);
    const pad = Math.round(box * 0.12);
    const x = Math.round((canvas.width - box) / 2);
    const y = Math.round((canvas.height - box) / 2);
    context.fillStyle = '#FFFFFF';
    context.fillRect(x - pad, y - pad, box + pad * 2, box + pad * 2);
    const scale = Math.min(box / bitmap.width, box / bitmap.height);
    const drawWidth = Math.max(1, Math.round(bitmap.width * scale));
    const drawHeight = Math.max(1, Math.round(bitmap.height * scale));
    context.drawImage(
      bitmap,
      Math.round(x + (box - drawWidth) / 2),
      Math.round(y + (box - drawHeight) / 2),
      drawWidth,
      drawHeight,
    );
  };

  const drawPng = async (value: QrMatrix, size: number, fg: string, bg: string): Promise<Blob> => {
    const canvas = buildCanvas(value, size, fg, bg);
    if (logoFile) {
      const bitmap = await loadLogoBitmap(logoFile);
      try {
        drawLogo(canvas, bitmap);
      } finally {
        bitmap.close();
      }
    }
    return canvasToPng(canvas);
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
      vcard: {
        name: vcardName.value,
        phone: vcardPhone.value,
        email: vcardEmail.value,
        organization: vcardOrg.value,
      },
      email: { to: emailTo.value, subject: emailSubject.value, body: emailBody.value },
      sms: { phone: smsPhone.value, message: smsMessage.value },
      whatsapp: { phone: whatsappPhone.value, message: whatsappMessage.value },
    });

    if (!payload.ok) {
      setStatus(status, payload.error, 'error');
      if (mode === 'vcard' && vcardEmail.value.trim()) setFieldError(vcardEmail, errorText, payload.error);
      else setFieldError(modeAnchor(), errorText, payload.error);
      modeAnchor().focus();
      return;
    }
    clearModeError();

    if (logoFile && ecSelect.value !== 'Q' && ecSelect.value !== 'H') {
      setStatus(
        status,
        'A center logo needs Quartile (Q) or High (H) error correction. Choose a higher error correction or remove the logo.',
        'error',
      );
      return;
    }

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
      svgMarkup = logoFile ? '' : buildQrSvg(generated.value, fgInput.value, bgInput.value);
      downloadPng.disabled = false;
      downloadSvg.disabled = Boolean(logoFile);
      meta.textContent = `${size}×${size} PNG${logoFile ? ' · center logo' : ' · SVG vector available'} · ${generated.value.size}×${generated.value.size} modules`;
      setStatus(
        status,
        `QR code generated at ${size}×${size}.${logoFile ? ' Scan-test the logo version before printing.' : ' Scan-test it before printing.'}`,
        'success',
      );
    } catch {
      setStatus(status, 'The QR image could not be encoded in this browser.', 'error');
    }
  };

  for (const button of modeButtons) {
    button.addEventListener('click', () => {
      updateMode((button.dataset.qrMode as QrMode) ?? 'url');
      modeAnchor().focus();
    });
  }

  securitySelect.addEventListener('change', updateSecurity);
  generateButton.addEventListener('click', () => void generate());

  document.querySelectorAll<HTMLInputElement>('[data-qr-color]').forEach((input) => {
    input.addEventListener('input', () => {
      const contrast = checkContrast(fgInput.value, bgInput.value);
      contrastText.textContent = `Contrast ${contrast.ratio.toFixed(2)}:1 ${contrast.ok ? '(passes 4.5:1)' : '(too low — generation blocked)'}`;
      contrastText.className = `hint ${contrast.ok ? '' : 'text-danger'}`;
    });
  });

  logoInput.addEventListener('change', () => {
    const file = logoInput.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      setStatus(status, 'Choose a PNG, JPEG or WebP image for the center logo.', 'error');
      logoInput.value = '';
      logoFile = null;
      logoClear.disabled = true;
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setStatus(status, 'The logo image must be 2 MiB or smaller.', 'error');
      logoInput.value = '';
      return;
    }
    logoFile = file;
    logoClear.disabled = false;
    logoHint.textContent = `Logo selected: ${file.name}. High (H) error correction is recommended for a center logo.`;
    if (ecSelect.value !== 'Q' && ecSelect.value !== 'H') {
      ecSelect.value = 'H';
      setPreference('qr-generator', 'ec', ecSelect.value);
      setStatus(status, 'Error correction set to High (H) for the center logo. Scan-test before printing.', 'info');
    }
  });

  logoClear.addEventListener('click', () => {
    logoFile = null;
    logoInput.value = '';
    logoClear.disabled = true;
    logoHint.textContent =
      'A center logo needs Quartile (Q) or High (H) error correction. Keep the logo small and always scan-test the result; SVG export is disabled when a logo is used.';
    resetPreview();
    setStatus(status, 'Logo removed.', 'info');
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
    clearModeError();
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

  const decodeImage = async (file: File): Promise<void> => {
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      setStatus(decodeStatus, 'Choose a PNG, JPEG or WebP image containing a QR code.', 'error');
      return;
    }
    setStatus(decodeStatus, 'Decoding locally…', 'info');
    try {
      const bitmap = await createImageBitmap(file);
      try {
        const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
        const width = Math.max(1, Math.round(bitmap.width * scale));
        const height = Math.max(1, Math.round(bitmap.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        if (!context) throw new Error('Canvas is unavailable.');
        context.drawImage(bitmap, 0, 0, width, height);
        const imageData = context.getImageData(0, 0, width, height);
        const result = jsQR(new Uint8ClampedArray(imageData.data), width, height);
        if (!result || !result.data) {
          decodedText = '';
          decodeResult.hidden = true;
          decodeResult.textContent = '';
          decodeCopy.disabled = true;
          decodeClear.disabled = true;
          setStatus(decodeStatus, 'No QR code was found in that image. Try a sharper crop or a larger image.', 'error');
          return;
        }
        decodedText = result.data;
        decodeResult.textContent = decodedText;
        decodeResult.hidden = false;
        decodeCopy.disabled = false;
        decodeClear.disabled = false;
        setStatus(decodeStatus, `Decoded ${decodedText.length} characters locally.`, 'success');
      } finally {
        bitmap.close();
      }
    } catch {
      setStatus(decodeStatus, 'That image could not be decoded. Check that it is a valid PNG, JPEG or WebP.', 'error');
    }
  };

  decodeFile.addEventListener('change', () => {
    const file = decodeFile.files?.[0];
    if (file) void decodeImage(file);
  });

  document.addEventListener('paste', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    const item = Array.from(event.clipboardData?.items ?? []).find((entry) => entry.type.startsWith('image/'));
    const file = item?.getAsFile();
    if (!file) return;
    event.preventDefault();
    void decodeImage(file);
  });

  decodeCopy.addEventListener('click', async () => {
    if (!decodedText) return;
    const ok = await copyTextToClipboard(decodedText);
    setStatus(
      decodeStatus,
      ok ? 'Decoded text copied.' : 'Copy failed. Select the text manually.',
      ok ? 'success' : 'error',
    );
  });

  decodeClear.addEventListener('click', () => {
    decodedText = '';
    decodeFile.value = '';
    decodeResult.textContent = '';
    decodeResult.hidden = true;
    decodeCopy.disabled = true;
    decodeClear.disabled = true;
    setStatus(decodeStatus, 'Cleared.', 'info');
  });

  batchRun.addEventListener('click', () => {
    const rows = parseCsv(batchInput.value, ',').filter((row) => row.some((cell) => cell.trim().length > 0));
    if (rows.length === 0) {
      setStatus(batchStatus, 'Enter CSV rows such as filename,content.', 'error');
      return;
    }
    if ((rows[0]?.[0] ?? '').trim().toLowerCase() === 'filename') rows.shift();
    if (rows.length === 0) {
      setStatus(batchStatus, 'Add at least one filename,content row.', 'error');
      return;
    }
    if (rows.length > MAX_BATCH_ROWS) {
      setStatus(batchStatus, `Batch is limited to ${MAX_BATCH_ROWS} rows.`, 'error');
      return;
    }
    const size = Number(sizeSelect.value);
    const ec = ecSelect.value as QrEc;
    const contrast = checkContrast(fgInput.value, bgInput.value);
    if (!contrast.ok) {
      setStatus(batchStatus, 'Choose colours with at least 4.5:1 contrast before generating a batch.', 'error');
      return;
    }
    const used = new Set<string>();
    const skipped: string[] = [];
    const archive: Record<string, Uint8Array> = {};
    void (async () => {
      setStatus(batchStatus, 'Generating batch locally…', 'info');
      let made = 0;
      for (const [index, row] of rows.entries()) {
        const rawName = (row[0] ?? '').trim();
        const content = (row[1] ?? '').trim();
        if (!rawName || !content) {
          skipped.push(`row ${index + 1}`);
          continue;
        }
        const matrix = generateMatrix(content, ec);
        if (!matrix.ok) {
          skipped.push(`row ${index + 1}`);
          continue;
        }
        const canvas = buildCanvas(matrix.value, size, fgInput.value, bgInput.value);
        const blob = await canvasToPng(canvas);
        const base = safeFileName(rawName);
        let name = `${base}.png`;
        let suffix = 2;
        while (used.has(name)) {
          name = `${base}-${suffix}.png`;
          suffix += 1;
        }
        used.add(name);
        archive[name] = new Uint8Array(await blob.arrayBuffer());
        made += 1;
      }
      if (made === 0) {
        setStatus(batchStatus, 'No rows could be generated. Check each row has a filename and content.', 'error');
        return;
      }
      const zipped = zipSync(archive, { level: 6 });
      downloadBlob('qr-batch.zip', new Blob([new Uint8Array(zipped)], { type: 'application/zip' }));
      setStatus(
        batchStatus,
        `Created ZIP with ${made} PNG code${made === 1 ? '' : 's'}.${skipped.length ? ` Skipped: ${skipped.slice(0, 3).join(', ')}${skipped.length > 3 ? '…' : ''}.` : ''}`,
        skipped.length ? 'warning' : 'success',
      );
    })();
  });

  batchClear.addEventListener('click', () => {
    batchInput.value = '';
    setStatus(batchStatus, 'Batch input cleared.', 'info');
    batchInput.focus();
  });

  const initialContrast = checkContrast(fgInput.value, bgInput.value);
  contrastText.textContent = `Contrast ${initialContrast.ratio.toFixed(2)}:1 ${initialContrast.ok ? '(passes 4.5:1)' : '(too low)'}`;

  updateMode('url');
  updateSecurity();
  resetPreview();
  setStatus(status, 'Choose a mode, enter content and generate. Wi-Fi codes contain the password in the code itself.');
}
