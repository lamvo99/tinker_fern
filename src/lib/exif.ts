import exifr from 'exifr';

export interface MetadataField {
  label: string;
  value: string;
}

const LABELS: Record<string, string> = {
  Make: 'Camera make',
  Model: 'Camera model',
  LensModel: 'Lens',
  DateTimeOriginal: 'Taken at',
  CreateDate: 'Created at',
  ModifyDate: 'Modified at',
  ExposureTime: 'Exposure time',
  FNumber: 'Aperture',
  ISO: 'ISO',
  FocalLength: 'Focal length',
  Flash: 'Flash',
  WhiteBalance: 'White balance',
  Orientation: 'Orientation',
  Software: 'Software',
  Artist: 'Artist',
  Copyright: 'Copyright',
  ImageDescription: 'Description',
  latitude: 'GPS latitude',
  longitude: 'GPS longitude',
  GPSLatitude: 'GPS latitude',
  GPSLongitude: 'GPS longitude',
  GPSAltitude: 'GPS altitude',
  GPSSpeed: 'GPS speed',
  SerialNumber: 'Serial number',
  BodySerialNumber: 'Body serial number',
};

function stringify(value: unknown): string {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? String(value) : value.toISOString();
  if (Array.isArray(value)) return value.map(stringify).join(', ');
  if (value && typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

export function flattenExif(record: Record<string, unknown>): MetadataField[] {
  const fields: MetadataField[] = [];
  for (const [key, value] of Object.entries(record)) {
    if (value === undefined || value === null || value === '') continue;
    const label = LABELS[key] ?? key;
    fields.push({ label, value: stringify(value) });
    if (fields.length >= 60) break;
  }
  return fields;
}

export async function readImageMetadata(file: File): Promise<MetadataField[]> {
  try {
    const parsed = (await exifr.parse(file, {
      tiff: true,
      exif: true,
      gps: true,
      interop: false,
      makerNote: false,
      userComment: false,
      xmp: false,
      icc: false,
      iptc: false,
      jfif: false,
      ihdr: false,
    })) as Record<string, unknown> | undefined;
    return parsed ? flattenExif(parsed) : [];
  } catch {
    return [];
  }
}

export async function stripImageMetadata(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable.');
  if (file.type === 'image/jpeg' || file.type === 'image/webp') {
    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  const mime = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ? file.type : 'image/png';
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, mime, mime === 'image/png' ? undefined : 0.95),
  );
  if (!blob) throw new Error('The image could not be re-encoded.');
  return blob;
}

export function extensionForMime(mime: string): string {
  if (mime === 'image/jpeg') return 'jpg';
  if (mime === 'image/webp') return 'webp';
  return 'png';
}
