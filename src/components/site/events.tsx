import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { container } from "@/components/site/styles";
import { photos, type Photo } from "@/config/photos";
import { cn } from "@/lib/utils";

const events: { title: string; text: string; photo: Photo; className: string }[] = [
  {
    title: "Weddings & Barat",
    text: "A grand entrance through the gold doors and a main marquee for up to 800 guests.",
    photo: photos.hallSetup,
    className: "lg:col-span-5 lg:row-span-2 aspect-[4/5] lg:aspect-auto",
  },
  {
    title: "Walima Receptions",
    text: "Elegant stages, crystal and florals for an evening your guests remember.",
    photo: photos.stageSofa,
    className: "lg:col-span-7 aspect-[16/10] lg:aspect-auto",
  },
  {
    title: "Nikkah Ceremonies",
    text: "Intimate, beautifully styled settings for the most meaningful moment of the day.",
    photo: photos.floralArch,
    className: "lg:col-span-4 aspect-[4/5] lg:aspect-auto",
  },
  {
    title: "Mehndi Nights",
    text: "Colourful florals and festive lighting for an evening of music and celebration.",
    photo: photos.floralWall,
    className: "lg:col-span-3 aspect-[4/5] lg:aspect-auto",
  },
  {
    title: "Engagements",
    text: "Refined décor and space for both families to celebrate the promise.",
    photo: photos.centerpiece,
    className: "lg:col-span-6 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto",
  },
  {
    title: "Private Gatherings",
    text: "The Basement and Maisonette host smaller functions of 10 to 100 guests.",
    photo: photos.candlesTable,
    className: "lg:col-span-6 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto",
  },
];

export function Events() {
  return (
    <section id="events" className="bg-sand py-24 sm:py-32">
      <div className={container}>
        <SectionHeading
          eyebrow="Events & Celebrations"
          title="A Setting for Every Occasion"
          intro="From the first Mehndi to the final Walima, Highland Marquee gives each function its own atmosphere."
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:auto-rows-[18rem] lg:grid-cols-12">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={(i % 3) * 0.08} className={cn("group relative overflow-hidden bg-ink", e.className)}>
              <a href="#booking" className="absolute inset-0 z-10" aria-label={`Inquire about ${e.title}`} />
              <Image
                src={e.photo.src}
                alt={e.photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover opacity-85 transition-[transform,opacity] duration-[1.2s] ease-out group-hover:scale-105 group-hover:opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-7">
                <div className="flex items-end justify-between gap-4">
                  <h3 className="font-heading text-3xl leading-tight">{e.title}</h3>
                  <ArrowUpRightIcon className="size-5 shrink-0 text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-ivory/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus-within:max-h-24 group-focus-within:opacity-100 max-lg:max-h-24 max-lg:opacity-100">
                  {e.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
