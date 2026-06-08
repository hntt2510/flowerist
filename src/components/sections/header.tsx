"use client";

import { useEffect, useState } from "react";
import { Menu, X, Flower2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS, BRAND } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-soft)]",
        scrolled
          ? "border-b border-border/70 bg-ivory/80 py-3 shadow-[0_10px_30px_-20px_rgba(58,38,48,0.5)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2 text-plum"
          aria-label="Flowerist home"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-rose/12 text-rose transition-colors group-hover:bg-rose group-hover:text-white">
            <Flower2 className="size-5" />
          </span>
          <span className="font-serif text-2xl font-semibold tracking-tight">
            {BRAND.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-plum/80 transition-colors hover:text-rose after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-rose after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BRAND.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-plum/70 transition-colors hover:text-rose"
          >
            <Phone className="size-4" />
            {BRAND.phone}
          </a>
          <Button onClick={() => scrollTo("#bouquets")}>Order Now</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex size-11 items-center justify-center rounded-full border border-border bg-white/60 text-plum backdrop-blur-sm lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-plum/30 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setOpen(false)}
        />
        <aside
          className={cn(
            "absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-ivory px-6 py-6 shadow-2xl transition-transform duration-400 ease-[var(--ease-soft)]",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-serif text-xl font-semibold text-plum">
              <Flower2 className="size-5 text-rose" />
              {BRAND.name}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-10 items-center justify-center rounded-full border border-border text-plum"
              aria-label="Close menu"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-serif text-2xl text-plum transition-colors hover:bg-blush-soft hover:text-rose"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-4">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-2 text-sm font-medium text-muted"
            >
              <Phone className="size-4 text-rose" />
              {BRAND.phone}
            </a>
            <Button
              size="lg"
              onClick={() => {
                setOpen(false);
                scrollTo("#bouquets");
              }}
            >
              Order Now
            </Button>
          </div>
        </aside>
      </div>
    </header>
  );
}

function scrollTo(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
}
