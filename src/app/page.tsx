import Image from "next/image";
import {
  AccessibilityIcon,
  ArrowRightIcon,
  CalendarCheckIcon,
  CarIcon,
  ChefHatIcon,
  ClockIcon,
  CreditCardIcon,
  MapPinIcon,
  NavigationIcon,
  PhoneIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  WalletIcon,
  CrownIcon,
  HandshakeIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { QuoteEstimator } from "@/components/site/quote-estimator";
import { SiteHeader } from "@/components/site/site-header";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/site/brand-icons";
import {
  business,
  decorOptions,
  defaultWhatsappMessage,
  directionsUrl,
  formatPKR,
  mapsEmbedUrl,
  reviews,
  spaces,
  whatsappLink,
} from "@/lib/business";
import { cn } from "@/lib/utils";

const waButton = "bg-whatsapp text-white hover:bg-whatsapp/90";

const quickFacts = [
  { icon: UsersIcon, label: "10 – 800 guests", sub: "Three halls, one venue" },
  { icon: WalletIcon, label: "From PKR 3,000", sub: "Per head, catering included" },
  { icon: ChefHatIcon, label: "In-house kitchen", sub: "Fresh food, live counters" },
  { icon: CarIcon, label: "Free parking", sub: "Secure, inside the club" },
];

const reasons = [
  {
    icon: CrownIcon,
    title: "A facade your photos will love",
    text: "Hand-detailed Moroccan arches, gold lattice and a grand entrance gate — the backdrop for your baraat entry and family portraits.",
  },
  {
    icon: ChefHatIcon,
    title: "Food guests talk about",
    text: "Catering is cooked in-house with a live kitchen, so menu, tasting and service are handled by one team — no outside caterer to coordinate.",
  },
  {
    icon: SparklesIcon,
    title: "Stage & decor done for you",
    text: "Floral stages, chandeliers and crystal installations by our own decor team, from basic half-hall setups to fully custom themes.",
  },
  {
    icon: MapPinIcon,
    title: "Secure, easy-to-find location",
    text: "Inside Garrison Golf & Country Club, behind Allama Iqbal International Airport — ideal for guests arriving from out of town.",
  },
  {
    icon: AccessibilityIcon,
    title: "Comfortable for every guest",
    text: "Air-conditioned halls, a private bridal room and wheelchair-accessible entrances and parking for elders.",
  },
  {
    icon: CreditCardIcon,
    title: "Great value, clear terms",
    text: "Guests describe us as one of the most economical venues without compromising on quality. Debit cards accepted, and every charge is explained upfront.",
  },
];

const eventsHosted = [
  "Barat",
  "Walima",
  "Mehndi",
  "Nikkah",
  "Engagement",
  "Birthdays",
  "Family dinners",
  "Corporate events",
];

const steps = [
  {
    icon: WhatsAppIcon,
    title: "Check your date",
    text: "Send your date and guest count on WhatsApp or call. We confirm availability for lunch or dinner.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Visit & choose",
    text: "Tour the halls any day 11 AM – 10 PM, pick your menu and decor, and get your final quote.",
  },
  {
    icon: HandshakeIcon,
    title: "Lock it with 25%",
    text: "Pay a 25% advance to reserve your date. The balance is due 15 days before the function.",
  },
  {
    icon: SparklesIcon,
    title: "Enjoy your day",
    text: "Our decor, kitchen and service teams run the event so your family can focus on celebrating.",
  },
];

const faqs = [
  {
    q: "How much does a wedding at Highland Marquee cost?",
    a: "Catering is priced per head, from roughly PKR 3,000 to PKR 4,500 depending on the menu. Basic decor is PKR 100,000 for half the hall or PKR 150,000 for the full hall. Taxes, DJ, cold fire and premium decor are charged separately. Use the estimator above for a quick figure, then message us for an exact quote.",
  },
  {
    q: "How many guests can you host?",
    a: "The Main Marquee seats 150 to 800 guests. For smaller functions, the Basement hosts 20 to 100 and the Maisonette 10 to 70 — each with full catering.",
  },
  {
    q: "What are the function timings?",
    a: "Lunch functions run 1:00 PM – 4:00 PM and dinner functions 7:00 PM – 10:00 PM, in line with government rules for marriage halls.",
  },
  {
    q: "How do I book and what is the payment plan?",
    a: "A 25% advance is required at the time of booking to reserve your date. The remaining amount is due 15 days before the function. Cancellations are partially refundable.",
  },
  {
    q: "Can we bring our own decorator, caterer or band?",
    a: "Outside decor, vendors and band players are not permitted — catering and decor are handled by our in-house teams so quality and timing stay consistent. Drivers are not permitted inside the hall.",
  },
  {
    q: "Do foreign guests need anything special?",
    a: "Because the venue is inside Garrison Golf & Country Club, the concerned authority must be informed at least 15 days in advance for any foreign nationals attending. Let us know early and we will guide you.",
  },
  {
    q: "Is parking available?",
    a: "Yes. There is ample free parking on site, including wheelchair-accessible parking.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1 pb-20 md:pb-0">
        {/* Hero */}
        <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-primary text-primary-foreground">
          <Image
            src="/images/facade.jpg"
            alt="The gold Moroccan-style facade of Highland Marquee at Garrison Golf & Country Club, Lahore"
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1d1814] via-[#1d1814]/75 to-[#1d1814]/30" />
          <div className="mx-auto w-full max-w-6xl px-4 pt-28 pb-14 sm:px-6 sm:pb-20">
            <a
              href="#reviews"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm backdrop-blur"
            >
              <span className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="size-3.5 fill-current" />
                ))}
              </span>
              {business.rating} from {business.reviewCount} Google reviews
            </a>
            <h1 className="max-w-3xl font-heading text-5xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">
              Lahore&rsquo;s Moroccan palace for your wedding day.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-primary-foreground/85">
              Barat, Walima, Mehndi or Nikkah for 10 to 800 guests at Garrison Golf &amp; Country Club —
              with in-house catering from <strong className="text-gold">PKR 3,000 per head</strong>, decor
              and free parking.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "lg" }), waButton, "h-12 px-5 text-base")}
              >
                <WhatsAppIcon className="size-5" /> Check my date on WhatsApp
              </a>
              <a
                href="#pricing"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 border-gold/60 bg-transparent px-5 text-base text-primary-foreground hover:bg-white/10 hover:text-gold"
                )}
              >
                Get an instant estimate <ArrowRightIcon />
              </a>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Peak wedding-season weekends fill first — enquire early to secure your preferred date.
            </p>
          </div>
        </section>

        {/* Quick facts */}
        <section aria-label="Key facts" className="border-b bg-card">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border lg:grid-cols-4">
            {quickFacts.map((f) => (
              <div key={f.label} className="flex items-center gap-3 bg-card px-4 py-5 sm:px-6">
                <f.icon className="size-7 shrink-0 text-gold-deep" />
                <div>
                  <p className="font-semibold">{f.label}</p>
                  <p className="text-sm text-muted-foreground">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Spaces */}
        <section id="spaces" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Choose your hall"
            title="One venue, the right size for every function"
            text="Host your whole wedding week in one place — from an intimate Nikkah to an 800-guest Walima."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {spaces.map((s, i) => (
              <article
                key={s.id}
                className={cn(
                  "flex flex-col rounded-2xl border bg-card p-6 shadow-sm",
                  i === 0 && "border-gold-deep/50 ring-1 ring-gold/30"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-heading text-3xl font-semibold">{s.name}</h3>
                  {i === 0 && <Badge className="bg-gold text-primary">Signature hall</Badge>}
                </div>
                <p className="mt-3 flex items-center gap-2 text-lg font-semibold text-gold-deep">
                  <UsersIcon className="size-5" /> {s.min} – {s.max} guests
                </p>
                <p className="mt-1 text-sm font-medium">{s.bestFor}</p>
                <p className="mt-3 flex-1 text-muted-foreground">{s.description}</p>
                <a
                  href={whatsappLink(
                    `Assalam o Alaikum! I'm interested in the ${s.name} (${s.min}–${s.max} guests). Is my date available?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-6 h-11")}
                >
                  <WhatsAppIcon className="size-4 text-whatsapp" /> Ask about {s.name}
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section aria-label="Gallery" className="bg-primary py-20 text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              dark
              eyebrow="See it for yourself"
              title="Designed to make an entrance"
              text="Gold lattice arches outside, floral stages and crystal chandeliers inside."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
              <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 md:aspect-auto">
                <Image
                  src="/images/stage.jpg"
                  alt="Floral wedding stage with gold sofa, crystal strands and chandeliers at Highland Marquee"
                  fill
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="object-cover"
                />
              </figure>
              <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-auto md:min-h-64">
                <Image
                  src="/images/entrance.jpg"
                  alt="Ornate gold arched entrance gate of Highland Marquee with a groom arriving"
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-top"
                />
              </figure>
              <a
                href={business.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-48 flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 transition-colors hover:bg-white/10"
              >
                <InstagramIcon className="size-8 text-gold" />
                <div>
                  <p className="font-heading text-2xl font-semibold">More real weddings</p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-primary-foreground/70">
                    Reels & decor ideas on @highland_marquee
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Why us */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Why families choose Highland"
            title="Everything for the big day, under one roof"
          />
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-gold-deep">
                  <r.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="mt-1 text-muted-foreground">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm font-medium text-muted-foreground">We host:</span>
            {eventsHosted.map((e) => (
              <Badge key={e} variant="outline" className="h-7 px-3 text-sm">
                {e}
              </Badge>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-secondary py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Transparent pricing"
              title="Know your budget in 30 seconds"
              text="Slide to your guest count, pick a menu range and decor, and send the estimate straight to our team."
            />
            <div className="mt-12">
              <QuoteEstimator />
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <PriceNote title="Catering" value="PKR 3,000 – 4,500" sub="per head, in-house menus" />
              {decorOptions
                .filter((d) => d.price > 0)
                .map((d) => (
                  <PriceNote key={d.id} title={d.name} value={formatPKR(d.price)} sub="basic decor package" />
                ))}
            </div>
          </div>
        </section>

        {/* Booking steps */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="How booking works" title="From first message to your big day" />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border bg-card p-6">
                <span className="absolute top-5 right-5 font-heading text-4xl font-semibold text-gold/40">
                  {i + 1}
                </span>
                <s.icon className="size-7 text-gold-deep" />
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-primary py-20 text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                dark
                eyebrow="Rated 4.4 on Google"
                title="Families who celebrated with us"
              />
              <div className="flex items-center gap-4 rounded-2xl border border-white/15 px-5 py-4">
                <span className="font-heading text-5xl font-semibold text-gold">{business.rating}</span>
                <div>
                  <span className="flex text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className={cn("size-4", i < 4 ? "fill-current" : "fill-current opacity-40")} />
                    ))}
                  </span>
                  <p className="text-sm text-primary-foreground/70">{business.reviewCount} Google reviews</p>
                </div>
              </div>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {reviews.map((r) => (
                <figure key={r.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <span className="flex text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="size-4 fill-current" />
                    ))}
                  </span>
                  <blockquote className="mt-4 text-primary-foreground/90">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-gold">— {r.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry */}
        <section id="enquire" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Book a visit or check a date"
                title="Tell us about your event"
                text="Fill in the basics and we'll reply on WhatsApp with availability and a tailored quote. Prefer to talk? Call us directly."
              />
              <ul className="mt-8 space-y-4">
                <ContactRow icon={PhoneIcon} label="Bookings (call or WhatsApp)">
                  <a href={`tel:${business.phoneMobileRaw}`} className="hover:text-gold-deep">
                    {business.phoneMobile}
                  </a>
                </ContactRow>
                <ContactRow icon={PhoneIcon} label="Venue landline">
                  <a href={`tel:${business.phoneLandlineRaw}`} className="hover:text-gold-deep">
                    {business.phoneLandline}
                  </a>
                </ContactRow>
                <ContactRow icon={ClockIcon} label="Venue visits">
                  {business.hours}
                </ContactRow>
                <ContactRow icon={MapPinIcon} label="Address">
                  {business.address}
                </ContactRow>
              </ul>
            </div>
            <EnquiryForm />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-secondary py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SectionHeading center eyebrow="Good to know" title="Questions families ask before booking" />
            <Accordion className="mt-10 rounded-2xl border bg-card px-6">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="py-5 text-base">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Location */}
        <section id="visit" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid overflow-hidden rounded-2xl border bg-card lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col justify-center gap-5 p-8">
              <p className="text-sm font-medium tracking-[0.2em] text-gold-deep uppercase">Visit the venue</p>
              <h2 className="font-heading text-4xl font-semibold">Hall No. 17, Garrison Golf &amp; Country Club</h2>
              <p className="text-muted-foreground">
                Behind Allama Iqbal International Airport, near the Pakistan Army Museum, Saddar, Lahore. Drop
                in any day between 11 AM and 10 PM to see the halls and taste the menu.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }), "h-11 px-4")}
                >
                  <NavigationIcon /> Get directions
                </a>
                <a
                  href={whatsappLink("Assalam o Alaikum! I'd like to schedule a visit to Highland Marquee.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-4")}
                >
                  <WhatsAppIcon className="size-4 text-whatsapp" /> Schedule a visit
                </a>
              </div>
            </div>
            <iframe
              title="Map showing Highland Marquee at Garrison Golf & Country Club, Lahore"
              src={mapsEmbedUrl}
              className="h-80 w-full border-0 lg:h-full lg:min-h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-heading text-4xl font-semibold">Your date could already be taken.</h2>
              <p className="mt-2 text-primary-foreground/75">
                One message is all it takes to check — no obligation, no booking fee to ask.
              </p>
            </div>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), waButton, "h-12 shrink-0 px-6 text-base")}
            >
              <WhatsAppIcon className="size-5" /> Check availability now
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t bg-[#1d1814] pb-24 text-primary-foreground/70 md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading text-2xl font-semibold text-primary-foreground">
              Highland <span className="text-gold">Marquee</span>
            </p>
            <p className="text-sm">by {business.owner} · Garrison Golf &amp; Country Club, Lahore</p>
          </div>
          <div className="flex items-center gap-3">
            <SocialLink href={business.social.instagram} label="Instagram">
              <InstagramIcon className="size-5" />
            </SocialLink>
            <SocialLink href={business.social.facebook} label="Facebook">
              <FacebookIcon className="size-5" />
            </SocialLink>
            <SocialLink href={business.social.tiktok} label="TikTok">
              <TikTokIcon className="size-5" />
            </SocialLink>
          </div>
        </div>
        <p className="border-t border-white/10 px-4 py-4 text-center text-xs">
          Prices shown are indicative and subject to change. Government rules and SOPs for marriage halls apply.
        </p>
      </footer>

      {/* Mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t bg-card/95 p-2 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
        <a
          href={`tel:${business.phoneMobileRaw}`}
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 flex-col gap-0.5 text-xs")}
        >
          <PhoneIcon className="size-4" /> Call
        </a>
        <a
          href={whatsappLink(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "lg" }), waButton, "h-12 flex-col gap-0.5 text-xs")}
        >
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <a
          href="#pricing"
          className={cn(buttonVariants({ size: "lg" }), "h-12 flex-col gap-0.5 text-xs")}
        >
          <WalletIcon className="size-4" /> Price
        </a>
      </div>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
  dark,
  center,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className={cn("text-sm font-medium tracking-[0.2em] uppercase", dark ? "text-gold" : "text-gold-deep")}>
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-4xl leading-tight font-semibold sm:text-5xl">{title}</h2>
      {text && (
        <p className={cn("mt-4 text-lg", dark ? "text-primary-foreground/75" : "text-muted-foreground")}>{text}</p>
      )}
    </div>
  );
}

function PriceNote({ title, value, sub }: { title: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-1 font-heading text-2xl font-semibold">{value}</p>
      <p className="text-sm text-muted-foreground">{sub}</p>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <Icon className="mt-1 size-5 shrink-0 text-gold-deep" />
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium">{children}</p>
      </div>
    </li>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold hover:text-gold"
    >
      {children}
    </a>
  );
}
