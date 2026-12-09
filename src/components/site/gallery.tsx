"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeftIcon, ChevronRightIcon, ExpandIcon, XIcon } from "lucide-react";
import { InstagramIcon } from "@/components/site/brand-icons";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { btn, container } from "@/components/site/styles";
import { galleryPhotos } from "@/config/photos";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const count = galleryPhotos.length;

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      setIndex((i) => (i === null ? i : (i + step + count) % count));
    },
    [count]
  );

  const close = useCallback(() => {
    setIndex(null);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (index === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, go, close]);

  const current = index === null ? null : galleryPhotos[index];

  return (
    <section id="gallery" className="bg-ink py-24 text-ivory sm:py-32">
      <div className={container}>
        <SectionHeading
          tone="dark"
          eyebrow="Venue Gallery"
          title="Step Inside Highland Marquee"
          intro="Gold Moroccan gates, crystal-strung stages and floral installations — moments from real celebrations at the venue."
        />

        <div className="mt-16 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          {galleryPhotos.map((photo, i) => (
            <Reveal key={photo.src} delay={(i % 4) * 0.06} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setDirection(1);
                  setIndex(i);
                }}
                className="group relative block w-full overflow-hidden bg-ink-soft outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label={`Open photo: ${photo.caption}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-heading text-lg leading-tight">{photo.caption}</span>
                  <ExpandIcon className="size-4 shrink-0 text-gold" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-ivory/60">See the latest setups and reels on social media.</p>
          <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className={btn.outlineLight}>
            <InstagramIcon /> Follow {site.social.instagram.handle}
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {current && index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink/97 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && close()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="flex items-center justify-between px-4 py-4 sm:px-8">
              <p className="text-xs tracking-[0.3em] text-ivory/60 uppercase" aria-live="polite">
                {index + 1} / {count}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close photo viewer"
                className="grid size-11 place-items-center text-ivory transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              >
                <XIcon className="size-6" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.figure
                  key={current.src}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full max-h-full flex-col items-center justify-center"
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    width={current.width}
                    height={current.height}
                    sizes="90vw"
                    className="max-h-[calc(100svh-10rem)] w-auto object-contain"
                  />
                  <figcaption className="mt-4 text-center font-heading text-xl text-ivory/90">{current.caption}</figcaption>
                </motion.figure>
              </AnimatePresence>

              <LightboxNav side="left" onClick={() => go(-1)} />
              <LightboxNav side="right" onClick={() => go(1)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function LightboxNav({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeftIcon : ChevronRightIcon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous photo" : "Next photo"}
      className={cn(
        "absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-ivory/25 bg-ink/60 text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none",
        side === "left" ? "left-2 sm:left-6" : "right-2 sm:right-6"
      )}
    >
      <Icon className="size-6" />
    </button>
  );
}
