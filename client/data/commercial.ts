export type VerificationStatus = "verified" | "business-confirmation-required" | "unavailable";

export type CommercialPrice = {
  display: string;
  currency: "NGN";
  kind: "equipment-only";
  vatTreatment: "vat-applies-treatment-confirmed-in-quotation";
  verifiedOn: string | null;
  verificationStatus: VerificationStatus;
  sourceLabel: string;
  sourceUrl: string | null;
};

export type ProductCommercialProfile = {
  category: "starlink-kit" | "starlink-accessory" | "networking-equipment";
  recommendedUseCases: string[];
  compatibleAccessories: string[];
  price: CommercialPrice;
  availability: {
    status: "confirm-before-payment";
    verificationStatus: "business-confirmation-required";
  };
  installation: {
    chargedSeparately: true;
    pricing: "quotation-after-scope";
  };
  subscription: {
    included: false;
    soldByDataGram: false;
    billedBy: "Starlink";
  };
};

export const COMMERCIAL_RULES = {
  currency: "NGN" as const,
  vatApplies: true,
  vatDisplayNote: "VAT applies; treatment is confirmed in the written quotation.",
  equipmentPriceNote: "Equipment only. Confirm current price and availability before payment.",
  installationNote: "Installation and account or plan assistance are scoped and charged separately.",
  subscriptionNote: "Starlink subscriptions are not sold by DataGram and are paid directly to Starlink.",
  maritimePlanNote:
    "DataGram can assist with available maritime plan options, including applicable Ocean Mode and Global Priority arrangements, subject to current Starlink availability and terms.",
} as const;

const KIT_IDS = new Set(["starlink-gen3v4", "starlink-flat-hp", "starlink-mini"]);
const NETWORK_IDS = new Set(["wireless-long-range-wifi-mesh", "wired-long-range-wifi-mesh"]);

export function createProductCommercialProfile(id: string, displayPrice: string): ProductCommercialProfile {
  const category = KIT_IDS.has(id)
    ? "starlink-kit"
    : NETWORK_IDS.has(id)
      ? "networking-equipment"
      : "starlink-accessory";

  return {
    category,
    recommendedUseCases:
      category === "starlink-kit"
        ? ["Connectivity deployments matched to the hardware specification and current Starlink terms"]
        : category === "networking-equipment"
          ? ["Extending an existing internet connection after a site assessment"]
          : ["Compatible installations confirmed against the customer hardware generation"],
    compatibleAccessories: [],
    price: {
      display: displayPrice,
      currency: "NGN",
      kind: "equipment-only",
      vatTreatment: "vat-applies-treatment-confirmed-in-quotation",
      verifiedOn: null,
      verificationStatus: "business-confirmation-required",
      sourceLabel: "Existing DataGram public catalogue",
      sourceUrl: null,
    },
    availability: {
      status: "confirm-before-payment",
      verificationStatus: "business-confirmation-required",
    },
    installation: {
      chargedSeparately: true,
      pricing: "quotation-after-scope",
    },
    subscription: {
      included: false,
      soldByDataGram: false,
      billedBy: "Starlink",
    },
  };
}
