"use client";

import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/data";
import { useReveal } from "@/lib/use-reveal";
import type { ProductTag } from "@/lib/types";

const TAG_VARIANT: Record<ProductTag, "rose" | "sage" | "blush"> = {
  "Best Seller": "rose",
  New: "sage",
  Limited: "blush",
};

export function BestSellers() {
  const scope = useReveal<HTMLDivElement>();

  return (
    <section id="bouquets" className="relative bg-cream/40 py-20 lg:py-28">
      <div ref={scope} className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p
              data-reveal
              className="text-sm font-medium uppercase tracking-[0.25em] text-rose"
            >
              Best Sellers
            </p>
            <h2
              data-reveal
              className="mt-4 font-serif text-4xl text-plum sm:text-5xl"
            >
              Loved by our customers
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-muted">
            Handcrafted fresh each morning. Order before 2pm for same-day local
            delivery.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              data-reveal
              className="group overflow-hidden rounded-3xl border border-border bg-white/80 shadow-[var(--shadow-soft)] backdrop-blur-sm transition-all duration-500 ease-[var(--ease-soft)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-105"
                />
                {product.tag && (
                  <Badge
                    variant={TAG_VARIANT[product.tag]}
                    className="absolute left-4 top-4 shadow-sm"
                  >
                    {product.tag}
                  </Badge>
                )}
              </div>

              <div className="flex flex-col gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-plum">
                      {product.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {product.occasion}
                    </p>
                  </div>
                  <p className="font-serif text-2xl font-semibold text-rose">
                    ${product.price}
                  </p>
                </div>

                <Button
                  variant="outline"
                  className="w-full transition-colors group-hover:border-rose group-hover:bg-rose group-hover:text-white"
                >
                  <ShoppingBag className="size-4" />
                  Add to Cart
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
