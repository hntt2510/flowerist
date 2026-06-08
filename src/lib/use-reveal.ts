"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RevealOptions {
  /** Vertical travel distance in px (default 32) */
  y?: number;
  /** Stagger between children in seconds (default 0.12) */
  stagger?: number;
  /** Tween duration in seconds (default 0.9) */
  duration?: number;
  /** ScrollTrigger start position (default "top 85%") */
  start?: string;
}

/**
 * Reveals every element marked with `data-reveal` inside the returned ref,
 * fading + sliding it up as the section enters the viewport.
 * Respects prefers-reduced-motion via gsap.matchMedia.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {}
) {
  const { y = 32, stagger = 0.12, duration = 0.9, start = "top 85%" } = options;
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (!targets.length) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          motionOk: "(prefers-reduced-motion: no-preference)",
          motionReduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { motionReduced } = context.conditions as {
            motionReduced: boolean;
          };

          if (motionReduced) {
            gsap.set(targets, { opacity: 1, y: 0 });
            return;
          }

          gsap.set(targets, { opacity: 0, y, willChange: "transform, opacity" });

          ScrollTrigger.batch(targets, {
            start,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration,
                stagger,
                ease: "power3.out",
                overwrite: true,
              }),
          });
        }
      );
    },
    { scope }
  );

  return scope;
}
