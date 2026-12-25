import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuote } from "@/hooks/useQuote";
import { trackEvent } from "@/lib/analytics";
import type { QuoteItem } from "@/lib/quote";

export default function AddToQuoteButton({ item, label = "Add to quote" }: { item: Omit<QuoteItem, "key" | "quantity">; label?: string }) {
  const { add } = useQuote();
  const [added, setAdded] = useState(false);
  return <Button type="button" variant="outline" onClick={() => { add(item); setAdded(true); trackEvent("quote_builder_addition", { item_kind: item.kind, reference_id: item.referenceId, source_path: item.source }); }}>
    {added ? <Check className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}{added ? "Added to quote" : label}
  </Button>;
}

