import fs from "node:fs";
import path from "node:path";

export const SITE_URL = "https://arclightpainting.com";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image-2026.jpg`;

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

// Written by scripts/build-reviews-data.mjs, so the rating and count are stated in one place.
const reviewStats = JSON.parse(read("src/data/reviews/stats.json"));

const withBrand = (title) => (title.includes("Arclight") ? title : `${title} | Arclight Painting`);

const coreRoutes = [
  {
    path: "/",
    title: `House Painters in Bothell, WA | ${reviewStats.googleRating}★ Rated | Arclight Painting`,
    description: `Veteran-owned house painters in Bothell, WA. ${reviewStats.googleRating}★ from ${reviewStats.googleReviewCountLabel} Google reviews. Interior, exterior and cabinet painting with a clear, itemized TrueQuote™.`,
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    path: "/about",
    title: "About Us - Meet the Arclight Painting Team | Bothell, WA",
    description: "Meet the team behind Bothell's most trusted painting company. Veteran-owned with 25+ years of experience, every Arclight painter is trained, background-checked, and committed to quality.",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/pricing",
    title: "House Painting Cost in Bothell | Transparent TrueQuote™ Pricing | Arclight Painting",
    description: "How much does house painting cost in Bothell, WA? Get a free, itemized TrueQuote™ online, or schedule a virtual or in-person estimate with Arclight Painting.",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/reviews",
    title: `Exceptional Results - ${reviewStats.average}★ from ${reviewStats.countLabel} Reviews | Arclight Painting Bothell, WA`,
    description: `Read ${reviewStats.countLabel} reviews (${reviewStats.average}★) from Arclight Painting customers on Google, Yelp, Facebook and more, in Bothell, Kenmore, Kirkland and across the Eastside.`,
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/schedule",
    title: "Get a Free Painting Estimate | Schedule Now | Arclight Painting",
    description: "Schedule your free painting estimate with Arclight Painting in Bothell, WA. Fast quotes, no obligation. Call (425) 757-1199 or book online.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/blog",
    title: "Painting Tips and Insights Blog | Arclight Painting Bothell, WA",
    description: "Expert painting tips, color inspiration, and home improvement insights from Arclight Painting — the #1-rated painting company in Bothell, WA.",
    priority: "0.7",
    changefreq: "weekly",
  },
  {
    path: "/trade-alliance",
    title: "Trade Alliance | Trusted Home Service Pros | Arclight Painting",
    description: "Need a roofer, electrician or contractor you can trust? Get matched with a vetted Arclight Trade Alliance partner near Bothell and save 5%.",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/referral-program",
    title: "Referral Program | Refer a Friend | Arclight Painting",
    description: "Refer a friend, family member or neighbor to Arclight Painting. When they get a quote from us, we send you a special thank-you gift. Anyone can refer.",
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/realtor-referral",
    title: "Realtor Referral Program | Arclight Painting",
    description: "Real estate agents: refer your buyers, sellers and landlords to Arclight Painting and give them a FREE Painter-For-A-Day. Submit a referral in under 2 minutes.",
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/mission",
    title: "Our Mission - Real Purpose | Arclight Painting",
    description: "At Arclight Painting, service comes first. Learn about our purpose-driven mission, FreshStart™ Touch-Up Plan, and 100% Satisfaction Guarantee.",
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    path: "/join-our-team",
    title: "Join Our Team | Arclight Painting Careers in Bothell, WA",
    description: "Join the #1-rated residential painting company in Bothell, WA. We're looking for dedicated painters who share our values of quality craftsmanship and exceptional service.",
    priority: "0.5",
    changefreq: "monthly",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Arclight Painting",
    description: "Read Arclight Painting's privacy policy to understand how we collect, use, disclose, and protect personal information when you contact us or use our website.",
    priority: "0.3",
    changefreq: "yearly",
  },
  {
    path: "/terms",
    title: "Terms & Conditions | Arclight Painting",
    description: "Terms & Conditions for JobTrack, the ADOS/JobTrack application operated by Arclight Services Co. (dba Arclight Painting) for scheduling, job tracking, quoting, invoicing and payments.",
    priority: "0.3",
    changefreq: "yearly",
  },
  {
    path: "/services/color-consultation",
    title: "ColorConfidence™ Color Consultation in Bothell | Arclight Painting",
    description: "Eliminate color regret with Arclight's ColorConfidence™ Consultation in Bothell. Virtual colorist sessions, visual mockups, custom matching, and on-site test patches. Choose boldly. Paint beautifully.",
    priority: "0.7",
    changefreq: "monthly",
  },
];

const serviceRoutes = [
  ["interior-painting", "Interior House Painting in Bothell | Arclight Painting", "Professional interior house painting in Bothell. Meticulous prep, premium paints, flawless finishes, and a 100% Satisfaction Guarantee. Get a free TrueQuote™."],
  ["exterior-painting", "Exterior House Painting in Bothell | Arclight Painting", "Professional exterior house painting in Bothell. Weather-tough prep, premium paints, lasting protection, and a 100% Satisfaction Guarantee. Get a free TrueQuote™."],
  ["cabinet-refinishing", "Cabinet Refinishing in Bothell | Arclight Painting", "Professional cabinet refinishing in Bothell. Factory-smooth finishes, meticulous prep, and a 100% Satisfaction Guarantee. Get a free TrueQuote™."],
  ["drywall-repairs", "Drywall Repair in Bothell | Arclight Painting", "Expert drywall repair in Bothell. Seamless patches, texture matching, and paint-ready finishes. Backed by a 100% Satisfaction Guarantee. Get a free TrueQuote™."],
  ["pressure-washing", "Pressure Washing in Bothell | Arclight Painting", "Professional pressure washing in Bothell. Safe, effective cleaning for siding, driveways, decks, and more. Get a free TrueQuote™."],
  ["commercial-painting", "Commercial Painting in Bothell | Arclight Painting", "Professional commercial painting in Bothell. Flexible scheduling, durable finishes, minimal disruption, and a 100% Satisfaction Guarantee. Get a free TrueQuote™."],
  ["painter-for-a-day", "One-Day Painting Service in Bothell | Arclight Painting", "Book a skilled, background-checked painter for a full day in Bothell. Touch-ups, accent walls, trim, and more — no estimate needed. Just $789 for new customers."],
  ["popcorn-ceiling-removal", "Popcorn Ceiling Removal in Bothell | Arclight Painting", "Professional popcorn ceiling removal in Bothell. Full removal, skim coating, and painting for smooth, modern ceilings. Get a free TrueQuote™."],
].map(([slug, title, description]) => ({
  path: `/services/${slug}`,
  title,
  description,
  priority: slug === "painter-for-a-day" || slug === "color-consultation" ? "0.7" : "0.8",
  changefreq: "monthly",
}));

function parseServiceAreas() {
  const text = read("src/data/serviceAreas.ts");
  const routes = [];
  const regex = /\{\s*name:\s*"([^"]+)",\s*slug:\s*"([^"]+)",[\s\S]*?metaDescription:\s*\n?\s*"([^"]+)"/g;
  for (const match of text.matchAll(regex)) {
    const [, name, slug, description] = match;
    if (slug === "bothell") continue;
    routes.push({
      path: `/${slug}`,
      title: `House Painters in ${name}, WA | Arclight Painting`,
      description,
      priority: "0.7",
      changefreq: "monthly",
    });
  }
  return routes;
}

function parseBlogPosts() {
  const text = read("src/data/blogPosts.ts");
  const routes = [];
  const regex = /\{\s*slug:\s*"([^"]+)",\s*title:\s*"([^"]+)",(?:\s*seoTitle:\s*"([^"]+)",)?\s*excerpt:\s*"([^"]+)",\s*image:\s*"([^"]+)",\s*date:\s*"([^"]+)",((?:\s*[A-Za-z]+:\s*(?:"[^"]*"|true|false),)*)\s*content:/g;
  for (const match of text.matchAll(regex)) {
    const [, slug, title, seoTitle, description, image, date, extraFields] = match;
    routes.push({
      path: `/${slug}`,
      // Same title the article page shows: the shorter search title when the post has one.
      title: withBrand(seoTitle || title),
      description,
      image,
      lastmod: date,
      priority: "0.6",
      changefreq: "monthly",
      type: "article",
      // Hidden posts stay out of the sitemap and listings; they are only baked so shared links show their own image.
      hidden: /hidden:\s*true/.test(extraFields),
    });
  }
  return routes;
}

export function getSeoRoutes({ includeHidden = false } = {}) {
  return [...coreRoutes, ...serviceRoutes, ...parseServiceAreas(), ...parseBlogPosts()]
    .filter((route) => includeHidden || !route.hidden)
    .map((route) => ({
    ...route,
    title: withBrand(route.title),
    canonical: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    image: route.image?.startsWith("http") ? route.image : route.image ? `${SITE_URL}${route.image}` : DEFAULT_OG_IMAGE,
  }));
}

// Routes that are REAL pages in src/App.tsx and must be prerendered as real files,
// but that are deliberately NOT indexable: they stay out of the sitemap and out of
// the strict SEO audit in scripts/audit-seo.mjs.
//
// Why this list has to exist: Cloudflare Pages serves the SPA fallback (HTTP 200 +
// the homepage shell) for any path with no matching file. Removing that fallback is
// what gives unknown URLs a real 404 — but it also means any route without a
// prerendered file becomes a hard 404. Every route here is prerendered by
// scripts/prerender-extras.mjs so that cannot happen.
//
// Title and description are copied from the SEOHead each page already renders.
const nonIndexedRoutes = [
  {
    path: "/eula",
    title: "End User License Agreement (EULA) | Arclight Painting",
    description: "End User License Agreement for ADOS (Arclight Operating System), the internal application used by Arclight Painting for bookkeeping and QuickBooks Online integration.",
  },
];

export function getNonIndexedRoutes() {
  return nonIndexedRoutes.map((route) => ({
    ...route,
    title: withBrand(route.title),
    canonical: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    image: route.image?.startsWith("http") ? route.image : route.image ? `${SITE_URL}${route.image}` : DEFAULT_OG_IMAGE,
  }));
}
