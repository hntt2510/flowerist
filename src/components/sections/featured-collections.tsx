"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/data";
import { useReveal } from "@/lib/use-reveal";

export function FeaturedCollections() {
  const scope = useReveal<HTMLDivElement>();

  return (
    <section id="collections" className="relative py-20 lg:py-28">
      <div ref={scope} className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            data-reveal
            className="text-sm font-medium uppercase tracking-[0.25em] text-rose"
          >
            Featured Collections
          </p>
          <h2
            data-reveal
            className="mt-4 font-serif text-4xl text-plum sm:text-5xl"
          >
            Curated for every kind of love
          </h2>
          <p data-reveal className="mt-4 text-muted">
            Signature bouquets, styled by our florists and ready to make a
            moment unforgettable.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((collection) => (
            <a
              key={collection.id}
              href="#bouquets"
              data-reveal
              className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]"
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-110"
              />
              {/* base gradient for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/15 to-transparent" />
              {/* hover overlay */}
              <div className="absolute inset-0 bg-rose/0 transition-colors duration-500 group-hover:bg-rose/15" />

              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur-sm">
                  From ${collection.priceFrom}
                </span>
                <h3 className="mt-3 font-serif text-2xl">{collection.title}</h3>
                <p className="mt-1 max-h-0 overflow-hidden text-sm text-white/85 opacity-0 transition-all duration-500 ease-[var(--ease-soft)] group-hover:max-h-24 group-hover:opacity-100">
                  {collection.description}
                </p>
                <span className="mt-4 inline-flex translate-y-3 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-plum opacity-0 transition-all duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0 group-hover:opacity-100">
                  Explore
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
