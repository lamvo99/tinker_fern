import {
  decodeImageFile,
  formatBytes,
  releaseImage,
  required,
  setFieldError,
  setStatus,
  type ImageFileInfo,
} from '../../lib/tool-ui';
import { drawToCanvas, encodeCanvas, setPreviewImage } from '../../lib/image-canvas';
import {
  MAX_EDGE,
  compareSizes,
  extensionForFormat,
  linkedHeight,
  linkedWidth,
  mimeForFormat,
  parseDimension,
  planResize,
} from '../../lib/image';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';

type OutputFormat = 'jpeg' | 'png' | 'webp';

export function mountImageResizer(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="image-resizer"]');
  if (!root) return;

  const zone = required<HTMLElement>('#ir-zone', root);
  const fileInput = required<HTMLInputElement>('#ir-file', root);
  const status = required<HTMLElement>('#ir-status', root);
  const originalPreview = required<HTMLImageElement>('#ir-original-preview', root);
  const originalEmpty = required<HTMLElement>('#ir-original-empty', root);
  const originalMeta = required<HTMLElement>('#ir-original-meta', root);
  const widthInput = required<HTMLInputElement>('#ir-width', root);
  const heightInput = required<HTMLInputElement>('#ir-height', root);
  const lockCheckbox = required<HTMLInputElement>('#ir-lock', root);
  const presetSelect = required<HTMLSelectElement>('#ir-preset', root);
  const fitSelect = required<HTMLSelectElement>('#ir-fit', root);
  const formatSelect = required<HTMLSelectElement>('#ir-format', root);
  const qualityInput = required<HTMLInputElement>('#ir-quality', root);
  const qualityValue = required<HTMLElement>('#ir-quality-value', root);
  const qualityHint = required<HTMLElement>('#ir-quality-hint', root);
  const backgroundField = required<HTMLElement>('#ir-bg-field', root);
  const backgroundInput = required<HTMLInputElement>('#ir-bg', root);
  const resizeButton = required<HTMLButtonElement>('#ir-run', root);
  const clearButton = required<HTMLButtonElement>('#ir-clear', root);
  const outputPanel = required<HTMLElement>('#ir-output-panel', root);
  const outputPreview = required<HTMLImageElement>('#ir-output-preview', root);
  const outputMeta = required<HTMLElement>('#ir-output-meta', root);
  const outputSummary = required<HTMLElement>('#ir-output-summary', root);
  const warning = required<HTMLElement>('#ir-warning', root);
  const downloadButton = required<HTMLButtonElement>('#ir-download', root);
  const errorText = required<HTMLElement>('#ir-error', root);

  let info: ImageFileInfo | null = null;
  let originalUrl: string | null = null;
  let outputUrl: string | null = null;
  let outputBlob: Blob | null = null;
  let outputName = 'image-resized.png';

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
    outputSummary.textContent = '';
    outputMeta.textContent = '';
  };

  const updateFormatUi = (): void => {
    const lossy = formatSelect.value !== 'png';
    qualityInput.disabled = !lossy;
    qualityHint.textContent = lossy ? 'Lower quality reduces size.' : 'PNG ignores the quality slider.';
    backgroundField.hidden = formatSelect.value !== 'jpeg';
  };

  const syncFromWidth = (): void => {
    if (!info || !lockCheckbox.checked) return;
    const width = Number(widthInput.value);
    if (Number.isInteger(width) && width > 0) {
      heightInput.value = String(Math.min(MAX_EDGE, linkedHeight(info.width, info.height, width)));
    }
  };

  const syncFromHeight = (): void => {
    if (!info || !lockCheckbox.checked) return;
    const height = Number(heightInput.value);
    if (Number.isInteger(height) && height > 0) {
      widthInput.value = String(Math.min(MAX_EDGE, linkedWidth(info.width, info.height, height)));
    }
  };

  const resize = async (): Promise<void> => {
    if (!info) return;
    const widthCheck = parseDimension(widthInput.value, 'Width');
    const heightCheck = parseDimension(heightInput.value, 'Height');
    if (!widthCheck.ok) {
      setFieldError(widthInput, errorText, widthCheck.error);
      setStatus(status, widthCheck.error, 'error');
      return;
    }
    if (!heightCheck.ok) {
      setFieldError(heightInput, errorText, heightCheck.error);
      setStatus(status, heightCheck.error, 'error');
      return;
    }

    const plan = planResize({
      sourceWidth: info.width,
      sourceHeight: info.height,
      targetWidth: widthCheck.value,
      targetHeight: heightCheck.value,
      fit: fitSelect.value === 'cover' ? 'cover' : 'contain',
    });
    if (!plan.ok) {
      setFieldError(widthInput, errorText, plan.error);
      setStatus(status, plan.error, 'error');
      return;
    }

    const format = formatSelect.value as OutputFormat;
    const mime = mimeForFormat(format);
    const quality = Number(qualityInput.value) / 100;
    const background = format === 'jpeg' ? backgroundInput.value : null;

    setFieldError(widthInput, errorText, '');
    setFieldError(heightInput, errorText, '');
    resizeButton.disabled = true;
    resizeButton.setAttribute('aria-busy', 'true');
    setStatus(status, 'Resizing locally…', 'info');

    try {
      const canvas = drawToCanvas(info.source, { ...plan.value, background });
      const blob = await encodeCanvas(canvas, mime, format === 'png' ? undefined : quality);
      resetOutput();
      outputBlob = blob;
      outputUrl = URL.createObjectURL(blob);
      setPreviewImage(outputPreview, outputUrl);
      outputPanel.hidden = false;
      const comparison = compareSizes(info.file.size, blob.size);
      outputMeta.textContent = `${plan.value.canvasWidth}×${plan.value.canvasHeight} · ${blob.type} · ${formatBytes(blob.size)}`;
      outputSummary.textContent = `Output ${plan.value.canvasWidth}×${plan.value.canvasHeight} px (${format.toUpperCase()}, ${formatBytes(
        blob.size,
      )}). ${comparison.isLarger ? 'Larger than the source file.' : `${Math.abs(comparison.savedPercent).toFixed(1)}% smaller than the source file.`}`;
      warning.hidden = !comparison.isLarger;
      if (comparison.isLarger)
        warning.textContent = 'The resized file is larger than the original. Consider a different format or quality.';

      const extension = extensionForFormat(format);
      const base = info.file.name.replace(/\.[^.]+$/, '') || 'image';
      outputName = `${base}-${plan.value.canvasWidth}x${plan.value.canvasHeight}.${extension}`;
      downloadButton.disabled = false;
      setStatus(status, `Resized to ${plan.value.canvasWidth}×${plan.value.canvasHeight}.`, 'success');
    } catch (error) {
      resetOutput();
      setStatus(status, error instanceof Error ? error.message : 'Resizing failed.', 'error');
    } finally {
      resizeButton.disabled = false;
      resizeButton.removeAttribute('aria-busy');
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
      originalMeta.textContent = `${file.name} · ${decoded.width}×${decoded.height} · ${formatBytes(file.size)}`;
      setDropzoneFile(zone, file.name, 'Drop a different image to replace it.');
      resizeButton.disabled = false;

      const initialWidth = Math.min(MAX_EDGE, decoded.width);
      widthInput.value = String(initialWidth);
      heightInput.value = String(Math.min(MAX_EDGE, linkedHeight(decoded.width, decoded.height, initialWidth)));
      presetSelect.value = 'custom';
      if (decoded.width > MAX_EDGE || decoded.height > MAX_EDGE) {
        setStatus(
          status,
          `The source is larger than ${MAX_EDGE} px on one edge; output dimensions were clamped.`,
          'warning',
        );
      }
      updateFormatUi();
      setStatus(status, 'Image loaded. Set dimensions and resize.', 'info');
      await resize();
    } catch (error) {
      info = null;
      originalUrl = revoke(originalUrl);
      setPreviewImage(originalPreview, null);
      originalEmpty.hidden = false;
      originalMeta.textContent = '';
      resetDropzone(zone, 'Drop an image here', 'JPG, PNG or WebP · up to 20 MiB');
      fileInput.value = '';
      setStatus(status, error instanceof Error ? error.message : 'That file could not be loaded.', 'error');
    }
  };

  setupDropzone({ zone, input: fileInput, onFile: (file) => void loadFile(file) });
  resizeButton.addEventListener('click', () => void resize());

  widthInput.addEventListener('input', syncFromWidth);
  heightInput.addEventListener('input', syncFromHeight);
  lockCheckbox.addEventListener('change', () => {
    if (lockCheckbox.checked) syncFromWidth();
  });

  presetSelect.addEventListener('change', () => {
    const preset = presetSelect.value;
    if (preset === 'custom') return;
    const [width, height] = preset.split('x').map(Number);
    if (width && height) {
      widthInput.value = String(width);
      heightInput.value = String(height);
      if (info) void resize();
    }
  });

  fitSelect.addEventListener('change', () => {
    if (info) void resize();
  });
  formatSelect.addEventListener('change', () => {
    updateFormatUi();
    if (info) void resize();
  });
  backgroundInput.addEventListener('change', () => {
    if (info && formatSelect.value === 'jpeg') void resize();
  });
  qualityInput.addEventListener('input', () => {
    qualityValue.textContent = `${qualityInput.value}%`;
    qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  });
  qualityInput.addEventListener('change', () => {
    if (info) void resize();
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
    widthInput.value = '';
    heightInput.value = '';
    presetSelect.value = 'custom';
    resizeButton.disabled = true;
    resetDropzone(zone, 'Drop an image here', 'JPG, PNG or WebP · up to 20 MiB');
    setFieldError(widthInput, errorText, '');
    setFieldError(heightInput, errorText, '');
    setStatus(status, 'Cleared. Image data was released from this tab.', 'info');
    fileInput.focus();
  });

  downloadButton.addEventListener('click', () => {
    if (!outputBlob) return;
    downloadBlob(outputName, outputBlob);
    setStatus(status, `Download started: ${outputName}`, 'success');
  });

  updateFormatUi();
  qualityValue.textContent = `${qualityInput.value}%`;
  qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  setStatus(status, 'Your image is processed in this tab. Nothing is uploaded.');
}
