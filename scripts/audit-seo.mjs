import fs from "node:fs";
import path from "node:path";
import { getSeoRoutes, getNonIndexedRoutes, SITE_URL } from "./seo-routes.mjs";

const routes = getSeoRoutes();
const errors = [];
const seenTitles = new Map();
const seenDescriptions = new Map();
const routePaths = new Set(routes.map((route) => route.path));
const distDir = path.join(process.cwd(), "dist");
const sitemapPath = path.join(process.cwd(), "public", "sitemap.xml");
const redirectsPath = path.join(process.cwd(), "public", "_redirects");
const distRedirectsPath = path.join(distDir, "_redirects");
const redirectMapPath = path.join(process.cwd(), "redirect-map.json");
const redirectEntries = fs.existsSync(redirectMapPath) ? JSON.parse(fs.readFileSync(redirectMapPath, "utf8")) : [];
const legacyRedirects = new Map(redirectEntries.map((entry) => [entry.source?.replace(/\/+$/, "") || "/", entry.destination?.replace(/\/+$/, "") || "/"]));
const CANONICAL_HOSTNAME = "arclightpainting.com";
const CANONICAL_PROTOCOL = "https:";

const expectedBodyText = new Map([
  ["/", ["House Painters", "Bothell", "Get a TrueQuote"]],
  ["/blog", ["Painting", "Blog"]],
  ["/services/interior-painting", ["Interior", "Painting", "Bothell"]],
  ["/services/exterior-painting", ["Exterior", "Painting", "Bothell"]],
  ["/services/pressure-washing", ["Pressure", "Washing", "Bothell"]],
  ["/services/commercial-painting", ["Commercial", "Painting", "Bothell"]],
  ["/woodinville", ["Woodinville", "Painting"]],
  ["/kirkland", ["Kirkland", "Painting"]],
]);

const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const htmlPathForRoute = (routePath) => routePath === "/"
  ? path.join(distDir, "index.html")
  : path.join(distDir, routePath.replace(/^\//, ""), "index.html");
const flatHtmlPathForRoute = (routePath) => routePath === "/"
  ? path.join(distDir, "index.html")
  : path.join(distDir, `${routePath.replace(/^\//, "")}.html`);
const stripTags = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const readIfExists = (filePath) => fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
const anchorRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
const canonicalHrefRegex = /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/gi;
const decodeEntities = (value) => String(value)
  .replace(/&(?:#39|apos|#x27);/gi, "'")
  .replace(/&(?:quot|#34);/gi, '"')
  .replace(/&(?:#8212|#x2014);/gi, "—")
  .replace(/&(?:#8211|#x2013);/gi, "–")
  .replace(/&(?:nbsp|#160);/gi, " ")
  .replace(/&(?:lt|#60);/gi, "<")
  .replace(/&(?:gt|#62);/gi, ">")
  .replace(/&(?:amp|#38);/gi, "&");
const normalizeText = (value) => decodeEntities(value).replace(/\s+/g, " ").trim();

function countMatches(html, regex) {
  return [...html.matchAll(regex)].length;
}

function validateCanonicalHostname(canonical, context) {
  let url;
  try {
    url = new URL(canonical);
  } catch {
    errors.push(`${context}: canonical is not a valid absolute URL (${canonical})`);
    return;
  }

  if (url.protocol !== CANONICAL_PROTOCOL) {
    errors.push(`${context}: canonical must use https, found ${url.protocol}`);
  }
  if (url.hostname !== CANONICAL_HOSTNAME) {
    errors.push(`${context}: canonical hostname must be ${CANONICAL_HOSTNAME}, found ${url.hostname}`);
  }
  if (url.hostname.startsWith("www.")) {
    errors.push(`${context}: canonical must use root domain, not www`);
  }
  if (/lovable\.app|id-preview--|pages\.dev/i.test(canonical)) {
    errors.push(`${context}: canonical contains preview/staging hostname (${canonical})`);
  }
}

function auditGeneratedHtml(route) {
  if (!fs.existsSync(distDir)) return;

  const htmlPath = htmlPathForRoute(route.path);
  if (!fs.existsSync(htmlPath)) {
    errors.push(`${route.path}: missing generated HTML file at ${path.relative(process.cwd(), htmlPath)}`);
    return;
  }

  const html = fs.readFileSync(htmlPath, "utf8");
  const text = stripTags(html);
  const expectedCanonical = `${SITE_URL}${route.path === "/" ? "" : route.path}`;
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descriptionMatch = html.match(/<meta\b[^>]*\bname=(["'])description\1[^>]*\bcontent=(["'])([\s\S]*?)\2[^>]*>/i)
    || html.match(/<meta\b[^>]*\bcontent=(["'])([\s\S]*?)\1[^>]*\bname=(["'])description\3[^>]*>/i);
  const descriptionContent = descriptionMatch ? (descriptionMatch[3] ?? descriptionMatch[2]) : null;
  const canonicalRegex = new RegExp(`<link[^>]+rel=["']canonical["'][^>]+href=["']${escapeRegex(expectedCanonical)}["'][^>]*>`, "i");
  const canonicalMatches = [...html.matchAll(canonicalHrefRegex)];

  if (!titleMatch || normalizeText(titleMatch[1]) !== normalizeText(route.title)) errors.push(`${route.path}: generated HTML missing exact <title>`);
  if (descriptionContent === null || normalizeText(descriptionContent) !== normalizeText(route.description)) errors.push(`${route.path}: generated HTML missing exact meta description`);
  if (!canonicalRegex.test(html)) errors.push(`${route.path}: generated HTML missing exact self-referencing canonical`);
  if (countMatches(html, /<title>/gi) !== 1) errors.push(`${route.path}: generated HTML must contain exactly one <title>`);
  if (countMatches(html, /<meta[^>]+name=["']description["']/gi) !== 1) errors.push(`${route.path}: generated HTML must contain exactly one meta description`);
  if (canonicalMatches.length !== 1) errors.push(`${route.path}: generated HTML must contain exactly one canonical link`);
  for (const [, canonicalHref] of canonicalMatches) validateCanonicalHostname(canonicalHref, route.path);
  // No exemptions: images are files in this repository, so any Lovable or preview host is an error.
  if (/lovable\.app|id-preview--|pages\.dev/i.test(html)) errors.push(`${route.path}: generated HTML contains preview/staging host text`);
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) errors.push(`${route.path}: generated HTML contains noindex`);
  if (/content=["'][^"']*noindex/i.test(html)) errors.push(`${route.path}: generated HTML contains noindex directive`);
  if (/<div id=["']root["']><\/div>/i.test(html)) errors.push(`${route.path}: generated HTML still has an empty CSR root`);
  if (!/<h1[\s>]/i.test(html)) errors.push(`${route.path}: generated HTML missing H1 content`);
  if (text.length < 750) errors.push(`${route.path}: generated HTML body content too short (${text.length} chars)`);

  for (const match of html.matchAll(anchorRegex)) {
    const [, href, labelHtml] = match;
    const label = stripTags(labelHtml);
    // Blog posts keep their older links to /schedule; everywhere else the button opens the online quote.
    if (/get a truequote/i.test(label) && href !== "https://app.arclightpainting.com/estimate" && !(route.type === "article" && href === "/schedule")) {
      errors.push(`${route.path}: Get a TrueQuote CTA points to ${href} instead of the online quote`);
    }
    if (route.path === "/services/commercial-painting" && (/fast ?quote/i.test(label) || href.startsWith("https://app.arclightpainting.com/estimate"))) {
      errors.push(`${route.path}: commercial work is not priced online; its buttons go to /schedule`);
    }
  }

  for (const expected of expectedBodyText.get(route.path) || []) {
    if (!text.toLowerCase().includes(expected.toLowerCase())) {
      errors.push(`${route.path}: generated HTML missing expected body text "${expected}"`);
    }
  }

  const flatPath = flatHtmlPathForRoute(route.path);
  if (route.path !== "/" && !fs.existsSync(flatPath)) {
    errors.push(`${route.path}: missing flat HTML fallback at ${path.relative(process.cwd(), flatPath)}`);
  }
}

for (const route of routes) {
  const expectedCanonical = `${SITE_URL}${route.path === "/" ? "" : route.path}`;
  if (!route.title || route.title.length > 115) errors.push(`${route.path}: title missing or too long (${route.title?.length || 0})`);
  if (!route.description || route.description.length < 120 || route.description.length > 205) errors.push(`${route.path}: description length ${route.description?.length || 0}`);
  if (!route.canonical || route.canonical !== expectedCanonical) errors.push(`${route.path}: canonical mismatch (${route.canonical || "missing"})`);
  if (route.canonical) validateCanonicalHostname(route.canonical, `${route.path} route metadata`);
  if (route.path !== "/" && route.canonical === `${SITE_URL}`) errors.push(`${route.path}: deep page incorrectly canonicalizes to homepage`);
  if (/lovable\.app|id-preview--|pages\.dev/i.test(`${route.title} ${route.description} ${route.canonical}`)) errors.push(`${route.path}: route metadata contains preview/staging host text`);
  if (/noindex/i.test(`${route.title} ${route.description}`)) errors.push(`${route.path}: possible accidental noindex text in route metadata`);
  if (legacyRedirects.has(route.path)) errors.push(`${route.path}: legacy redirect URL must not be indexable or included in sitemap routes`);
  if (seenTitles.has(route.title)) errors.push(`${route.path}: duplicate title with ${seenTitles.get(route.title)}`);
  if (seenDescriptions.has(route.description)) errors.push(`${route.path}: duplicate description with ${seenDescriptions.get(route.description)}`);
  seenTitles.set(route.title, route.path);
  seenDescriptions.set(route.description, route.path);
  auditGeneratedHtml(route);
}

for (const [from, to] of legacyRedirects) {
  if (routePaths.has(from)) errors.push(`${from}: legacy redirect is incorrectly present as an SEO route`);
  if (!to.includes(":" ) && !routePaths.has(to)) errors.push(`${from}: redirect target ${to} is not an indexable SEO route`);
}

const generatedRedirects = readIfExists(redirectsPath);
if (!generatedRedirects.includes("Generated by scripts/generate-redirects.mjs")) {
  errors.push("public/_redirects must be generated from redirect-map.json and include the generated-file marker");
}
const deployedRedirects = readIfExists(distRedirectsPath);
if (fs.existsSync(distDir) && !deployedRedirects.includes("Generated by scripts/generate-redirects.mjs")) {
  errors.push("dist/_redirects must be generated from redirect-map.json before deployment");
}
for (const entry of redirectEntries) {
  if (!generatedRedirects.includes(`${entry.source}`) || !generatedRedirects.includes(`${entry.destination}`)) {
    errors.push(`${entry.source}: generated _redirects missing redirect-map entry`);
  }
  if (fs.existsSync(distDir) && (!deployedRedirects.includes(`${entry.source}`) || !deployedRedirects.includes(`${entry.destination}`))) {
    errors.push(`${entry.source}: deployed dist/_redirects missing redirect-map entry`);
  }
}

if (routePaths.has("/services")) errors.push("/services: should remain out of the indexable sitemap unless a real services page is restored");

const sitemap = readIfExists(sitemapPath);
if (sitemap) {
  for (const route of routes) {
    const loc = route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
    validateCanonicalHostname(loc, `${route.path} sitemap URL`);
    if (!sitemap.includes(`<loc>${loc}</loc>`)) errors.push(`${route.path}: sitemap missing ${loc}`);
  }
  for (const from of legacyRedirects.keys()) {
    if (sitemap.includes(`<loc>${SITE_URL}${from}</loc>`)) errors.push(`${from}: legacy redirect appears in sitemap`);
  }
}

// --- Real-404 guards -------------------------------------------------------
// Cloudflare Pages serves the SPA fallback (HTTP 200 + the homepage shell, whose
// canonical points at the apex) for any unmatched path unless BOTH of these hold:
// a top-level 404.html exists, and _redirects carries no "/*" catch-all. When the
// fallback is active every unknown URL is a soft 404 that Google files under
// "Alternate page with proper canonical tag". These checks fail the build rather
// than let that return silently.
const catchAllRegex = /^\/\*\s/m;
if (catchAllRegex.test(generatedRedirects)) {
  errors.push("public/_redirects must not contain a /* catch-all: it makes every unknown URL return HTTP 200 with the homepage shell");
}
if (fs.existsSync(distDir) && catchAllRegex.test(deployedRedirects)) {
  errors.push("dist/_redirects must not contain a /* catch-all: it makes every unknown URL return HTTP 200 with the homepage shell");
}

if (fs.existsSync(distDir)) {
  const notFoundHtml = readIfExists(path.join(distDir, "404.html"));
  if (!notFoundHtml.trim()) {
    errors.push("dist/404.html is missing or empty: without it Cloudflare Pages falls back to SPA mode and answers HTTP 200 for unknown URLs");
  } else {
    if (!/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(notFoundHtml)) {
      errors.push("dist/404.html must carry a noindex robots meta");
    }
    if (/rel=["']canonical["']/i.test(notFoundHtml)) {
      errors.push("dist/404.html must not contain a canonical link");
    }
  }
}

for (const route of getNonIndexedRoutes()) {
  if (routePaths.has(route.path)) {
    errors.push(`${route.path}: route is listed as both an indexable SEO route and a non-indexed route`);
  }
  if (sitemap && sitemap.includes(`<loc>${SITE_URL}${route.path}</loc>`)) {
    errors.push(`${route.path}: non-indexed route must not appear in the sitemap`);
  }
  if (fs.existsSync(distDir)) {
    const dirPath = htmlPathForRoute(route.path);
    const flatPath = flatHtmlPathForRoute(route.path);
    if (!fs.existsSync(dirPath)) {
      errors.push(`${route.path}: non-indexed route missing prerendered HTML at ${path.relative(process.cwd(), dirPath)}; without the SPA fallback it would be a hard 404`);
    }
    if (!fs.existsSync(flatPath)) {
      errors.push(`${route.path}: non-indexed route missing flat HTML fallback at ${path.relative(process.cwd(), flatPath)}`);
    }
  }
}
// --- end real-404 guards ---------------------------------------------------

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

if (fs.existsSync(distDir)) {
  const llmsTxtPath = path.join(distDir, "llms.txt");
  const llmsFullTxtPath = path.join(distDir, "llms-full.txt");

  if (!fs.existsSync(llmsTxtPath)) {
    console.error("llms.txt missing or below 300 words — AI visibility check failed");
    process.exit(1);
  }
  const llmsWordCount = fs.readFileSync(llmsTxtPath, "utf8").trim().split(/\s+/).length;
  if (llmsWordCount < 300) {
    console.error(`llms.txt missing or below 300 words — AI visibility check failed`);
    process.exit(1);
  }

  if (!fs.existsSync(llmsFullTxtPath)) {
    console.error("llms-full.txt missing or below 1,500 words — AI visibility check failed");
    process.exit(1);
  }
  const llmsFullWordCount = fs.readFileSync(llmsFullTxtPath, "utf8").trim().split(/\s+/).length;
  if (llmsFullWordCount < 1500) {
    console.error(`llms-full.txt missing or below 1,500 words — AI visibility check failed`);
    process.exit(1);
  }

  console.log(`llms.txt verified (${llmsWordCount} words)`);
  console.log(`llms-full.txt verified (${llmsFullWordCount} words)`);
}

const buildOutputNote = fs.existsSync(distDir) ? " Generated HTML output was audited." : " Route metadata audited; dist/ not present, so generated HTML checks were skipped.";
console.log(`SEO audit passed for ${routes.length} routes: unique titles, unique descriptions, canonicals, canonical hostname, sitemap coverage, CTA paths, real-404 setup, and crawler-ready output.${buildOutputNote}`);
