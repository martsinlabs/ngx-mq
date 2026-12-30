// Copies the repository changelog into the docs content as a page, without its own h1 so the page title stands alone.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const docsRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(docsRoot, '..', 'CHANGELOG.md');
const target = join(docsRoot, 'src', 'content', 'docs', 'changelog.md');

const body = readFileSync(source, 'utf8').replace(/^# Changelog\n+/, '');
const page = `---\ntitle: Changelog\ndescription: Every notable change to ngx-mq, newest first.\ntableOfContents:\n  maxHeadingLevel: 2\n---\n\n${body}`;

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, page);
