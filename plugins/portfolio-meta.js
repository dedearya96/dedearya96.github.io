import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Jimp from "jimp";
import { portfolioProjects } from "../portfolio.config.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const GENERATED_FILE = path.join(ROOT, "src", "data", "portfolio.generated.json");
export const SCREENSHOT_DIR = path.join(ROOT, "public", "portfolio");

const MICROLINK_ENDPOINT = "https://api.microlink.io/";
const VIEWPORT = { width: 1440, height: 900 };
const SCREENSHOT_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
const SCREENSHOT_MAX_WIDTH = 1200;
const SCREENSHOT_JPEG_QUALITY = 82;

const ENTITIES = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" };

function decodeEntities(value = "") {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&(amp|quot|apos|lt|gt);/g, (_, name) => ENTITIES[name] ?? `&${name};`);
}

function metaContent(html, keys) {
  for (const key of keys) {
    const patterns = [
      new RegExp(
        `<meta[^>]+(?:property|name)=["']${key}["'][^>]*content=["']([^"']*)["']`,
        "i",
      ),
      new RegExp(
        `<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${key}["']`,
        "i",
      ),
    ];
    for (const pattern of patterns) {
      const match = html.match(pattern);
      if (match?.[1]) return decodeEntities(match[1]).trim();
    }
  }
  return null;
}

function truncate(text, max = 160) {
  if (!text || text.length <= max) return text || "";
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

function splitTitle(title) {
  if (!title) return [null, null];
  const parts = title.split(/\s+[|—–-]\s+/);
  return [parts[0]?.trim() || title, parts.slice(1).join(" · ").trim() || null];
}

async function withTimeout(promiseFactory, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await promiseFactory(controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Cheap path: read the HTML directly and parse Open Graph / meta tags.
 * Returns null when the page is bot-protected (JS challenge) or has no meta.
 */
async function fetchDirectMeta(url) {
  try {
    return await withTimeout(async (signal) => {
      const res = await fetch(url, {
        signal,
        redirect: "follow",
        headers: {
          "user-agent":
            "Mozilla/5.0 (compatible; PortfolioMetaBot/1.0; +https://github.com/dedearya96)",
          accept: "text/html,application/xhtml+xml",
        },
      });
      if (!res.ok) return null;

      const html = await res.text();
      // Anti-bot challenge pages (e.g. aes.js cookie challenge) contain no real meta.
      if (/aes\.js|slowAES|__test=/.test(html)) return null;

      const title =
        metaContent(html, ["og:title", "twitter:title"]) ||
        decodeEntities(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").trim() ||
        null;
      const description =
        metaContent(html, ["og:description", "twitter:description", "description"]) || null;
      const image = metaContent(html, ["og:image", "twitter:image"]) || null;
      const logo = metaContent(html, ["og:logo"]) || null;

      if (!title && !description) return null;

      return {
        meta: { title, description, image, logo, publisher: new URL(url).host },
        screenshotUrl: null,
      };
    }, 15000);
  } catch {
    return null;
  }
}

/**
 * Rich path: Microlink renders the page in a headless browser (it can pass
 * JS challenges and client-side rendered apps) and returns OG data plus a
 * screenshot of the live site.
 */
async function fetchMicrolink(url) {
  const params = new URLSearchParams({
    url,
    meta: "true",
    screenshot: "true",
    "viewport.width": String(VIEWPORT.width),
    "viewport.height": String(VIEWPORT.height),
  });

  return withTimeout(async (signal) => {
    const res = await fetch(`${MICROLINK_ENDPOINT}?${params}`, { signal });
    const payload = await res.json().catch(() => null);

    if (!payload || payload.status !== "success" || !payload.data) {
      throw new Error(payload?.message || `Metadata request failed (${res.status})`);
    }

    const data = payload.data;
    return {
      meta: {
        title: data.title ?? null,
        description: data.description ?? null,
        image: data.image?.url ?? null,
        logo: data.logo?.url ?? null,
        publisher: data.publisher ?? null,
        lang: data.lang ?? null,
      },
      screenshotUrl: data.screenshot?.url ?? null,
    };
  }, 60000);
}

async function findExistingScreenshot(slug) {
  try {
    const files = await fs.readdir(SCREENSHOT_DIR);
    const match = files.find(
      (file) => path.parse(file).name === slug && SCREENSHOT_EXTENSIONS.includes(path.extname(file).slice(1).toLowerCase()),
    );
    return match ? `/portfolio/${match}` : null;
  } catch {
    return null;
  }
}

async function saveScreenshot(slug, screenshotUrl) {
  const buffer = await withTimeout(async (signal) => {
    const res = await fetch(screenshotUrl, { signal });
    if (!res.ok) throw new Error(`Screenshot download failed (${res.status})`);
    return Buffer.from(await res.arrayBuffer());
  }, 60000);

  // Re-encode to a lightweight JPEG (screenshots are ~16:10, 1200px wide).
  const image = await Jimp.read(buffer);
  if (image.bitmap.width > SCREENSHOT_MAX_WIDTH) {
    image.resize(SCREENSHOT_MAX_WIDTH, Jimp.AUTO);
  }
  image.quality(SCREENSHOT_JPEG_QUALITY);
  const output = await image.getBufferAsync(Jimp.MIME_JPEG);

  const fileName = `${slug}.jpg`;
  await fs.mkdir(SCREENSHOT_DIR, { recursive: true });
  await fs.writeFile(path.join(SCREENSHOT_DIR, fileName), output);

  // Remove stale screenshot files with another extension for the same slug.
  const files = await fs.readdir(SCREENSHOT_DIR);
  await Promise.all(
    files
      .filter((file) => file !== fileName && path.parse(file).name === slug)
      .map((file) => fs.rm(path.join(SCREENSHOT_DIR, file), { force: true })),
  );

  return `/portfolio/${fileName}`;
}

async function readExistingData() {
  try {
    return JSON.parse(await fs.readFile(GENERATED_FILE, "utf8"));
  } catch {
    return { projects: [] };
  }
}

/**
 * Crawl every project in portfolio.config.js and write the merged result to
 * src/data/portfolio.generated.json (screenshots are saved to public/portfolio).
 */
export async function syncPortfolioMeta({ projects = portfolioProjects, log = () => {} } = {}) {
  const previous = await readExistingData();
  const results = [];

  for (const project of projects) {
    const host = new URL(project.url).host;
    log(`[portfolio-meta] Fetching metadata for ${host}`);

    try {
      let result = await fetchDirectMeta(project.url);
      let provider = "direct-html";

      if (!result) {
        result = await fetchMicrolink(project.url);
        provider = "microlink";
      }

      const meta = result.meta ?? {};
      const screenshot = result.screenshotUrl
        ? await saveScreenshot(project.slug, result.screenshotUrl)
        : await findExistingScreenshot(project.slug);

      const rawTitle = meta.title && meta.title !== host ? meta.title : null;
      const [titleName, titleTagline] = splitTitle(rawTitle);

      results.push({
        slug: project.slug,
        url: project.url,
        host,
        name: project.name || titleName || host,
        kicker: project.kicker || titleTagline || project.category || "",
        summary: project.summary || truncate(meta.description || "", 160),
        category: project.category || "Web Application",
        features: project.features ?? [],
        accent: project.accent ?? { from: "#38BDF8", to: "#6366F1", rgb: "56, 189, 248" },
        screenshot,
        meta: {
          title: meta.title ?? null,
          description: meta.description ?? null,
          image: meta.image ?? null,
          logo: meta.logo ?? null,
          publisher: meta.publisher ?? null,
          lang: meta.lang ?? null,
        },
        provider,
        fetchedAt: new Date().toISOString(),
      });
    } catch (error) {
      const cached = previous.projects?.find((item) => item.slug === project.slug);
      if (!cached) throw error;
      log(`[portfolio-meta] Keeping cached metadata for ${host}: ${error.message}`);
      results.push(cached);
    }
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    projects: results,
  };

  await fs.mkdir(path.dirname(GENERATED_FILE), { recursive: true });
  await fs.writeFile(GENERATED_FILE, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  return payload;
}

/**
 * Vite plugin:
 *  - buildStart: generates src/data/portfolio.generated.json when it is missing,
 *    or refreshes it when PORTFOLIO_REFRESH=1 (set this in CI to auto-update).
 *  - dev server: GET /api/portfolio/refresh re-crawls on demand.
 */
export default function portfolioMetaPlugin() {
  return {
    name: "portfolio-meta",
    async buildStart() {
      let hasData = true;
      try {
        await fs.access(GENERATED_FILE);
      } catch {
        hasData = false;
      }

      const shouldRefresh = !hasData || process.env.PORTFOLIO_REFRESH === "1";
      if (!shouldRefresh) return;

      try {
        await syncPortfolioMeta({ log: (message) => console.log(message) });
      } catch (error) {
        if (!hasData) {
          this.error(`Failed to generate portfolio metadata: ${error.message}`);
        }
        this.warn(`Skipped refreshing portfolio metadata: ${error.message}`);
      }
    },
    configureServer(server) {
      server.middlewares.use("/api/portfolio/refresh", async (_req, res) => {
        try {
          const data = await syncPortfolioMeta();
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(data, null, 2));
        } catch (error) {
          res.statusCode = 502;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: error.message }));
        }
      });
    },
  };
}
