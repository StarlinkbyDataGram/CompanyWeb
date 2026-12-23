import type { Product } from "./products";

export type ProductDiscoveryProfile = {
  suitability: string[];
  limitations: string[];
  compatibleProductIds: string[];
  alternativeProductIds: string[];
  relatedServiceSlugs: string[];
  faqs: { question: string; answer: string }[];
};

const profiles: Record<string, ProductDiscoveryProfile> = {
  "starlink-gen3v4": {
    suitability: ["Homes and small offices with a clear sky view", "Fixed installations where wired Ethernet and Wi-Fi 6 are useful"],
    limitations: ["Requires a suitable unobstructed mounting position", "Subscription, installation and account assistance are separate"],
    compatibleProductIds: ["starlink-pivot-mount", "starlink-gen3-45m-cable", "starlink-mesh-router"],
    alternativeProductIds: ["starlink-mini", "starlink-flat-hp"], relatedServiceSlugs: ["sales-installation", "whole-premises", "backup-power"],
    faqs: [{ question: "Is installation included?", answer: "No. The displayed catalogue amount is equipment-only; installation is surveyed and quoted separately." }],
  },
  "starlink-flat-hp": {
    suitability: ["Maritime, mobile and demanding organisational deployments", "Sites requiring the hardware characteristics shown in the technical specification"],
    limitations: ["Plan eligibility and use while moving remain subject to current Starlink terms", "Higher power demand must be included in site power planning"],
    compatibleProductIds: ["starlink-pivot-mount"], alternativeProductIds: ["starlink-gen3v4", "starlink-mini"], relatedServiceSlugs: ["enterprise-plans", "global-roaming", "backup-power"],
    faqs: [{ question: "Does DataGram sell the maritime subscription?", answer: "No. Customers pay Starlink directly; DataGram can separately assist with hardware, installation and available plan workflows." }],
  },
  "starlink-mini": {
    suitability: ["Portable and lower-power deployments", "Temporary or compact connectivity requirements"],
    limitations: ["Plan compatibility must be confirmed against current Starlink terms", "Integrated Wi-Fi may still need a separate network design for larger premises"],
    compatibleProductIds: [], alternativeProductIds: ["starlink-gen3v4", "starlink-flat-hp"], relatedServiceSlugs: ["sales-installation", "backup-power"],
    faqs: [{ question: "Can it cover a large building by itself?", answer: "Coverage depends on layout and construction. A survey may identify mesh or access points for larger sites." }],
  },
  "starlink-pivot-mount": {
    suitability: ["Compatible mounting scenarios stated in the product specification"], limitations: ["Roof material, wind exposure and dish generation must be confirmed before installation"],
    compatibleProductIds: ["starlink-gen3v4"], alternativeProductIds: [], relatedServiceSlugs: ["sales-installation"], faqs: [{ question: "Will this fit every Starlink dish?", answer: "No. DataGram confirms the hardware generation and mounting surface before supply or installation." }],
  },
  "starlink-mesh-router": {
    suitability: ["Extending compatible Starlink Wi-Fi across multi-room properties"], limitations: ["Placement and building materials affect coverage", "Compatibility must be confirmed against the installed Starlink generation"],
    compatibleProductIds: ["starlink-gen3v4"], alternativeProductIds: ["wired-long-range-wifi-mesh", "wireless-long-range-wifi-mesh"], relatedServiceSlugs: ["whole-premises"], faqs: [{ question: "How many mesh units do I need?", answer: "That depends on floor area, walls and placement. DataGram recommends an assessment rather than a fixed unit count." }],
  },
  "starlink-gen3-45m-cable": {
    suitability: ["Longer dish-to-router routes for Gen 3 installations"], limitations: ["Not compatible with Gen 2 hardware", "Cable route and weather sealing should be assessed"],
    compatibleProductIds: ["starlink-gen3v4"], alternativeProductIds: [], relatedServiceSlugs: ["sales-installation"], faqs: [{ question: "Can this cable be joined to another cable?", answer: "DataGram confirms the required route and supported cable arrangement before installation." }],
  },
  "wireless-long-range-wifi-mesh": {
    suitability: ["Coverage extension where new Ethernet cabling is impractical"], limitations: ["Wireless performance depends on interference, walls and placement", "A survey is required for dependable design"],
    compatibleProductIds: [], alternativeProductIds: ["wired-long-range-wifi-mesh", "starlink-mesh-router"], relatedServiceSlugs: ["whole-premises", "long-range"], faqs: [{ question: "Is wireless extension always the best option?", answer: "No. Wired backhaul is often more predictable; the correct approach depends on the property." }],
  },
  "wired-long-range-wifi-mesh": {
    suitability: ["Stable access-point coverage where Ethernet backhaul is available"], limitations: ["Requires a viable cable route", "Equipment placement still requires assessment"],
    compatibleProductIds: [], alternativeProductIds: ["wireless-long-range-wifi-mesh", "starlink-mesh-router"], relatedServiceSlugs: ["whole-premises", "long-range"], faqs: [{ question: "Can this work with fibre as well as Starlink?", answer: "The catalogue specification supports either source, subject to network design and configuration." }],
  },
};

export function getProductDiscovery(product: Product) {
  return profiles[product.id] ?? { suitability: [], limitations: [], compatibleProductIds: [], alternativeProductIds: [], relatedServiceSlugs: [], faqs: [] };
}

