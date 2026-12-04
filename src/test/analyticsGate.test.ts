import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const html = fs.readFileSync(path.resolve(__dirname, "../../index.html"), "utf8");
const snippet = html.match(/<script>\s*(window\.dataLayer[\s\S]*?)<\/script>/)?.[1] ?? "";

const run = (href: string) => {
  const fakeWindow: any = { location: new URL(href) };
  new Function("window", snippet)(fakeWindow);
  const calls = fakeWindow.dataLayer.map((args: IArguments) => Array.from(args));
  return { fakeWindow, configs: calls.filter((c: unknown[]) => c[0] === "config") };
};

describe("Google Analytics gate in index.html", () => {
  it("sends the GA4 config only on arclightpainting.com", () => {
    expect(run("https://arclightpainting.com/schedule").configs).toEqual([["config", "G-B983SXFQQT"]]);
  });

  it("stays silent on preview, Lovable-hosted and www hosts, and when forceHideBadge is in the URL", () => {
    for (const href of [
      "https://arclightpainting.lovable.app/",
      "https://id-preview--234bfa9b-e567-42e4-b3cb-36f1d8f0ee75.lovable.app/",
      "http://localhost:8080/",
      "https://arclightpainting.com/?forceHideBadge=true",
    ]) {
      const { fakeWindow, configs } = run(href);
      expect(configs, href).toEqual([]);
      expect(typeof fakeWindow.gtag, href).toBe("function");
      expect(() => fakeWindow.gtag("event", "phone_click", {}), href).not.toThrow();
    }
  });
});
