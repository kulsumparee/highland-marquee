import Image from "next/image";
import { AccessibilityIcon, CarIcon, LandmarkIcon, MapPinIcon, StarIcon, UsersIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { container } from "@/components/site/styles";
import { photos } from "@/config/photos";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const reasons = [
  {
    icon: LandmarkIcon,
    title: "Contemporary Moroccan architecture",
    text: "Carved gold gates, lattice arches and grand interiors give every photograph a remarkable backdrop.",
  },
  {
    icon: MapPinIcon,
    title: "A secure, prestigious address",
    text: "Inside Garrison Golf & Country Club on New Airport Road — easy for guests across Lahore and those flying in.",
  },
  {
    icon: UsersIcon,
    title: "The right size for every guest list",
    text: "Three spaces welcome anything from 10 close family members to 800 guests.",
  },
  {
    icon: CarIcon,
    title: "Free on-site parking",
    text: "Ample free parking right at the venue, so arrivals are calm and easy.",
  },
  {
    icon: AccessibilityIcon,
    title: "Accessible for elders and every guest",
    text: "Wheelchair-accessible entrance and parking.",
  },
  {
    icon: StarIcon,
    title: `Rated ${site.google.rating} on Google`,
    text: `Reviewed by ${site.google.reviewCount} guests, who often mention the décor, the food and the staff.`,
  },
];

export function WhyChoose() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      <Image
        src={photos.floralHallRed.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-25"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70" />
      <div className={container}>
        <SectionHeading
          tone="dark"
          eyebrow="Why Choose Highland Marquee"
          title="Why Families Celebrate With Us"
        />
        <div className="mt-16 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.08} className="group bg-ink/80 p-8 transition-colors duration-500 hover:bg-ink-soft/90 sm:p-10">
              <r.icon className="size-7 text-gold transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} />
              <h3 className="mt-6 font-heading text-2xl leading-snug">{r.title}</h3>
              <p className={cn("mt-3 text-sm leading-relaxed text-ivory/65")}>{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
