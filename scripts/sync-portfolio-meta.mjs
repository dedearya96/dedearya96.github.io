// Crawl the metadata of every project in portfolio.config.js and regenerate
// src/data/portfolio.generated.json + public/portfolio screenshots.
//
// Usage: npm run portfolio:sync
import { syncPortfolioMeta, GENERATED_FILE } from "../plugins/portfolio-meta.js";

const data = await syncPortfolioMeta({
  log: (message) => console.log(message),
});

console.log(
  `\nSaved metadata for ${data.projects.length} project(s) to ${GENERATED_FILE}`,
);
