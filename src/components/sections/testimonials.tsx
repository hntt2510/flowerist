"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/data";
import { useReveal } from "@/lib/use-reveal";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const scope = useReveal<HTMLDivElement>();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 4500, stopOnInteraction: false })]
  );
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;

    // Embla is the external system here; sync React state from its events.
    const sync = () => {
      setSnaps(emblaApi.scrollSnapList());
      setSelected(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", sync).on("reInit", sync);
    // Kick once on the next frame so the initial sync isn't a synchronous
    // setState inside the effect body.
    const id = requestAnimationFrame(sync);

    return () => {
      cancelAnimationFrame(id);
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi]);

  return (
    <section id="reviews" className="relative bg-cream/40 py-20 lg:py-28">
      <div ref={scope} className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p
              data-reveal
              className="text-sm font-medium uppercase tracking-[0.25em] text-rose"
            >
              Reviews
            </p>
            <h2
              data-reveal
              className="mt-4 font-serif text-4xl text-plum sm:text-5xl"
            >
              Moments we&apos;ve helped bloom
            </h2>
          </div>

          <div data-reveal className="flex gap-2">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-white/70 text-plum transition-colors hover:bg-rose hover:text-white"
              aria-label="Previous review"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-white/70 text-plum transition-colors hover:bg-rose hover:text-white"
              aria-label="Next review"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <div data-reveal className="mt-12 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <Card className="flex h-full flex-col">
                  <CardContent className="flex h-full flex-col gap-5 p-7">
                    <Quote className="size-8 text-rose/40" />
                    <div className="flex gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-4 fill-rose text-rose"
                        />
                      ))}
                    </div>
                    <p className="flex-1 text-lg leading-relaxed text-plum/90">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 border-t border-border pt-5">
                      <span className="flex size-11 items-center justify-center rounded-full bg-blush text-rose-deep font-serif text-lg font-semibold">
                        {t.name.charAt(0)}
                      </span>
                      <div>
                        <p className="font-medium text-plum">{t.name}</p>
                        <p className="text-sm text-muted">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="mt-8 flex justify-center gap-2">
          {snaps.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === selected ? "w-7 bg-rose" : "w-2 bg-rose/30"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
