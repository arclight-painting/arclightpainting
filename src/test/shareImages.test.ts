import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blogPosts";
import { DEFAULT_OG_IMAGE, getSeoRoutes, SITE_URL } from "../../scripts/seo-routes.mjs";

const absolute = (image: string) => (image.startsWith("http") ? image : `${SITE_URL}${image}`);
const withBrand = (title: string) => (title.includes("Arclight") ? title : `${title} | Arclight Painting`);

describe("share images baked at build time", () => {
  const baked = new Map<string, any>(getSeoRoutes({ includeHidden: true }).map((r: any) => [r.path, r]));
  const posts = blogPosts.filter((p) => p.content);

  it("uses the 2026 default share image", () => {
    expect(DEFAULT_OG_IMAGE).toBe("https://arclightpainting.com/og-image-2026.jpg");
    expect(baked.get("/").image).toBe(DEFAULT_OG_IMAGE);
  });

  it("gives every blog article its own banner and search title", () => {
    for (const post of posts) {
      const route = baked.get(`/${post.slug}`);
      expect(route, post.slug).toBeDefined();
      expect(route.image, post.slug).toBe(absolute(post.image));
      expect(route.type, post.slug).toBe("article");
      expect(route.title, post.slug).toBe(withBrand(post.seoTitle || post.title));
    }
  });

  it("keeps hidden posts out of the sitemap route list", () => {
    const listed = new Set(getSeoRoutes().map((r: any) => r.path));
    const hidden = posts.filter((p) => p.hidden);
    expect(hidden.length).toBeGreaterThan(0);
    for (const post of hidden) expect(listed.has(`/${post.slug}`), post.slug).toBe(false);
  });
});
