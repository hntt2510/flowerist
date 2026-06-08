"use client";

import { useState } from "react";
import { Flower2, Mail, Phone, MapPin, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND, NAV_ITEMS } from "@/lib/data";

type IconProps = { className?: string };

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function TwitterIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.04l12.04 15.64Z" />
    </svg>
  );
}

const SOCIALS = [
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: TwitterIcon, label: "Twitter / X", href: "#" },
];

export function Footer() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer
      id="contact"
      className="relative mt-10 border-t border-border bg-plum text-ivory/90"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-full bg-rose text-white">
                <Flower2 className="size-5" />
              </span>
              <span className="font-serif text-2xl font-semibold text-ivory">
                {BRAND.name}
              </span>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed text-ivory/65">
              Premium handcrafted bouquets for life&apos;s most meaningful
              moments. Fresh blooms, thoughtfully arranged, delivered with love.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-ivory/15 bg-ivory/5 text-ivory/80 transition-all hover:-translate-y-0.5 hover:bg-rose hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-serif text-lg text-ivory">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-ivory/65 transition-colors hover:text-rose"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div>
            <h3 className="font-serif text-lg text-ivory">Stay in bloom</h3>
            <p className="mt-5 text-sm text-ivory/65">
              Join our newsletter for seasonal collections and floral care tips.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-4 flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/5 p-1.5 pl-5"
            >
              <Mail className="size-4 shrink-0 text-ivory/50" />
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
              />
              <Button type="submit" size="icon" aria-label="Subscribe">
                {submitted ? (
                  <Check className="size-4" />
                ) : (
                  <ArrowRight className="size-4" />
                )}
              </Button>
            </form>
            {submitted && (
              <p className="mt-2 text-xs text-blush">
                Thank you! You&apos;re on the list. 🌷
              </p>
            )}

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-2 text-ivory/70 transition-colors hover:text-rose"
                >
                  <Mail className="size-4" />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-2 text-ivory/70 transition-colors hover:text-rose"
                >
                  <Phone className="size-4" />
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-ivory/70">
                <MapPin className="size-4" />
                12 Rosewood Lane, Hanoi
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-sm text-ivory/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <a href="#" className="transition-colors hover:text-rose">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-rose">
              Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
