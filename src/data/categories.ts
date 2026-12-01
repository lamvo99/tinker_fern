export type CategoryId = 'text-data' | 'developer' | 'generators' | 'security' | 'design' | 'calculators' | 'image';

export interface Category {
  id: CategoryId;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  intro: string;
  icon: string;
  featured: boolean;
}

export const CATEGORIES: Category[] = [
  {
    id: 'image',
    slug: 'image',
    name: 'Image & Media',
    shortName: 'Image',
    description: 'Compress, resize and convert images without uploading them.',
    intro:
      'Prepare images for the web, apps and sharing. These tools decode and re-encode your file inside the browser tab, so the original never leaves your device.',
    icon: 'image',
    featured: true,
  },
  {
    id: 'text-data',
    slug: 'text-data',
    name: 'Text & Data',
    shortName: 'Text & Data',
    description: 'Format, clean, compare and inspect text and JSON.',
    intro:
      'Everyday text hygiene and data inspection: validate JSON, transform case, count characters and compare two versions of a document line by line. Processing is local and instant.',
    icon: 'text',
    featured: true,
  },
  {
    id: 'generators',
    slug: 'generators',
    name: 'Generators',
    shortName: 'Generators',
    description: 'Generate QR codes and other ready-to-use assets.',
    intro:
      'Create assets you can download and use immediately. Generation happens in your browser, so the content of a QR code, password or identifier is never sent to a server.',
    icon: 'sparkles',
    featured: true,
  },
  {
    id: 'calculators',
    slug: 'calculators',
    name: 'Calculators',
    shortName: 'Calculators',
    description: 'Percentages, dates and unit conversions with clear formulas.',
    intro:
      'Quick, transparent arithmetic and date math. Each calculator shows the formula or conversion reference it uses so you can check the result yourself.',
    icon: 'calculator',
    featured: true,
  },
  {
    id: 'design',
    slug: 'design',
    name: 'Color & Design',
    shortName: 'Design',
    description: 'Build palettes and convert color formats.',
    intro:
      'Practical color tooling for interfaces and brand assets: convert between HEX, RGB and HSL, generate harmonious palettes and check WCAG contrast ratios.',
    icon: 'palette',
    featured: true,
  },
  {
    id: 'developer',
    slug: 'developer',
    name: 'Developer',
    shortName: 'Developer',
    description: 'Encoding and identifier utilities for development work.',
    intro:
      'Small, dependable developer utilities that answer a single question quickly. They run locally and keep payloads, tokens and identifiers out of network logs.',
    icon: 'code',
    featured: false,
  },
  {
    id: 'security',
    slug: 'security',
    name: 'Security',
    shortName: 'Security',
    description: 'Cryptographically secure secrets, generated on your device.',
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
