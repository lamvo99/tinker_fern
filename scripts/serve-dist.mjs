/**
 * Minimal static server for the built `dist/` directory.
 *
 * Playwright uses this instead of `astro preview` so end-to-end tests exercise the
 * exact static output that ships to the host, without depending on the framework
 * preview process. It is not a production server.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = resolve('dist');
const port = Number(process.argv[2] ?? 4321);
const host = '127.0.0.1';

const MIME = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json'],
  ['.xml', 'text/xml; charset=utf-8'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.ico', 'image/x-icon'],
  ['.woff2', 'font/woff2'],
]);

function isInsideRoot(filePath) {
  const relative = normalize(filePath).replace(root, '');
  return relative === '' || (!relative.startsWith('..') && !relative.includes(`..${sep}`));
}

async function resolveFile(pathname) {
  const decoded = decodeURIComponent(pathname.split('?')[0].split('#')[0]);
  let filePath = join(root, decoded);
  if (!isInsideRoot(filePath)) return null;
  try {
    const info = await stat(filePath);
    if (info.isDirectory()) filePath = join(filePath, 'index.html');
    else return filePath;
    await stat(filePath);
    return filePath;
  } catch {
    return null;
  }
}

const server = createServer(async (request, response) => {
  const pathname = request.url ?? '/';
  let filePath = await resolveFile(pathname);
  let status = 200;
  if (!filePath) {
    filePath = join(root, '404.html');
    status = 404;
  }

  try {
    let body = await readFile(filePath);
    const type = MIME.get(extname(filePath).toLowerCase()) ?? 'application/octet-stream';
    const compressible = /^(text\/|application\/(json|manifest\+json)|image\/svg\+xml)/.test(type);
    const headers = {
      'Content-Type': type,
      'Cache-Control': 'no-store',
      Vary: 'Accept-Encoding',
    };
    if (compressible && String(request.headers['accept-encoding'] ?? '').includes('gzip')) {
      body = gzipSync(body);
      headers['Content-Encoding'] = 'gzip';
    }
    headers['Content-Length'] = body.byteLength;
    response.writeHead(status, headers);
    response.end(body);
  } catch {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Static file could not be read.');
  }
});

server.listen(port, host, () => {
  process.stdout.write(`static preview on http://${host}:${port} (root: ${root})\n`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
