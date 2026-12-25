import { useParams, Link } from "react-router-dom";
import { products as staticProducts } from "@/data/products";
import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useState } from "react";
import { getStored } from "@/lib/storage";
import Seo from "@/components/Seo";
import { BRAND_NAME, SITE_URL } from "@/lib/site";
import { cropFromSrc } from "@/lib/image-crop";
import Picture from "@/components/site/Picture";
import { COMMERCIAL_RULES } from "@/data/commercial";
import { getProductDiscovery } from "@/data/product-discovery";
import ProductComparisonTable from "@/components/products/ProductComparisonTable";
import ProductRecommendations from "@/components/products/ProductRecommendations";
import EnquiryPanel from "@/components/enquiry/EnquiryPanel";
import AddToQuoteButton from "@/components/tools/AddToQuoteButton";

export default function ProductDetail() {
  const { slug } = useParams();
  const [products, setProducts] = useState(staticProducts);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  useEffect(() => {
    const stored = getStored("adminProducts", staticProducts);
    // Union static + stored by slug, preferring stored values but keeping latest images from static
    const bySlug: Record<string, any> = {};
    staticProducts.forEach((s) => {
      bySlug[s.slug] = { ...s };
    });
    stored.forEach((p: any) => {
      const ref = bySlug[p.slug];
      bySlug[p.slug] = {
        ...(ref || {}),
        ...p,
        image: (ref && ref.image) || p.image,
        images: (p.images && p.images.length ? p.images : ref?.images) || p.images,
      };
    });
    setProducts(Object.values(bySlug));
  }, []);

  const product = products.find((p) => p.slug === slug);
  const canonicalPath = product ? `/products/${product.slug}` : undefined;
  const discovery = product ? getProductDiscovery(product) : null;
  const compatibleProducts = discovery ? products.filter((p) => discovery.compatibleProductIds.includes(p.id)) : [];
  const alternativeProducts = discovery ? products.filter((p) => discovery.alternativeProductIds.includes(p.id)) : [];

  const productSchema = useMemo(() => {
    if (!product) return null;
    const priceValue = parseFloat((product.price ?? "").replace(/[^\d.]/g, ""));
    const images = product.images && product.images.length > 0 ? product.images : product.image ? [product.image] : undefined;

    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      sku: product.id,
      image: images,
      brand: {
        "@type": "Brand",
        name: "Starlink",
      },
      offers:
        product.commercial.price.verificationStatus === "verified" && Number.isFinite(priceValue)
          ? {
              "@type": "Offer",
              priceCurrency: product.commercial.price.currency,
              price: priceValue.toString(),
              url: `${SITE_URL}${canonicalPath}`,
              seller: {
                "@type": "Organization",
                name: BRAND_NAME,
              },
            }
          : undefined,
    };
  }, [canonicalPath, product]);

  if (!product) {
    return (
      <div className="container py-20">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <p className="mt-4 text-foreground/70">We couldn't find the requested product.</p>
        <div className="mt-6">
          <Button asChild>
            <Link to="/products">Back to Products</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Seo
        title={`${product.name} | Buy Starlink Nigeria | ${BRAND_NAME}`}
        description={product.short ?? product.description}
        canonical={canonicalPath}
        image={product.images?.[0] ?? product.image}
        type="product"
        keywords={[product.name, product.short ?? "", "Starlink Nigeria", "Starlink installation"]}
        schema={productSchema ?? undefined}
      />
      <section className="py-16">
        <div className="container grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <h1 className="mb-2 text-3xl font-extrabold">{product.name}</h1>
            <div className="mb-1 text-lg font-bold text-primary">{product.price}</div>
            <p className="mb-4 text-sm text-foreground/65">{COMMERCIAL_RULES.equipmentPriceNote} {COMMERCIAL_RULES.vatDisplayNote}</p>
            <p className="mb-6 text-foreground/70">{product.description}</p>

            <h2 className="mb-2 text-xl font-semibold">Key specifications</h2>
            <dl className="mb-6 grid grid-cols-1 gap-2 md:grid-cols-2">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="rounded-md border bg-card p-3">
                  <dt className="text-sm font-medium text-foreground/70">{k}</dt>
                  <dd className="mt-1 text-sm">{v}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mb-2 text-xl font-semibold">What's in the box</h2>
            <ul className="mb-6 list-disc pl-5 text-foreground/80">
              {product.whatsInBox.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>

            {discovery && <div className="mb-6 grid gap-5 sm:grid-cols-2">
              <section><h2 className="text-xl font-semibold">Suitable for</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-foreground/80">{discovery.suitability.map((item) => <li key={item}>{item}</li>)}</ul></section>
              <section><h2 className="text-xl font-semibold">Limitations to plan for</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-foreground/80">{discovery.limitations.map((item) => <li key={item}>{item}</li>)}</ul></section>
            </div>}

            <div className="rounded-md border bg-card p-4">
              <h4 className="mb-2 font-semibold">Installation & Support</h4>
              <p className="mb-4 text-foreground/70">{product.installationAvailable}</p>
              <p className="mb-4 text-sm text-foreground/70">
                {COMMERCIAL_RULES.installationNote} {COMMERCIAL_RULES.subscriptionNote}
              </p>
              <div className="flex gap-3">
                <Button asChild>
                  <Link to="/contact">Request Installation</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/tools/quote-builder">Review Quote</Link>
                </Button>
                <AddToQuoteButton item={{ kind: "product", referenceId: product.id, source: canonicalPath! }} label="Add equipment to quote" />
              </div>
            </div>
            {discovery && discovery.relatedServiceSlugs.length > 0 && <section className="mt-6 rounded-md border bg-muted/30 p-4"><h2 className="font-semibold">Related professional services</h2><div className="mt-3 flex flex-wrap gap-3">{discovery.relatedServiceSlugs.map((serviceSlug) => <Link key={serviceSlug} className="capitalize text-sm text-primary underline" to={`/services/${serviceSlug}`}>{serviceSlug.replace(/-/g, " ")}</Link>)}</div></section>}
            {discovery && discovery.faqs.length > 0 && <section className="mt-8"><h2 className="text-2xl font-bold">Customer questions</h2><dl className="mt-3 space-y-4">{discovery.faqs.map((faq) => <div key={faq.question}><dt className="font-semibold">{faq.question}</dt><dd className="mt-1 text-foreground/75">{faq.answer}</dd></div>)}</dl></section>}
          </div>

          <aside className="rounded-md border bg-card p-4">
            <div className="mb-4">
              <Picture sizes="(max-width: 768px) 100vw, 40vw"
                src={product.images?.[currentImageIdx] || product.image}
                alt={product.name}
                className="mb-2 w-full rounded-md object-cover"
                style={{
                  objectPosition: cropFromSrc(
                    product.images?.[currentImageIdx] || product.image || ""
                  ),
                }}
              />
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                  {product.images.map((url, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentImageIdx(i)}
                      className={`rounded border overflow-hidden ${i === currentImageIdx ? "ring-2 ring-primary" : ""}`}
                    >
                      <Picture sizes="(max-width: 768px) 100vw, 40vw"
                        src={url}
                        alt={`thumb-${i}`}
                        className="h-16 w-full object-cover"
                        style={{ objectPosition: cropFromSrc(url) }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="mb-4 text-sm text-foreground/70">Representative image</div>
            <div className="text-sm text-foreground/80">Equipment price: <span className="font-semibold">{product.price}</span></div>
            <div className="mt-2 text-xs text-foreground/65">Availability: confirm before payment.</div>
          </aside>
        </div>
      </section>

      <section className="bg-background/80 py-12"><div className="container space-y-12">
        <ProductRecommendations products={compatibleProducts} title="Complete your set-up" />
        <ProductRecommendations products={alternativeProducts} title="Relevant alternatives" />
        <ProductComparisonTable products={[product, ...alternativeProducts].slice(0, 3)} title={`Compare alternatives to ${product.name}`} />
        <EnquiryPanel context={{ type: "product", subject: product.name, contextId: product.id, sourcePath: canonicalPath! }} />
        <div className="text-center"><Button asChild variant="outline"><Link to="/products">View all products</Link></Button></div>
      </div></section>
    </div>
  );
}
