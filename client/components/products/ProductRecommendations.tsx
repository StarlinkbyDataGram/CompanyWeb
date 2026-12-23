import ProductCard from "@/components/site/ProductCard";
import type { Product } from "@/data/products";

export default function ProductRecommendations({ products, title }: { products: Product[]; title: string }) {
  if (!products.length) return null;
  return <section><h2 className="text-2xl font-bold">{title}</h2><div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>;
}
