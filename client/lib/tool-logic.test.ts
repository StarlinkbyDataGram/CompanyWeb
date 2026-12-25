import { describe, expect, it } from "vitest";
import { calculateCosts, calculatePower, planPointToPoint, planWifi, recommendSolution, selectKit } from "./tool-logic";

describe("Phase 3 planning logic", () => {
  it("does not force an existing connection toward Starlink", () => expect(recommendSolution({ environment: "commercial", users: 8, coverage: false, portable: false, unreliablePower: false, existingInternet: true }).title).toContain("existing network"));
  it("selects catalogue kits deterministically", () => { expect(selectKit({ use: "maritime", environment: "harsh", devices: 20, lowPower: false, budget: "capability" }).productIds).toEqual(["starlink-flat-hp"]); expect(selectKit({ use: "portable", environment: "home", devices: 5, lowPower: true, budget: "lowest" }).productIds).toEqual(["starlink-mini"]); });
  it("makes dense multi-floor Wi-Fi estimates cautious", () => expect(planWifi({ area: 360, floors: 3, zones: 8, walls: "dense", devices: 80, ethernet: true, outdoor: false }).indicativeUnits).toBe(4));
  it("does not infer point-to-point feasibility from distance", () => expect(planPointToPoint({ distanceKm: 1, lineOfSight: "unknown", capacity: "business", mounting: true, powerBothEnds: true, harsh: false }).status).toContain("survey"));
  it("applies power formulas without double-adjusting usable Wh", () => { const normal = calculatePower({ loads: [100], batteryMode: "ah", capacity: 100, voltage: 12, usableFraction: 0.8, efficiency: 0.9, inverterOverheadWatts: 8, desiredHours: 5 }); expect(normal.availableEnergy).toBe(864); expect(normal.runtimeHours).toBe(8); const usable = calculatePower({ loads: [100], batteryMode: "usable-wh", capacity: 800, voltage: 12, usableFraction: 0.5, efficiency: 0.9, inverterOverheadWatts: 0, desiredHours: 4 }); expect(usable.availableEnergy).toBe(720); });
  it("separates VAT, subscriptions and incomplete totals", () => { const result = calculateCosts([{ id: "kit", label: "Kit", amount: 100000, quantity: 1, kind: "datagram", priceIncludesVat: false }, { id: "plan", label: "Plan", amount: 10000, quantity: 1, kind: "subscription", priceIncludesVat: true }, { id: "install", label: "Install", amount: null, quantity: 1, kind: "datagram", priceIncludesVat: false }], 3); expect(result.vat).toBe(7500); expect(result.periodTotal).toBe(137500); expect(result.incomplete).toBe(true); });
});

