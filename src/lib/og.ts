/** Build-time Open Graph image template (1200x630 PNG via sharp). */

export interface OgTemplate {
  title: string;
  subtitle: string;
  kind: 'Tool' | 'Category' | 'Guide' | 'App' | 'Compare';
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrap(text: string, maxChars: number, maxLines = 3): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (current.length === 0) current = word;
    else if (`${current} ${word}`.length <= maxChars) current += ` ${word}`;
    else {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  const used = lines.join(' ').split(/\s+/).length;
  if (used < words.length) lines[lines.length - 1] = `${lines[lines.length - 1] ?? ''}…`;
  return lines;
}

export function ogSvg({ title, subtitle, kind }: OgTemplate): string {
  const titleLines = wrap(title, 26, 3);
  const titleMarkup = titleLines
    .map(
      (line, index) =>
        `<text x="84" y="${292 + index * 84}" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="700" fill="#F2F5F9">${escapeXml(line)}</text>`,
    )
    .join('');
  const subtitleMarkup = wrap(subtitle, 66, 2)
    .map(
      (line, index) =>
        `<text x="88" y="${520 + index * 38}" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#A8B2C1">${escapeXml(line)}</text>`,
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0F172A"/>
      <stop offset="1" stop-color="#1C2431"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1080" cy="120" r="220" fill="#8B9CFF" opacity="0.10"/>
  <circle cx="1140" cy="520" r="180" fill="#62E6C5" opacity="0.08"/>
  <rect x="84" y="84" width="72" height="72" rx="18" fill="#62E6C5"/>
  <path d="M120 104l5.4 13.8L140 123l-14.6 5.4L120 143l-5.4-14.6L100 123l14.6-5.2L120 104z" fill="#0F172A"/>
  <text x="176" y="132" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#F2F5F9">TinkerFern</text>
  <text x="84" y="228" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="3" fill="#8B9CFF">${kind.toUpperCase()}</text>
  ${titleMarkup}
  ${subtitleMarkup}
  <rect x="84" y="582" width="1032" height="2" fill="#303B4B"/>
  <text x="84" y="616" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#A8B2C1">tinkerfern.work · practical tools and software guides</text>
</svg>`;
}
