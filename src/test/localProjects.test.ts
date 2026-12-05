import { describe, expect, it } from "vitest";
import { serviceAreas } from "@/data/serviceAreas";

const projectsFor = (slug: string) => serviceAreas.find((area) => area.slug === slug)?.localProjects ?? [];
const fileNames = (slug: string) => projectsFor(slug).map((project) => new URL(project.image).pathname.split("/").pop());
const sizes = (slug: string) => projectsFor(slug).map(({ width, height }) => [width, height]);

describe("local city projects", () => {
  it("adds projects only to Bellevue, Everett, Kenmore and Kirkland", () => {
    expect(serviceAreas.filter((area) => area.localProjects?.length).map((area) => area.slug).sort()).toEqual([
      "bellevue", "everett", "kenmore", "kirkland",
    ]);
  });

  it("keeps the supplied Kenmore photo order", () => {
    expect(fileNames("kenmore")).toEqual([
      "kenmore-exterior-house-painting.webp",
      "kenmore-peeling-trim-before-repair.webp",
      "kenmore-red-front-door-painting.webp",
      "kenmore-arclight-yard-sign-exterior.webp",
      "kenmore-navy-accent-wall-interior-painting.webp",
      "kenmore-stairwell-interior-painting.webp",
      "kenmore-hallway-interior-painting.webp",
    ]);
  });

  it("keeps the supplied Kirkland photo order", () => {
    expect(fileNames("kirkland")).toEqual([
      "kirkland-deck-stairs-railing-painting.webp",
      "kirkland-white-deck-railings-painting.webp",
      "kirkland-finished-deck-painting.webp",
      "kirkland-deck-railings-from-below.webp",
    ]);
  });

  it("keeps the supplied Bellevue photo order", () => {
    expect(fileNames("bellevue")).toEqual([
      "bellevue-patio-cover-painting.webp",
      "bellevue-covered-patio-yard.webp",
      "bellevue-patio-cover-in-progress.webp",
    ]);
  });

  it("keeps the supplied Everett photo order", () => {
    expect(fileNames("everett")).toEqual([
      "everett-arclight-yard-sign-home.webp",
      "everett-red-deck-staining.webp",
      "everett-stained-deck-full.webp",
      "everett-stained-deck-railing.webp",
      "everett-bathroom-vanity-painting.webp",
      "everett-bathroom-painting.webp",
    ]);
  });

  it("features only the first photo of each city", () => {
    for (const slug of ["kenmore", "kirkland", "everett", "bellevue"]) {
      const projects = projectsFor(slug);
      expect(projects.filter((project) => project.featured)).toEqual([projects[0]]);
    }
  });

  it("records intrinsic dimensions within the 1600px long-side limit", () => {
    expect(sizes("kenmore")).toEqual([
      [1200, 1600], [1200, 1600], [1200, 1600], [1200, 1600],
      [1600, 1200], [1200, 1600], [1600, 1200],
    ]);
    expect(sizes("kirkland")).toEqual([[1200, 1600], [1200, 1600], [1200, 1600], [1600, 1200]]);
    expect(sizes("everett")).toEqual(Array(6).fill([1200, 1600]));
    expect(sizes("bellevue")).toEqual(Array(3).fill([1200, 1600]));
  });

  it("serves every photo from the published asset origin", () => {
    for (const slug of ["kenmore", "kirkland", "everett", "bellevue"]) {
      for (const project of projectsFor(slug)) {
        expect(new URL(project.image).origin).toBe("https://arclightpainting.lovable.app");
      }
    }
  });
});
