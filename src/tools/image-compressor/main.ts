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
    qualityInput.disabled = !lossy;
    qualityHint.textContent = lossy
      ? 'Lower quality reduces size and detail.'
      : 'PNG is lossless in the browser canvas encoder; the quality slider does not apply.';
    backgroundField.hidden = format !== 'jpeg';
  };

  const compress = async (): Promise<void> => {
    if (!info) return;
    const format = formatSelect.value as OutputFormat;
    const mime = mimeForFormat(format);
    const quality = Number(qualityInput.value) / 100;
    const background = format === 'jpeg' ? backgroundInput.value : null;

    runButton.disabled = true;
    runButton.setAttribute('aria-busy', 'true');
    setStatus(status, 'Compressing locally…', 'info');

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
      const blob = await encodeCanvas(canvas, mime, format === 'png' ? undefined : quality);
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
      warning.hidden = !comparison.isLarger;
      if (comparison.isLarger) {
        warning.textContent =
          'The compressed file is larger than the original. Keep the original unless the format change is what you need.';
      }

      outputExtension = extensionForFormat(format);
      outputBaseName = info.file.name.replace(/\.[^.]+$/, '') || 'image';
      downloadButton.disabled = false;
      setStatus(
        status,
        comparison.isLarger
          ? 'Compression finished, but the output is larger. The original may be better.'
          : `Compression finished: ${percent}% smaller.`,
        comparison.isLarger ? 'warning' : 'success',
      );
    } catch (error) {
      resetOutput();
      setStatus(status, error instanceof Error ? error.message : 'Compression failed.', 'error');
    } finally {
      runButton.disabled = false;
      runButton.removeAttribute('aria-busy');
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

  updateFormatUi();
  qualityValue.textContent = `${qualityInput.value}%`;
  qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  setStatus(status, 'Your image is processed in this tab. Nothing is uploaded.');
}
