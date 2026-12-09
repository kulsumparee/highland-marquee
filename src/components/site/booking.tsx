import { PhoneIcon } from "lucide-react";
import { BookingForm } from "@/components/site/booking-form";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { Eyebrow, Ornament } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { container } from "@/components/site/styles";
import { site, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

const steps = [
  { title: "Send your inquiry", text: "Share your date, event and guest count in the form or on WhatsApp." },
  { title: "Visit the venue", text: `See the halls in person — ${site.hours.toLowerCase()}.` },
  { title: "Plan the details", text: "Choose your hall, menu and décor with the Highland team." },
];

export function Booking() {
  return (
    <section id="booking" className="relative bg-maroon-deep py-24 text-ivory sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 24 24'%3E%3Cpath fill='%23c59b6e' d='M12 0l2.6 5.7L20.5 3.5l-2.2 5.9L24 12l-5.7 2.6 2.2 5.9-5.9-2.2L12 24l-2.6-5.7-5.9 2.2 2.2-5.9L0 12l5.7-2.6L3.5 3.5l5.9 2.2z'/%3E%3C/svg%3E\")",
          backgroundSize: "48px 48px",
        }}
      />
      <div className={cn(container, "relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20")}>
        <Reveal>
          <Eyebrow tone="dark">Book Your Event</Eyebrow>
          <h2 className="mt-4 font-heading text-4xl leading-[1.08] font-medium text-balance sm:text-5xl lg:text-[3.5rem]">
            Let&rsquo;s Make Your Celebration Special.
          </h2>
          <Ornament className="mt-6" />
          <p className="mt-6 max-w-md leading-relaxed text-ivory/75">
            Tell us about your occasion and the Highland Marquee team will get back to you with availability and
            the next steps.
          </p>

          <ol className="mt-10 space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/60 font-heading text-lg text-gold">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium">{s.title}</p>
                  <p className="mt-1 text-sm text-ivory/65">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 border-t border-ivory/15 pt-8">
            <p className="text-xs tracking-[0.25em] text-ivory/60 uppercase">Prefer to talk?</p>
            <div className="mt-4 flex flex-col gap-3 text-lg sm:flex-row sm:gap-8">
              <a href={`tel:${site.phone.tel}`} className="flex items-center gap-3 transition-colors hover:text-gold">
                <PhoneIcon className="size-5 text-gold" /> {site.phone.display}
              </a>
              <a
                href={whatsappUrl("Assalam o Alaikum, I would like to inquire about booking Highland Marquee.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-gold"
              >
                <WhatsAppIcon className="size-5 text-gold" /> WhatsApp us
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="shadow-2xl shadow-black/30">
          <BookingForm />
        </Reveal>
      </div>
    </section>
  );
}
