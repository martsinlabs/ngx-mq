// Stamps the measured bundle size into the shipped manifest before `npm publish`.
//
// Runs size-limit over the built output, picks the entry the README size badge is about, and writes
// the figure into the manifest under the ng-packagr destination as `bundleSize`. The badge reads the
// field from the npm registry. The published manifest therefore carries the number for the exact
// version a consumer installs. Measurement failures and bundles over budget abort the publish.
//
// Usage (in CI, after `npm run build`):
//   node scripts/stamp-bundle-size.mjs

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The size-limit entry whose measurement ships as the manifest's `bundleSize`.
const BUNDLE_ENTRY = 'ESM bundle (gzip)';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
// The size-limit binary linked into node_modules, addressed by path rather than through PATH.
const sizeLimitBinary = join(repoRoot, 'node_modules', '.bin', 'size-limit');

function measureBundleSize(entryName) {
  const measured = JSON.parse(
    execFileSync(sizeLimitBinary, ['--json'], {
      cwd: repoRoot,
      stdio: ['ignore', 'pipe', 'inherit'],
    }).toString()
  );
  const entry = measured.find(candidate => candidate.name === entryName);
  if (!entry) {
    throw new Error(`size-limit reported no entry named "${entryName}"`);
  }
  // size-limit prints kilobytes as bytes over 1000; the stamped figure mirrors its convention.
  return `${(entry.size / 1000).toFixed(2)} kB gzip`;
}

const ngPackage = JSON.parse(readFileSync(join(repoRoot, 'ng-package.json'), 'utf8'));
const shippedPath = join(repoRoot, ngPackage.dest, 'package.json');
const shipped = JSON.parse(readFileSync(shippedPath, 'utf8'));

shipped.bundleSize = measureBundleSize(BUNDLE_ENTRY);
writeFileSync(shippedPath, JSON.stringify(shipped, null, 2) + '\n');
console.log(`stamp-bundle-size: stamped bundleSize ${shipped.bundleSize} into ${shippedPath}`);
