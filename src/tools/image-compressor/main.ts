import { decodeImageFile, formatBytes, releaseImage, required, setStatus, type ImageFileInfo } from '../../lib/tool-ui';
import { drawToCanvas, encodeCanvas, setPreviewImage } from '../../lib/image-canvas';
import { compareSizes, extensionForFormat, mimeForFormat } from '../../lib/image';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';
import { getPreference, setPreference } from '../../lib/prefs';

type OutputFormat = 'jpeg' | 'png' | 'webp';

export function mountImageCompressor(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="image-compressor"]');
  if (!root) return;

  const zone = required<HTMLElement>('#ic-zone', root);
  const fileInput = required<HTMLInputElement>('#ic-file', root);
  const status = required<HTMLElement>('#ic-status', root);
  const originalPreview = required<HTMLImageElement>('#ic-original-preview', root);
  const originalEmpty = required<HTMLElement>('#ic-original-empty', root);
  const originalMeta = required<HTMLElement>('#ic-original-meta', root);
  const qualityInput = required<HTMLInputElement>('#ic-quality', root);
  const qualityValue = required<HTMLElement>('#ic-quality-value', root);
  const qualityHint = required<HTMLElement>('#ic-quality-hint', root);
  const qualityField = required<HTMLElement>('#ic-quality-field', root);
  const modeSelect = required<HTMLSelectElement>('#ic-mode', root);
  const targetField = required<HTMLElement>('#ic-target-field', root);
  const targetInput = required<HTMLInputElement>('#ic-target', root);
  const formatSelect = required<HTMLSelectElement>('#ic-format', root);
  const backgroundField = required<HTMLElement>('#ic-bg-field', root);
  const backgroundInput = required<HTMLInputElement>('#ic-bg', root);
  const runButton = required<HTMLButtonElement>('#ic-run', root);
  const clearButton = required<HTMLButtonElement>('#ic-clear', root);
  const outputPanel = required<HTMLElement>('#ic-output-panel', root);
  const outputPreview = required<HTMLImageElement>('#ic-output-preview', root);
  const outputMeta = required<HTMLElement>('#ic-output-meta', root);
  const savings = required<HTMLElement>('#ic-savings', root);
  const warning = required<HTMLElement>('#ic-warning', root);
  const downloadButton = required<HTMLButtonElement>('#ic-download', root);

  let info: ImageFileInfo | null = null;
  let originalUrl: string | null = null;

  qualityInput.value = getPreference('image-compressor', 'quality', qualityInput.value);
  formatSelect.value = getPreference('image-compressor', 'format', formatSelect.value);
  qualityInput.addEventListener('change', () => setPreference('image-compressor', 'quality', qualityInput.value));
  formatSelect.addEventListener('change', () => setPreference('image-compressor', 'format', formatSelect.value));
  let outputUrl: string | null = null;
  let outputBlob: Blob | null = null;
  let outputExtension = 'jpg';
  let outputBaseName = 'image';
  let running = false;
  let pending = false;

  const revoke = (url: string | null): null => {
    if (url) URL.revokeObjectURL(url);
    return null;
  };

  const resetOutput = (): void => {
    outputUrl = revoke(outputUrl);
    outputBlob = null;
    outputPanel.hidden = true;
    setPreviewImage(outputPreview, null);
    downloadButton.disabled = true;
    warning.hidden = true;
    savings.textContent = '';
  };

  const updateFormatUi = (): void => {
    const format = formatSelect.value as OutputFormat;
    const lossy = format !== 'png';
    const targetMode = modeSelect.value === 'target' && lossy;
    if (modeSelect.value === 'target' && !lossy) {
      modeSelect.value = 'quality';
    }
    qualityField.hidden = modeSelect.value === 'target';
    targetField.hidden = modeSelect.value !== 'target';
    qualityInput.disabled = !lossy || modeSelect.value === 'target';
    targetInput.disabled = !lossy;
    qualityHint.textContent = lossy
      ? 'Lower quality reduces size and detail.'
      : 'PNG is lossless in the browser canvas encoder; the quality slider does not apply.';
    backgroundField.hidden = format !== 'jpeg';
    if (modeSelect.value !== 'target') qualityValue.textContent = `${qualityInput.value}%`;
    else if (!targetMode) qualityValue.textContent = 'n/a';
  };

  const encodeAtQuality = async (canvas: HTMLCanvasElement, mime: string, quality: number): Promise<Blob> =>
    encodeCanvas(canvas, mime, quality);

  const compressToTarget = async (
    canvas: HTMLCanvasElement,
    mime: string,
    targetBytes: number,
  ): Promise<{ blob: Blob; quality: number; missed: boolean }> => {
    let low = 10;
    let high = 95;
    let best: { blob: Blob; quality: number } | null = null;
    for (let attempt = 0; attempt < 8 && low <= high; attempt += 1) {
      const quality = Math.round((low + high) / 2);
      const candidate = await encodeAtQuality(canvas, mime, quality / 100);
      if (candidate.size <= targetBytes) {
        best = { blob: candidate, quality };
        low = quality + 1;
      } else {
        high = quality - 1;
      }
    }
    if (best) return { ...best, missed: false };
    const fallback = await encodeAtQuality(canvas, mime, 0.1);
    return { blob: fallback, quality: 10, missed: true };
  };

  const compress = async (): Promise<void> => {
    if (!info) return;
    if (running) {
      pending = true;
      return;
    }
    running = true;
    const format = formatSelect.value as OutputFormat;
    const mime = mimeForFormat(format);
    const targetMode = modeSelect.value === 'target' && format !== 'png';
    const targetKb = Math.min(20000, Math.max(5, Number(targetInput.value) || 200));
    const background = format === 'jpeg' ? backgroundInput.value : null;

    runButton.disabled = true;
    runButton.setAttribute('aria-busy', 'true');
    setStatus(status, targetMode ? 'Searching for the best quality under the target…' : 'Compressing locally…', 'info');

    try {
      const canvas = drawToCanvas(info.source, {
        canvasWidth: info.width,
        canvasHeight: info.height,
        drawWidth: info.width,
        drawHeight: info.height,
        offsetX: 0,
        offsetY: 0,
        background,
      });
      let blob: Blob;
      let usedQuality = Number(qualityInput.value);
      let missedTarget = false;
      if (targetMode) {
        const result = await compressToTarget(canvas, mime, targetKb * 1024);
        blob = result.blob;
        usedQuality = result.quality;
        missedTarget = result.missed;
        qualityValue.textContent = `auto (${usedQuality}%)`;
      } else {
        blob = await encodeCanvas(canvas, mime, format === 'png' ? undefined : usedQuality / 100);
      }
      resetOutput();
      outputBlob = blob;
      outputUrl = URL.createObjectURL(blob);
      setPreviewImage(outputPreview, outputUrl);
      outputPanel.hidden = false;

      const comparison = compareSizes(info.file.size, blob.size);
      const percent = Math.abs(comparison.savedPercent).toFixed(1);
      outputMeta.textContent = `${format.toUpperCase()} · ${blob.type || 'unknown MIME'} · ${formatBytes(blob.size)}`;
      savings.textContent = comparison.isLarger
        ? `Output is ${formatBytes(Math.abs(comparison.savedBytes))} larger (${percent}% increase).`
        : `Saved ${formatBytes(comparison.savedBytes)} (${percent}% smaller).`;
      warning.hidden = !comparison.isLarger && !missedTarget;
      if (missedTarget) {
        warning.textContent = `The ${targetKb} KB target could not be reached. The smallest result at 10% quality is ${formatBytes(blob.size)}; keep the original if that is smaller.`;
        setStatus(status, `Target not reached. Smallest result: ${formatBytes(blob.size)} at 10% quality.`, 'warning');
      } else if (comparison.isLarger) {
        warning.textContent =
          'The compressed file is larger than the original. Keep the original unless the format change is what you need.';
        setStatus(status, 'Compression finished, but the output is larger. The original may be better.', 'warning');
      } else {
        setStatus(
          status,
          targetMode
            ? `Target met: ${formatBytes(blob.size)} is within ${targetKb} KB at ${usedQuality}% quality (${percent}% smaller).`
            : `Compression finished: ${percent}% smaller.`,
          'success',
        );
      }

      outputExtension = extensionForFormat(format);
      outputBaseName = info.file.name.replace(/\.[^.]+$/, '') || 'image';
      downloadButton.disabled = false;
    } catch (error) {
      resetOutput();
      setStatus(status, error instanceof Error ? error.message : 'Compression failed.', 'error');
    } finally {
      runButton.disabled = false;
      runButton.removeAttribute('aria-busy');
      running = false;
      if (pending) {
        pending = false;
        if (info) void compress();
      }
    }
  };

  const loadFile = async (file: File): Promise<void> => {
    resetOutput();
    setStatus(status, 'Reading file…', 'info');
    try {
      const decoded = await decodeImageFile(file);
      releaseImage(info);
      info = decoded;
      originalUrl = revoke(originalUrl);
      originalUrl = URL.createObjectURL(file);
      setPreviewImage(originalPreview, originalUrl);
      originalEmpty.hidden = true;
      originalMeta.textContent = `${file.name} · ${decoded.width}×${decoded.height} · ${formatBytes(file.size)} · ${decoded.type}`;
      setDropzoneFile(zone, file.name, 'Drop a different image to replace it, or use the picker.');

      const defaultFormat: OutputFormat =
        decoded.type === 'image/png' ? 'png' : decoded.type === 'image/webp' ? 'webp' : 'jpeg';
      const option = Array.from(formatSelect.options).find((entry) => entry.value === defaultFormat);
      formatSelect.value = option && !option.disabled ? defaultFormat : 'jpeg';
      updateFormatUi();
      setStatus(status, 'Image loaded. Adjust quality or format, then compress.', 'info');
      await compress();
    } catch (error) {
      info = null;
      originalUrl = revoke(originalUrl);
      setPreviewImage(originalPreview, null);
      originalEmpty.hidden = false;
      originalMeta.textContent = '';
      setStatus(status, error instanceof Error ? error.message : 'That file could not be loaded.', 'error');
      resetDropzone(zone, 'Drop an image here', 'JPG, PNG or WebP · up to 20 MiB');
      fileInput.value = '';
    }
  };

  setupDropzone({ zone, input: fileInput, onFile: (file) => void loadFile(file) });
  runButton.addEventListener('click', () => void compress());

  qualityInput.addEventListener('input', () => {
    qualityValue.textContent = `${qualityInput.value}%`;
    qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  });
  qualityInput.addEventListener('change', () => void compress());
  modeSelect.addEventListener('change', () => {
    updateFormatUi();
  });

  for (const button of Array.from(root.querySelectorAll<HTMLButtonElement>('[data-target-preset]'))) {
    button.addEventListener('click', () => {
      targetInput.value = button.dataset.targetPreset ?? targetInput.value;
      modeSelect.value = 'target';
      updateFormatUi();
      if (info) void compress();
    });
  }
  formatSelect.addEventListener('change', () => {
    updateFormatUi();
    if (info) void compress();
  });
  backgroundInput.addEventListener('change', () => {
    if (info && formatSelect.value === 'jpeg') void compress();
  });

  clearButton.addEventListener('click', () => {
    releaseImage(info);
    info = null;
    originalUrl = revoke(originalUrl);
    resetOutput();
    fileInput.value = '';
    setPreviewImage(originalPreview, null);
    originalEmpty.hidden = false;
    originalMeta.textContent = '';
    resetDropzone(zone, 'Drop an image here', 'JPG, PNG or WebP · up to 20 MiB');
    qualityInput.value = '80';
    qualityValue.textContent = '80%';
    setStatus(status, 'Cleared. Image data was released from this tab.', 'info');
    fileInput.focus();
  });

  downloadButton.addEventListener('click', () => {
    if (!outputBlob) return;
    downloadBlob(`${outputBaseName}-compressed.${outputExtension}`, outputBlob);
    setStatus(status, `Download started: ${outputBaseName}-compressed.${outputExtension}`, 'success');
  });

  // Disable WebP output where the encoder is missing.
  void (async () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 2;
      canvas.height = 2;
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.8));
      if (!blob || blob.type !== 'image/webp') {
        const option = Array.from(formatSelect.options).find((entry) => entry.value === 'webp');
        if (option) {
          option.disabled = true;
          option.textContent = 'WebP (not supported by this browser)';
        }
      }
    } catch {
      /* Leave the option available; encoding errors are reported on use. */
    }
  })();

  const queryParam = new URLSearchParams(window.location.search).get('target');
  const queryTarget = queryParam === null ? Number.NaN : Number(queryParam);
  const defaultTarget = Number(root.dataset.defaultTarget);
  const targetParam = Number.isFinite(queryTarget) ? queryTarget : defaultTarget;
  if (Number.isFinite(targetParam) && targetParam >= 5 && targetParam <= 20000) {
    targetInput.value = String(Math.round(targetParam));
    modeSelect.value = 'target';
  }

  updateFormatUi();
  qualityValue.textContent = `${qualityInput.value}%`;
  qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  setStatus(status, 'Your image is processed in this tab. Nothing is uploaded.');
}
