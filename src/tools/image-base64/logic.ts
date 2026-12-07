export type DataUrlMode = 'dataurl' | 'raw' | 'css' | 'html';

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
}

export function buildImageOutput(base64: string, mime: string, mode: DataUrlMode, filename: string): string {
  const dataUrl = `data:${mime};base64,${base64}`;
  switch (mode) {
    case 'raw':
      return base64;
    case 'css':
      return `background-image: url("${dataUrl}");`;
    case 'html':
      return `<img src="${dataUrl}" alt="${filename.replace(/"/g, '&quot;')}" />`;
    default:
      return dataUrl;
  }
}

export function outputExtension(mode: DataUrlMode): string {
  if (mode === 'css') return 'css';
  if (mode === 'html') return 'html';
  if (mode === 'raw') return 'txt';
  return 'txt';
}
