import { describe, expect, it } from "vitest";
import { serviceAreas } from "@/data/serviceAreas";

describe("local city projects", () => {
  const projects = serviceAreas.find((area) => area.slug === "kenmore")?.localProjects ?? [];

  it("adds projects only to Kenmore", () => {
    expect(serviceAreas.filter((area) => area.localProjects?.length).map((area) => area.slug)).toEqual(["kenmore"]);
    expect(projects).toHaveLength(7);
  });

  it("keeps the supplied photo order with only the exterior house featured", () => {
    expect(projects.map((project) => new URL(project.image).pathname.split("/").pop())).toEqual([
      "kenmore-exterior-house-painting.webp",
      "kenmore-peeling-trim-before-repair.webp",
      "kenmore-red-front-door-painting.webp",
      "kenmore-arclight-yard-sign-exterior.webp",
      "kenmore-navy-accent-wall-interior-painting.webp",
      "kenmore-stairwell-interior-painting.webp",
      "kenmore-hallway-interior-painting.webp",
    ]);
    expect(projects.filter((project) => project.featured)).toEqual([projects[0]]);
  });

  it("records intrinsic dimensions within the 1600px long-side limit", () => {
    expect(projects.map(({ width, height }) => [width, height])).toEqual([
      [1200, 1600], [1200, 1600], [1200, 1600], [1200, 1600],
      [1600, 1200], [1200, 1600], [1600, 1200],
    ]);
    for (const project of projects) {
      expect(new URL(project.image).origin).toBe("https://arclightpainting.lovable.app");
    }
  });
});