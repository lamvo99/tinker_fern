/** Accessible dropzone wiring: click via label, keyboard via input, drag/drop enhancement. */

export interface DropzoneOptions {
  zone: HTMLElement;
  input: HTMLInputElement;
  onFile: (file: File) => void;
  /** Optional multi-file handler. Used when the input/drop contains more than one file. */
  onFiles?: (files: File[]) => void;
  onReject?: (message: string) => void;
  multiple?: boolean;
}

export function setupDropzone({ zone, input, onFile, onFiles, onReject }: DropzoneOptions): void {
  let dragDepth = 0;

  const deliver = (list: FileList | File[] | null | undefined): void => {
    const files = Array.from(list ?? []);
    if (files.length === 0) return;
    if (files.length > 1 && onFiles) onFiles(files);
    else onFile(files[0] as File);
  };

  input.addEventListener('change', () => {
    deliver(input.files);
  });

  zone.addEventListener('dragenter', (event) => {
    event.preventDefault();
    dragDepth += 1;
    zone.classList.add('is-dragover');
  });

  zone.addEventListener('dragover', (event) => {
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
  });

  zone.addEventListener('dragleave', (event) => {
    event.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) zone.classList.remove('is-dragover');
  });

  zone.addEventListener('drop', (event) => {
    event.preventDefault();
    dragDepth = 0;
    zone.classList.remove('is-dragover');
    const files = event.dataTransfer?.files;
    if (!files || files.length === 0) {
      onReject?.('No file was detected in that drop.');
      return;
    }
    deliver(files);
  });

  // Paste an image from the clipboard unless the user is editing a field.
  document.addEventListener('paste', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    const item = Array.from(event.clipboardData?.items ?? []).find((entry) => entry.type.startsWith('image/'));
    const file = item?.getAsFile();
    if (!file) return;
    event.preventDefault();
    onFile(file);
  });
}

export function setDropzoneFile(zone: HTMLElement, name: string, meta: string): void {
  const title = zone.querySelector<HTMLElement>('[data-dropzone-title]');
  const hint = zone.querySelector<HTMLElement>('[data-dropzone-hint]');
  if (title) title.textContent = name;
  if (hint) hint.textContent = meta;
}

export function resetDropzone(zone: HTMLElement, title: string, hint: string): void {
  setDropzoneFile(zone, title, hint);
}
