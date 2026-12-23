import { describe, expect, it } from "vitest";
import { buildWhatsAppMessage } from "./enquiry";

describe("contextual WhatsApp handoff", () => {
  it("includes product, customer requirements and source context", () => {
    const message = buildWhatsAppMessage(
      { type: "product", subject: "Starlink Mini", contextId: "starlink-mini", sourcePath: "/products/starlink-mini" },
      { name: "Ada", email: "", phone: "", location: "Abuja", message: "Portable field connectivity" },
    );
    expect(message).toContain("Regarding: Starlink Mini");
    expect(message).toContain("Reference: starlink-mini");
    expect(message).toContain("Location: Abuja");
    expect(message).toContain("Source: /products/starlink-mini");
  });
});
