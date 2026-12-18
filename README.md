# ertangle-web

The website of [ertangle](https://github.com/single9/ertangle): a landing page and the docs, in English and Traditional Chinese. Built with Astro and Starlight.

## Develop

Clone ertangle next to this repository (or point `ERTANGLE_REPO` at a checkout) and use the Node version in `.nvmrc`.

```sh
npm ci
npm run dev
npm run build   # also fails on broken internal links
```

## Where things are

| What | Where |
| --- | --- |
| Docs pages | Generated from `README*.md` and `docs/{CLI,CONFIG,TUI-GUIDE}*.md` in the ertangle repository. Edit them there, never here |
| Landing page copy, both languages | `src/i18n/landing.ts` |
| Install commands | `src/components/Install.astro` |
| Launch film | `public/film.mp4`, compressed to about 5 MB (never commit the master), and its poster `src/assets/film-poster.png` |
| Public address | `site.config.mjs` |

`scripts/sync-docs.mjs` looks for certain headings in the ertangle docs and fails the build when they are missing.

The site is deployed to GitHub Pages on every push to `main`, and once a day to pick up changes to the docs.
