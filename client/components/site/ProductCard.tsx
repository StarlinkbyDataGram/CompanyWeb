import { Link } from "react-router-dom";
import Picture from "@/components/site/Picture";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/products";
import { Phone, MessageCircle, Info } from "lucide-react";

import useInView from "@/hooks/use-inview";
import { cropFromSrc } from "@/lib/image-crop";
import { COMMERCIAL_RULES } from "@/data/commercial";

export default function ProductCard({ product, iconActions }: { product: Product; iconActions?: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const imageSrc = product.image || product.images?.[0] || "";

  return (
    <article
      ref={ref as any}
      className={`group flex h-full min-h-[460px] flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-2xl ${
        inView ? "in-view" : ""
      }`}
    >
      <div className="overflow-hidden">
        <Picture sizes="(max-width: 768px) 100vw, 33vw"
          src={imageSrc}
          alt={product.name}
          width={640}
          height={360}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110 md:h-56"
          style={{ objectPosition: cropFromSrc(imageSrc) }}
        />
      </div>
      <div className="flex flex-1 flex-col bg-[#0b1f6b] p-5 text-white">
        <h3 className="text-base font-semibold md:text-xl">{product.name}</h3>
        <p className="mt-2 text-sm text-white/80 flex-1 leading-relaxed md:text-[0.85rem]">{product.short}</p>
        <div className="mt-4 flex items-center justify-between text-sm md:text-base">
          <span className="text-lg font-semibold text-white md:text-[0.95rem]">{product.price}</span>
          {product.installationAvailable && (
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] uppercase tracking-wide text-white/75">
              Installation Available
            </span>
          )}
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-white/65">
          {COMMERCIAL_RULES.equipmentPriceNote} VAT applies.
        </p>
        <div className="mt-5 flex gap-3">
          <Button
            asChild
            className="flex-1 border border-white/30 bg-white/10 text-white hover:bg-white/20"
          >
            <Link to={`/products/${product.slug}`} className="inline-flex items-center justify-center gap-2">
              <Info className="h-4 w-4" /> Details
            </Link>
          </Button>
          {iconActions ? (
            <>
              <Button
                variant="outline"
                className="h-11 w-12 border-white/40 bg-white/10 p-0 text-white hover:bg-white/20"
              >
                <a href="tel:+2349060976424" aria-label="Call" data-product-id={product.id} data-analytics-placement="product_card">
                  <Phone className="mx-auto h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                className="h-11 w-12 border-white/40 bg-white/10 p-0 text-white hover:bg-white/20"
              >
                <a
                  href={`https://wa.me/2349060976424?text=${encodeURIComponent(
                    `Hello Starlink, I'm interested in ${product.name}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  data-product-id={product.id}
                  data-analytics-placement="product_card"
                >
                  <MessageCircle className="mx-auto h-4 w-4" />
                </a>
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                className="flex-1 border border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <a href="tel:+2349060976424" data-product-id={product.id} data-analytics-placement="product_card">Call</a>
              </Button>
              <Button
                asChild
                className="flex-1 border border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <a
                  href={`https://wa.me/2349060976424?text=${encodeURIComponent(
                    `Hello Starlink, I'm interested in ${product.name}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  data-product-id={product.id}
                  data-analytics-placement="product_card"
                >
                  WhatsApp
                </a>
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
