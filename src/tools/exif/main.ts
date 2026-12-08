import { extensionForMime, readImageMetadata, stripImageMetadata, type MetadataField } from '../../lib/exif';
import { decodeImageFile, formatBytes, releaseImage, required, setStatus, type ImageFileInfo } from '../../lib/tool-ui';
import { downloadBlob } from '../../lib/download';
import { setupDropzone, setDropzoneFile, resetDropzone } from '../../lib/dropzone';

const MAX_BYTES = 20 * 1024 * 1024;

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
  const clearButton = required<HTMLButtonElement>('#ex-clear', root);

  let file: File | null = null;
  let previewUrl: string | null = null;
  let fields: MetadataField[] = [];

  const revoke = (url: string | null): null => {
    if (url) URL.revokeObjectURL(url);
    return null;
  };

  const render = (): void => {
    list.textContent = '';
    count.textContent = `${fields.length} field${fields.length === 1 ? '' : 's'}`;
    emptyMeta.hidden = fields.length > 0;
    for (const field of fields) {
      const row = document.createElement('div');
      row.className = 'exif-row';
      const dt = document.createElement('dt');
      dt.textContent = field.label;
      const dd = document.createElement('dd');
      dd.textContent = field.value;
      row.append(dt, dd);
      list.append(row);
    }
  };

  const load = async (next: File): Promise<void> => {
    if (next.size > MAX_BYTES) {
      setStatus(status, 'That photo is larger than the 20 MiB limit.', 'error');
      return;
    }
    setStatus(status, 'Reading photo and metadata locally…', 'info');
    let info: ImageFileInfo | null = null;
    try {
      info = await decodeImageFile(next);
      file = next;
      previewUrl = revoke(previewUrl);
      previewUrl = URL.createObjectURL(next);
      preview.src = previewUrl;
      preview.alt = `Preview of ${next.name}`;
      meta.textContent = `${next.name} · ${info.width}×${info.height} · ${formatBytes(next.size)}`;
      fields = await readImageMetadata(next);
      panel.hidden = false;
      stripButton.disabled = false;
      render();
      setDropzoneFile(zone, next.name, 'Choose a different photo to replace it, or paste one.');
      setStatus(
        status,
        fields.length > 0
          ? `${fields.length} metadata fields found. Download a clean copy to remove them.`
          : 'No readable EXIF fields found. You can still re-encode a clean copy.',
        fields.length > 0 ? 'info' : 'success',
      );
    } catch (error) {
      file = null;
      fields = [];
      panel.hidden = true;
      stripButton.disabled = true;
      setStatus(status, error instanceof Error ? error.message : 'That photo could not be read.', 'error');
      resetDropzone(zone, 'Drop a photo here', 'JPG, PNG or WebP · up to 20 MiB · paste works');
    } finally {
      releaseImage(info);
    }
  };

  setupDropzone({ zone, input: fileInput, onFile: (next) => void load(next) });

  stripButton.addEventListener('click', async () => {
    if (!file) return;
    stripButton.disabled = true;
    setStatus(status, 'Removing metadata and re-encoding locally…', 'info');
    try {
      const blob = await stripImageMetadata(file);
      const extension = extensionForMime(blob.type);
      downloadBlob(`${file.name.replace(/\.[^.]+$/, '')}-clean.${extension}`, blob);
      setStatus(status, `Clean copy created (${formatBytes(blob.size)}). Download started.`, 'success');
    } catch (error) {
      setStatus(status, error instanceof Error ? error.message : 'The clean copy could not be created.', 'error');
    } finally {
      stripButton.disabled = false;
    }
  });

  clearButton.addEventListener('click', () => {
    file = null;
    fields = [];
    previewUrl = revoke(previewUrl);
    preview.removeAttribute('src');
    panel.hidden = true;
    stripButton.disabled = true;
    fileInput.value = '';
    list.textContent = '';
    resetDropzone(zone, 'Drop a photo here', 'JPG, PNG or WebP · up to 20 MiB · paste works');
    setStatus(status, 'Cleared. The photo was released from this tab.', 'info');
    fileInput.focus();
  });

  setStatus(status, 'Choose a photo to inspect and remove EXIF metadata locally.');
}
