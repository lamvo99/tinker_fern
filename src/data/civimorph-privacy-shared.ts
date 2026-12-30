export interface PolicySection {
  id: string;
  title: string;
  html: string;
}

export const p = (...paragraphs: string[]): string => paragraphs.map((text) => `<p>${text}</p>`).join('');

export const ul = (...items: string[]): string => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

export const ol = (...items: string[]): string => `<ol>${items.map((item) => `<li>${item}</li>`).join('')}</ol>`;

interface TableOptions {
  /** Render the first cell of each body row as a row header (default true). */
  rowHeader?: boolean;
}

export const table = (label: string, headers: string[], rows: string[][], options: TableOptions = {}): string => {
  const rowHeader = options.rowHeader ?? true;
  const head = headers.map((heading) => `<th scope="col">${heading}</th>`).join('');
  const body = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell, index) => (rowHeader && index === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`))
          .join('')}</tr>`,
    )
    .join('');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${label}"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
};

export const note = (title: string, html: string): string =>
  `<div class="notice"><strong>${title}</strong> ${html}</div>`;

export const flag = (text: string): string => `<strong>${text}</strong>`;
