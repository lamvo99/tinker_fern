/**
 * Lighthouse baseline / gate for five representative URLs.
 * Starts the static preview on port 4322 and uses the installed Chrome.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const PORT = 4322;
const BASE = `http://localhost:${PORT}`;
const OUT_DIR = join('docs', 'baseline', 'lighthouse');
const ROUTES = [
  '/',
  '/tools',
  '/tools/json-formatter',
  '/tools/image-compressor',
  '/guides/json-formatting-validation',
];
const THRESHOLDS = { performance: 90, accessibility: 95, 'best-practices': 95, seo: 95 };

const chromePath =
  process.env.CHROME_PATH ??
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  ].find((candidate) => existsSync(candidate));

if (!chromePath) {
  console.error('Chrome was not found. Set CHROME_PATH to run Lighthouse.');
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });

const preview = spawn('npx', ['astro', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
  shell: true,
  stdio: 'ignore',
  env: process.env,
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

let chrome;
const summary = [];
let failed = false;

try {
  await waitForServer();
  chrome = await chromeLauncher.launch({
    chromePath,
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
  });

  for (const route of ROUTES) {
    const url = `${BASE}${route}`;
    const result = await lighthouse(url, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: Object.keys(THRESHOLDS),
      formFactor: 'mobile',
      screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false },
    });
    if (!result) throw new Error(`No Lighthouse result for ${route}`);

    const slug = route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '-');
    writeFileSync(join(OUT_DIR, `${slug}.json`), result.report);
    const scores = Object.fromEntries(
      Object.entries(result.lhr.categories).map(([key, category]) => [key, Math.round((category.score ?? 0) * 100)]),
    );
    const row = { route, scores };
    summary.push(row);
    console.log(`${route}: ${JSON.stringify(scores)}`);

    for (const [category, minimum] of Object.entries(THRESHOLDS)) {
      if ((scores[category] ?? 0) < minimum) {
        failed = true;
        console.error(`  ${category} ${scores[category]} < ${minimum}`);
      }
    }
  }
} catch (error) {
  failed = true;
  console.error(`Lighthouse run failed: ${error instanceof Error ? error.message : String(error)}`);
} finally {
  if (chrome) await chrome.kill();
  preview.kill('SIGTERM');
}

writeFileSync(
  join(OUT_DIR, 'summary.json'),
  `${JSON.stringify(
    {
      measuredAt: new Date().toISOString(),
      environment: { chrome: chromePath, formFactor: 'mobile', viewport: '390x844', server: `astro preview ${BASE}` },
      thresholds: THRESHOLDS,
      results: summary,
    },
    null,
    2,
  )}\n`,
);

if (failed) process.exit(1);
console.log('Lighthouse thresholds passed.');
