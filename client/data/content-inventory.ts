import { blogIndex, type BlogIndexEntry } from "@/data/blog/blog-index";

export type SearchIntent = "informational" | "problem-solving" | "commercial-investigation" | "transactional";
export type ContentTopic = "setup" | "troubleshooting" | "equipment" | "pricing" | "residential" | "enterprise" | "maritime" | "wifi" | "long-range" | "power" | "installation" | "location";
export type ConversionResource = { label: string; href: string; kind: "tool" | "service" | "product" | "guide" };
export type ContentClassification = {
  primaryTopic: ContentTopic;
  audience: "residential" | "business" | "maritime" | "technical" | "general";
  intent: SearchIntent;
  commercialImportance: "high" | "medium" | "supporting";
  action: "retain" | "improve" | "review";
  governance: "current" | "review-time-sensitive";
  resources: ConversionResource[];
  overlapGroup?: string;
};

const includesAny = (value: string, words: string[]) => words.some((word) => value.includes(word));

export function classifyArticle(article: Pick<BlogIndexEntry, "slug" | "title" | "category" | "date" | "updated">): ContentClassification {
  const text = `${article.slug} ${article.title} ${article.category}`.toLowerCase();
  let primaryTopic: ContentTopic = "equipment";
  if (includesAny(text, ["troubleshoot", "offline", "red-light", "reboot", "reset", "slow", "latency", "rain", "obstruction", "cable-disconnected", "suspended"])) primaryTopic = "troubleshooting";
  else if (includesAny(text, ["price", "cost", "vat", "pay ", "worth", "subscription", "plan"])) primaryTopic = "pricing";
  else if (includesAny(text, ["power", "solar", "ups", "battery", "inverter", "generator"])) primaryTopic = "power";
  else if (includesAny(text, ["point-to-point", "long-range", "wireless-bridge", "connect-buildings"])) primaryTopic = "long-range";
  else if (includesAny(text, ["wifi", "wi-fi", "mesh", "router", "vlan", "cctv"])) primaryTopic = "wifi";
  else if (includesAny(text, ["maritime", "ship", "boat", "offshore", "vessel", "ocean", "marine"])) primaryTopic = "maritime";
  else if (includesAny(text, ["enterprise", "business", "branch", "multi-site", "office", "wisp", "ngo", "hotel", "bank"])) primaryTopic = "enterprise";
  else if (includesAny(text, ["installation", "mount", "ground", "roof", "installer", "site-survey"])) primaryTopic = "installation";
  else if (includesAny(text, ["activate", "setup", "account", "transfer-ownership"])) primaryTopic = "setup";
  else if (includesAny(text, ["lagos", "abuja", "port-harcourt", "delta-state", "bayelsa", "anambra", "enugu", "ebonyi", "imo-state", "abia", "edo-state"])) primaryTopic = "location";
  else if (includesAny(text, ["home", "residential", "estate", "flat", "compound"])) primaryTopic = "residential";

  const problemSolving = primaryTopic === "troubleshooting" || primaryTopic === "setup";
  const commercialInvestigation = primaryTopic === "pricing" || includesAny(text, [" vs ", "compare", "which", "buy", "worth"]);
  const intent: SearchIntent = problemSolving ? "problem-solving" : commercialInvestigation ? "commercial-investigation" : includesAny(text, ["installation", "installer", "quote"]) ? "transactional" : "informational";
  const audience = primaryTopic === "maritime" ? "maritime" : primaryTopic === "enterprise" ? "business" : primaryTopic === "wifi" || primaryTopic === "troubleshooting" ? "technical" : primaryTopic === "residential" ? "residential" : "general";
  const resourcesByTopic: Record<ContentTopic, ConversionResource[]> = {
    setup: [{ label: "Starlink installation service", href: "/services/sales-installation", kind: "service" }, { label: "Solution Finder", href: "/tools/solution-finder", kind: "tool" }],
    troubleshooting: [{ label: "Support Centre", href: "/support", kind: "guide" }, { label: "Installation assistance", href: "/services/sales-installation", kind: "service" }],
    equipment: [{ label: "Starlink Kit Selector", href: "/tools/starlink-kit-selector", kind: "tool" }, { label: "Compare products", href: "/products#comparison", kind: "product" }],
    pricing: [{ label: "Internet Cost Planner", href: "/tools/internet-cost-planner", kind: "tool" }, { label: "Build a quotation brief", href: "/tools/quote-builder", kind: "tool" }],
    residential: [{ label: "Solution Finder", href: "/tools/solution-finder", kind: "tool" }, { label: "Residential installation", href: "/starlink-home-installation", kind: "service" }],
    enterprise: [{ label: "Enterprise connectivity", href: "/starlink-enterprise-nigeria", kind: "service" }, { label: "Solution Finder", href: "/tools/solution-finder", kind: "tool" }],
    maritime: [{ label: "Maritime connectivity assessment", href: "/starlink-offshore-maritime-installation", kind: "service" }, { label: "Starlink Kit Selector", href: "/tools/starlink-kit-selector", kind: "tool" }],
    wifi: [{ label: "Wi-Fi Coverage Planner", href: "/tools/wifi-coverage-planner", kind: "tool" }, { label: "Whole-building Wi-Fi", href: "/services/whole-premises", kind: "service" }],
    "long-range": [{ label: "Point-to-Point Planner", href: "/tools/point-to-point-planner", kind: "tool" }, { label: "Long-range networking", href: "/services/long-range", kind: "service" }],
    power: [{ label: "Power Runtime Calculator", href: "/tools/power-runtime-calculator", kind: "tool" }, { label: "Power resilience service", href: "/services/backup-power", kind: "service" }],
    installation: [{ label: "Installation service", href: "/services/sales-installation", kind: "service" }, { label: "Build a quotation brief", href: "/tools/quote-builder", kind: "tool" }],
    location: [{ label: "Service locations", href: "/locations", kind: "service" }, { label: "Build a quotation brief", href: "/tools/quote-builder", kind: "tool" }],
  };
  const timeSensitive = primaryTopic === "pricing" || includesAny(text, ["today", "2026", "2027", "availability", "sold-out", "regulation", "direct-to-cell"]);
  const highCommercial = ["pricing", "equipment", "enterprise", "maritime", "wifi", "power", "installation"].includes(primaryTopic);
  return { primaryTopic, audience, intent, commercialImportance: highCommercial ? "high" : problemSolving ? "medium" : "supporting", action: timeSensitive ? "review" : highCommercial ? "improve" : "retain", governance: timeSensitive ? "review-time-sensitive" : "current", resources: resourcesByTopic[primaryTopic], overlapGroup: primaryTopic === "location" ? "location-intent" : primaryTopic === "pricing" ? "starlink-cost-intent" : undefined };
}

export const articleInventory = blogIndex.map((article) => ({ type: "article" as const, path: `/blog/${article.slug}`, title: article.title, published: article.date, updated: article.updated, ...classifyArticle(article) }));

export const publicContentInventory = [
  { type: "hub", path: "/support", topic: "problem-solving", intent: "problem-solving", action: "improve" },
  { type: "hub", path: "/knowledge-centre", topic: "education", intent: "informational", action: "improve" },
  { type: "guide", path: "/guide/starlink-nigeria", topic: "equipment", intent: "commercial-investigation", action: "retain" },
  { type: "commercial", path: "/products", topic: "equipment", intent: "transactional", action: "retain" },
  { type: "commercial", path: "/services", topic: "services", intent: "transactional", action: "retain" },
  { type: "commercial", path: "/locations", topic: "location", intent: "transactional", action: "review" },
  { type: "tool-hub", path: "/tools", topic: "planning", intent: "commercial-investigation", action: "retain" },
] as const;

export const supportTopics = [
  { id: "setup", label: "Setup & activation", description: "Activation, initial setup, ownership and account handover." },
  { id: "troubleshooting", label: "Troubleshooting", description: "Router lights, offline states, cable faults, instability and obstruction checks." },
  { id: "wifi", label: "Wi-Fi & networking", description: "Coverage, mesh, bypass mode, Ethernet and equipment configuration." },
  { id: "power", label: "Power problems", description: "UPS, inverter, solar, reboot and surge-related guidance." },
] as const;
export const knowledgeTopics = [
  { id: "equipment", label: "Equipment & buying" }, { id: "pricing", label: "Pricing & subscriptions" }, { id: "residential", label: "Residential internet" }, { id: "enterprise", label: "Enterprise networking" }, { id: "maritime", label: "Maritime connectivity" }, { id: "wifi", label: "Whole-building Wi-Fi" }, { id: "power", label: "Power resilience" }, { id: "installation", label: "Installation planning" },
] as const;
export function articlesForTopic(topic: ContentTopic) { return blogIndex.filter((article) => classifyArticle(article).primaryTopic === topic); }
