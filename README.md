# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc/README.md) uses [SWC](https://swc.rs/) for Fast Refresh

## Portfolio section

The **Portfolio** section is generated from `portfolio.config.js` and rendered by
`src/components/Portfolio.jsx`. Each card shows the site name, short description,
category, feature highlights, a live screenshot, and a **Kunjungi** button.

Metadata (title, description, Open Graph image, screenshot) is resolved by the
Vite plugin in `plugins/portfolio-meta.js`:

- First it reads the page HTML directly (Open Graph / meta tags).
- If the site is bot-protected or client-rendered, it falls back to the
  Microlink headless browser API to fetch metadata and a live screenshot.
- Screenshots are re-encoded with Jimp to lightweight 1200px JPEGs in
  `public/portfolio/` (no external image host required at runtime).

Commands:

- `npm run portfolio:sync` — re-crawl all URLs, optimize screenshots, and
  regenerate `src/data/portfolio.generated.json`.
- `PORTFOLIO_REFRESH=1 npm run build` — refresh metadata during the build.
- While `npm run dev` is running, `GET /api/portfolio/refresh` refreshes on demand.

To add a project, append an entry to `portfolioProjects` in `portfolio.config.js`
and run `npm run portfolio:sync`. Curated fields in the config (name, kicker,
summary, features, accent) override the crawled metadata, so a refresh keeps your
copy intact even if the target site is unreachable. When crawling fails, the
plugin keeps the cached entry from the previous run.
