import { describe, expect, it } from "vitest";
import { articleInventory, classifyArticle } from "./content-inventory";

describe("content inventory", () => {
  it("classifies every indexed article with a conversion path", () => { expect(articleInventory.length).toBeGreaterThan(100); expect(articleInventory.every((item) => item.primaryTopic && item.intent && item.resources.length > 0)).toBe(true); });
  it("routes commercial topics to focused tools", () => { expect(classifyArticle({ slug: "starlink-price", title: "Starlink price", category: "Pricing", date: "2026-01-01" }).resources[0].href).toBe("/tools/internet-cost-planner"); expect(classifyArticle({ slug: "wifi-dead-zones", title: "Fix Wi-Fi dead zones", category: "Networking", date: "2026-01-01" }).resources[0].href).toBe("/tools/wifi-coverage-planner"); expect(classifyArticle({ slug: "battery-runtime", title: "Battery runtime", category: "Power", date: "2026-01-01" }).resources[0].href).toBe("/tools/power-runtime-calculator"); });
  it("routes building links to the point-to-point planner", () => expect(classifyArticle({ slug: "long-range-wireless-bridge", title: "Long-range wireless bridge", category: "Networking", date: "2026-01-01" }).resources[0].href).toBe("/tools/point-to-point-planner"));
  it("flags time-sensitive price content for review", () => expect(classifyArticle({ slug: "price-2026", title: "Price today", category: "Pricing", date: "2026-01-01" }).governance).toBe("review-time-sensitive"));
});
