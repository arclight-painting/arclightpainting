import { describe, expect, it } from "vitest";
import policy from "@/data/legal/privacy_policy.json";

describe("privacy policy", () => {
  it("is the current master: right company name, app data section, no old name or placeholder", () => {
    expect(policy.body_md).toContain("Arclight Services Co dba Arclight Painting");
    expect(policy.body_md).toContain("## 10. Application Data (ADOS/JobTrack)");
    expect(policy.body_md).not.toMatch(/Arclight Painting LLC|\{\{/);
  });
  it("shows the same Last Updated date as its record", () => {
    const shown = new Date(`${policy.last_updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
    expect(policy.body_md).toContain(`**Last Updated:** ${shown}`);
  });
});
