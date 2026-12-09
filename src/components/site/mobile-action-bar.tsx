import { CalendarHeartIcon, PhoneIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { site, whatsappUrl } from "@/config/site";

const item =
  "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.62rem] font-semibold tracking-[0.18em] uppercase transition-colors";

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-gold/25 bg-ink/95 pb-[env(safe-area-inset-bottom)] text-ivory backdrop-blur lg:hidden"
    >
      <a href={`tel:${site.phone.tel}`} className={`${item} hover:text-gold`}>
        <PhoneIcon className="size-4 text-gold" /> Call
      </a>
      <a
        href={whatsappUrl("Assalam o Alaikum, I would like to inquire about booking Highland Marquee.")}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} border-x border-ivory/10 hover:text-gold`}
      >
        <WhatsAppIcon className="size-4 text-gold" /> WhatsApp
      </a>
      <a href="#booking" className={`${item} bg-gold text-ink`}>
        <CalendarHeartIcon className="size-4" /> Book
      </a>
    </nav>
  );
}
