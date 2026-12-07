/** Accessible dropzone wiring: click via label, keyboard via input, drag/drop enhancement. */

export interface DropzoneOptions {
  zone: HTMLElement;
  input: HTMLInputElement;
  onFile: (file: File) => void;
  onReject?: (message: string) => void;
  multiple?: boolean;
}

export function setupDropzone({ zone, input, onFile, onReject }: DropzoneOptions): void {
  let dragDepth = 0;

  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (file) onFile(file);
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
    const file = event.dataTransfer?.files?.[0];
    if (!file) {
      onReject?.('No file was detected in that drop.');
      return;
    }
    onFile(file);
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
