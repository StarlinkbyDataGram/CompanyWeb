import { products } from "@/data/products";
import { parseNaira } from "@/lib/tool-logic";

export const QUOTE_STORAGE_KEY = "datagram.phase3.quote.v1";
export type QuoteItem = { key: string; kind: "product" | "service" | "recommendation"; referenceId: string; quantity: number; summary?: string; source: string };
export type ResolvedQuoteItem = QuoteItem & { name: string; unitPrice: number | null; priceDisplay: string; authoritative: boolean };

function validItem(value: unknown): value is QuoteItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<QuoteItem>;
  return typeof item.key === "string" && ["product", "service", "recommendation"].includes(item.kind || "") && typeof item.referenceId === "string" && Number.isInteger(item.quantity) && item.quantity! > 0 && item.quantity! <= 99 && typeof item.source === "string" && (!item.summary || item.summary.length <= 800);
}

export function readQuote(storage: Pick<Storage, "getItem"> | null = typeof window === "undefined" ? null : window.localStorage): QuoteItem[] {
  if (!storage) return [];
  try { const parsed = JSON.parse(storage.getItem(QUOTE_STORAGE_KEY) || "[]"); return Array.isArray(parsed) ? parsed.filter(validItem) : []; } catch { return []; }
}
export function writeQuote(items: QuoteItem[], storage: Pick<Storage, "setItem"> | null = typeof window === "undefined" ? null : window.localStorage) { try { storage?.setItem(QUOTE_STORAGE_KEY, JSON.stringify(items.filter(validItem))); return true; } catch { return false; } }
export function addQuoteItem(items: QuoteItem[], item: Omit<QuoteItem, "key" | "quantity"> & { quantity?: number }) {
  const key = `${item.kind}:${item.referenceId}`;
  const found = items.find((entry) => entry.key === key);
  if (found) return items.map((entry) => entry.key === key ? { ...entry, quantity: Math.min(99, entry.quantity + (item.quantity || 1)), summary: item.summary || entry.summary, source: item.source } : entry);
  return [...items, { ...item, key, quantity: item.quantity || 1 }];
}
export function updateQuoteQuantity(items: QuoteItem[], key: string, quantity: number) { return items.map((item) => item.key === key ? { ...item, quantity: Math.max(1, Math.min(99, Math.trunc(quantity) || 1)) } : item); }
export function removeQuoteItem(items: QuoteItem[], key: string) { return items.filter((item) => item.key !== key); }
export function resolveQuote(items: QuoteItem[]): ResolvedQuoteItem[] { return items.map((item) => { const product = item.kind === "product" ? products.find((entry) => entry.id === item.referenceId) : undefined; return product ? { ...item, name: product.name, unitPrice: parseNaira(product.commercial.price.display), priceDisplay: product.commercial.price.display, authoritative: true } : { ...item, name: item.kind === "service" ? item.referenceId.replace(/-/g, " ") : "Planning recommendation", unitPrice: null, priceDisplay: "Quotation required", authoritative: false }; }); }

