import { spawn } from 'node:child_process';
import { mkdirSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { chromium } from '@playwright/test';

const PORT = 4323;
const BASE = `http://localhost:${PORT}`;
const OUT = join('docs', 'baseline', 'screens');
const VIEWPORTS = [
  { name: '390', width: 390, height: 844 },
  { name: '768', width: 768, height: 1024 },
  { name: '1440', width: 1440, height: 900 },
];

function routes() {
  const found = [];
  const walk = (directory) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name === 'index.html') {
        const rel = relative('dist', directory).replace(/\\/g, '/');
        found.push(rel ? `/${rel}` : '/');
      } else if (entry.name === '404.html') {
        found.push('/404.html');
      }
    }
  };
  walk('dist');
  return found.sort();
}

const preview = spawn('npx', ['astro', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
  shell: true,
  stdio: 'ignore',
});

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(BASE);
      if (response.ok) return;
    } catch {
      /* retry */
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('Preview server did not start');
}

let browser;
try {
  await waitForServer();
  browser = await chromium.launch();
  const allRoutes = routes();
  let count = 0;
  for (const viewport of VIEWPORTS) {
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        colorScheme: theme,
      });
      await context.addInitScript((value) => localStorage.setItem('tinkerfern.theme.v1', value), theme);
      const page = await context.newPage();
      const dir = join(OUT, viewport.name, theme);
      mkdirSync(dir, { recursive: true });
      for (const route of allRoutes) {
        await page.goto(`${BASE}${route}`, { waitUntil: 'load' });
        const name =
          route === '/'
            ? 'home'
            : route
                .replace(/^\//, '')
                .replace(/\//g, '-')
                .replace(/\.html$/, '');
        await page.evaluate(async () => {
          const root = document.documentElement;
          root.style.scrollBehavior = 'auto';
          const step = Math.max(300, Math.floor(window.innerHeight * 0.8));
          for (let attempt = 0; attempt < 200; attempt += 1) {
            const before = window.scrollY;
            window.scrollBy(0, step);
            await new Promise((resolve) => setTimeout(resolve, 40));
            const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 4;
            if (atBottom || window.scrollY === before) break;
          }
          await new Promise((resolve) => setTimeout(resolve, 200));
          window.scrollTo(0, 0);
          root.style.scrollBehavior = '';
          await new Promise((resolve) => setTimeout(resolve, 120));
        });
        await page.screenshot({ path: join(dir, `${name}.jpg`), fullPage: true, type: 'jpeg', quality: 70 });
        count += 1;
      }
      await context.close();
    }
  }
  console.log(`Captured ${count} baseline screenshots for ${allRoutes.length} routes.`);
} finally {
  if (browser) await browser.close();
  preview.kill('SIGTERM');
}
