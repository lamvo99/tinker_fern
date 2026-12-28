import type { SearchEntry } from './search';

export type SearchKindTone = 'tool' | 'guide' | 'category' | 'compare' | 'app' | 'page';

export interface SearchKindMeta {
  label: string;
  tone: SearchKindTone;
  iconPath: string;
}

export const SEARCH_KIND_META: Record<SearchEntry['type'], SearchKindMeta> = {
  tool: {
    label: 'tool',
    tone: 'tool',
    iconPath: 'M15 4V2M15 10V8M9 4h2M19 4h2M4 20l10-10 2 2L6 22l-2-2zM17 12l2 2',
  },
  guide: {
    label: 'guide',
    tone: 'guide',
    iconPath: 'M4 19.5A2.5 2.5 0 016.5 17H20V4H6.5A2.5 2.5 0 004 6.5v13zM4 19.5V6.5',
  },
  category: {
    label: 'category',
    tone: 'category',
    iconPath: 'M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z',
  },
  compare: {
    label: 'comparison',
    tone: 'compare',
    iconPath: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  },
  app: {
    label: 'app',
    tone: 'app',
    iconPath: 'M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1zM11 18h2',
  },
  page: {
    label: 'page',
    tone: 'page',
    iconPath: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M8 13h8M8 17h5',
  },
};

const SVG_NS = 'http://www.w3.org/2000/svg';

export function searchKindFor(type: string): SearchKindMeta {
  return SEARCH_KIND_META[type as SearchEntry['type']] ?? SEARCH_KIND_META.page;
}

export function createSearchKindIcon(type: string): SVGSVGElement {
  const meta = searchKindFor(type);
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '13');
  svg.setAttribute('height', '13');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.9');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', meta.iconPath);
  svg.append(path);
  return svg;
}

export function createSearchKindBadge(type: string): HTMLElement {
  const meta = searchKindFor(type);
  const badge = document.createElement('span');
  badge.className = `search-kind search-kind--${meta.tone}`;
  const label = document.createElement('span');
  label.textContent = meta.label;
  badge.append(createSearchKindIcon(type), label);
  return badge;
}
