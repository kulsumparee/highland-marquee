import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import { Eyebrow, Ornament } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { btn, container } from "@/components/site/styles";
import { photos } from "@/config/photos";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const facts = [
  { value: "3", label: "Event spaces" },
  { value: "800", label: "Guests in the Main Marquee" },
  { value: String(site.google.rating), label: `Google rating, ${site.google.reviewCount} reviews` },
  { value: "7", label: "Days a week for visits" },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className={cn(container, "grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20")}>
        <Reveal className="relative pb-16 sm:pr-16 lg:pb-24">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={photos.facadeDay.src}
              alt={photos.facadeDay.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-0 w-[46%] border-[6px] border-ivory shadow-2xl sm:w-[42%]">
            <div className="relative aspect-[641/750]">
              <Image
                src={photos.stageCrystal.src}
                alt={photos.stageCrystal.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute top-6 -left-3 hidden h-40 w-px bg-gold sm:block" aria-hidden="true" />
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>About Highland Marquee</Eyebrow>
          <h2 className="mt-4 font-heading text-4xl leading-[1.08] font-medium text-balance sm:text-5xl lg:text-[3.5rem]">
            Creating Moments Worth Celebrating.
          </h2>
          <Ornament className="mt-6" />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
            <p>
              <span className="float-left mt-1 mr-3 font-heading text-6xl leading-[0.8] text-gold-deep">H</span>
              ighland Marquee by {site.owner} is a newly built wedding and event venue designed in contemporary
              Moroccan architecture — from its carved gold entrance gates and lattice arches to the sweeping
              interiors where families gather to celebrate.
            </p>
            <p>
              The venue sits at Hall No. 17 inside Garrison Golf &amp; Country Club, Lahore, just behind Allama Iqbal
              International Airport. With three spaces under one roof, it hosts everything from an intimate Nikkah
              to a grand Walima, with in-house catering and décor teams looking after every detail.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-border pt-8">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-heading text-4xl text-ink">{f.value}</span>
                  <span className="mt-1 block text-xs tracking-wide text-muted-foreground uppercase">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#booking" className={btn.ink}>
              Plan a Visit <ArrowRightIcon />
            </a>
            <a href="#gallery" className={btn.outlineDark}>
              View Gallery
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
