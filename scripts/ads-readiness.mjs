/**
 * Ads-readiness report for T3.4. Counts only verifiable facts from the build.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function walk(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(path));
    else if (entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}

const files = walk('dist');
let noindex = 0;
let tools = 0;
let guides = 0;
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  if (/name="robots"[^>]*noindex/i.test(html)) noindex += 1;
  if (/<body[^>]*data-tool-id=/.test(html)) tools += 1;
  if (file.includes(join('dist', 'guides')) && !file.endsWith(join('guides', 'index.html'))) guides += 1;
}

const about = readFileSync('dist/about/index.html', 'utf8')
  .replace(/<[^>]+>/g, ' ')
  .split(/\s+/)
  .filter(Boolean).length;
const contact = readFileSync('dist/contact/index.html', 'utf8')
  .replace(/<[^>]+>/g, ' ')
  .split(/\s+/)
  .filter(Boolean).length;
const ads = readFileSync('dist/ads.txt', 'utf8');

const report = `# Ads readiness — ${new Date().toISOString().slice(0, 10)}

Automated, verifiable checks only. This is not a guarantee of ad-network approval.

| Check | Actual | Target/status |
| --- | --- | --- |
| Live tool pages | ${tools} | ≥ 30 before applying (currently ${tools < 30 ? 'NOT MET' : 'met'}) |
| Guides | ${guides} | ≥ 15 before applying (currently ${guides < 15 ? 'NOT MET' : 'met'}) |
| Noindex pages | ${noindex} | Expected: search, offline, 404 (plus apps only while no verified app exists) |
| About word count | ${about} | Real identity required (owner) |
| Contact word count | ${contact} | Working channel required (owner) |
| Analytics vendor | none configured | Owner decision |
| Ads script | none | ADS_ENABLED=false |
| ads.txt | ${/^\s*pub-/m.test(ads) ? 'seller lines present' : 'no seller lines'} | Placeholder until publisher ID |
| Broken internal links | checked by \`npm run check:links\` | Must pass |

## Blockers before applying

1. Content volume is below the 30 tools / 15 guides guideline.
2. About/Contact need real owner identity and a monitored contact channel.
3. Ad network and CMP/publisher ID have not been selected.
4. Privacy copy must be updated for the actual ad partners and consent model.
`;

writeFileSync('docs/ADS-READINESS.md', report);
console.log(report);
