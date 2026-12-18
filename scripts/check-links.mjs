// Fails the build when an internal link or #anchor in dist/ points nowhere.
import { readFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE } from '../site.config.mjs';

const dist = join(dirname(fileURLToPath(import.meta.url)), '../dist');
const files = new Set(
  (await readdir(dist, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name)),
);

const pages = new Map();
for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const html = await readFile(file, 'utf8');
  pages.set(file, {
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])),
    links: [...html.matchAll(/<(?:a|link|img|script|video|source)\b[^>]*?\s(?:href|src|poster)="([^"]+)"/g)].map((match) => match[1]),
  });
}

const broken = [];
for (const [file, { links }] of pages) {
  for (const link of links) {
    const [path, hash] = link.replaceAll('&amp;', '&').split('#');
    if (path && !path.startsWith(`${BASE}/`)) {
      if (path.startsWith('/') && !path.startsWith('//')) broken.push(`${file}: ${link} (outside ${BASE}/)`);
      continue;
    }
    let target = file;
    if (path) {
      target = join(dist, decodeURIComponent(path.slice(BASE.length).split('?')[0]));
      if (path.endsWith('/')) target = join(target, 'index.html');
    }
    const anchor = hash && decodeURIComponent(hash);
    if (!files.has(target)) broken.push(`${file}: ${link}`);
    else if (anchor && anchor !== '_top' && !pages.get(target)?.ids.has(anchor)) broken.push(`${file}: ${link} (no such anchor)`);
  }
}

if (broken.length > 0) {
  console.error(`${broken.length} broken internal links:\n${broken.join('\n')}`);
  process.exit(1);
}
console.log(`Internal links OK in ${pages.size} pages`);
