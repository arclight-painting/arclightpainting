import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blogPosts";
import { serviceAreas } from "@/data/serviceAreas";
import { getSeoRoutes } from "../../scripts/seo-routes.mjs";

describe("city pages search metadata", () => {
  const routes = new Map<string, any>(getSeoRoutes().map((r: any) => [r.path, r]));
  const cities = serviceAreas.filter((a) => a.slug !== "bothell");

  it("bakes the same title and description the page renders for all 12 cities", () => {
    expect(cities).toHaveLength(12);
    for (const area of cities) {
      const route = routes.get(`/${area.slug}`);
      expect(route, area.slug).toBeDefined();
      expect(route.title, area.slug).toBe(`House Painters in ${area.name}, WA | Arclight Painting`);
      expect(route.description, area.slug).toBe(area.metaDescription);
      expect(area.heroDescription.toLowerCase(), area.slug).toContain(`house painters in ${area.name}, WA`.toLowerCase());
    }
  });

  it("uses the approved homepage title", () => {
    expect(routes.get("/").title).toBe("House Painters in Bothell, WA | 4.9★ Rated | Arclight Painting");
  });
});

describe("city painting guides", () => {
  it("links only to published posts, and each city post links back to its city page", () => {
    for (const area of serviceAreas) {
      for (const slug of area.localGuides ?? []) {
        const post = blogPosts.find((p) => p.slug === slug);
        expect(post?.content, slug).toBeTruthy();
        expect(post?.hidden, slug).toBeFalsy();
        if (area.slug !== "bothell") {
          expect(post!.content!.trimEnd().endsWith(
            `Planning a project in ${area.name}? See our [${area.name} house painting services](/${area.slug}).`,
          ), slug).toBe(true);
        }
      }
    }
  });

  it("has no guides for Cottage Lake, Clearview or Union Hill-Novelty Hill", () => {
    for (const slug of ["cottage-lake", "clearview", "union-hill-novelty-hill"]) {
      expect(serviceAreas.find((a) => a.slug === slug)?.localGuides ?? []).toHaveLength(0);
    }
  });
});
