import { useCallback, useEffect, useState } from "react";
import { addQuoteItem, readQuote, removeQuoteItem, updateQuoteQuantity, writeQuote, type QuoteItem } from "@/lib/quote";

export function useQuote() {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [storageAvailable, setStorageAvailable] = useState(true);
  useEffect(() => setItems(readQuote()), []);
  const commit = useCallback((next: QuoteItem[]) => { setItems(next); setStorageAvailable(writeQuote(next)); }, []);
  return {
    items, storageAvailable,
    add: (item: Omit<QuoteItem, "key" | "quantity"> & { quantity?: number }) => commit(addQuoteItem(readQuote(), item)),
    update: (key: string, quantity: number) => commit(updateQuoteQuantity(items, key, quantity)),
    remove: (key: string) => commit(removeQuoteItem(items, key)),
    clear: () => commit([]),
  };
}
