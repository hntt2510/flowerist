"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Sparkles, Truck, Hand, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HERO_BADGES } from "@/lib/data";

const BADGE_ICONS = [Truck, Hand, Sprout];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.9 },
        });

        tl.from(".hero-eyebrow", { autoAlpha: 0, y: 20 })
          .from(".hero-title .line", { yPercent: 110, duration: 1.05, stagger: 0.12 }, "-=0.4")
          .from(".hero-sub", { autoAlpha: 0, y: 24 }, "-=0.6")
          .from(".hero-cta", { autoAlpha: 0, y: 20, stagger: 0.12 }, "-=0.5")
          .from(
            ".hero-badge",
            { autoAlpha: 0, y: 16, stagger: 0.12 },
            "-=0.4"
          )
          .from(
            ".hero-image-wrap",
            { autoAlpha: 0, scale: 0.92, duration: 1.3, ease: "expo.out" },
            0.2
          )
          .from(
            ".hero-floater",
            { autoAlpha: 0, scale: 0.8, y: 20, stagger: 0.15 },
            "-=0.7"
          );

        // Gentle continuous float on the decorative cards.
        gsap.to(".hero-floater", {
          y: "+=12",
          duration: 3,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          stagger: 0.4,
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      id="home"
      ref={root}
      className="bloom-grid relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      {/* soft decorative glows */}
      <div className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-blush/50 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 size-80 rounded-full bg-sage/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8">
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <div className="hero-eyebrow inline-flex items-center gap-2 rounded-full border border-rose/20 bg-white/60 px-4 py-1.5 text-sm text-rose-deep backdrop-blur-sm">
            <Sparkles className="size-4" />
            Handcrafted floral boutique
          </div>

          <h1 className="hero-title mt-6 font-serif text-5xl leading-[1.04] text-plum sm:text-6xl lg:text-7xl">
            <span className="block overflow-hidden">
              <span className="line block">Fresh Flowers,</span>
            </span>
            <span className="block overflow-hidden">
              <span className="line block italic text-rose">
                Thoughtfully
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="line block">Arranged</span>
            </span>
          </h1>

          <p className="hero-sub mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Premium bouquets for birthdays, weddings, anniversaries, grand
            openings, and everyday moments — designed by hand and delivered
            with care.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              className="hero-cta"
              onClick={() => scrollTo("#bouquets")}
            >
              Shop Bouquets
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="hero-cta"
              onClick={() => scrollTo("#collections")}
            >
              View Collections
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-3">
            {HERO_BADGES.map((label, i) => {
              const Icon = BADGE_ICONS[i] ?? Sparkles;
              return (
                <li key={label} className="hero-badge">
                  <Badge variant="default" className="py-1.5">
                    <Icon className="size-3.5 text-rose" />
                    {label}
                  </Badge>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Image */}
        <div className="order-1 lg:order-2">
          <div className="hero-image-wrap relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-blush/40" />
            <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] border border-white/60 shadow-[var(--shadow-card)]">
              <Image
                src="/flowers/rose-1.jpg"
                alt="Blush rose and baby's breath bouquet wrapped in soft paper"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Floating accent cards */}
            <div className="hero-floater absolute -left-5 top-10 flex items-center gap-2 rounded-2xl border border-white/70 bg-white/85 px-4 py-2.5 shadow-[var(--shadow-soft)] backdrop-blur-md">
              <span className="text-2xl">🌸</span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-plum">4.9 / 5</p>
                <p className="text-xs text-muted">500+ happy gifts</p>
              </div>
            </div>

            <div className="hero-floater absolute -bottom-5 -right-3 rounded-2xl border border-white/70 bg-white/85 px-4 py-3 shadow-[var(--shadow-soft)] backdrop-blur-md">
              <p className="text-xs uppercase tracking-widest text-muted">
                From
              </p>
              <p className="font-serif text-2xl font-semibold text-rose">$29</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function scrollTo(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
}
