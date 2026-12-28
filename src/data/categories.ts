export type CategoryId = 'image' | 'pdf' | 'text-data' | 'developer' | 'design' | 'generators' | 'calculators' | 'security';

export interface Category {
  id: CategoryId;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  intro: string;
  icon: string;
  featured: boolean;
  seoDescription: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'image',
    slug: 'image',
    name: 'Image & Media',
    shortName: 'Image',
    description: 'Compress, resize, convert, clean metadata and batch-process images locally.',
    seoDescription:
      'Compress, resize, convert and batch-process images in your browser. JPG, PNG, WebP and HEIC tools with metadata removal, no upload and no account.',
    intro:
      'Prepare images for the web, apps and sharing. Compress or resize in Image Studio, convert iPhone HEIC photos to JPG, remove EXIF/GPS metadata losslessly, and batch local jobs. Files are decoded in the browser tab, so originals never leave your device.',
    icon: 'image',
    featured: true,
  },
  {
    id: 'pdf',
    slug: 'pdf',
    name: 'PDF',
    shortName: 'PDF',
    description: 'Merge, split, organize and convert PDF pages without uploading files.',
    seoDescription:
      'Merge, split, organize, rotate and convert PDF pages locally in your browser. PDF Workspace plus focused merge, split, organize and conversion tools.',
    intro:
      'Work with PDFs without uploading contracts, invoices or scans. Use PDF Workspace for combined multi-step jobs, or pick a focused tool for merging, extracting a page range, rotating/reordering pages, building a PDF from images, rendering pages to JPG or extracting selectable text.',
    icon: 'file-text',
    featured: true,
  },
  {
    id: 'text-data',
    slug: 'text-data',
    name: 'Text & Data',
    shortName: 'Text & Data',
    description: 'Clean CSV, convert JSON, format data and transform text locally.',
    seoDescription:
      'Clean CSV, convert CSV and JSON, format JSON, transform text and count words in your browser. Free tools with local processing and no upload.',
    intro:
      'Everyday data hygiene and text work: clean CSV exports, convert between CSV, JSON and YAML, validate JSON, deduplicate or sort lines, and count words in any script. Processing is local and instant.',
    icon: 'text',
    featured: true,
  },
  {
    id: 'developer',
    slug: 'developer',
    name: 'Developer',
    shortName: 'Developer',
    description: 'Encoding and identifier utilities for development work.',
    seoDescription:
      'Base64 encoding, URL encoding, UUID, timestamp and developer utilities. Fast, local browser tools with no account and no data upload.',
    intro:
      'Small, dependable developer utilities that answer a single question quickly. They run locally and keep payloads, tokens and identifiers out of network logs.',
    icon: 'code',
    featured: false,
  },
  {
    id: 'design',
    slug: 'design',
    name: 'Color & Design',
    shortName: 'Design',
    description: 'Build palettes, convert color and generate favicon and app icon sets.',
    seoDescription:
      'Generate color palettes, convert HEX, RGB and HSL, check WCAG contrast and create favicon or app icon packages locally without upload.',
    intro:
      'Practical color and asset tooling for interfaces and brands: convert between HEX, RGB and HSL, generate harmonious palettes, check WCAG contrast ratios and build favicon or app icon folders.',
    icon: 'palette',
    featured: false,
  },
  {
    id: 'generators',
    slug: 'generators',
    name: 'Generators',
    shortName: 'Generators',
    description: 'Generate QR codes and other ready-to-use assets.',
    seoDescription:
      'Create QR codes and other ready-to-use assets with browser-based tools. QR Code Generator included. Free, client-side and no upload.',
    intro:
      'Create assets you can download and use immediately. Generation happens in your browser, so the content of a QR code, password or identifier is never sent to a server.',
    icon: 'sparkles',
    featured: false,
  },
  {
    id: 'calculators',
    slug: 'calculators',
    name: 'Calculators',
    shortName: 'Calculators',
    description: 'Percentages, dates and unit conversions with clear formulas.',
    seoDescription:
      'Percentage, date and unit calculators with visible formulas. Convert length, mass, temperature, area, volume, data and speed locally.',
    intro:
      'Quick, transparent arithmetic and date math. Each calculator shows the formula or conversion reference it uses so you can check the result yourself.',
    icon: 'calculator',
    featured: false,
  },
  {
    id: 'security',
    slug: 'security',
    name: 'Security',
    shortName: 'Security',
    description: 'Cryptographically secure secrets, generated on your device.',
    seoDescription:
      'Generate cryptographically secure passwords with Web Crypto. Local-only security tools that never send or store your secrets.',
    intro:
      'Security tools must never phone home. Passwords here are created with the Web Crypto API and are never stored, logged or sent anywhere.',
    icon: 'shield',
    featured: false,
  },
];

export function getCategory(id: CategoryId): Category {
  const found = CATEGORIES.find((category) => category.id === id);
  if (!found) throw new Error(`Unknown category: ${id}`);
  return found;
}
