export type CommercialServiceProfile = {
  primaryIntent: string;
  seoTitle: string;
  metaDescription: string;
  targetCustomers: string[];
  assessmentFactors: string[];
  phase3Tool?: "power-runtime-estimator";
};

export const commercialServiceProfiles: Record<string, CommercialServiceProfile> = {
  "whole-premises": {
    primaryIntent: "whole-building WiFi design and installation in Nigeria",
    seoTitle: "Whole-Building WiFi Design & Installation Nigeria | DataGram",
    metaDescription: "Survey-led mesh WiFi, wired access points and network design for multi-floor homes, offices, hotels and large properties in confirmed DataGram service areas.",
    targetCustomers: ["Multi-floor homes and compounds", "Offices, hotels and commercial buildings", "Properties with dead zones or unreliable roaming"],
    assessmentFactors: ["Floor plan and construction materials", "Current internet source and router location", "User density, outdoor zones and cable routes"],
  },
  "long-range": {
    primaryIntent: "point-to-point wireless networking between buildings in Nigeria",
    seoTitle: "Point-to-Point & Long-Range Wireless Links Nigeria | DataGram",
    metaDescription: "Preliminary feasibility assessment and professional installation for wireless links between separate buildings, subject to line of sight, interference and site conditions.",
    targetCustomers: ["Compounds with separate buildings", "Gatehouses, warehouses and remote offices", "Industrial and hospitality sites needing inter-building links"],
    assessmentFactors: ["Coordinates, distance and line of sight", "Fresnel clearance, mounting height and interference", "Power, surge protection and required capacity"],
  },
  "enterprise-plans": {
    primaryIntent: "enterprise and multi-site connectivity planning in Nigeria",
    seoTitle: "Enterprise & Multi-Site Connectivity Planning Nigeria | DataGram",
    metaDescription: "Professional connectivity assessment for offices, hotels, industrial facilities, branch locations and remote operations, including redundancy and network design.",
    targetCustomers: ["Offices and commercial buildings", "Hotels, industrial facilities and remote operations", "Organisations with multiple business locations"],
    assessmentFactors: ["Applications, users and uptime priorities", "Primary/failover circuits and available power", "Security segmentation, handover and support scope"],
  },
  "backup-power": {
    primaryIntent: "backup power planning for Starlink and network equipment in Nigeria",
    seoTitle: "Starlink & Network Backup Power Planning Nigeria | DataGram",
    metaDescription: "Plan batteries, UPS and inverter support for Starlink and networking equipment using measured loads, outage duration and practical charging constraints.",
    targetCustomers: ["Homes affected by grid interruptions", "Businesses protecting routers, switches and access points", "Remote sites planning battery or inverter support"],
    assessmentFactors: ["Measured equipment load and startup behaviour", "Required runtime and typical outage pattern", "Battery chemistry, inverter capacity and recharge window"],
    phase3Tool: "power-runtime-estimator",
  },
};

