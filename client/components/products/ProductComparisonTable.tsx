import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { trackEvent } from "@/lib/analytics";

export default function ProductComparisonTable({ products, title = "Compare equipment" }: { products: Product[]; title?: string }) {
  if (products.length < 2) return null;
  const rows = ["Power Consumption", "WiFi", "Connectivity", "Environmental Rating", "IP Rating"];
  return (
    <section className="rounded-2xl border bg-card p-5">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">Use this as a decision aid. Site conditions, current Starlink terms and verified availability still need confirmation.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <caption className="sr-only">Comparison of DataGram catalogue equipment</caption>
          <thead><tr><th className="border-b p-3">Decision factor</th>{products.map((p) => <th className="border-b p-3" key={p.id}><Link className="text-primary hover:underline" to={`/products/${p.slug}`}>{p.name}</Link></th>)}</tr></thead>
          <tbody>
            <tr><th className="border-b p-3">Best matched use</th>{products.map((p) => <td className="border-b p-3" key={p.id}>{p.commercial.recommendedUseCases[0]}</td>)}</tr>
            {rows.map((row) => <tr key={row}><th className="border-b p-3">{row}</th>{products.map((p) => <td className="border-b p-3" key={p.id}>{p.specs[row] || "Confirm for this model"}</td>)}</tr>)}
            <tr><th className="p-3">Commercial basis</th>{products.map((p) => <td className="p-3" key={p.id}>Equipment only; VAT applies. Installation and subscription are separate.</td>)}</tr>
          </tbody>
        </table>
      </div>
      <button type="button" className="mt-4 text-sm font-medium text-primary underline" onClick={() => trackEvent("product_comparison", { product_count: products.length, placement: "comparison_table" })}>Record that this comparison helped</button>
    </section>
  );
}

