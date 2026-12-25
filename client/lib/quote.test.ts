import { describe, expect, it } from "vitest";
import { addQuoteItem, readQuote, removeQuoteItem, resolveQuote, updateQuoteQuantity } from "./quote";

describe("quote state", () => {
  it("adds, updates and removes without trusting a client price", () => { let items = addQuoteItem([], { kind: "product", referenceId: "starlink-mini", source: "/products/starlink-mini" }); items = addQuoteItem(items, { kind: "product", referenceId: "starlink-mini", source: "/tools" }); expect(items[0].quantity).toBe(2); items = updateQuoteQuantity(items, items[0].key, 4); expect(resolveQuote(items)[0].unitPrice).toBe(450000); expect(removeQuoteItem(items, items[0].key)).toEqual([]); });
  it("rejects outdated or invalid stored selections", () => { const storage = { getItem: () => JSON.stringify([{ key: "x", kind: "product", referenceId: "starlink-mini", quantity: 0, source: "/" }, { key: "product:starlink-mini", kind: "product", referenceId: "starlink-mini", quantity: 1, source: "/" }]) }; expect(readQuote(storage)).toHaveLength(1); });
  it("marks missing catalogue entries as quotation-only", () => expect(resolveQuote([{ key: "product:removed", kind: "product", referenceId: "removed", quantity: 1, source: "/" }])[0].authoritative).toBe(false));
});
