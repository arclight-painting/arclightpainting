import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "@playwright/test";
import { getNonIndexedRoutes } from "./seo-routes.mjs";

// Runs AFTER scripts/prerender-seo.mjs (see package.json "prerender").
// Two jobs, both needed before the SPA catch-all can be removed from _redirects:
//   1. Prerender routes that must exist as real files but stay out of the sitemap.
//   2. Write dist/404.html, which is what makes Cloudflare Pages return a real 404
//      instead of falling back to serving the homepage shell with HTTP 200.

const distDir = path.join(process.cwd(), "dist");
const templatePath = path.join(distDir, "index.html");
const port = Number(process.env.PRERENDER_EXTRAS_PORT || 4175);
const host = "127.0.0.1";

if (!fs.existsSync(templatePath)) {
  throw new Error("dist/index.html not found. Run the Vite build and scripts/prerender-seo.mjs first.");
}

const spaHtml = fs.readFileSync(templatePath, "utf8");
const normalizeRoutePath = (routePath) => routePath.replace(/\/+$/, "") || "/";

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return {
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".txt": "text/plain; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".html": "text/html; charset=utf-8",
  }[ext] || "application/octet-stream";
}

function safeFilePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const normalized = path.normalize(decoded).replace(/^[/\\]+/, "");
  if (normalized.startsWith("..")) return null;
  return path.join(distDir, normalized);
}

function createServer() {
  return http.createServer((req, res) => {
    const filePath = safeFilePath(req.url || "/");
    if (!filePath) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    let target = filePath;
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      target = path.join(target, "index.html");
    }
    if (fs.existsSync(target) && fs.statSync(target).isFile()) {
      res.writeHead(200, { "Content-Type": contentType(target) });
      fs.createReadStream(target).pipe(res);
      return;
    }
    const requestPath = new URL(req.url || "/", `http://${host}:${port}`).pathname;
    if (path.extname(requestPath)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(spaHtml);
  });
}

async function waitForRoute(page) {
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => undefined);
  await page.waitForFunction(() => {
    const root = document.getElementById("root");
    return Boolean(root && root.innerText.trim().length > 250 && document.querySelector("h1"));
  }, { timeout: 15000 });
}

async function waitForNotFound(page) {
  // Deliberately looser than waitForRoute: the 404 page is short by design and
  // carries no canonical. Never reuse the strict route wait here.
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => undefined);
  await page.waitForFunction(() => {
    const root = document.getElementById("root");
    return Boolean(root && root.innerText.trim().length > 0 && document.querySelector("h1"));
  }, { timeout: 15000 });
}

async function render(browser, routePath, { notFound = false, expected = null } = {}) {
  const page = await browser.newPage({ viewport: { width: 1365, height: 1600 } });
  try {
    const response = await page.goto(`http://${host}:${port}${routePath}`, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    if (!response || !response.ok()) {
      throw new Error(`${routePath}: failed to load (${response?.status() || "no response"})`);
    }
    if (notFound) {
      await waitForNotFound(page);
      await page.evaluate(() => {
        document.querySelectorAll('link[rel="canonical"]').forEach((el) => el.remove());
        document.querySelectorAll('meta[property="og:url"]').forEach((el) => el.remove());
        let robots = document.head.querySelector('meta[name="robots"]');
        if (!robots) {
          robots = document.createElement("meta");
          robots.setAttribute("name", "robots");
          document.head.appendChild(robots);
        }
        robots.setAttribute("content", "noindex");
      });
    } else {
      await waitForRoute(page);
      await page.evaluate((meta) => {
        const ensure = (selector, tagName, attrs) => {
          let el = document.head.querySelector(selector);
          if (!el) {
            el = document.createElement(tagName);
            document.head.appendChild(el);
          }
          Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
        };
        document.title = meta.title;
        ensure('meta[name="description"]', "meta", { name: "description", content: meta.description });
        ensure('link[rel="canonical"]', "link", { rel: "canonical", href: meta.canonical });
      }, expected);
      await page.evaluate(() => {
        const dedup = (selector) => {
          const els = Array.from(document.querySelectorAll(selector));
          if (els.length > 1) els.slice(0, -1).forEach((el) => el.remove());
        };
        dedup('meta[name="description"]');
        dedup('link[rel="canonical"]');
      });
    }
    return await page.content();
  } finally {
    await page.close();
  }
}

function writeRouteHtml(routePath, html) {
  const dirPath = path.join(distDir, routePath.replace(/^\//, ""), "index.html");
  fs.mkdirSync(path.dirname(dirPath), { recursive: true });
  fs.writeFileSync(dirPath, html);
  const flatPath = path.join(distDir, `${routePath.replace(/^\//, "")}.html`);
  fs.mkdirSync(path.dirname(flatPath), { recursive: true });
  fs.writeFileSync(flatPath, html);
}

const routes = getNonIndexedRoutes().map((route) => ({ ...route, path: normalizeRoutePath(route.path) }));
const server = createServer();
await new Promise((resolve) => server.listen(port, host, resolve));

let browser;
try {
  browser = await chromium.launch({ headless: true });

  for (const route of routes) {
    const html = await render(browser, route.path, { expected: route });
    writeRouteHtml(route.path, html);
    console.log(`Prerendered non-indexed route ${route.path}`);
  }

  // dist/404.html — the file whose presence turns off Cloudflare Pages SPA fallback.
  let notFoundHtml = await render(browser, "/__not-found__", { notFound: true });
  notFoundHtml = notFoundHtml.replace(
    /\n?\s*<!-- route-seo-runtime:start -->[\s\S]*?<!-- route-seo-runtime:end -->/g,
    ""
  );
  if (!/<meta[^>]+name="robots"[^>]+content="noindex"/i.test(notFoundHtml)) {
    throw new Error("404 capture produced HTML without a noindex robots meta; refusing to write a bad dist/404.html");
  }
  if (/rel="canonical"/i.test(notFoundHtml)) {
    throw new Error("404 capture produced HTML that still carries a canonical; refusing to write a bad dist/404.html");
  }
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml);
  console.log("Wrote dist/404.html (noindex, no canonical).");
} finally {
  if (browser) await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

console.log(`Prerender extras complete: ${routes.length} non-indexed route(s) plus dist/404.html.`);
