"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Leaf, Clock, Award } from "lucide-react";
import { STATS } from "@/lib/data";
import { useReveal } from "@/lib/use-reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STAT_ICONS = [Award, Clock, Leaf];

export function About() {
  const scope = useReveal<HTMLDivElement>();
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const img = imageRef.current?.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: imageRef }
  );

  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute right-1/4 top-10 size-72 rounded-full bg-blush/40 blur-3xl" />
      <div
        ref={scope}
        className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8"
      >
        {/* Editorial image */}
        <div
          ref={imageRef}
          data-reveal
          className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-border shadow-[var(--shadow-card)]"
        >
          <Image
            src="/flowers/storefront.jpg"
            alt="The Flowerist boutique storefront full of seasonal blooms"
            fill
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="scale-110 object-cover"
          />
          <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/40 bg-white/80 px-5 py-4 backdrop-blur-md">
            <p className="font-serif text-lg text-plum">
              The Flowerist Atelier
            </p>
            <p className="text-sm text-muted">Open daily · 8am – 8pm</p>
          </div>
        </div>

        {/* Story */}
        <div>
          <p
            data-reveal
            className="text-sm font-medium uppercase tracking-[0.25em] text-rose"
          >
            Our Story
          </p>
          <h2
            data-reveal
            className="mt-4 font-serif text-4xl leading-tight text-plum sm:text-5xl"
          >
            Flowers made with intention
          </h2>
          <p data-reveal className="mt-6 text-lg leading-relaxed text-muted">
            We craft floral arrangements with fresh seasonal blooms, soft color
            palettes, and meaningful details. Every bouquet is hand-tied in our
            atelier and styled to feel personal — never mass-produced.
          </p>
          <p data-reveal className="mt-4 leading-relaxed text-muted">
            From the first stem to the final ribbon, our florists obsess over
            the little things so your gift arrives looking effortless.
          </p>

          <dl
            data-reveal
            className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8"
          >
            {STATS.map((stat, i) => {
              const Icon = STAT_ICONS[i] ?? Award;
              return (
                <div key={stat.label}>
                  <Icon className="mb-2 size-5 text-rose" />
                  <dt className="font-serif text-3xl font-semibold text-plum">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">
                    {stat.label}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
