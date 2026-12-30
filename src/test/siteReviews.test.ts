import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { allReviews } from "@/data/reviews/all";
import latest from "@/data/reviews/latest.json";
import cityOrder from "@/data/reviews/cityOrder.json";
import { serviceAreas } from "@/data/serviceAreas";
import { getCityReviews } from "@/lib/cityReviews";
import { applyChanges } from "@/lib/liveReviews";
import { carousels, formatAverage, reviewLink, reviewStats } from "@/lib/siteReviews";

const placed = Object.values(carousels).flat();
const everything = [...allReviews, ...placed];

describe("website reviews", () => {
  it("keeps the homepage and service carousels full, with no repeats", () => {
    expect(carousels.homepage).toHaveLength(5);
    for (const [list, reviews] of Object.entries(carousels)) {
      if (list !== "homepage") expect(reviews, list).toHaveLength(6);
      expect(new Set(reviews.map((r) => r.id)).size, list).toBe(reviews.length);
    }
  });

  it("puts every written review from a city on its page, hand-picked ones first", () => {
    for (const area of serviceAreas) {
      const shown = getCityReviews(area.name, allReviews);
      const picked = (cityOrder as Record<string, string[]>)[area.name];
      expect(shown.slice(0, picked.length).map((r) => r.id), area.name).toEqual(picked);
      expect(new Set(shown.map((r) => r.id)).size, area.name).toBe(shown.length);
      const fromCity = allReviews.filter((r) => r.text && r.town === `${area.name}, WA`);
      for (const r of fromCity) expect(shown, `${area.name}: ${r.name}`).toContain(r);
    }
  });

  it("includes low ratings, and leaves out the former employee's", () => {
    expect(allReviews.some((r) => r.rating <= 2)).toBe(true);
    expect(allReviews.some((r) => r.text?.startsWith("The owners of this company or amateur painters"))).toBe(false);
    for (const r of everything) expect([1, 2, 3, 4, 5], r.name).toContain(r.rating);
  });

  it("links every public review", () => {
    for (const r of everything) {
      if (r.source === "walkthrough") expect(reviewLink(r)).toBeUndefined();
      else expect(reviewLink(r), r.name).toMatch(/^https:\/\//);
    }
  });

  it("states the count and average of the list itself, never rounded up", () => {
    expect(new Set(allReviews.map((r) => r.id)).size).toBe(allReviews.length);
    expect(reviewStats.count).toBe(allReviews.length);
    expect(reviewStats.average).toBe(formatAverage(allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length));
    expect(formatAverage(4.95)).toBe("4.9");
  });

  it("adds new reviews and removes switched-off ones without a release", () => {
    const [first, second] = allReviews;
    const added = { ...first, id: "new00001", date: "2099-01-01" };
    const result = applyChanges(allReviews, { count: 0, average: 5, hidden: [second.id], reviews: [added] });
    expect(result[0]).toBe(added);
    expect(result.some((r) => r.id === second.id)).toBe(false);
    expect(result).toHaveLength(allReviews.length);
    expect(applyChanges(allReviews, null)).toBe(allReviews);
  });

  it("names services the way the website does", () => {
    const known = [
      "Cabinet Refinishing", "Carpentry", "Color Consultation", "Commercial Painting", "Drywall Repair", "Exterior Painting",
      "Interior Painting", "One-Day Painting Service", "Popcorn Ceiling Removal", "Pressure Washing", "Staining",
    ];
    for (const r of everything) for (const service of r.services ?? []) expect(known, r.name).toContain(service);
    expect(allReviews.filter((r) => r.services?.length).length).toBeGreaterThan(250);
  });

  it("uses our own pop-up with recent reviews, and no GHL review widget anywhere", () => {
    expect(latest).toHaveLength(10);
    for (const r of latest) expect(allReviews.some((full) => full.id === r.id && full.rating >= 4), r.name).toBe(true);
    for (const file of ["index.html", "src/App.tsx", "src/pages/Reviews.tsx"]) {
      expect(fs.readFileSync(file, "utf8"), file).not.toMatch(/reputationhub|lc_reviews/);
    }
  });

  it("credits the drywall review to Kate O and the pricing review to Jakub K", () => {
    expect(new Set(everything.filter((r) => r.text?.startsWith("We've had several drywall jobs")).map((r) => r.name))).toEqual(new Set(["Kate O"]));
    expect(new Set(everything.filter((r) => r.text?.startsWith("If you like me are wondering")).map((r) => r.name))).toEqual(new Set(["Jakub K"]));
  });

  it("states the same Google count in the files AI tools read", () => {
    for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
      const counts = fs.readFileSync(file, "utf8").match(/\d+\+(?= (?:verified )?Google reviews)/g);
      expect(counts?.length, file).toBeGreaterThan(0);
      expect(new Set(counts), file).toEqual(new Set([reviewStats.googleReviewCountLabel]));
    }
  });
});
