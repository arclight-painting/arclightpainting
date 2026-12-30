import fs from "node:fs";
import path from "node:path";

// Turns an export of the reviews table into the JSON files the website reads.
// The table (public.site_reviews on the spine) is the master. Never edit
// src/data/reviews/*.json by hand: change the table, export it, run this, open a pull request.
//
// Export query (save the rows as JSON):
//   select e.*, s.reviewed_on from v_site_reviews_export e join site_reviews s using (id) order by e.id
//
// Usage: node scripts/build-reviews-data.mjs <export.json> <google average> <google review count>

const [exportPath, average, count] = process.argv.slice(2);
if (!exportPath || !Number(average) || !Number(count)) {
  throw new Error("Usage: node scripts/build-reviews-data.mjs <export.json> <google average> <google review count>");
}

const parsed = JSON.parse(fs.readFileSync(exportPath, "utf8"));
const rows = Array.isArray(parsed) ? parsed : parsed.rows;
const outDir = path.join(process.cwd(), "src", "data", "reviews");
fs.mkdirSync(outDir, { recursive: true });

const toReview = (row, text) => ({
  id: row.id.slice(0, 8),
  name: row.display_name,
  ...(row.town ? { town: row.town } : {}),
  rating: row.rating,
  source: row.source === "historical_self_collected" ? "walkthrough" : row.source,
  ...(row.source_url ? { url: row.source_url } : {}),
  ...(row.reviewed_on ? { date: row.reviewed_on } : {}),
  text,
});
const write = (name, value) => fs.writeFileSync(path.join(outDir, name), value);
// One review per line keeps pull request diffs readable.
const lines = (list) => `[\n${list.map((item) => JSON.stringify(item)).join(",\n")}\n]\n`;

const lists = {};
for (const row of rows) {
  for (const [list, position] of Object.entries(row.list_order || {})) {
    (lists[list] ||= []).push({ position, review: toReview(row, row.excerpt_by_list?.[list] ?? row.body_published) });
  }
}
const carouselEntries = Object.keys(lists).sort().map((list) => {
  const items = lists[list].sort((a, b) => a.position - b.position);
  if (new Set(items.map((item) => item.position)).size !== items.length) throw new Error(`${list}: two reviews share a position`);
  return `${JSON.stringify(list)}: ${lines(items.map((item) => item.review)).trim()}`;
});
write("carousels.json", `{\n${carouselEntries.join(",\n")}\n}\n`);

// Newest first; reviews without a date (walkthrough forms) come last, in a stable order.
const all = rows
  .map((row) => toReview(row, row.body_published))
  .sort((a, b) => (b.date || "").localeCompare(a.date || "") || a.id.localeCompare(b.id));
const parts = [[]];
let size = 0;
for (const review of all) {
  const bytes = Buffer.byteLength(JSON.stringify(review)) + 2;
  if (size + bytes > 55000) {
    parts.push([]);
    size = 0;
  }
  parts.at(-1).push(review);
  size += bytes;
}
parts.forEach((part, i) => write(`all-${i + 1}.json`, lines(part)));

write("stats.json", `${JSON.stringify({
  googleRating: Number(average).toFixed(1),
  googleReviewCount: Number(count),
  googleReviewCountLabel: `${Math.floor(Number(count) / 10) * 10}+`,
}, null, 2)}\n`);

console.log(`${rows.length} reviews, ${carouselEntries.length} carousels, ${parts.length} parts.`);
