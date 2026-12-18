// Cuts Noto Sans TC down to the characters of the landing page, which would
// otherwise download over 1 MB of font. The docs use system fonts for Chinese,
// because their text is too large to subset well.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const website = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(website, 'node_modules/@fontsource-variable/noto-sans-tc');
const out = join(website, 'src/generated/fonts');

const copy = await readFile(join(website, 'src/i18n/landing.ts'), 'utf8');
const wanted = new Set([...copy].map((char) => char.codePointAt(0)).filter((code) => code > 0x7f));

function covers(ranges, code) {
  return ranges.split(',').some((range) => {
    const [from, to = from] = range.trim().replace(/^U\+/i, '').split('-');
    return code >= parseInt(from, 16) && code <= parseInt(to, 16);
  });
}

const css = await readFile(join(source, 'index.css'), 'utf8');
const faces = [...css.matchAll(/url\(\.\/(files\/[^)]+)\)[^;]*;\s*unicode-range:\s*([^;]+);/g)];
if (faces.length === 0) throw new Error('noto-sans-tc/index.css: no @font-face with a unicode-range found');

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const left = new Set(wanted);
const jobs = faces.flatMap(([, file, ranges], i) => {
  const codes = [...left].filter((code) => covers(ranges, code));
  codes.forEach((code) => left.delete(code));
  return codes.length ? [{ file, codes, name: `noto-sans-tc-${i}.woff2` }] : [];
});
const rules = await Promise.all(jobs.map(async ({ file, codes, name }) => {
  const font = await readFile(join(source, file));
  await writeFile(join(out, name), await subsetFont(font, String.fromCodePoint(...codes), { targetFormat: 'woff2' }));
  const range = codes.map((code) => `U+${code.toString(16)}`).join(',');
  return `@font-face { font-family: 'Noto Sans TC Landing'; font-display: swap; font-weight: 100 900; src: url(./${name}) format('woff2'); unicode-range: ${range}; }`;
}));
await writeFile(join(out, 'landing.css'), `${rules.join('\n')}\n`);
