import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { BASE, REPO, SITE } from './site.config.mjs';

export default defineConfig({
  site: SITE,
  base: BASE || '/',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'ertangle',
      logo: {
        dark: './src/generated/images/logo-dark.svg',
        light: './src/generated/images/logo-light.svg',
        alt: '',
      },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        'zh-tw': { label: '繁體中文', lang: 'zh-TW' },
      },
      customCss: ['./src/styles/docs.css'],
      components: { Head: './src/components/DocsHead.astro' },
      social: [{ icon: 'github', label: 'GitHub', href: REPO }],
      head: [{ tag: 'meta', attrs: { property: 'og:image', content: `${SITE}${BASE}/og.png` } }],
      sidebar: [
        { slug: 'docs/getting-started' },
        { slug: 'docs/tui-guide' },
        { slug: 'docs/cli' },
        { slug: 'docs/config' },
        {
          label: 'Project',
          translations: { 'zh-TW': '專案' },
          items: [
            { label: 'Changelog', translations: { 'zh-TW': '更新紀錄' }, link: `${REPO}/blob/main/CHANGELOG.md` },
            { label: 'Architecture', translations: { 'zh-TW': '架構設計' }, link: `${REPO}/blob/main/docs/DESIGN.md` },
          ],
        },
      ],
    }),
  ],
});
