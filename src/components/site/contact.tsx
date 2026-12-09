import { ClockIcon, MailIcon, MapPinIcon, NavigationIcon, PhoneIcon } from "lucide-react";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon, YouTubeIcon } from "@/components/site/brand-icons";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { btn, container } from "@/components/site/styles";
import { directionsUrl, mapsEmbedUrl, site, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

export const socialLinks = [
  { ...site.social.instagram, label: "Instagram", icon: InstagramIcon },
  { ...site.social.facebook, label: "Facebook", icon: FacebookIcon },
  { ...site.social.tiktok, label: "TikTok", icon: TikTokIcon },
  { ...site.social.youtube, label: "YouTube", icon: YouTubeIcon },
];

export function Contact() {
  const rows = [
    {
      icon: MapPinIcon,
      label: "Address",
      content: (
        <>
          {site.address.line1}
          <br />
          {site.address.line2}
          <span className="mt-1 block text-sm text-muted-foreground">{site.address.landmark}</span>
        </>
      ),
    },
    {
      icon: PhoneIcon,
      label: "Phone",
      content: (
        <>
          <a href={`tel:${site.phone.tel}`} className="hover:text-gold-deep">{site.phone.display}</a>
          <span className="text-muted-foreground"> · bookings</span>
          <br />
          <a href={`tel:${site.landline.tel}`} className="hover:text-gold-deep">{site.landline.display}</a>
          <span className="text-muted-foreground"> · venue</span>
        </>
      ),
    },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      content: (
        <a
          href={whatsappUrl("Assalam o Alaikum, I would like to know more about Highland Marquee.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gold-deep"
        >
          {site.phone.display}
        </a>
      ),
    },
    ...(site.email
      ? [{ icon: MailIcon, label: "Email", content: <a href={`mailto:${site.email}`} className="hover:text-gold-deep">{site.email}</a> }]
      : []),
    { icon: ClockIcon, label: "Visiting Hours", content: site.hours },
  ];

  return (
    <section id="contact" className="bg-ivory py-24 sm:py-32">
      <div className={container}>
        <SectionHeading
          eyebrow="Contact & Location"
          title="Visit Highland Marquee"
          intro="Come and see the venue in person, or reach the team by phone or WhatsApp."
        />

        <div className="mt-16 grid overflow-hidden border border-border lg:grid-cols-[1fr_1.25fr]">
          <Reveal className="bg-card p-8 sm:p-12">
            <dl className="space-y-7">
              {rows.map((r) => (
                <div key={r.label} className="flex gap-5">
                  <r.icon className="mt-1 size-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                  <div>
                    <dt className="text-[0.68rem] font-semibold tracking-[0.25em] text-muted-foreground uppercase">{r.label}</dt>
                    <dd className="mt-1.5 leading-relaxed text-ink">{r.content}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-10 border-t border-border pt-8">
              <p className="text-[0.68rem] font-semibold tracking-[0.25em] text-muted-foreground uppercase">Follow us</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label}: ${s.handle}`}
                      title={`${s.label} — ${s.handle}`}
                      className="grid size-11 place-items-center border border-border text-ink transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                    >
                      <s.icon className="size-[1.1rem]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={cn(btn.ink, "mt-10 w-full sm:w-auto")}>
              <NavigationIcon /> Get Directions
            </a>
          </Reveal>

          <iframe
            title="Google Map showing Highland Marquee at Garrison Golf & Country Club, Lahore"
            src={mapsEmbedUrl}
            className="h-96 w-full border-0 grayscale-[35%] lg:h-full lg:min-h-[32rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
