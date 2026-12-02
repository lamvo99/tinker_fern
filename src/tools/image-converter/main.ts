import {
  decodeImageFile,
  formatBytes,
  releaseImage,
  required,
  setStatus,
  supportsEncoder,
  type ImageFileInfo,
} from '../../lib/tool-ui';
import { drawToCanvas, encodeCanvas, setPreviewImage } from '../../lib/image-canvas';
import { extensionForFormat, mimeForFormat } from '../../lib/image';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';

type OutputFormat = 'jpeg' | 'png' | 'webp' | 'avif';

export function mountImageConverter(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="image-converter"]');
  if (!root) return;

  const zone = required<HTMLElement>('#iv-zone', root);
  const fileInput = required<HTMLInputElement>('#iv-file', root);
  const status = required<HTMLElement>('#iv-status', root);
  const originalPreview = required<HTMLImageElement>('#iv-original-preview', root);
  const originalEmpty = required<HTMLElement>('#iv-original-empty', root);
  const originalMeta = required<HTMLElement>('#iv-original-meta', root);
  const formatSelect = required<HTMLSelectElement>('#iv-format', root);
  const qualityInput = required<HTMLInputElement>('#iv-quality', root);
  const qualityValue = required<HTMLElement>('#iv-quality-value', root);
  const qualityHint = required<HTMLElement>('#iv-quality-hint', root);
  const backgroundField = required<HTMLElement>('#iv-bg-field', root);
  const backgroundInput = required<HTMLInputElement>('#iv-bg', root);
  const convertButton = required<HTMLButtonElement>('#iv-run', root);
  const clearButton = required<HTMLButtonElement>('#iv-clear', root);
  const outputPanel = required<HTMLElement>('#iv-output-panel', root);
  const outputPreview = required<HTMLImageElement>('#iv-output-preview', root);
  const outputMeta = required<HTMLElement>('#iv-output-meta', root);
  const outputSummary = required<HTMLElement>('#iv-output-summary', root);
  const downloadButton = required<HTMLButtonElement>('#iv-download', root);

  let info: ImageFileInfo | null = null;
  let originalUrl: string | null = null;
  let outputUrl: string | null = null;
  let outputBlob: Blob | null = null;
  let outputName = 'image-converted.png';
  let sourceType = '';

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
    outputMeta.textContent = '';
    outputSummary.textContent = '';
  };

  const updateFormatUi = (): void => {
    const format = formatSelect.value as OutputFormat;
    const lossy = format === 'jpeg' || format === 'webp' || format === 'avif';
    qualityInput.disabled = !lossy;
    qualityHint.textContent = lossy ? 'Lower quality reduces size.' : 'PNG ignores the quality slider.';
    backgroundField.hidden = format !== 'jpeg';
  };

  const convert = async (): Promise<void> => {
    if (!info) return;
    const format = formatSelect.value as OutputFormat;
    const mime = mimeForFormat(format);
    const quality = Number(qualityInput.value) / 100;
    const background = format === 'jpeg' ? backgroundInput.value : null;

    convertButton.disabled = true;
    convertButton.setAttribute('aria-busy', 'true');
    setStatus(status, 'Converting locally…', 'info');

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

      const extension = extensionForFormat(format);
      const base = info.file.name.replace(/\.[^.]+$/, '') || 'image';
      outputName = `${base}.${extension}`;
      outputMeta.textContent = `${blob.type} · ${formatBytes(blob.size)} · ${info.width}×${info.height}`;
      outputSummary.textContent = `Converted from ${sourceType} to ${blob.type}. Actual MIME is shown, not just the requested extension.`;
      downloadButton.disabled = false;
      setStatus(status, `Converted to ${blob.type} (${formatBytes(blob.size)}).`, 'success');
    } catch (error) {
      resetOutput();
      setStatus(
        status,
        error instanceof Error ? error.message : 'Conversion failed. The browser may not support this encoder.',
        'error',
      );
    } finally {
      convertButton.disabled = false;
      convertButton.removeAttribute('aria-busy');
    }
  };

  const loadFile = async (file: File): Promise<void> => {
    resetOutput();
    setStatus(status, 'Reading file…', 'info');
    try {
      const decoded = await decodeImageFile(file);
      releaseImage(info);
      info = decoded;
      sourceType = decoded.type;
      originalUrl = revoke(originalUrl);
      originalUrl = URL.createObjectURL(file);
      setPreviewImage(originalPreview, originalUrl);
      originalEmpty.hidden = true;
      originalMeta.textContent = `${file.name} · ${decoded.width}×${decoded.height} · ${formatBytes(file.size)} · ${decoded.type}`;
      setDropzoneFile(zone, file.name, 'Drop a different image to replace it.');

      // Suggest a different format from the source when possible.
      const preferred = decoded.type === 'image/jpeg' ? 'png' : 'webp';
      const option = Array.from(formatSelect.options).find((entry) => entry.value === preferred && !entry.disabled);
      if (option) formatSelect.value = preferred;
      updateFormatUi();
      convertButton.disabled = false;
      setStatus(status, 'Image loaded. Choose an output format and convert.', 'info');
      await convert();
    } catch (error) {
      info = null;
      originalUrl = revoke(originalUrl);
      setPreviewImage(originalPreview, null);
      originalEmpty.hidden = false;
      originalMeta.textContent = '';
      convertButton.disabled = true;
      resetDropzone(zone, 'Drop an image here', 'JPG, PNG or WebP · up to 20 MiB');
      fileInput.value = '';
      setStatus(status, error instanceof Error ? error.message : 'That file could not be loaded.', 'error');
    }
  };

  setupDropzone({ zone, input: fileInput, onFile: (file) => void loadFile(file) });
  convertButton.addEventListener('click', () => void convert());

  formatSelect.addEventListener('change', () => {
    updateFormatUi();
    if (info) void convert();
  });
  backgroundInput.addEventListener('change', () => {
    if (info && formatSelect.value === 'jpeg') void convert();
  });
  qualityInput.addEventListener('input', () => {
    qualityValue.textContent = `${qualityInput.value}%`;
    qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  });
  qualityInput.addEventListener('change', () => {
    if (info) void convert();
  });

  clearButton.addEventListener('click', () => {
    releaseImage(info);
    info = null;
    sourceType = '';
    originalUrl = revoke(originalUrl);
    resetOutput();
    fileInput.value = '';
    setPreviewImage(originalPreview, null);
    originalEmpty.hidden = false;
    originalMeta.textContent = '';
    convertButton.disabled = true;
    resetDropzone(zone, 'Drop an image here', 'JPG, PNG or WebP · up to 20 MiB');
    setStatus(status, 'Cleared. Image data was released from this tab.', 'info');
    fileInput.focus();
  });

  downloadButton.addEventListener('click', () => {
    if (!outputBlob) return;
    downloadBlob(outputName, outputBlob);
    setStatus(status, `Download started: ${outputName}`, 'success');
  });

  // Add AVIF only when the browser can actually encode it.
  void (async () => {
    if (await supportsEncoder('image/avif')) {
      const option = document.createElement('option');
      option.value = 'avif';
      option.textContent = 'AVIF (supported)';
      formatSelect.append(option);
    }
  })();

  updateFormatUi();
  qualityValue.textContent = `${qualityInput.value}%`;
  qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  setStatus(status, 'Your image is processed in this tab. SVG and animated images are rejected.');
}
