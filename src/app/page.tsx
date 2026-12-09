import { About } from "@/components/site/about";
import { Booking } from "@/components/site/booking";
import { Contact } from "@/components/site/contact";
import { Events } from "@/components/site/events";
import { Gallery } from "@/components/site/gallery";
import { Hero } from "@/components/site/hero";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { MotionProvider } from "@/components/site/reveal";
import { Services } from "@/components/site/services";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Testimonials } from "@/components/site/testimonials";
import { WhyChoose } from "@/components/site/why-choose";

export default function Home() {
  return (
    <MotionProvider>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Events />
        <Gallery />
        <Services />
        <WhyChoose />
        <Booking />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </MotionProvider>
  );
}
