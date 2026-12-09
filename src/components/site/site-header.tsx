"use client";

import { useEffect, useState } from "react";
import { MenuIcon, PhoneIcon, XIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { business, defaultWhatsappMessage, whatsappLink } from "@/lib/business";
import { cn } from "@/lib/utils";

const nav = [
  { href: "#spaces", label: "Spaces" },
  { href: "#pricing", label: "Pricing" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Location" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid ? "bg-primary/95 shadow-lg backdrop-blur" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-primary-foreground">
          <span className="grid size-9 place-items-center rounded-full border border-gold/70 font-heading text-xl font-semibold text-gold">
            H
          </span>
          <span className="leading-none">
            <span className="block font-heading text-xl font-semibold tracking-wide">Highland</span>
            <span className="block text-[0.65rem] uppercase tracking-[0.3em] text-gold">Marquee</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-primary-foreground/80 transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${business.phoneMobileRaw}`}
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "hidden text-primary-foreground hover:bg-white/10 hover:text-gold sm:inline-flex"
            )}
          >
            <PhoneIcon /> {business.phoneMobile}
          </a>
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-whatsapp px-3 text-white hover:bg-whatsapp/90"
            )}
          >
            <WhatsAppIcon className="size-4" />
            <span className="hidden sm:inline">Check availability</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg text-primary-foreground hover:bg-white/10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 px-4 pb-4 md:hidden" aria-label="Mobile">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-3 text-primary-foreground/90"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
