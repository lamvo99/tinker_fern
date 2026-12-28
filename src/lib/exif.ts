import exifr from 'exifr';
import { stripImageBytes } from './image-strip';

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

/**
 * Remove metadata without recompressing image pixels for JPG, PNG and WebP.
 * JPEG orientation is preserved with a minimal Orientation-only EXIF block so
 * stripping GPS/camera data does not rotate the photo. HEIC input is converted
 * by the caller before this function runs.
 */
export async function stripImageMetadata(file: Blob & { name?: string }): Promise<Blob> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const stripped = stripImageBytes(bytes);
  const mime =
    stripped.format === 'jpeg' ? 'image/jpeg' : stripped.format === 'png' ? 'image/png' : 'image/webp';
  return new Blob([new Uint8Array(stripped.bytes)], { type: mime });
}

export function extensionForMime(mime: string): string {
  if (mime === 'image/jpeg') return 'jpg';
  if (mime === 'image/webp') return 'webp';
  return 'png';
}
