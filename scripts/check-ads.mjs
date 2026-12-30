/**
 * Ads readiness gate. With ads disabled, ads.txt must contain no publisher
 * lines. With ADS_ENABLED=true, placeholder IDs are rejected.
 */
import { existsSync, readFileSync } from 'node:fs';

const file = 'dist/ads.txt';
const enabled = process.env.ADS_ENABLED === 'true';
const errors = [];

if (!existsSync(file)) {
  errors.push('dist/ads.txt is missing.');
} else {
  const content = readFileSync(file, 'utf8');
  const sellerLines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));

  if (enabled) {
    if (sellerLines.length === 0) errors.push('ADS_ENABLED=true but ads.txt has no seller lines.');
    if (/pub-REPLACE_ME|REPLACE_ME/i.test(content)) errors.push('ads.txt still contains REPLACE_ME.');
    if (
      sellerLines.some((line) => !/^[a-z0-9.-]+,\s*pub-[0-9a-f]{16},\s*(DIRECT|RESELLER),\s*[0-9a-f]{16}$/i.test(line))
    ) {
      errors.push('ads.txt contains a malformed seller line.');
    }
  } else if (sellerLines.length > 0) {
    errors.push('ADS_ENABLED is false but ads.txt contains seller lines. Remove them or enable ads explicitly.');
  }
}

const appAdsFile = 'dist/app-ads.txt';
if (!existsSync(appAdsFile)) {
  errors.push('dist/app-ads.txt is missing.');
} else {
  const content = readFileSync(appAdsFile, 'utf8');
  const sellerLines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  if (/REPLACE_ME|example\.com/i.test(content)) {
    errors.push('app-ads.txt contains a placeholder value.');
  }
  if (sellerLines.length === 0) {
    errors.push('app-ads.txt has no seller lines.');
  }
  if (
    sellerLines.some(
      (line) => !/^[a-z0-9.-]+,\s*pub-[0-9a-f]{16},\s*(DIRECT|RESELLER),\s*[0-9a-f]{16}$/i.test(line),
    )
  ) {
    errors.push('app-ads.txt contains a malformed seller line.');
  }
}

if (errors.length) {
  console.error(`Ads check failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

console.log(`Ads check passed (ADS_ENABLED=${enabled}; app-ads.txt present).`);
