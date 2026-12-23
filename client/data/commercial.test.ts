import { describe, expect, it } from "vitest";
import { COMMERCIAL_RULES, createProductCommercialProfile } from "./commercial";

describe("commercial data foundation", () => {
  it("keeps equipment, installation and subscriptions commercially separate", () => {
    const profile = createProductCommercialProfile("starlink-gen3v4", "N750,000");

    expect(profile.price.kind).toBe("equipment-only");
    expect(profile.installation.chargedSeparately).toBe(true);
    expect(profile.subscription).toEqual({
      included: false,
      soldByDataGram: false,
      billedBy: "Starlink",
    });
    expect(COMMERCIAL_RULES.vatApplies).toBe(true);
  });

  it("does not claim that an unconfirmed catalogue price or availability is verified", () => {
    const profile = createProductCommercialProfile("starlink-mini", "N450,000");

    expect(profile.price.verifiedOn).toBeNull();
    expect(profile.price.verificationStatus).toBe("business-confirmation-required");
    expect(profile.availability.status).toBe("confirm-before-payment");
  });
});
