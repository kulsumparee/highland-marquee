import { socialLinks } from "@/components/site/contact";
import { Logo } from "@/components/site/logo";
import { Ornament } from "@/components/site/section-heading";
import { container } from "@/components/site/styles";
import { navLinks, site } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="bg-ink pb-24 text-ivory/70 lg:pb-0">
      <div className={cn(container, "grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]")}>
        <div>
          <Logo height={96} />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            A Moroccan-inspired wedding and event venue by {site.owner} at Garrison Golf &amp; Country Club, Lahore.
          </p>
          <Ornament className="mt-6" />
        </div>

        <nav aria-label="Footer">
          <h2 className="text-[0.68rem] font-semibold tracking-[0.3em] text-gold uppercase">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-gold">{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#booking" className="transition-colors hover:text-gold">Book Your Event</a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.68rem] font-semibold tracking-[0.3em] text-gold uppercase">Follow</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-gold">
                  <s.icon className="size-4" /> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[0.68rem] font-semibold tracking-[0.3em] text-gold uppercase">Contact</h2>
          <address className="mt-5 space-y-3 text-sm leading-relaxed not-italic">
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <p>
              <a href={`tel:${site.phone.tel}`} className="transition-colors hover:text-gold">{site.phone.display}</a>
              <br />
              <a href={`tel:${site.landline.tel}`} className="transition-colors hover:text-gold">{site.landline.display}</a>
            </p>
            {site.email && (
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold">{site.email}</a>
              </p>
            )}
            <p>{site.hours}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className={cn(container, "flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between")}>
          <p>&copy; <CopyrightYear /> {site.name}. All rights reserved.</p>
          <p>Hall No. 17, Garrison Golf &amp; Country Club, Lahore</p>
        </div>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}
