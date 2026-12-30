import fs from "node:fs";
import path from "node:path";

// Refreshes the reviews saved in the site from the reviews table (public.site_reviews on the spine).
// The page also reads changes live, so this only keeps the saved copy current. Never edit
// src/data/reviews/*.json by hand: change the table, run this, open a pull request.
//
//   node scripts/build-reviews-data.mjs                   refresh the full list, count and average
//   node scripts/build-reviews-data.mjs --placements <f>  also rebuild the curated carousel order from an export:
//       select e.*, s.reviewed_on from v_site_reviews_export e join site_reviews s using (id) order by e.id
//   node scripts/build-reviews-data.mjs --google 4.9 200  also set the Google rating and count

// The address and public key live in one place: the file the browser uses.
const client = fs.readFileSync(path.join(process.cwd(), "src", "lib", "liveReviews.ts"), "utf8");
const [, ENDPOINT] = client.match(/ENDPOINT = "([^"]+)"/);
const [, apikey] = client.match(/API_KEY = "([^"]+)"/);

const args = process.argv.slice(2);
const after = (flag, n) => (args.includes(flag) ? args.slice(args.indexOf(flag) + 1, args.indexOf(flag) + 1 + n) : null);
const dir = path.join(process.cwd(), "src", "data", "reviews");
const write = (name, value) => fs.writeFileSync(path.join(dir, name), value);
// One review per line keeps pull request diffs readable.
const lines = (list) => `[\n${list.map((item) => JSON.stringify(item)).join(",\n")}\n]\n`;

const response = await fetch(ENDPOINT, { method: "POST", headers: { apikey, "Content-Type": "application/json" }, body: "{}" });
if (!response.ok) throw new Error(`Reviews table not readable: ${response.status} ${await response.text()}`);
const live = await response.json();
if (!live.reviews?.length || live.reviews.length !== live.count) throw new Error("Reviews table returned an incomplete list");

const order = ["id", "name", "town", "rating", "source", "url", "date", "services", "text"];
const tidy = (review) => Object.fromEntries(order.filter((key) => review[key] != null).map((key) => [key, review[key]]));
const parts = Array.from({ length: 6 }, () => []);
live.reviews.forEach((review, i) => parts[Math.floor((i * parts.length) / live.reviews.length)].push(tidy(review)));
parts.forEach((part, i) => write(`all-${i + 1}.json`, lines(part)));

// The newest written reviews of 4 stars and up, for the small review pop-up on every page.
write("latest.json", lines(live.reviews.filter((review) => review.date && review.text && review.rating >= 4).slice(0, 10)
  .map(({ id, name, town, rating, source, date }) => ({ id, name, town, rating, source, date }))));

const placements = after("--placements", 1);
if (placements) {
  const parsed = JSON.parse(fs.readFileSync(placements[0], "utf8"));
  const rows = Array.isArray(parsed) ? parsed : parsed.rows;
  const byId = new Map(live.reviews.map((review) => [review.id, tidy(review)]));
  const lists = {};
  for (const row of rows) {
    for (const [list, position] of Object.entries(row.list_order || {})) {
      const review = byId.get(row.id.slice(0, 8));
      if (!review) throw new Error(`${list}: ${row.display_name} is placed but not on the website`);
      const city = (row.city_tags || []).includes(list);
      (lists[list] ||= { city, items: [] }).items.push({ position, review: { ...review, text: row.excerpt_by_list?.[list] ?? row.body_published } });
    }
  }
  const sorted = (list) => lists[list].items.sort((a, b) => a.position - b.position).map((item) => item.review);
  const names = Object.keys(lists).sort();
  const carousels = names.filter((list) => !lists[list].city);
  write("carousels.json", `{\n${carousels.map((list) => `${JSON.stringify(list)}: ${lines(sorted(list)).trim()}`).join(",\n")}\n}\n`);
  const cities = names.filter((list) => lists[list].city);
  write("cityOrder.json", `{\n${cities.map((list) => `  ${JSON.stringify(list)}: ${JSON.stringify(sorted(list).map((review) => review.id))}`).join(",\n")}\n}\n`);
}

const statsPath = path.join(dir, "stats.json");
const google = after("--google", 2);
const previous = fs.existsSync(statsPath) ? JSON.parse(fs.readFileSync(statsPath, "utf8")) : {};
const plus = (count) => `${Math.floor(count / 10) * 10}+`;
write("stats.json", `${JSON.stringify({
  asOf: live.as_of,
  count: live.count,
  countLabel: plus(live.count),
  // Rounded down, so 4.95 never reads as 5.0.
  average: (Math.floor(live.average * 10) / 10).toFixed(1),
  googleRating: google ? Number(google[0]).toFixed(1) : previous.googleRating,
  googleReviewCount: google ? Number(google[1]) : previous.googleReviewCount,
  googleReviewCountLabel: google ? plus(Number(google[1])) : previous.googleReviewCountLabel,
}, null, 2)}\n`);

console.log(`${live.count} reviews saved, average ${live.average}.`);
