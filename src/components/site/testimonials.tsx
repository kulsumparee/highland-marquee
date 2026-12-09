import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { btn, container } from "@/components/site/styles";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** Excerpts of public Google reviews of the venue, quoted as written. */
const reviews = [
  {
    name: "Ayema Tahir",
    quote:
      "Alhamdulillah, my nikkah day felt like a dream. The entire marquee was beautifully set. The setup was elegant, well-organized, and perfectly matched the intimate vibe we wanted.",
  },
  {
    name: "Sana Afroz",
    quote:
      "We couldn't have asked for a more perfect setup for our wedding! From start to finish, the marquee team went above and beyond to make our vision come to life.",
  },
  {
    name: "Asad Iftikhar",
    quote:
      "Had an amazing experience hosting our event at this hall! It's truly one of the finest venues-everything was just perfect. The ambience was elegant, the food was delicious, and the overall setup exceeded expectations.",
  },
  {
    name: "Daniyal Saleem",
    quote:
      "The staff went above and beyond to ensure everything was perfect, the food was both delicious and plentiful, and our guests thoroughly enjoyed the impeccable service.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-sand py-24 sm:py-32">
      <div className={container}>
        <SectionHeading eyebrow="Guest Reviews" title="Words From Our Families" />

        <Reveal className="mx-auto mt-10 flex w-fit items-center gap-4">
          <span className="font-heading text-5xl text-ink">{site.google.rating}</span>
          <span>
            <span className="flex text-gold" aria-label={`${site.google.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className={cn("size-4 fill-current", i === 4 && "opacity-40")} />
              ))}
            </span>
            <span className="mt-1 block text-xs tracking-wide text-muted-foreground uppercase">
              {site.google.reviewCount} reviews on Google
            </span>
          </span>
        </Reveal>

        <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal as="figure" key={r.name} delay={(i % 2) * 0.1} className="relative pl-10">
              <span className="absolute top-0 left-0 font-heading text-7xl leading-none text-gold" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="font-heading text-2xl leading-snug text-ink italic sm:text-[1.7rem]">
                {r.quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-xs tracking-[0.2em] uppercase">
                <span className="h-px w-8 bg-gold" />
                <span className="font-medium text-ink">{r.name}</span>
                <span className="text-muted-foreground">Google review</span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 text-center">
          <a href={site.google.mapsUrl} target="_blank" rel="noopener noreferrer" className={btn.outlineDark}>
            Read all reviews on Google <ArrowUpRightIcon />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
