# OpenNorway website

## Commands

Use Yarn from the repository root.

- `yarn dev` - start the Astro dev server
- `yarn build` - build the static site into `dist/`
- `yarn preview` - preview the built site locally
- `yarn astro ...` - run Astro CLI commands through the local install
- Default verification target for changes during development: `http://localhost:4321/`

## Architecture

This is a static Astro site for OpenNorway with manual bilingual routing. `astro.config.mjs` enables `no` and `en`, with Norwegian as the default locale, so Norwegian routes are unprefixed (`/`, `/org`, `/nyheter/...`) and English routes live under `/en/...`.

The page shell is split between:

- `src/layouts/Layout.astro` for the HTML document, SEO/meta tags, global design tokens, global element styles, and the floating `ThemeSwitcher`
- `src/components/Navbar.astro` and `src/components/Footer.astro` for shared chrome; both take a `lang` prop and handle locale-specific labels and links
- `src/config.ts` for site-wide constants such as title, description, URL, and nav link definitions

Content pages are mostly plain `.astro` files with inline styles. The homepage and about page exist as separate Norwegian and English files rather than a shared data-driven implementation.

News content is Markdown-backed and split by locale:

- Norwegian posts: `src/content/nyheter/*.md`
- English posts: `src/content/news/*.md`

The news index pages (`src/pages/nyheter.astro` and `src/pages/en/news.astro`) use `import.meta.glob(...)` to load every Markdown file and render cards. The dynamic news detail pages (`src/pages/nyheter/[...slug].astro` and `src/pages/en/news/[...slug].astro`) derive static paths from filenames and import the matching Markdown file directly, so the filename is the URL slug.

## Conventions

- Preserve the manual locale split. New top-level pages normally need both a Norwegian file and an English file, with Norwegian staying unprefixed and English under `src/pages/en/`.
- When rendering shared chrome, pass the correct locale explicitly: `lang="no"` or `lang="en"` on `Layout`, `Navbar`, and `Footer`.
- Keep route mappings aligned with the navbar language switcher in `src/components/Navbar.astro`; it contains hardcoded path translations for `/org`, `/nyheter`, and `/news`.
- For news posts, keep Norwegian and English content in separate Markdown files under their locale-specific folders. Frontmatter is expected to include `title`, `pubDate`, `authors`, `readingTime`, and `description`; author entries can include `name`, `avatar`, and `bio`.
- News slugs come from Markdown filenames. Renaming a file changes the generated route and the import path used by the dynamic page.
- Styling is primarily co-located inside each `.astro` file. Reuse the CSS custom properties defined in `src/layouts/Layout.astro` for colors, spacing, typography, radii, shadows, and z-indexes instead of introducing a parallel design token set.
- Theme-aware branding uses paired light/dark assets (`src/assets/logo.svg` and `src/assets/logo-white.svg`) with CSS that switches visibility based on `html[data-theme="dark"]`. Follow that pattern for new logo-like assets.
- Prefer checking page changes with `curl` against the running dev server at `http://localhost:4321/` before falling back to build-only verification. Request the specific route that was changed when possible.
