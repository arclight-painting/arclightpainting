import { describe, expect, it } from "vitest";
import { customerReferralSchema } from "./customerReferralForm";

const valid = { referrer_name: "Alex Example", referrer_email: "alex@example.com", referrer_phone: "(425) 555-0100", project_details: "Interior walls need painting." };

describe("customer referral form", () => {
  it("accepts a referral without a project type", () => expect(customerReferralSchema.safeParse(valid).success).toBe(true));
  it.each(["referrer_name", "referrer_email", "referrer_phone", "project_details"])("requires %s", field => expect(customerReferralSchema.safeParse({ ...valid, [field]: "" }).success).toBe(false));
  it("no longer accepts a project type field", () => expect(customerReferralSchema.safeParse({ ...valid, project_service: "Interior Painting" }).success).toBe(false));
});
