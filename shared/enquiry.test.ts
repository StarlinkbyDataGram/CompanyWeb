import { describe, expect, it } from "vitest";
import { buildEnquiryReference, enquirySchema } from "./enquiry";

describe("email enquiry validation", () => {
  const valid = { name: "Ada User", email: "ada@example.com", phone: "", location: "Lagos", enquiryType: "product", subject: "Starlink Standard", message: "Please confirm a suitable installation scope.", sourcePath: "/products/starlink-gen3v4", contextId: "starlink-gen3v4", website: "", startedAt: Date.now() - 5000 };
  it("accepts a bounded, contextual enquiry", () => expect(enquirySchema.safeParse(valid).success).toBe(true));
  it("rejects honeypot content and invalid source paths", () => {
    expect(enquirySchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, sourcePath: "https://other.test" }).success).toBe(false);
  });
  it("creates non-PII references", () => expect(buildEnquiryReference(new Date("2026-12-23T12:00:00Z"), 0)).toBe("DG-20261223-00000"));
});

