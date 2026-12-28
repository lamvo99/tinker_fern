import { zipSync } from 'fflate';
import { extensionForMime, readImageMetadata, stripImageMetadata, type MetadataField } from '../../lib/exif';
import { decodeHeicToFile, isHeicFile } from '../../lib/heic';
import { decodeImageFile, formatBytes, releaseImage, required, setStatus } from '../../lib/tool-ui';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';

const MAX_BYTES = 20 * 1024 * 1024;
const MAX_FILES = 20;
const DEFAULT_HINT = 'JPG, PNG, WebP, HEIC or HEIF · up to 20 MiB each · paste works';

interface PhotoItem {
  id: number;
  file: File;
  previewUrl?: string;
  fields: MetadataField[];
  cleanBlob?: Blob;
  cleanName?: string;
  note: string;
  error?: string;
}

export function mountExifRemover(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="exif-remover"]');
  if (!root) return;

  const zone = required<HTMLElement>('#ex-zone', root);
  const fileInput = required<HTMLInputElement>('#ex-file', root);
  const status = required<HTMLElement>('#ex-status', root);
  const panel = required<HTMLElement>('#ex-panel', root);
  const preview = required<HTMLImageElement>('#ex-preview', root);
  const meta = required<HTMLElement>('#ex-meta', root);
  const count = required<HTMLElement>('#ex-count', root);
  const list = required<HTMLElement>('#ex-list', root);
  const emptyMeta = required<HTMLElement>('#ex-empty-meta', root);
  const stripButton = required<HTMLButtonElement>('#ex-strip', root);
  const batchPanel = required<HTMLElement>('#ex-batch-panel', root);
  const batchList = required<HTMLElement>('#ex-batch-list', root);
  const batchMeta = required<HTMLElement>('#ex-batch-meta', root);
  const batchDownload = required<HTMLButtonElement>('#ex-batch-download', root);
  const clearButton = required<HTMLButtonElement>('#ex-clear', root);

  let items: PhotoItem[] = [];
  let counter = 0;

  const revokeAll = (): void => {
    for (const item of items) {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    }
  };

  const renderSingle = (item: PhotoItem): void => {
    list.textContent = '';
    count.textContent = `${item.fields.length} field${item.fields.length === 1 ? '' : 's'}`;
    emptyMeta.hidden = item.fields.length > 0;
    for (const field of item.fields) {
      const row = document.createElement('div');
      row.className = 'exif-row';
      const dt = document.createElement('dt');
      dt.textContent = field.label;
      const dd = document.createElement('dd');
      dd.textContent = field.value;
      row.append(dt, dd);
      list.append(row);
    }
    if (item.previewUrl) preview.src = item.previewUrl;
    preview.alt = `Preview of ${item.file.name}`;
    meta.textContent = `${item.file.name} · ${item.note} · ${formatBytes(item.file.size)}`;
    panel.hidden = false;
    batchPanel.hidden = true;
    stripButton.disabled = !item.cleanBlob;
  };

  const renderBatch = (): void => {
    panel.hidden = true;
    batchPanel.hidden = items.length < 2;
    batchList.textContent = '';
    const cleanCount = items.filter((item) => item.cleanBlob).length;
    batchMeta.textContent = `${items.length} photo${items.length === 1 ? '' : 's'} · ${cleanCount} ready`;
    for (const item of items) {
      const row = document.createElement('li');
      row.className = 'exif-batch-row';
      const name = document.createElement('span');
      name.className = 'exif-batch-name';
      name.textContent = item.file.name;
      const note = document.createElement('span');
      note.className = 'exif-batch-note';
      if (item.error) {
        note.textContent = item.error;
      } else {
        note.textContent = item.fields.length > 0 ? `${item.fields.length} fields` : 'clean';
        if (item.note.includes('HEIC')) note.textContent += ' · HEIC→JPG';
      }
      if (item.cleanBlob && item.cleanName) {
        const save = document.createElement('button');
        save.type = 'button';
        save.className = 'btn btn-ghost btn-sm';
        save.textContent = 'Save';
        save.setAttribute('aria-label', `Download ${item.cleanName}`);
        save.addEventListener('click', () => {
          if (item.cleanBlob && item.cleanName) downloadBlob(item.cleanName, item.cleanBlob);
        });
        row.append(name, note, save);
      } else {
        row.append(name, note, document.createElement('span'));
      }
      batchList.append(row);
    }
    batchDownload.disabled = cleanCount === 0;
  };

  const processFiles = async (files: File[]): Promise<void> => {
    revokeAll();
    items = [];
    const selected = files.slice(0, MAX_FILES);
    if (files.length > MAX_FILES) {
      setStatus(status, `Maximum ${MAX_FILES} photos per batch. The first ${MAX_FILES} were kept.`, 'error');
    }
    if (selected.length === 0) return;
    setStatus(status, 'Reading photos and metadata locally…', 'info');

    for (const file of selected) {
      const item: PhotoItem = { id: (counter += 1), file, fields: [], note: '' };
      try {
        if (file.size > MAX_BYTES) throw new Error('That photo is larger than the 20 MiB limit.');
        const heic = isHeicFile(file);
        const prepared = heic ? await decodeHeicToFile(file) : file;
        let info = null;
        try {
          info = await decodeImageFile(prepared);
          item.note = `${info.width}×${info.height} · ${info.type}`;
          if (heic) item.note += ' · HEIC converted to JPG';
        } finally {
          releaseImage(info);
        }
        item.fields = await readImageMetadata(file);
        item.previewUrl = URL.createObjectURL(prepared);
        const clean = await stripImageMetadata(prepared);
        item.cleanBlob = clean;
        const extension = extensionForMime(clean.type);
        item.cleanName = `${file.name.replace(/\.[^.]+$/, '') || 'image'}-clean.${extension}`;
      } catch (error) {
        item.error = error instanceof Error ? error.message : 'That photo could not be read.';
      }
      items.push(item);
    }

    const cleanCount = items.filter((item) => item.cleanBlob).length;
    if (items.length === 1) {
      const only = items[0]!;
      if (only.error || !only.cleanBlob) {
        panel.hidden = true;
        batchPanel.hidden = true;
        setStatus(status, only.error || 'That photo could not be read.', 'error');
        resetDropzone(zone, 'Drop photos here', DEFAULT_HINT);
        return;
      }
      renderSingle(only);
      setDropzoneFile(zone, only.file.name, 'Choose different photos to replace them, or add more for batch cleanup.');
      setStatus(
        status,
        only.note.includes('HEIC')
          ? 'HEIC photo converted to a clean JPG locally. Metadata was removed during conversion.'
          : only.fields.length > 0
            ? `${only.fields.length} metadata fields found. Download a clean copy to remove them.`
            : 'No readable EXIF fields found. You can still download a metadata-free copy.',
        only.fields.length > 0 ? 'info' : 'success',
      );
      return;
    }

    renderBatch();
    if (cleanCount === 0) {
      setStatus(status, 'No photos could be read. Check the formats and try again.', 'error');
      resetDropzone(zone, 'Drop photos here', DEFAULT_HINT);
    } else {
      setDropzoneFile(
        zone,
        `${items.length} photos selected`,
        'Review the batch below, save individual files or download all clean copies as a ZIP.',
      );
      setStatus(
        status,
        `${cleanCount} of ${items.length} photos are ready for clean download.${
          cleanCount < items.length ? ` ${items.length - cleanCount} failed.` : ''
        }`,
        cleanCount === items.length ? 'success' : 'warning',
      );
    }
  };

  setupDropzone({
    zone,
    input: fileInput,
    onFile: (file) => void processFiles([file]),
    onFiles: (files) => void processFiles(files),
    multiple: true,
  });

  stripButton.addEventListener('click', () => {
    const item = items[0];
    if (!item?.cleanBlob || !item.cleanName) return;
    downloadBlob(item.cleanName, item.cleanBlob);
    setStatus(status, `Clean copy created (${formatBytes(item.cleanBlob.size)}). Download started.`, 'success');
  });

  batchDownload.addEventListener('click', () => {
    const ready = items.filter((item) => item.cleanBlob && item.cleanName);
    if (ready.length === 0) return;
    const used = new Set<string>();
    void (async () => {
      const archive: Record<string, Uint8Array> = {};
      for (const item of ready) {
        if (!item.cleanBlob || !item.cleanName) continue;
        let name = item.cleanName;
        let index = 2;
        while (used.has(name)) {
          name = item.cleanName.replace(/(\.[^.]+)$/, `-${index}$1`);
          index += 1;
        }
        used.add(name);
        archive[name] = new Uint8Array(await item.cleanBlob.arrayBuffer());
      }
      const zipped = zipSync(archive, { level: 6 });
      downloadBlob(
        `tinkerfern-clean-photos-${ready.length}.zip`,
        new Blob([new Uint8Array(zipped)], { type: 'application/zip' }),
      );
      setStatus(status, `ZIP created with ${ready.length} clean photos.`, 'success');
    })();
  });

  clearButton.addEventListener('click', () => {
    revokeAll();
    items = [];
    preview.removeAttribute('src');
    panel.hidden = true;
    batchPanel.hidden = true;
    stripButton.disabled = true;
    batchDownload.disabled = true;
    batchList.textContent = '';
    fileInput.value = '';
    resetDropzone(zone, 'Drop photos here', DEFAULT_HINT);
    setStatus(status, 'Cleared. Photos were released from this tab.', 'info');
    fileInput.focus();
  });

  setStatus(status, 'Choose one or more photos to inspect and remove EXIF metadata locally.');
}
