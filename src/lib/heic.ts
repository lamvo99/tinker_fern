/**
 * Shared local HEIC/HEIF decoding for Image Studio, EXIF Remover and the
 * dedicated HEIC to JPG tool. The decoder is loaded only when a HEIC file is
 * chosen, so pages that never touch HEIC do not pay the WASM download cost.
 */
export const HEIC_EXTENSION = /\.(heic|heif)$/i;

export function isHeicFile(file: Pick<File, 'name' | 'type'>): boolean {
  const type = (file.type || '').toLowerCase();
  return type === 'image/heic' || type === 'image/heif' || HEIC_EXTENSION.test(file.name || '');
}

function firstBlob(result: Blob | Blob[]): Blob {
  const blob = Array.isArray(result) ? result[0] : result;
  if (!blob) throw new Error('The HEIC image did not produce an output frame.');
  return blob;
}

export async function decodeHeicToJpeg(file: Blob, quality = 0.92): Promise<Blob> {
  const { default: heic2any } = await import('heic2any');
  const result = await heic2any({
    blob: file,
    toType: 'image/jpeg',
    quality,
  });
  return firstBlob(result);
}

export async function decodeHeicToFile(file: File, quality = 0.92): Promise<File> {
  const blob = await decodeHeicToJpeg(file, quality);
  const base = file.name.replace(HEIC_EXTENSION, '') || 'image';
  return new File([blob], `${base}.jpg`, { type: 'image/jpeg', lastModified: file.lastModified });
}
