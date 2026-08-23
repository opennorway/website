# OpenNorway website

The website for OpenNorway, the Norwegian interest group for open standards and open source. Built with [Astro](https://astro.build).

## Commands

Run these from the repository root with Yarn:

| Command         | Action                                           |
| :--------------- | :------------------------------------------------ |
| `yarn install`   | Install dependencies                              |
| `yarn dev`       | Start the local dev server at `localhost:4321`    |
| `yarn build`     | Build the production site to `./dist/`            |
| `yarn preview`   | Preview the production build locally              |
| `yarn astro ...` | Run Astro CLI commands (e.g. `astro check`)       |

## Project structure

```text
/
├── public/              static files served as-is (favicon, placeholder avatar)
├── src/
│   ├── assets/           logos and background art bundled by Astro
│   ├── components/       Navbar, Footer, ThemeSwitcher, homepage hero
│   ├── content/
│   │   ├── news/         English news posts (Markdown)
│   │   └── nyheter/       Norwegian news posts (Markdown)
│   ├── layouts/          Layout.astro (page shell) and NewsPost.astro
│   ├── pages/             Norwegian routes (default locale, unprefixed)
│   │   └── en/            English routes, prefixed with /en
│   ├── styles/            global tokens plus per-component/page CSS
│   └── config.ts          site title, description, URL, nav links
└── astro.config.mjs
```

## Internationalization

The site is bilingual with manual routing: Norwegian is the default locale and lives unprefixed (`/`, `/org`, `/nyheter/...`), English lives under `/en/...`. There is no shared data-driven page implementation — each locale gets its own `.astro` file and, for news posts, its own Markdown file. See `.github/copilot-instructions.md` for the full conventions used when adding pages or content.
