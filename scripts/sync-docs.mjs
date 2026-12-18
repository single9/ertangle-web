// Generates the Starlight pages from the markdown in the ertangle repository, which
// stays the only copy that is edited by hand. Throws when a source no longer has the
// expected shape, so a renamed heading fails the build instead of dropping a page.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE, REPO } from '../site.config.mjs';

const website = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = resolve(website, process.env.ERTANGLE_REPO ?? '../ertangle');
if (!existsSync(join(repo, 'docs/CLI.md'))) {
  throw new Error(`${repo} is not an ertangle checkout: clone it there, or set ERTANGLE_REPO`);
}
const out = join(website, 'src/content/docs');

const PAGES = { CLI: 'cli', CONFIG: 'config', 'TUI-GUIDE': 'tui-guide' };
const LOCALES = [
  {
    suffix: '',
    prefix: '',
    labels: { CLI: 'CLI & MCP tools', CONFIG: 'Configuration', 'TUI-GUIDE': 'TUI guide' },
    start: {
      title: 'Getting started',
      description: 'Install ertangle, start it in a Git repository and see which agents it supports.',
      sections: ['Quick Start', 'Supported Agents'],
    },
  },
  {
    suffix: '.zh-TW',
    prefix: 'zh-tw/',
    labels: { CLI: 'CLI 與 MCP 工具', CONFIG: '設定', 'TUI-GUIDE': 'TUI 使用手冊' },
    start: {
      title: '開始使用',
      description: '安裝 ertangle、在 Git 專案中啟動，並查看支援的 Agent。',
      sections: ['快速開始', '支援的 Agent'],
    },
  },
];

/** Point a relative link at its page on this site, or at GitHub when it has none. */
function rewriteLink(target, fromDir) {
  if (/^(https?:|mailto:|#)/.test(target)) return target;
  const [path, hash] = target.split('#');
  const full = posix.normalize(posix.join(fromDir, path));
  const anchor = hash ? `#${hash}` : '';
  const doc = full.match(/^docs\/([A-Z-]+?)(\.zh-TW)?\.md$/);
  if (doc && PAGES[doc[1]]) {
    return `${BASE}/${doc[2] ? 'zh-tw/' : ''}docs/${PAGES[doc[1]]}/${anchor}`;
  }
  return `${REPO}/blob/main/${full}${anchor}`;
}

const rewriteLinks = (body, fromDir) =>
  body.replace(/\]\(([^)\s]+)\)/g, (_, target) => `](${rewriteLink(target, fromDir)})`);

const plain = (markdown) => markdown.replace(/`|\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

async function writePage(path, meta, body) {
  const frontmatter = Object.entries(meta).map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  const file = join(out, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, `---\n${frontmatter.join('\n')}\n---\n\n${body.trim()}\n`);
}

/** One `## heading` section, up to the next `---` rule between README sections. */
function section(markdown, heading, file) {
  const start = markdown.indexOf(`\n## ${heading}\n`);
  if (start < 0) throw new Error(`${file}: section "## ${heading}" not found`);
  const end = markdown.indexOf('\n---\n', start);
  return markdown.slice(start, end < 0 ? undefined : end);
}

await rm(out, { recursive: true, force: true });

for (const locale of LOCALES) {
  for (const [name, slug] of Object.entries(PAGES)) {
    const source = `docs/${name}${locale.suffix}.md`;
    const text = await readFile(join(repo, source), 'utf8');
    // Title, language switch, introduction, rule, body.
    const parts = text.match(/^# (.+)\n\n\[English\].*\n\n([\s\S]+?)\n\n---\n([\s\S]+)$/);
    if (!parts) throw new Error(`${source}: expected title, language links, introduction and "---"`);
    const [, title, intro, body] = parts;
    await writePage(
      `${locale.prefix}docs/${slug}.md`,
      {
        title: plain(title),
        description: plain(intro),
        sidebar: { label: locale.labels[name] },
        editUrl: `${REPO}/edit/main/${source}`,
      },
      rewriteLinks(`${intro}\n${body}`, 'docs'),
    );
  }

  const readme = `README${locale.suffix}.md`;
  const text = await readFile(join(repo, readme), 'utf8');
  await writePage(
    `${locale.prefix}docs/getting-started.md`,
    {
      title: locale.start.title,
      description: locale.start.description,
      editUrl: `${REPO}/edit/main/${readme}`,
    },
    rewriteLinks(locale.start.sections.map((heading) => section(text, heading, readme)).join('\n'), '.'),
  );
}

const images = join(website, 'src/generated/images');
await cp(join(repo, 'docs/images'), images, { recursive: true });
await cp(join(images, 'logo.svg'), join(website, 'public/favicon.svg'));
