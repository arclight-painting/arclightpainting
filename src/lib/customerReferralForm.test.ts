import { describe, expect, it } from "vitest";
import { customerReferralSchema, referralServices } from "./customerReferralForm";

const valid = { referrer_name: "Alex Example", referrer_email: "alex@example.com", referrer_phone: "(425) 555-0100", project_service: "Interior Painting", project_details: "Interior walls need painting." };

describe("customer referral validation", () => {
  it("offers exactly the nine services in the Services menu", () => {
    expect(referralServices).toEqual(["Interior Painting", "Exterior Painting", "Cabinet Refinishing", "Drywall Repair", "Popcorn Ceiling Removal", "Pressure Washing", "Commercial Painting", "One Day Painting", "Color Consultation"]);
  });
  it.each(referralServices)("accepts %s", service => expect(customerReferralSchema.safeParse({ ...valid, project_service: service }).success).toBe(true));
  it.each(["referrer_name", "referrer_email", "referrer_phone", "project_service", "project_details"])("requires %s", field => expect(customerReferralSchema.safeParse({ ...valid, [field]: "" }).success).toBe(false));
  it("rejects an unlisted service", () => expect(customerReferralSchema.safeParse({ ...valid, project_service: "Roofing" }).success).toBe(false));
  it("rejects an invalid email", () => expect(customerReferralSchema.safeParse({ ...valid, referrer_email: "not-an-email" }).success).toBe(false));
  it("rejects a short phone", () => expect(customerReferralSchema.safeParse({ ...valid, referrer_phone: "123" }).success).toBe(false));
  it("rejects oversized project details", () => expect(customerReferralSchema.safeParse({ ...valid, project_details: "x".repeat(5001) }).success).toBe(false));
  it("rejects a filled spam trap", () => expect(customerReferralSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false));
});