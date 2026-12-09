# AIction Website

Source code for the official [AIction](https://aiction.app) website — the marketing site for the [AIction Chrome extension](https://github.com/lerixhe/aiction-browser).

**Live:** [aiction.app](https://aiction.app) — English at `/`, 中文 at `/zh`

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

The site is fully static: Astro 6 renders every page at build time, styling is hand-written CSS with no UI framework, and each push to `main` deploys the `dist/` output to GitHub Pages.

## Stack

| Concern    | Choice                                                                   |
| ---------- | ------------------------------------------------------------------------ |
| Framework  | Astro 6, static output, no client-side islands                          |
| Language   | TypeScript (`astro/tsconfigs/strict`)                                    |
| Styling    | Hand-written CSS + custom properties; light/dark themes                  |
| SEO        | `@astrojs/sitemap`, canonical URLs, `hreflang` alternates, OG/Twitter cards, JSON-LD |
| Hosting    | GitHub Pages with the custom domain `aiction.app`                        |

## Getting started

Requires Node.js `>=22.12.0`.

```sh
npm install
npm run dev      # dev server at http://localhost:4321
npm run build    # production build to dist/
npm run preview  # serve the production build locally
npm run astro -- info  # any Astro CLI command (note the --)
```

No test, lint, or type-check script is configured — a clean `npm run build` is the check that matters.

## Project structure

```text
src/
├── components/          # Header, Hero, Features, Highlights, Demo, QuickStart, Footer,
│                        # LanguagePicker, ThemeToggle
├── content/privacy/     # en.md / zh.md — privacy policy body (content collection)
├── content.config.ts    # privacy collection schema (title, description, lastUpdated)
├── i18n/
│   ├── ui.ts            # every UI string, keyed and grouped by section
│   └── utils.ts         # getLangFromUrl(), useTranslations(), getLocalePath()
├── layouts/Base.astro   # <head>: meta, canonical, hreflang, OG/Twitter, JSON-LD,
│                        # theme bootstrap, fonts, skip link
├── pages/
│   ├── index.astro      # /
│   ├── coming-soon.astro
│   ├── privacy.astro
│   └── zh/              # /zh/* mirrors of every English page
└── styles/privacy.css

public/                  # static assets: images, icons, favicon, manifest.json,
                         # robots.txt, CNAME
.github/workflows/       # deploy.yml — GitHub Pages deployment
```

## Localization

- English is the default locale and lives at the root (`prefixDefaultLocale: false`); Chinese is served under `/zh/`.
- `trailingSlash: 'never'` — write internal links without trailing slashes.
- All UI copy lives in `src/i18n/ui.ts`. Components call `getLangFromUrl(Astro.url)` and `useTranslations(lang)`; avoid hard-coding text in components.
- Adding a page: create `src/pages/<path>.astro` **and** `src/pages/zh/<path>.astro`, then add the new keys to both dictionaries.
- Missing Chinese routes are rewritten to the English version (`fallbackType: 'rewrite'`), so a new page degrades gracefully before its translation lands.
- The privacy policy body lives in `src/content/privacy/{en,zh}.md`. Keep the front-matter `title`/`description`/`lastUpdated` in sync with the visible "Last Updated" line, and mirror the extension's `../aiction-browser/docs/PRIVACY_POLICY.md` whenever its data-flow or permission disclosures change.

## Editing content

- Feature copy should reflect what the extension actually does — cross-reference the [`aiction-browser` README](https://github.com/lerixhe/aiction-browser#features) (or `../aiction-browser/README.md` in a side-by-side checkout) before changing descriptions.
- The extension version in the hero (`hero.version`, currently v0.6.0) is hard-coded in both locales; bump it with each extension release.
- Screenshots in `public/images/` come from the extension's `store/screenshots/`. The components use `<picture>` with both `.png` and `.webp` variants — keep the pairs in sync and preserve the 1280×800 dimensions the markup declares.
- `public/images/og-image.png` (1280×800) is the Open Graph/Twitter card referenced by `Base.astro`.

## Deployment

- Every push to `main` and every manual run triggers `.github/workflows/deploy.yml`: `npm ci` → `npm run build` → upload `dist/` → deploy to GitHub Pages.
- Repo **Settings → Pages → Source** must be **GitHub Actions**.
- The custom domain comes from `public/CNAME` (`aiction.app`); set it under **Settings → Pages → Custom domain**.
- `site` in `astro.config.mjs` must match the production domain — it feeds canonical URLs, `hreflang`, the sitemap, and JSON-LD. If the domain ever changes, also update the `Sitemap:` line in `public/robots.txt`.

## Related repositories

- [aiction-browser](https://github.com/lerixhe/aiction-browser) — the Chrome extension this site promotes.
- [Chrome Web Store listing](https://chromewebstore.google.com/detail/aiction-custom-ai-actions/heedegdamjmjffdojaihadbndemmocin)

## License

The source code in this repository is released under the [MIT License](LICENSE).

The AIction name, logo, screenshots, and marketing copy are © AIction and are
not covered by the MIT grant — please don't reuse them as your own brand assets.

