export interface TextItemLike {
  str: string;
  hasEOL?: boolean;
}

/** Join PDF.js text items into readable text without inventing punctuation. */
export function joinTextItems(items: TextItemLike[]): string {
  let output = '';
  for (const item of items) {
    output += item.str;
    if (item.hasEOL) output += '\n';
    else if (item.str && !/\s$/.test(item.str)) output += ' ';
  }
  return output
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function pageDocument(texts: string[], markers: boolean): string {
  return texts
    .map((text, index) => (markers ? `--- Page ${index + 1} ---\n\n${text}` : text))
    .join('\n\n')
    .trim();
}
