"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CTASection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const img = root.current?.querySelector(".cta-bg");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -12, scale: 1.15 },
            {
              yPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        gsap.from(".cta-content > *", {
          autoAlpha: 0,
          y: 28,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="px-5 py-10 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-border shadow-[var(--shadow-card)]">
        {/* parallax background image */}
        <div className="absolute inset-0">
          <Image
            src="/flowers/rose-3.jpg"
            alt=""
            fill
            sizes="100vw"
            className="cta-bg object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-plum/85 via-plum/65 to-rose/45" />
        </div>

        <div className="cta-content relative px-6 py-20 text-center text-white sm:px-12 lg:py-28">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-blush">
            Ready when you are
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Make someone&apos;s day bloom.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/85">
            Order a handcrafted bouquet today and we&apos;ll deliver it fresh,
            same-day, right to their door.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              variant="primary"
              onClick={() =>
                document
                  .querySelector("#bouquets")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Order a Bouquet
              <ArrowRight className="size-4" />
            </Button>
            <span className="flex items-center gap-2 text-sm text-white/80">
              <ShieldCheck className="size-4" />
              Secure checkout · Satisfaction guaranteed
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
