/**
 * Measures static asset transfer budgets from the built output.
 * Reports gzip sizes; does not claim field Core Web Vitals.
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

const DIST = 'dist';

function assetsFor(htmlPath) {
  const html = readFileSync(join(DIST, htmlPath), 'utf8');
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((match) => match[1]);
  const preloads = [
    ...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"|href="([^"]+)"[^>]+rel="modulepreload"/g),
  ].map((match) => match[1] ?? match[2]);
  const styles = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((match) => match[1]);
  const inlineStyleBytes = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].reduce(
    (total, match) => total + Buffer.byteLength(match[1] ?? '', 'utf8'),
    0,
  );

  const unique = [...new Set([...scripts, ...preloads])].filter(Boolean);
  const sum = (list) =>
    list.reduce((total, href) => {
      const file = join(DIST, href.replace(/^\//, ''));
      const buffer = readFileSync(file);
      return total + gzipSync(buffer).length;
    }, 0);

  return {
    scripts: unique,
    jsGzipBytes: sum(unique),
    cssGzipBytes: sum(styles) + inlineStyleBytes,
    inlineStyleBytes,
  };
}

function largestJsChunks() {
  const chunks = [];
  const walk = (directory) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.js')) {
        const buffer = readFileSync(path);
        chunks.push({ file: path.replace(/\\/g, '/'), raw: buffer.length, gzip: gzipSync(buffer).length });
      }
    }
  };
  walk(DIST);
  return chunks.sort((a, b) => b.gzip - a.gzip).slice(0, 8);
}

const home = assetsFor('index.html');
const tool = assetsFor('tools/json-formatter/index.html');
const report = {
  measuredAt: new Date().toISOString(),
  environment: {
    build: 'astro static preview (production output)',
    compression: 'gzip (zlib level 6) for budget measurement',
    note: 'No Lighthouse/field data was available in this environment.',
  },
  home: {
    jsGzipKiB: +(home.jsGzipBytes / 1024).toFixed(1),
    cssGzipKiB: +(home.cssGzipBytes / 1024).toFixed(1),
    scripts: home.scripts,
  },
  toolPage: {
    jsGzipKiB: +(tool.jsGzipBytes / 1024).toFixed(1),
    cssGzipKiB: +(tool.cssGzipBytes / 1024).toFixed(1),
    scripts: tool.scripts,
  },
  largestChunks: largestJsChunks(),
  budgets: {
    contentInitialJsKiB: 80,
    toolInitialJsKiB: 120,
    cssInitialKiB: 50,
  },
  results: {
    contentJs: home.jsGzipBytes / 1024 <= 80,
    contentCss: home.cssGzipBytes / 1024 <= 50,
    toolJsBeforeToolChunk: tool.jsGzipBytes / 1024 <= 120,
    toolCss: tool.cssGzipBytes / 1024 <= 50,
  },
};

mkdirSync(join('docs', 'qa'), { recursive: true });
writeFileSync(join('docs', 'qa', 'performance.json'), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));

if (Object.values(report.results).some((value) => !value)) {
  console.error('Performance budget violation.');
  process.exit(1);
}
