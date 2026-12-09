"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MenuIcon, PhoneIcon, XIcon } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { btn, container } from "@/components/site/styles";
import { navLinks, site } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const button = menuButton.current;
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Blur lives on its own layer. A filter on the header itself would
          become the containing block for the fixed mobile menu. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 transition-all duration-500",
          solid ? "bg-ink/85 shadow-[0_1px_0_rgba(197,155,110,0.18)] backdrop-blur-md" : "bg-transparent"
        )}
      />
      <div className={cn(container, "relative flex h-[4.5rem] items-center justify-between gap-6")}>
        <a href="#home" className="shrink-0" aria-label="Highland Marquee — back to top">
          <Logo height={48} preload />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "true" : undefined}
                  className={cn(
                    "relative py-2 text-[0.7rem] font-medium tracking-[0.25em] uppercase transition-colors",
                    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-gold hover:after:scale-x-100",
                    active === link.href ? "text-gold after:scale-x-100" : "text-ivory/85"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href="#booking" className={cn(btn.gold, "hidden h-11 px-5 sm:inline-flex")}>
            Book Your Event
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center text-ivory transition-colors hover:text-gold lg:hidden"
          >
            {open ? <XIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[4.5rem] bottom-0 z-50 overflow-y-auto bg-ink lg:hidden"
          >
            <nav aria-label="Mobile" className={cn(container, "flex min-h-full flex-col py-8")}>
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, duration: 0.4 }}
                    className="border-b border-ivory/10"
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block py-4 font-heading text-3xl transition-colors hover:text-gold",
                        active === link.href ? "text-gold" : "text-ivory"
                      )}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <a href="#booking" onClick={() => setOpen(false)} className={btn.gold}>
                  Book Your Event
                </a>
                <a href={`tel:${site.phone.tel}`} className={btn.outlineLight}>
                  <PhoneIcon /> {site.phone.display}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
