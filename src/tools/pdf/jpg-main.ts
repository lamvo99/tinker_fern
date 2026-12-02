import {
  createImagePdf,
  type ImagePlacementOptions,
  type Margin,
  type PageFit,
  type PageOrientation,
  type PagePreset,
} from '../../lib/pdf';
import { decodeImageFile, formatBytes, releaseImage, required, setStatus, type ImageFileInfo } from '../../lib/tool-ui';
import { downloadBlob } from '../../lib/download';

interface Item {
  id: number;
  file: File;
  info: ImageFileInfo;
  rotation: 0 | 90 | 180 | 270;
  url: string;
}

const MAX_FILES = 50;
const MAX_TOTAL = 150 * 1024 * 1024;

export function mountJpgToPdf(): void {
  const root = document.querySelector<HTMLElement>('[data-tool="jpg-to-pdf"]');
  if (!root) return;

  const fileInput = required<HTMLInputElement>('#jp-file', root);
  const list = required<HTMLElement>('#jp-list', root);
  const empty = required<HTMLElement>('#jp-empty', root);
  const createButton = required<HTMLButtonElement>('#jp-create', root);
  const clearButton = required<HTMLButtonElement>('#jp-clear', root);
  const downloadButton = required<HTMLButtonElement>('#jp-download', root);
  const status = required<HTMLElement>('#jp-status', root);
  const totalMeta = required<HTMLElement>('#jp-total', root);
  const pageSelect = required<HTMLSelectElement>('#jp-page', root);
  const orientationSelect = required<HTMLSelectElement>('#jp-orientation', root);
  const marginSelect = required<HTMLSelectElement>('#jp-margin', root);
  const fitSelect = required<HTMLSelectElement>('#jp-fit', root);

  let items: Item[] = [];
  let counter = 0;
  let result: Blob | null = null;

  for (const select of [pageSelect, orientationSelect, marginSelect, fitSelect]) {
    select.addEventListener('change', () => {
      if (!result) return;
      result = null;
      downloadButton.disabled = true;
      setStatus(status, 'Layout changed. Create the PDF again to download the new version.', 'info');
    });
  }

  const totalBytes = (): number => items.reduce((sum, item) => sum + item.file.size, 0);

  const render = (): void => {
    result = null;
    list.textContent = '';
    empty.hidden = items.length > 0;
    createButton.disabled = items.length === 0;
    clearButton.disabled = items.length === 0;
    downloadButton.disabled = !result;
    totalMeta.textContent = `${items.length} image${items.length === 1 ? '' : 's'} · ${formatBytes(totalBytes())}`;

    items.forEach((item, index) => {
      const row = document.createElement('li');
      row.className = 'pdf-row';
      const thumb = document.createElement('img');
      thumb.src = item.url;
      thumb.alt = '';
      thumb.className = 'pdf-thumb';
      const name = document.createElement('span');
      name.className = 'pdf-name';
      name.textContent = `${item.file.name} · ${item.info.width}×${item.info.height} · ${formatBytes(item.file.size)}`;
      const rotation = document.createElement('span');
      rotation.className = 'text-xs text-muted';
      rotation.textContent = `${item.rotation}°`;
      const controls = document.createElement('span');
      controls.className = 'inline';
      const make = (label: string, action: () => void, disabled = false, aria = label): HTMLButtonElement => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-ghost btn-sm';
        button.textContent = label;
        button.disabled = disabled;
        button.setAttribute('aria-label', aria);
        button.addEventListener('click', action);
        return button;
      };
      controls.append(
        make(
          'Up',
          () => {
            [items[index - 1], items[index]] = [item, items[index - 1] as Item];
            render();
          },
          index === 0,
          `Move ${item.file.name} up`,
        ),
        make(
          'Down',
          () => {
            [items[index], items[index + 1]] = [items[index + 1] as Item, item];
            render();
          },
          index === items.length - 1,
          `Move ${item.file.name} down`,
        ),
        make(
          'Rotate',
          () => {
            item.rotation = ((item.rotation + 90) % 360) as Item['rotation'];
            render();
          },
          false,
          `Rotate ${item.file.name} 90 degrees`,
        ),
        make(
          'Remove',
          () => {
            releaseImage(item.info);
            URL.revokeObjectURL(item.url);
            items = items.filter((entry) => entry.id !== item.id);
            render();
          },
          false,
          `Remove ${item.file.name}`,
        ),
      );
      row.append(thumb, name, rotation, controls);
      list.append(row);
    });
  };

  fileInput.addEventListener('change', async () => {
    const files = Array.from(fileInput.files ?? []);
    for (const file of files) {
      if (items.length >= MAX_FILES) {
        setStatus(status, `Maximum ${MAX_FILES} images per PDF.`, 'error');
        break;
      }
      if (totalBytes() + file.size > MAX_TOTAL) {
        setStatus(status, 'The combined images exceed the 150 MiB limit.', 'error');
        break;
      }
      try {
        const info = await decodeImageFile(file);
        const url = URL.createObjectURL(file);
        items.push({ id: (counter += 1), file, info, rotation: 0, url });
      } catch (error) {
        setStatus(
          status,
          error instanceof Error ? `${file.name}: ${error.message}` : `${file.name} could not be read.`,
          'error',
        );
      }
    }
    fileInput.value = '';
    result = null;
    render();
    if (items.length > 0) setStatus(status, 'Images loaded. Reorder or rotate, then create the PDF.', 'info');
  });

  const prepare = async (item: Item): Promise<{ data: ArrayBuffer; width: number; height: number }> => {
    const rotated = item.rotation === 90 || item.rotation === 270;
    const canvas = document.createElement('canvas');
    canvas.width = rotated ? item.info.height : item.info.width;
    canvas.height = rotated ? item.info.width : item.info.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas is unavailable.');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((item.rotation * Math.PI) / 180);
    ctx.drawImage(item.info.source, -item.info.width / 2, -item.info.height / 2, item.info.width, item.info.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    if (!blob) throw new Error('The image could not be encoded.');
    return { data: await blob.arrayBuffer(), width: canvas.width, height: canvas.height };
  };

  createButton.addEventListener('click', async () => {
    if (items.length === 0) return;
    createButton.disabled = true;
    setStatus(status, 'Building PDF locally…', 'info');
    try {
      const images = [];
      for (const item of items) images.push(await prepare(item));
      const options: ImagePlacementOptions = {
        page: pageSelect.value as PagePreset,
        orientation: orientationSelect.value as PageOrientation,
        margin: marginSelect.value as Margin,
        fit: fitSelect.value as PageFit,
      };
      const bytes = await createImagePdf(images, options);
      result = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
      downloadButton.disabled = false;
      setStatus(status, `PDF created with ${items.length} page${items.length === 1 ? '' : 's'}.`, 'success');
    } catch (error) {
      setStatus(status, error instanceof Error ? error.message : 'PDF creation failed.', 'error');
    } finally {
      createButton.disabled = false;
    }
  });

  downloadButton.addEventListener('click', () => {
    if (!result) return;
    downloadBlob('images.pdf', result);
    setStatus(status, 'Download started: images.pdf', 'success');
  });

  clearButton.addEventListener('click', () => {
    for (const item of items) {
      releaseImage(item.info);
      URL.revokeObjectURL(item.url);
    }
    items = [];
    result = null;
    render();
    setStatus(status, 'Cleared. Images were released from this tab.', 'info');
    fileInput.focus();
  });

  render();
  setStatus(status, 'Add images to build a PDF. Nothing is uploaded.');
}
