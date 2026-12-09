"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ChevronDownIcon, MapPinIcon } from "lucide-react";
import { Ornament } from "@/components/site/section-heading";
import { btn, container } from "@/components/site/styles";
import { photos } from "@/config/photos";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-svh items-center overflow-hidden bg-ink text-ivory">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      >
        <Image
          src={photos.entranceNight.src}
          alt={photos.entranceNight.alt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[50%_40%]"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-ink/60" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />

      <div className={cn(container, "pt-28 pb-24 text-center")}>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }}>
          <p className="text-[0.7rem] font-medium tracking-[0.4em] text-gold uppercase">
            Garrison Golf &amp; Country Club · Lahore
          </p>
          <Ornament className="mt-5 justify-center" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease }}
          className="mx-auto mt-7 max-w-4xl font-heading text-[2.75rem] leading-[1.04] font-medium text-balance sm:text-6xl lg:text-[5.25rem]"
        >
          Where Every Celebration Becomes a <em className="text-gold-light">Beautiful Memory.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease }}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
        >
          Discover an elegant setting for your special occasions, where unforgettable celebrations come to life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a href="#about" className={cn(btn.outlineLight, "w-full sm:w-auto")}>
            Explore Our Venue
          </a>
          <a href="#booking" className={cn(btn.gold, "w-full sm:w-auto")}>
            Book Your Event
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className={cn(container, "absolute inset-x-0 bottom-6 flex items-end justify-between text-ivory/70")}
      >
        <p className="hidden items-center gap-2 text-xs tracking-wide sm:flex">
          <MapPinIcon className="size-4 text-gold" /> Hall No. 17, New Airport Road, Lahore Cantt
        </p>
        <a
          href="#about"
          aria-label="Scroll to About Highland Marquee"
          className="mx-auto flex flex-col items-center gap-1 text-[0.65rem] tracking-[0.3em] uppercase transition-colors hover:text-gold sm:mx-0"
        >
          Scroll
          <ChevronDownIcon className="size-4 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
