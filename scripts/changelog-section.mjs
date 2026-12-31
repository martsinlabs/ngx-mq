// Prints the CHANGELOG section of one version, the body of the GitHub release for its tag.
//
// The section runs from the version's heading to the next heading or to the link references at the
// end of the file. A version without a section, or with an empty one, aborts the publish before the
// package reaches npm.
//
// Usage (in CI, before `npm publish`):
//   node scripts/changelog-section.mjs 22.0.1 > release-notes.md

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const version = process.argv[2];
if (!version) {
  console.error('changelog-section: pass the version whose section to print');
  process.exit(2);
}

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const lines = readFileSync(join(repoRoot, 'CHANGELOG.md'), 'utf8').split('\n');

const isHeading = line => line.startsWith('## ');
// The link references of Keep a Changelog, `[22.0.1]: https://...`, close the last section.
const isLinkReference = line => /^\[[^\]]+\]: /.test(line);

const start = lines.findIndex(line => line.startsWith(`## [${version}]`));
if (start === -1) {
  console.error(`changelog-section: CHANGELOG.md has no section for ${version}`);
  process.exit(1);
}

const end = lines.findIndex((line, index) => index > start && (isHeading(line) || isLinkReference(line)));
const section = lines
  .slice(start + 1, end === -1 ? lines.length : end)
  .join('\n')
  .trim();
if (section.length === 0) {
  console.error(`changelog-section: the CHANGELOG section for ${version} is empty`);
  process.exit(1);
}

process.stdout.write(`${section}\n`);
