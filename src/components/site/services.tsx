import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { container } from "@/components/site/styles";
import { photos } from "@/config/photos";
import { site, spaces } from "@/config/site";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Three Event Spaces",
    text: "Choose the hall that suits your guest list — each with its own stage, seating and service.",
    detail: (
      <ul className="mt-4 grid gap-2 sm:grid-cols-3">
        {spaces.map((s) => (
          <li key={s.name} className="border-l border-gold/60 pl-3">
            <span className="block text-sm font-medium text-ink">{s.name}</span>
            <span className="block text-xs text-muted-foreground">{s.guests}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "In-House Catering",
    text: "Menus are prepared and served by the venue's own kitchen team, so food, timing and service are handled by one team.",
  },
  {
    title: "Stage & Décor",
    text: "Floral stages, crystal installations, chandeliers and entrance styling arranged by the Highland décor team to match your theme.",
  },
  {
    title: "Lunch & Dinner Functions",
    text: "Host your event at lunch or in the evening, every day of the week.",
    detail: (
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
        {site.functionTimings.map((t) => (
          <li key={t.label} className="text-sm">
            <span className="font-medium text-ink">{t.label}</span>{" "}
            <span className="text-muted-foreground">{t.time}</span>
          </li>
        ))}
      </ul>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="bg-ivory py-24 sm:py-32">
      <div className={cn(container, "grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20")}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Our Services"
            title="Everything for Your Event, Under One Roof"
            intro="One venue team plans the hall, the menu and the décor with you, from the first visit to the final guest."
          />
          <Reveal delay={0.1} className="relative mt-12 hidden aspect-[4/3] overflow-hidden lg:block">
            <Image
              src={photos.stageSofa.src}
              alt={photos.stageSofa.alt}
              fill
              sizes="40vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="group grid grid-cols-[3.5rem_1fr] gap-4 py-10 sm:grid-cols-[5rem_1fr]">
              <span className="font-heading text-4xl text-gold transition-colors duration-500 group-hover:text-gold-deep sm:text-5xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-heading text-3xl text-ink">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                {s.detail}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
