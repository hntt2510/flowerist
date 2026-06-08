"use client";

import Image from "next/image";
import {
  Cake,
  Heart,
  Gem,
  Flower2,
  PartyPopper,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import { OCCASIONS } from "@/lib/data";
import { useReveal } from "@/lib/use-reveal";
import type { Occasion } from "@/lib/types";

const ICONS: Record<Occasion["icon"], LucideIcon> = {
  Cake,
  Heart,
  Gem,
  Flower2,
  PartyPopper,
  Briefcase,
};

export function Occasions() {
  const scope = useReveal<HTMLDivElement>();

  return (
    <section id="occasions" className="relative py-20 lg:py-28">
      <div
        ref={scope}
        className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8"
      >
        {/* Text + occasion list */}
        <div>
          <p
            data-reveal
            className="text-sm font-medium uppercase tracking-[0.25em] text-rose"
          >
            Shop by Occasion
          </p>
          <h2
            data-reveal
            className="mt-4 font-serif text-4xl text-plum sm:text-5xl"
          >
            The right bloom for every moment
          </h2>
          <p data-reveal className="mt-4 max-w-md text-muted">
            Tell us the occasion and we&apos;ll arrange something unforgettable
            — from intimate gestures to grand celebrations.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {OCCASIONS.map((occasion) => {
              const Icon = ICONS[occasion.icon];
              return (
                <li key={occasion.id} data-reveal>
                  <button className="group flex w-full items-center gap-4 rounded-2xl border border-border bg-white/60 p-4 text-left backdrop-blur-sm transition-all duration-300 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:border-rose/40 hover:bg-white hover:shadow-[var(--shadow-soft)]">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blush-soft text-rose transition-all duration-300 group-hover:scale-110 group-hover:bg-rose group-hover:text-white">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block font-medium text-plum">
                        {occasion.title}
                      </span>
                      <span className="block text-xs leading-snug text-muted">
                        {occasion.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Collage */}
        <div data-reveal className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]">
            <Image
              src="/flowers/tulip-2.jpg"
              alt="Pink tulip bouquet"
              fill
              sizes="(max-width: 1024px) 45vw, 24vw"
              className="object-cover"
            />
          </div>
          <div className="mt-8 grid gap-4">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]">
              <Image
                src="/flowers/hydrangea-3.jpg"
                alt="Blue hydrangea arrangement"
                fill
                sizes="(max-width: 1024px) 45vw, 24vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]">
              <Image
                src="/flowers/crochet-3.jpg"
                alt="Handmade crochet flower bouquet"
                fill
                sizes="(max-width: 1024px) 45vw, 24vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
