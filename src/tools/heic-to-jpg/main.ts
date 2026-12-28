import { zipSync } from 'fflate';
import { decodeHeicToJpeg } from '../../lib/heic';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';
import { formatBytes, required, setStatus } from '../../lib/tool-ui';
import { HEIC_MAX_FILES, clampQuality, conversionSummary, jpgName, validateHeicCandidate } from './logic';

interface HeicItem {
  file: File;
  error?: string;
  blob?: Blob;
  outputName?: string;
  previewUrl?: string;
}

const DEFAULT_HINT = '.heic or .heif · up to 20 MiB each · up to 20 files at once';

export function mountHeicToJpg(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="heic-to-jpg"]');
  if (!root) return;

  const zone = required<HTMLElement>('#hj-zone', root);
  const fileInput = required<HTMLInputElement>('#hj-file', root);
  const status = required<HTMLElement>('#hj-status', root);
  const quality = required<HTMLInputElement>('#hj-quality', root);
  const qualityValue = required<HTMLElement>('#hj-quality-value', root);
  const convertButton = required<HTMLButtonElement>('#hj-convert', root);
  const clearButton = required<HTMLButtonElement>('#hj-clear', root);
  const previewGrid = required<HTMLElement>('#hj-preview-grid', root);
  const preview = required<HTMLImageElement>('#hj-preview', root);
  const previewMeta = required<HTMLElement>('#hj-preview-meta', root);
  const results = required<HTMLElement>('#hj-results', root);
  const resultsMeta = required<HTMLElement>('#hj-results-meta', root);
  const list = required<HTMLElement>('#hj-list', root);
  const download = required<HTMLButtonElement>('#hj-download', root);
  const downloadAll = required<HTMLButtonElement>('#hj-download-all', root);

  let items: HeicItem[] = [];
  let running = false;

  quality.addEventListener('input', () => {
    qualityValue.textContent = `${clampQuality(Number(quality.value))}%`;
  });

  const revokeUrls = (): void => {
    for (const item of items) {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    }
  };

  const clearResults = (): void => {
    revokeUrls();
    for (const item of items) {
      item.blob = undefined;
      item.outputName = undefined;
      item.previewUrl = undefined;
      if (!item.error) delete item.error;
    }
    preview.removeAttribute('src');
    previewGrid.hidden = true;
    previewMeta.textContent = '';
    download.disabled = true;
    downloadAll.disabled = true;
  };

  const converted = (): HeicItem[] => items.filter((item) => item.blob && item.outputName);

  const render = (): void => {
    list.textContent = '';
    results.hidden = items.length === 0;
    const ready = converted();
    resultsMeta.textContent = `${ready.length} of ${items.length} converted`;
    download.disabled = ready.length !== 1;
    downloadAll.disabled = ready.length < 2;

    for (const item of items) {
      const row = document.createElement('li');
      row.className = 'heic-row';
      const name = document.createElement('span');
      name.className = 'heic-row-name';
      name.textContent = item.file.name;
      const note = document.createElement('span');
      note.className = 'heic-row-note';
      if (item.error) {
        note.textContent = item.error;
      } else if (item.blob && item.outputName) {
        note.textContent = `${formatBytes(item.file.size)} → ${formatBytes(item.blob.size)}`;
        const save = document.createElement('button');
        save.type = 'button';
        save.className = 'btn btn-ghost btn-sm';
        save.textContent = 'Save';
        save.setAttribute('aria-label', `Download ${item.outputName}`);
        save.addEventListener('click', () => {
          if (item.blob && item.outputName) downloadBlob(item.outputName, item.blob);
        });
        row.append(name, note, save);
        list.append(row);
        continue;
      } else {
        note.textContent = formatBytes(item.file.size);
      }
      row.append(name, note, document.createElement('span'));
      list.append(row);
    }
  };

  const loadFiles = (files: File[]): void => {
    clearResults();
    const selected = files.slice(0, HEIC_MAX_FILES);
    if (files.length > HEIC_MAX_FILES) {
      setStatus(status, `Maximum ${HEIC_MAX_FILES} photos per batch. The first ${HEIC_MAX_FILES} were kept.`, 'error');
    }
    items = selected.map((file) => {
      const candidate = { name: file.name, type: file.type, size: file.size };
      const error = validateHeicCandidate(candidate) ?? undefined;
      return { file, error };
    });
    const valid = items.filter((item) => !item.error);
    convertButton.disabled = valid.length === 0;
    render();
    if (items.length === 0) {
      resetDropzone(zone, 'Drop HEIC or HEIF photos here', DEFAULT_HINT);
      return;
    }
    setDropzoneFile(
      zone,
      `${items.length} file${items.length === 1 ? '' : 's'} selected`,
      'Select Convert to JPG; files are decoded one at a time in this tab.',
    );
    if (valid.length === 0) {
      setStatus(status, items[0]?.error ?? 'No HEIC or HEIF files were found.', 'error');
    } else {
      setStatus(
        status,
        `${valid.length} HEIC/HEIF photo${valid.length === 1 ? '' : 's'} ready. Select Convert to JPG.`,
        'info',
      );
    }
  };

  const convert = async (): Promise<void> => {
    if (running) return;
    const valid = items.filter((item) => !item.error);
    if (valid.length === 0) return;
    running = true;
    convertButton.disabled = true;
    clearResults();
    const q = clampQuality(Number(quality.value)) / 100;
    const usedNames = new Set<string>();
    let convertedCount = 0;
    let firstSuccess: HeicItem | null = null;

    for (const [index, item] of valid.entries()) {
      setStatus(
        status,
        `Converting ${item.file.name} (${index + 1} of ${valid.length}) locally…`,
        'info',
      );
      item.error = undefined;
      try {
        const blob = await decodeHeicToJpeg(item.file, q);
        item.blob = blob;
        item.outputName = jpgName(item.file.name, usedNames);
        item.previewUrl = URL.createObjectURL(blob);
        convertedCount += 1;
        if (!firstSuccess) firstSuccess = item;
      } catch {
        item.error = 'Could not decode this HEIC/HEIF file. It may be corrupt or use an unsupported HEIC variant.';
      }
      render();
    }

    if (firstSuccess && firstSuccess.previewUrl) {
      preview.src = firstSuccess.previewUrl;
      preview.alt = `Converted JPG preview of ${firstSuccess.file.name}`;
      previewMeta.textContent = `${firstSuccess.outputName} · ${formatBytes(firstSuccess.blob?.size ?? 0)}`;
      previewGrid.hidden = false;
    }
    const failed = valid.length - convertedCount;
    setStatus(
      status,
      convertedCount > 0
        ? conversionSummary(valid.length, convertedCount, failed)
        : 'No HEIC files could be converted. Check the files and try again.',
      convertedCount === valid.length ? 'success' : convertedCount > 0 ? 'warning' : 'error',
    );
    running = false;
    convertButton.disabled = converted().length === 0 ? items.every((item) => item.error) : false;
  };

  setupDropzone({
    zone,
    input: fileInput,
    onFile: (file) => loadFiles([file]),
    onFiles: (files) => loadFiles(files),
    multiple: true,
  });

  convertButton.addEventListener('click', () => void convert());
  download.addEventListener('click', () => {
    const only = converted()[0];
    if (only?.blob && only.outputName) downloadBlob(only.outputName, only.blob);
  });
  downloadAll.addEventListener('click', () => {
    const ready = converted();
    if (ready.length < 2) return;
    const archive: Record<string, Uint8Array> = {};
    void (async () => {
      for (const item of ready) {
        if (!item.blob || !item.outputName) continue;
        archive[item.outputName] = new Uint8Array(await item.blob.arrayBuffer());
      }
      const zipped = zipSync(archive, { level: 6 });
      downloadBlob(
        `tinkerfern-heic-to-jpg-${ready.length}.zip`,
        new Blob([new Uint8Array(zipped)], { type: 'application/zip' }),
      );
    })();
  });
  clearButton.addEventListener('click', () => {
    revokeUrls();
    items = [];
    fileInput.value = '';
    preview.removeAttribute('src');
    previewGrid.hidden = true;
    results.hidden = true;
    list.textContent = '';
    convertButton.disabled = true;
    resetDropzone(zone, 'Drop HEIC or HEIF photos here', DEFAULT_HINT);
    setStatus(status, 'Cleared. Photos were released from this tab.', 'info');
    fileInput.focus();
  });

  setStatus(status, 'Choose one or more HEIC/HEIF photos to convert to JPG locally.');
}
