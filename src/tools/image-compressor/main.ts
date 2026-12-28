import { zipSync } from 'fflate';
import {
  decodeImageFile,
  formatBytes,
  releaseImage,
  required,
  setFieldError,
  setStatus,
  supportsEncoder,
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
  planPipelineCanvas,
  type PipelineResizeOptions,
} from '../../lib/image';
import { savingsPercent, totalBytes, uniqueOutputName } from '../../lib/image-batch';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';
import { flattenCanvasOntoColor, normalizeTolerance, removeBackgroundFromCanvas } from '../../lib/background-removal';
import { getPreference, setPreference } from '../../lib/prefs';
import { decodeHeicToFile, isHeicFile } from '../../lib/heic';
import { track } from '../../lib/analytics';

type OutputFormat = 'jpeg' | 'png' | 'webp' | 'avif';
type StudioMode = 'all' | 'resize' | 'convert' | 'batch';

interface BatchItem {
  file: File;
  result?: { name: string; blob: Blob };
  error?: string;
}

const MAX_BATCH_FILES = 20;
const MAX_BATCH_TOTAL = 150 * 1024 * 1024;

export function mountImageCompressor(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="image-compressor"]');
  if (!root) return;

  const zone = required<HTMLElement>('#ic-zone', root);
  const fileInput = required<HTMLInputElement>('#ic-file', root);
  const status = required<HTMLElement>('#ic-status', root);
  const limitCta = required<HTMLElement>('#ic-limit-cta', root);
  const previewGrid = required<HTMLElement>('#ic-preview-grid', root);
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
  const resizeCheck = required<HTMLInputElement>('#ic-resize', root);
  const resizeFields = required<HTMLElement>('#ic-resize-fields', root);
  const resizePreset = required<HTMLSelectElement>('#ic-resize-preset', root);
  const removeBgCheck = required<HTMLInputElement>('#ic-remove-bg', root);
  const removeBgFields = required<HTMLElement>('#ic-remove-bg-fields', root);
  const bgToleranceInput = required<HTMLInputElement>('#ic-bg-tolerance', root);
  const bgToleranceValue = required<HTMLElement>('#ic-bg-tolerance-value', root);
  const widthInput = required<HTMLInputElement>('#ic-width', root);
  const heightInput = required<HTMLInputElement>('#ic-height', root);
  const lockCheckbox = required<HTMLInputElement>('#ic-lock', root);
  const fitSelect = required<HTMLSelectElement>('#ic-fit', root);
  const resizeError = required<HTMLElement>('#ic-resize-error', root);
  const runButton = required<HTMLButtonElement>('#ic-run', root);
  const clearButton = required<HTMLButtonElement>('#ic-clear', root);
  const outputPanel = required<HTMLElement>('#ic-output-panel', root);
  const outputPreview = required<HTMLImageElement>('#ic-output-preview', root);
  const outputMeta = required<HTMLElement>('#ic-output-meta', root);
  const savings = required<HTMLElement>('#ic-savings', root);
  const warning = required<HTMLElement>('#ic-warning', root);
  const downloadButton = required<HTMLButtonElement>('#ic-download', root);
  const batchPanel = required<HTMLElement>('#ic-batch-panel', root);
  const batchList = required<HTMLElement>('#ic-batch-list', root);
  const batchMeta = required<HTMLElement>('#ic-batch-meta', root);
  const batchDownload = required<HTMLButtonElement>('#ic-batch-download', root);

  let info: ImageFileInfo | null = null;
  let originalUrl: string | null = null;
  let outputUrl: string | null = null;
  let outputBlob: Blob | null = null;
  let outputExtension = 'jpg';
  let outputBaseName = 'image';
  let running = false;
  let pending = false;
  let batchItems: BatchItem[] = [];
  let formatUserChanged = false;
  const queryParams = new URLSearchParams(window.location.search);
  const rawMode = queryParams.get('mode');
  const studioMode: StudioMode =
    rawMode === 'resize' || rawMode === 'convert' || rawMode === 'batch' ? rawMode : 'all';

  qualityInput.value = getPreference('image-compressor', 'quality', qualityInput.value);
  formatSelect.value = getPreference('image-compressor', 'format', formatSelect.value);
  qualityInput.addEventListener('change', () => setPreference('image-compressor', 'quality', qualityInput.value));
  formatSelect.addEventListener('change', () => {
    formatUserChanged = true;
    if (formatSelect.value !== 'avif') {
      setPreference('image-compressor', 'format', formatSelect.value);
    }
  });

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

  const resetBatch = (): void => {
    batchItems = [];
    batchList.textContent = '';
    batchMeta.textContent = '';
    batchDownload.disabled = true;
    batchPanel.hidden = true;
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
    resizeFields.hidden = !resizeCheck.checked;
    removeBgFields.hidden = !removeBgCheck.checked;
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

  const readResize = (): { ok: true; value: PipelineResizeOptions | null } | { ok: false } => {
    if (!resizeCheck.checked) {
      setFieldError(widthInput, resizeError, '');
      setFieldError(heightInput, resizeError, '');
      return { ok: true, value: null };
    }
    const width = parseDimension(widthInput.value, 'Width');
    if (!width.ok) {
      setFieldError(widthInput, resizeError, width.error);
      setStatus(status, width.error, 'error');
      return { ok: false };
    }
    const height = parseDimension(heightInput.value, 'Height');
    if (!height.ok) {
      setFieldError(heightInput, resizeError, height.error);
      setStatus(status, height.error, 'error');
      return { ok: false };
    }
    setFieldError(widthInput, resizeError, '');
    setFieldError(heightInput, resizeError, '');
    return {
      ok: true,
      value: { width: width.value, height: height.value, fit: fitSelect.value === 'cover' ? 'cover' : 'contain' },
    };
  };

  const renderBatch = (): void => {
    batchList.textContent = '';
    if (batchItems.length === 0) {
      batchPanel.hidden = true;
      batchMeta.textContent = '';
      batchDownload.disabled = true;
      return;
    }
    batchPanel.hidden = false;
    const results = batchItems.filter((item) => item.result);
    const totals = totalBytes(
      results.map((item) => ({
        name: item.file.name,
        originalBytes: item.file.size,
        outputBytes: item.result?.blob.size ?? 0,
      })),
    );
    batchMeta.textContent =
      results.length === batchItems.length && results.length > 0
        ? `${results.length} file${results.length === 1 ? '' : 's'} · ${savingsPercent(totals.original, totals.output).toFixed(1)}% smaller`
        : `${batchItems.length} file${batchItems.length === 1 ? '' : 's'} · ${formatBytes(
            batchItems.reduce((sum, item) => sum + item.file.size, 0),
          )}`;

    for (const item of batchItems) {
      const row = document.createElement('li');
      row.className = 'image-batch-row';
      const name = document.createElement('span');
      name.className = 'image-batch-name';
      name.textContent = item.file.name;
      const size = document.createElement('span');
      size.className = 'image-batch-size';
      if (item.result) {
        size.textContent = `${formatBytes(item.file.size)} → ${formatBytes(item.result.blob.size)} (${savingsPercent(
          item.file.size,
          item.result.blob.size,
        ).toFixed(0)}%)`;
        const save = document.createElement('button');
        save.type = 'button';
        save.className = 'btn btn-ghost btn-sm';
        save.textContent = 'Save';
        save.setAttribute('aria-label', `Download ${item.result.name}`);
        save.addEventListener('click', () => {
          if (item.result) downloadBlob(item.result.name, item.result.blob);
        });
        row.append(name, size, save);
      } else {
        size.textContent = item.error ?? formatBytes(item.file.size);
        row.append(name, size, document.createElement('span'));
      }
      batchList.append(row);
    }
    batchDownload.disabled = results.length === 0;
  };

  const processBatch = async (): Promise<void> => {
    if (batchItems.length === 0) return;
    if (running) {
      pending = true;
      return;
    }
    const resize = readResize();
    if (!resize.ok) return;
    running = true;
    runButton.disabled = true;
    runButton.setAttribute('aria-busy', 'true');
    try {
      const format = formatSelect.value as OutputFormat;
      const mime = mimeForFormat(format);
      const targetMode = modeSelect.value === 'target' && format !== 'png';
      const targetKb = Math.min(20000, Math.max(5, Number(targetInput.value) || 200));
      const quality = Number(qualityInput.value) / 100;
      const background = format === 'jpeg' ? backgroundInput.value : null;
      const removeBg = removeBgCheck.checked;
      const tolerance = normalizeTolerance(Number(bgToleranceInput.value));
      const used = new Set<string>();
      for (const item of batchItems) {
        item.result = undefined;
        item.error = undefined;
      }
      let failures = 0;
      for (const [index, item] of batchItems.entries()) {
        setStatus(status, `Processing ${item.file.name} (${index + 1} of ${batchItems.length})…`, 'info');
        let decoded: ImageFileInfo | null = null;
        try {
          const prepared = isHeicFile(item.file) ? await decodeHeicToFile(item.file) : item.file;
          decoded = await decodeImageFile(prepared);
          const plan = planPipelineCanvas(decoded.width, decoded.height, resize.value);
          if (!plan.ok) throw new Error(plan.error);
          let canvas = drawToCanvas(decoded.source, {
            ...plan.value,
            background: removeBg ? null : background,
          });
          if (removeBg) {
            removeBackgroundFromCanvas(canvas, tolerance);
            if (format === 'jpeg') canvas = flattenCanvasOntoColor(canvas, backgroundInput.value);
          }
          let blob: Blob;
          if (targetMode) {
            const result = await compressToTarget(canvas, mime, targetKb * 1024);
            blob = result.blob;
          } else {
            blob = await encodeCanvas(canvas, mime, format === 'png' ? undefined : quality);
          }
          const name = uniqueOutputName(item.file.name, extensionForFormat(format), used);
          item.result = { name, blob };
        } catch (error) {
          failures += 1;
          item.error = error instanceof Error ? error.message : 'Processing failed.';
        } finally {
          releaseImage(decoded);
        }
        renderBatch();
      }
      const results = batchItems.filter((item) => item.result);
      const totals = totalBytes(
        results.map((item) => ({
          name: item.file.name,
          originalBytes: item.file.size,
          outputBytes: item.result?.blob.size ?? 0,
        })),
      );
      const percent = savingsPercent(totals.original, totals.output).toFixed(1);
      if (failures === 0) {
        setStatus(status, `Processed ${results.length} images; ${percent}% smaller in total.`, 'success');
      } else if (results.length > 0) {
        setStatus(
          status,
          `Processed ${results.length} of ${batchItems.length} images (${percent}% smaller). ${failures} file${
            failures === 1 ? '' : 's'
          } failed.`,
          'warning',
        );
      } else {
        setStatus(status, 'No images could be processed. Check that the files are JPG, PNG or WebP.', 'error');
      }
      renderBatch();
    } finally {
      runButton.disabled = false;
      runButton.removeAttribute('aria-busy');
      running = false;
      if (pending) {
        pending = false;
        if (batchItems.length > 0) void processBatch();
      }
    }
  };

  const compress = async (): Promise<void> => {
    if (!info) return;
    if (running) {
      pending = true;
      return;
    }
    const resize = readResize();
    if (!resize.ok) return;
    running = true;
    const format = formatSelect.value as OutputFormat;
    const mime = mimeForFormat(format);
    const targetMode = modeSelect.value === 'target' && format !== 'png';
    const targetKb = Math.min(20000, Math.max(5, Number(targetInput.value) || 200));
    const background = format === 'jpeg' ? backgroundInput.value : null;
    const removeBg = removeBgCheck.checked;
    const tolerance = normalizeTolerance(Number(bgToleranceInput.value));

    runButton.disabled = true;
    runButton.setAttribute('aria-busy', 'true');
    setStatus(status, targetMode ? 'Searching for the best quality under the target…' : 'Compressing locally…', 'info');

    try {
      const plan = planPipelineCanvas(info.width, info.height, resize.value);
      if (!plan.ok) {
        setStatus(status, plan.error, 'error');
        return;
      }
      let canvas = drawToCanvas(info.source, { ...plan.value, background: removeBg ? null : background });
      if (removeBg) {
        removeBackgroundFromCanvas(canvas, tolerance);
        if (format === 'jpeg') canvas = flattenCanvasOntoColor(canvas, backgroundInput.value);
      }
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
      outputMeta.textContent = `${plan.value.canvasWidth}×${plan.value.canvasHeight} · ${format.toUpperCase()} · ${blob.type || 'unknown MIME'} · ${formatBytes(blob.size)}`;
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

  const populateResize = (width: number, height: number): void => {
    const safeWidth = Math.min(MAX_EDGE, Math.max(1, width));
    widthInput.value = String(safeWidth);
    heightInput.value = String(Math.min(MAX_EDGE, linkedHeight(width, height, safeWidth)));
    resizePreset.value = 'custom';
  };

  const loadBatch = async (files: File[]): Promise<void> => {
    limitCta.hidden = true;
    let hitLimit = false;
    if (files.length > MAX_BATCH_FILES) {
      setStatus(
        status,
        `Maximum ${MAX_BATCH_FILES} images per batch. The first ${MAX_BATCH_FILES} were kept.`,
        'error',
      );
      hitLimit = true;
    }
    const selected = files.slice(0, MAX_BATCH_FILES);
    const total = selected.reduce((sum, file) => sum + file.size, 0);
    if (total > MAX_BATCH_TOTAL) {
      setStatus(status, 'The batch exceeds the 150 MiB total limit.', 'error');
      limitCta.hidden = false;
      track('app_cta_view', { app: 'batchlume', platform: 'windows', placement: 'image_studio_batch_limit' });
      return;
    }
    if (files.length >= MAX_BATCH_FILES) hitLimit = true;
    if (hitLimit) {
      limitCta.hidden = false;
      track('app_cta_view', { app: 'batchlume', platform: 'windows', placement: 'image_studio_batch_limit' });
    }
    releaseImage(info);
    info = null;
    originalUrl = revoke(originalUrl);
    setPreviewImage(originalPreview, null);
    resetOutput();
    resetBatch();
    batchItems = selected.map((file) => ({ file }));
    previewGrid.hidden = true;
    batchPanel.hidden = false;
    setDropzoneFile(
      zone,
      `${selected.length} images selected`,
      'Use the pipeline settings below, then download individual files or a ZIP.',
    );
    renderBatch();
    await processBatch();
  };

  const loadFile = async (file: File): Promise<void> => {
    resetBatch();
    previewGrid.hidden = false;
    resetOutput();
    limitCta.hidden = true;
    formatUserChanged = false;
    setStatus(status, isHeicFile(file) ? 'Converting HEIC locally…' : 'Reading file…', 'info');
    try {
      const prepared = isHeicFile(file) ? await decodeHeicToFile(file) : file;
      const decoded = await decodeImageFile(prepared);
      releaseImage(info);
      info = decoded;
      originalUrl = revoke(originalUrl);
      originalUrl = URL.createObjectURL(prepared);
      setPreviewImage(originalPreview, originalUrl);
      originalEmpty.hidden = true;
      const sourceLabel = isHeicFile(file) ? 'HEIC → JPG' : decoded.type;
      originalMeta.textContent = `${file.name} · ${decoded.width}×${decoded.height} · ${formatBytes(file.size)} · ${sourceLabel}`;
      setDropzoneFile(zone, file.name, 'Drop a different image to replace it, or add several for batch processing.');
      populateResize(decoded.width, decoded.height);

      let defaultFormat: OutputFormat =
        decoded.type === 'image/png' ? 'png' : decoded.type === 'image/webp' ? 'webp' : 'jpeg';
      if (studioMode === 'resize') {
        defaultFormat = 'png';
      } else if (studioMode === 'convert') {
        const preferred: OutputFormat = decoded.type === 'image/jpeg' ? 'png' : 'webp';
        const preferredOption = Array.from(formatSelect.options).find(
          (entry) => entry.value === preferred && !entry.disabled,
        );
        if (preferredOption) defaultFormat = preferred;
      }
      const option = Array.from(formatSelect.options).find((entry) => entry.value === defaultFormat);
      if (!formatUserChanged) formatSelect.value = option && !option.disabled ? defaultFormat : 'jpeg';
      updateFormatUi();
      setStatus(status, 'Image loaded. Choose pipeline options, then compress.', 'info');
      await compress();
    } catch (error) {
      info = null;
      originalUrl = revoke(originalUrl);
      setPreviewImage(originalPreview, null);
      originalEmpty.hidden = false;
      originalMeta.textContent = '';
      setStatus(status, error instanceof Error ? error.message : 'That file could not be loaded.', 'error');
      resetDropzone(zone, 'Drop an image here', 'JPG, PNG, WebP, HEIC or HEIF · up to 20 MiB each · add multiple for batch');
      fileInput.value = '';
    }
  };

  const handleFiles = (files: File[]): void => {
    if (files.length === 0) return;
    if (files.length > 1) void loadBatch(files);
    else void loadFile(files[0] as File);
  };

  const rerunPipeline = (): void => {
    if (batchItems.length > 0) void processBatch();
    else if (info) void compress();
  };

  const syncFromWidth = (): void => {
    if (!lockCheckbox.checked) return;
    const width = Number(widthInput.value);
    if (Number.isInteger(width) && width > 0) {
      if (info) heightInput.value = String(Math.min(MAX_EDGE, linkedHeight(info.width, info.height, width)));
      else if (Number.isInteger(width)) heightInput.value = String(Math.max(1, Math.round((width * 9) / 16)));
    }
  };

  const syncFromHeight = (): void => {
    if (!lockCheckbox.checked) return;
    const height = Number(heightInput.value);
    if (Number.isInteger(height) && height > 0) {
      if (info) widthInput.value = String(Math.min(MAX_EDGE, linkedWidth(info.width, info.height, height)));
      else if (Number.isInteger(height)) widthInput.value = String(Math.max(1, Math.round((height * 16) / 9)));
    }
  };

  setupDropzone({
    zone,
    input: fileInput,
    onFile: (file) => handleFiles([file]),
    onFiles: (files) => handleFiles(files),
    multiple: true,
  });
  runButton.addEventListener('click', rerunPipeline);

  qualityInput.addEventListener('input', () => {
    qualityValue.textContent = `${qualityInput.value}%`;
    qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  });
  qualityInput.addEventListener('change', rerunPipeline);
  modeSelect.addEventListener('change', () => {
    updateFormatUi();
  });

  for (const button of Array.from(root.querySelectorAll<HTMLButtonElement>('[data-target-preset]'))) {
    button.addEventListener('click', () => {
      targetInput.value = button.dataset.targetPreset ?? targetInput.value;
      modeSelect.value = 'target';
      updateFormatUi();
      rerunPipeline();
    });
  }
  formatSelect.addEventListener('change', () => {
    updateFormatUi();
    rerunPipeline();
  });
  backgroundInput.addEventListener('change', () => {
    if (formatSelect.value === 'jpeg') rerunPipeline();
  });
  resizeCheck.addEventListener('change', () => {
    updateFormatUi();
    rerunPipeline();
  });
  removeBgCheck.addEventListener('change', () => {
    if (removeBgCheck.checked && formatSelect.value === 'jpeg') {
      formatSelect.value = 'png';
      formatUserChanged = true;
    }
    updateFormatUi();
    rerunPipeline();
  });
  bgToleranceInput.addEventListener('input', () => {
    const value = normalizeTolerance(Number(bgToleranceInput.value));
    bgToleranceValue.textContent = `${value}%`;
    bgToleranceInput.setAttribute('aria-valuetext', `${value} percent`);
  });
  bgToleranceInput.addEventListener('change', rerunPipeline);
  widthInput.addEventListener('input', () => {
    resizePreset.value = 'custom';
    syncFromWidth();
  });
  heightInput.addEventListener('input', () => {
    resizePreset.value = 'custom';
    syncFromHeight();
  });
  lockCheckbox.addEventListener('change', () => {
    if (lockCheckbox.checked) syncFromWidth();
  });
  resizePreset.addEventListener('change', () => {
    if (resizePreset.value === 'custom') return;
    const [presetWidth, presetHeight] = resizePreset.value.split('x').map(Number);
    if (!presetWidth || !presetHeight) return;
    resizeCheck.checked = true;
    widthInput.value = String(presetWidth);
    heightInput.value = String(presetHeight);
    updateFormatUi();
    rerunPipeline();
  });
  fitSelect.addEventListener('change', rerunPipeline);

  batchDownload.addEventListener('click', () => {
    const results = batchItems.filter((item) => item.result);
    if (results.length === 0) return;
    void (async () => {
      const archive: Record<string, Uint8Array> = {};
      for (const item of results) {
        if (item.result) archive[item.result.name] = new Uint8Array(await item.result.blob.arrayBuffer());
      }
      const zipped = zipSync(archive, { level: 6 });
      downloadBlob(
        `tinkerfern-pipeline-${results.length}.zip`,
        new Blob([new Uint8Array(zipped)], { type: 'application/zip' }),
      );
      setStatus(status, `ZIP created with ${results.length} images.`, 'success');
    })();
  });

  clearButton.addEventListener('click', () => {
    releaseImage(info);
    info = null;
    originalUrl = revoke(originalUrl);
    resetOutput();
    resetBatch();
    previewGrid.hidden = false;
    fileInput.value = '';
    setPreviewImage(originalPreview, null);
    originalEmpty.hidden = false;
    originalMeta.textContent = '';
    resizeCheck.checked = false;
    resizePreset.value = 'custom';
    limitCta.hidden = true;
    removeBgCheck.checked = false;
    bgToleranceInput.value = '24';
    bgToleranceValue.textContent = '24%';
    bgToleranceInput.setAttribute('aria-valuetext', '24 percent');
    formatUserChanged = false;
    updateFormatUi();
    resetDropzone(zone, 'Drop an image here', 'JPG, PNG, WebP, HEIC or HEIF · up to 20 MiB each · add multiple for batch');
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

  // Disable WebP output where the encoder is missing, and add AVIF when the browser supports it.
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

  void (async () => {
    try {
      if (await supportsEncoder('image/avif')) {
        const option = document.createElement('option');
        option.value = 'avif';
        option.textContent = 'AVIF (supported)';
        formatSelect.append(option);
        if (studioMode === 'convert') updateFormatUi();
      }
    } catch {
      /* AVIF stays hidden when encoder probing is unavailable. */
    }
  })();

  const queryParam = queryParams.get('target');
  const queryTarget = queryParam === null ? Number.NaN : Number(queryParam);
  const defaultTarget = Number(root.dataset.defaultTarget);
  const targetParam = Number.isFinite(queryTarget) ? queryTarget : defaultTarget;
  if (Number.isFinite(targetParam) && targetParam >= 5 && targetParam <= 20000) {
    targetInput.value = String(Math.round(targetParam));
    modeSelect.value = 'target';
  }

  if (studioMode === 'resize') {
    resizeCheck.checked = true;
    formatSelect.value = 'png';
    formatUserChanged = true;
    modeSelect.value = 'quality';
  } else if (studioMode === 'batch') {
    formatSelect.value = 'jpeg';
    formatUserChanged = true;
    modeSelect.value = 'quality';
  }

  updateFormatUi();
  qualityValue.textContent = `${qualityInput.value}%`;
  qualityInput.setAttribute('aria-valuetext', `${qualityInput.value} percent`);
  bgToleranceValue.textContent = `${bgToleranceInput.value}%`;
  bgToleranceInput.setAttribute('aria-valuetext', `${bgToleranceInput.value} percent`);
  if (studioMode === 'resize') {
    setStatus(status, 'Resize mode ready: choose a preset or custom dimensions, then process the image.');
  } else if (studioMode === 'convert') {
    setStatus(status, 'Convert mode ready: drop an image and choose the output format.');
  } else if (studioMode === 'batch') {
    setStatus(status, 'Batch mode ready: add up to 20 images and process them into a ZIP.');
  } else {
    setStatus(status, 'Your image is processed in this tab. Nothing is uploaded.');
  }
}
