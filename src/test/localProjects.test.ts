import { describe, expect, it } from "vitest";
import { serviceAreas } from "@/data/serviceAreas";

const projectsFor = (slug: string) => serviceAreas.find((area) => area.slug === slug)?.localProjects ?? [];
const fileNames = (slug: string) => projectsFor(slug).map((project) => project.image.split("/").pop());
const sizes = (slug: string) => projectsFor(slug).map(({ width, height }) => [width, height]);

describe("local city projects", () => {
  it("adds projects only to Bellevue, Everett, Kenmore, Kirkland and Woodinville", () => {
    expect(serviceAreas.filter((area) => area.localProjects?.length).map((area) => area.slug).sort()).toEqual([
      "bellevue", "everett", "kenmore", "kirkland", "woodinville",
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
    for (const slug of ["kenmore", "kirkland", "everett", "bellevue", "woodinville"]) {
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
    expect(sizes("woodinville")).toEqual([
      [1200, 1600], [758, 605], [1200, 1600], [1200, 1600], [1200, 1600], [1200, 1376],
    ]);
  });

  it("keeps the supplied Woodinville photo order", () => {
    expect(fileNames("woodinville")).toEqual([
      "woodinville-window-trim-exterior-painting.webp",
      "woodinville-bay-window-gable-trim.webp",
      "woodinville-window-trim-siding.webp",
      "woodinville-window-trim-brick.webp",
      "woodinville-commercial-office-painting.webp",
      "woodinville-office-wall-painting.webp",
    ]);
  });

  it("serves every photo from this site, never from Lovable", () => {
    for (const slug of ["kenmore", "kirkland", "everett", "bellevue", "woodinville"]) {
      for (const project of projectsFor(slug)) {
        expect(project.image).toMatch(/^\/(?!\/)/);
        expect(project.image).not.toMatch(/lovable|__l5e/);
      }
    }
  });
});
