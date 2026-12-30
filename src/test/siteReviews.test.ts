import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { allReviews } from "@/data/reviews/all";
import { carousels, getCarousel, reviewStats } from "@/lib/siteReviews";
import { serviceAreas } from "@/data/serviceAreas";

const placed = Object.values(carousels).flat();

describe("website reviews", () => {
  it("keeps every carousel full, with no review repeated inside one", () => {
    expect(carousels.homepage).toHaveLength(5);
    for (const [list, reviews] of Object.entries(carousels)) {
      if (list !== "homepage") expect(reviews, list).toHaveLength(6);
      expect(new Set(reviews.map((r) => r.id)).size, list).toBe(reviews.length);
    }
  });

  it("gives every city page its own carousel, with reviews from that city", () => {
    for (const area of serviceAreas) expect(getCarousel(area.name), area.name).not.toBe(carousels.homepage);
    expect(carousels.Bothell.every((r) => r.town === "Bothell, WA")).toBe(true);
  });

  it("shows only rated reviews of 4 stars and up", () => {
    for (const r of [...allReviews, ...placed]) {
      expect(r.rating, r.name).toBeGreaterThanOrEqual(4);
      expect(r.rating, r.name).toBeLessThanOrEqual(5);
      expect(r.text.trim(), r.id).not.toBe("");
    }
  });

  it("links every public review to its original", () => {
    for (const r of [...allReviews, ...placed]) {
      if (r.source === "walkthrough") expect(r.url).toBeUndefined();
      else expect(r.url, r.name).toMatch(/^https:\/\//);
    }
  });

  it("lists each review once and includes every carousel review", () => {
    const ids = new Set(allReviews.map((r) => r.id));
    expect(ids.size).toBe(allReviews.length);
    for (const r of placed) expect(ids.has(r.id), r.name).toBe(true);
  });

  it("credits the drywall review to Kate O and the pricing review to Jakub K", () => {
    expect(placed.filter((r) => r.text.startsWith("We've had several drywall jobs")).map((r) => r.name)).toEqual(["Kate O", "Kate O"]);
    expect(placed.filter((r) => r.text.startsWith("If you like me are wondering")).map((r) => r.name)).toEqual(["Jakub K", "Jakub K"]);
  });

  it("states the same Google count in the files AI tools read", () => {
    for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
      const counts = fs.readFileSync(file, "utf8").match(/\d+\+(?= (?:verified )?Google reviews)/g);
      expect(counts?.length, file).toBeGreaterThan(0);
      expect(new Set(counts), file).toEqual(new Set([reviewStats.googleReviewCountLabel]));
    }
  });
});
